"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MessageSquareText, RotateCcw, X } from "lucide-react";
import { CHAT_NODES, type ChatLink, type ChatOption } from "@/lib/chatbot-tree";

type ChatEntry = {
  id: string;
  sender: "bot" | "user";
  text: string;
  bullets?: string[];
  links?: ChatLink[];
};

type StoredState = {
  messages: ChatEntry[];
  currentNodeId: string;
};

const STORAGE_KEY = "makvion_chat_v1";
const NUDGE_KEY = "makvion_chat_nudge_dismissed_v1";

function initialState(): StoredState {
  const root = CHAT_NODES.root;
  return {
    currentNodeId: "root",
    messages: [
      {
        id: "bot-root-0",
        sender: "bot",
        text: root.text,
        bullets: root.bullets,
        links: root.links,
      },
    ],
  };
}

export function GuidedChatWidget() {
  const [open, setOpen] = useState(false);
  const [showNudge, setShowNudge] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [state, setState] = useState<StoredState>(initialState);
  const endRef = useRef<HTMLDivElement>(null);

  // Restore conversation from sessionStorage (persists across closes & page nav, resets on new tab)
  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredState;
        if (parsed && Array.isArray(parsed.messages) && parsed.messages.length > 0 && CHAT_NODES[parsed.currentNodeId]) {
          setState(parsed);
        }
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
    setHydrated(true);
  }, []);

  // Persist conversation to sessionStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
  }, [state, hydrated]);

  // Show a subtle greeting nudge once per tab session after 4 seconds
  useEffect(() => {
    if (!hydrated) return;
    try {
      if (window.sessionStorage.getItem(NUDGE_KEY) === "1") return;
    } catch {
      return;
    }
    const timer = window.setTimeout(() => {
      setShowNudge((prev) => prev || true);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [hydrated]);

  // Scroll to bottom when panel opens or messages change
  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [open, state.messages]);

  // Close panel on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function dismissNudge() {
    setShowNudge(false);
    try {
      window.sessionStorage.setItem(NUDGE_KEY, "1");
    } catch {
      // Ignore
    }
  }

  function handleToggle() {
    if (!open) {
      dismissNudge();
    }
    setOpen((prev) => !prev);
  }

  function handleSelect(option: ChatOption) {
    const nextNode = CHAT_NODES[option.nextId] ?? CHAT_NODES.root;
    const stamp = Date.now();
    setState((prev) => ({
      currentNodeId: nextNode.id,
      messages: [
        ...prev.messages,
        { id: `user-${stamp}`, sender: "user", text: option.label },
        {
          id: `bot-${nextNode.id}-${stamp}`,
          sender: "bot",
          text: nextNode.text,
          bullets: nextNode.bullets,
          links: nextNode.links,
        },
      ],
    }));
  }

  function handleReset() {
    const fresh = initialState();
    setState(fresh);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore
    }
  }

  const currentNode = CHAT_NODES[state.currentNodeId] ?? CHAT_NODES.root;

  return (
    <>
      {/* Subtle automated greeting nudge (once per tab session) */}
      {!open && showNudge && (
        <div
          role="status"
          className="fixed bottom-[134px] right-4 z-50 flex max-w-[260px] items-start gap-2.5 rounded-2xl border border-line bg-white px-4 py-3 text-sm text-ink shadow-[0_18px_40px_-14px_rgba(15,41,37,.35)] sm:bottom-[156px] sm:right-6"
        >
          <button
            type="button"
            onClick={handleToggle}
            className="text-left leading-snug text-ink hover:text-brand-700"
          >
            <span className="font-semibold text-brand-700">Need quick info?</span>{" "}
            Pick a topic — no typing needed.
          </button>
          <button
            type="button"
            onClick={dismissNudge}
            aria-label="Dismiss greeting"
            className="-mr-1 -mt-0.5 shrink-0 rounded-md p-1 text-muted hover:bg-cream hover:text-ink"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Guided Chat Panel */}
      {open && (
        <section
          aria-label="Makvion Quick Guide"
          className="fixed bottom-[136px] left-4 right-4 z-50 flex h-[min(72dvh,540px)] max-h-[calc(100dvh-154px)] flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_60px_-16px_rgba(15,41,37,.45)] sm:bottom-[160px] sm:left-auto sm:right-6 sm:w-[390px] sm:max-h-[calc(100dvh-180px)]"
        >
          {/* Header */}
          <div className="flex items-center justify-between bg-brand-900 px-4 py-3.5 text-white">
            <div>
              <p className="font-display text-[0.98rem] font-extrabold leading-tight tracking-tight">
                Makvion Quick Guide
              </p>
              <p className="mt-0.5 text-xs text-gold-200">
                Tap an option below — instant answers
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                title="Start over"
                aria-label="Start over"
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-semibold text-white/85 transition-colors hover:bg-white/10 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Start over</span>
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close guide"
                className="rounded-lg p-1.5 text-white/85 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Conversation history */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-cream p-4">
            {state.messages.map((m) => (
              <div
                key={m.id}
                className={m.sender === "user" ? "flex justify-end" : "flex justify-start"}
              >
                {m.sender === "user" ? (
                  <p className="max-w-[85%] rounded-2xl rounded-br-sm bg-brand-600 px-3.5 py-2 text-sm font-medium text-white">
                    {m.text}
                  </p>
                ) : (
                  <div className="max-w-[92%] rounded-2xl rounded-bl-sm border border-line bg-white px-3.5 py-3 text-sm text-ink">
                    <p className="leading-relaxed">{m.text}</p>
                    {m.bullets && m.bullets.length > 0 && (
                      <ul className="mt-2 space-y-1 text-[0.82rem] text-muted">
                        {m.bullets.map((b) => (
                          <li key={b} className="flex gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {m.links && m.links.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {m.links.map((lk) =>
                          lk.external ? (
                            <a
                              key={lk.href + lk.label}
                              href={lk.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-lg bg-brand-50 px-2.5 py-1.5 text-xs font-semibold text-brand-800 ring-1 ring-brand-200 transition-colors hover:bg-brand-100"
                            >
                              {lk.label}
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          ) : (
                            <Link
                              key={lk.href + lk.label}
                              href={lk.href}
                              className="inline-flex items-center gap-1 rounded-lg bg-brand-50 px-2.5 py-1.5 text-xs font-semibold text-brand-800 ring-1 ring-brand-200 transition-colors hover:bg-brand-100"
                            >
                              {lk.label}
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                          )
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Interactive option buttons */}
          <div className="border-t border-line bg-white p-3">
            <p className="mb-2 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-muted">
              Choose a topic
            </p>
            <div className="flex max-h-[148px] flex-wrap gap-1.5 overflow-y-auto">
              {currentNode.options.map((opt) => (
                <button
                  key={opt.nextId + opt.label}
                  type="button"
                  onClick={() => handleSelect(opt)}
                  className={
                    opt.nextId === "root"
                      ? "rounded-lg border border-line bg-cream px-3 py-1.5 text-left text-xs font-semibold text-muted transition-colors hover:border-brand-400 hover:text-ink"
                      : "rounded-lg border border-brand-200 bg-brand-50/70 px-3 py-1.5 text-left text-xs font-semibold text-brand-900 transition-colors hover:border-brand-500 hover:bg-brand-600 hover:text-white"
                  }
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Floating launcher button (stacked cleanly above WhatsAppFloat) */}
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={open}
        aria-label={open ? "Close Makvion Quick Guide" : "Open Makvion Quick Guide"}
        className="fixed bottom-[76px] right-4 z-50 inline-flex h-12 items-center gap-2 rounded-full bg-brand-700 px-4 text-sm font-semibold text-white shadow-[0_14px_32px_-10px_rgba(15,41,37,.7)] ring-2 ring-white transition-colors hover:bg-brand-800 sm:bottom-[92px] sm:right-6 sm:h-13"
      >
        {open ? (
          <>
            <X className="h-5 w-5" aria-hidden />
            <span className="hidden sm:inline">Close</span>
          </>
        ) : (
          <>
            <MessageSquareText className="h-5 w-5" aria-hidden />
            <span>Ask Makvion</span>
          </>
        )}
      </button>
    </>
  );
}
