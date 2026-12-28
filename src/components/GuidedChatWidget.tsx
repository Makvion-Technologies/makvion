"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Clock3,
  Globe,
  RotateCcw,
  Search,
  RefreshCw,
  Share2,
  ShoppingBag,
  Store,
  X,
} from "lucide-react";
import { CHAT_NODES, type ChatLink, type ChatOption } from "@/lib/chatbot-tree";
import { ChatMascot } from "./ChatMascot";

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

const TOPIC_ICONS: Record<string, typeof Globe> = {
  websites: Globe,
  "seo-geo": Search,
  automation: Share2,
  "digital-ops": Store,
  stores: ShoppingBag,
  "redesign-start": RefreshCw,
  pricing: Clock3,
  "work-contact": Briefcase,
};

const noopSubscribe = () => () => {};
const getClientMounted = () => true;
const getServerMounted = () => false;

/** Reads saved chat history from sessionStorage (tab-scoped). Returns null when absent or invalid. */
function readStoredState(): StoredState | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredState;
    if (parsed && Array.isArray(parsed.messages) && parsed.messages.length > 0 && CHAT_NODES[parsed.currentNodeId]) {
      return parsed;
    }
  } catch {
    // Ignore storage errors in restricted environments
  }
  return null;
}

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

function CtaLink({ link, onNavigate }: { link: ChatLink; onNavigate?: () => void }) {
  const cls =
    "group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-brand-800 bg-brand-900 px-3.5 py-2 text-left text-[0.8rem] font-semibold text-white transition-colors hover:bg-brand-700";
  const inner = (
    <>
      <span>{link.label}</span>
      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-gold-200 transition-transform group-hover:translate-x-0.5" aria-hidden />
    </>
  );
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={link.href} className={cls} onClick={onNavigate}>
      {inner}
    </Link>
  );
}

export function GuidedChatWidget() {
  const [open, setOpen] = useState(false);
  // false during SSR and hydration, true afterwards, so saved history never causes a hydration mismatch.
  const hydrated = useSyncExternalStore(noopSubscribe, getClientMounted, getServerMounted);
  const [userState, setUserState] = useState<StoredState | null>(null);
  const [restoredState] = useState<StoredState | null>(() => (typeof window === "undefined" ? null : readStoredState()));
  const state = userState ?? (hydrated ? restoredState : null) ?? initialState();
  const setState = (next: StoredState | ((prev: StoredState) => StoredState)) => {
    setUserState((prevUser) => {
      const prev = prevUser ?? restoredState ?? initialState();
      return typeof next === "function" ? next(prev) : next;
    });
  };
  const nextIdRef = useRef(0);
  const endRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const feedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
  }, [state, hydrated]);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [open, state.messages, state.currentNodeId]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Stop wheel/touch scrolling from chaining to the page behind the chat window.
  useEffect(() => {
    const panel = panelRef.current;
    if (!open || !panel) return;

    const onWheel = (e: WheelEvent) => {
      const feed = feedRef.current;
      if (!feed || !feed.contains(e.target as Node)) {
        e.preventDefault();
        return;
      }
      const canScroll = feed.scrollHeight > feed.clientHeight + 1;
      if (!canScroll) {
        e.preventDefault();
        return;
      }
      const atTop = feed.scrollTop <= 0;
      const atBottom = feed.scrollTop + feed.clientHeight >= feed.scrollHeight - 1;
      if ((e.deltaY < 0 && atTop) || (e.deltaY > 0 && atBottom)) {
        e.preventDefault();
      }
    };

    let lastTouchY = 0;
    const onTouchStart = (e: TouchEvent) => {
      lastTouchY = e.touches[0]?.clientY ?? 0;
    };
    const onTouchMove = (e: TouchEvent) => {
      const feed = feedRef.current;
      const y = e.touches[0]?.clientY ?? lastTouchY;
      const dy = lastTouchY - y;
      lastTouchY = y;
      if (!feed || !feed.contains(e.target as Node)) {
        e.preventDefault();
        return;
      }
      const canScroll = feed.scrollHeight > feed.clientHeight + 1;
      if (!canScroll) {
        e.preventDefault();
        return;
      }
      const atTop = feed.scrollTop <= 0;
      const atBottom = feed.scrollTop + feed.clientHeight >= feed.scrollHeight - 1;
      if ((dy < 0 && atTop) || (dy > 0 && atBottom)) {
        e.preventDefault();
      }
    };

    panel.addEventListener("wheel", onWheel, { passive: false });
    panel.addEventListener("touchstart", onTouchStart, { passive: true });
    panel.addEventListener("touchmove", onTouchMove, { passive: false });
    return () => {
      panel.removeEventListener("wheel", onWheel);
      panel.removeEventListener("touchstart", onTouchStart);
      panel.removeEventListener("touchmove", onTouchMove);
    };
  }, [open]);

  function handleSelect(option: ChatOption) {
    const nextNode = CHAT_NODES[option.nextId] ?? CHAT_NODES.root;
    nextIdRef.current += 1;
    const stamp = nextIdRef.current;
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
  const atRoot = currentNode.id === "root";
  const isFresh = atRoot && state.messages.length === 1;
  const topicOptions = currentNode.options.filter((o) => o.nextId !== "root");
  const backOption = currentNode.options.find((o) => o.nextId === "root");

  return (
    <>
      {open && (
        <section
          ref={panelRef}
          aria-label="Makvion Quick Guide"
          className="fixed bottom-[76px] left-3 right-3 z-[60] flex max-h-[calc(100dvh-92px)] flex-col overflow-hidden overscroll-contain rounded-[1.35rem] border border-line bg-cream shadow-[0_28px_70px_-18px_rgba(15,41,37,.5)] md:bottom-[96px] md:left-auto md:right-6 md:h-[min(640px,calc(100dvh-116px))] md:w-[400px]"
        >
          <div className="flex items-center justify-between gap-3 bg-brand-900 px-4 py-3.5 text-white">
            <div className="flex min-w-0 items-center gap-3">
              <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#e2b64c] ring-2 ring-white/15">
                <ChatMascot className="h-8 w-8" animated />
                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-brand-900 bg-[#3ecf8e]" aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="font-display text-[1.02rem] font-extrabold leading-tight tracking-tight">Makvion Assistant</p>
                <p className="mt-0.5 whitespace-nowrap text-xs leading-snug text-gold-200">Instant answers</p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={handleReset}
                title="Start over"
                aria-label="Start over"
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/15 px-2.5 py-1.5 text-xs font-semibold text-white/90 transition-colors hover:bg-white/10 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                <span className="hidden sm:inline">Start over</span>
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close guide"
                className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-white/15 text-white/90 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>
          </div>

          <div ref={feedRef} className="min-h-0 flex-1 space-y-3.5 overflow-y-auto overscroll-contain px-3.5 py-4">
            {isFresh && (
              <div className="mk-chat-in rounded-2xl border border-gold-200 bg-gold-50 px-4 py-3.5">
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-brand-700">Welcome to Makvion</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink">
                  Hi! Pick a topic below and I&apos;ll show you the right page, timeline, or way to reach us.
                </p>
              </div>
            )}

            {state.messages.map((m, idx) => {
              if (isFresh && idx === 0) return null;
              return (
                <div key={m.id} className={m.sender === "user" ? "mk-chat-in flex justify-end" : "mk-chat-in flex items-end gap-2"}>
                  {m.sender === "user" ? (
                    <p className="max-w-[82%] rounded-2xl rounded-br-md bg-brand-900 px-3.5 py-2 text-sm font-medium text-white">
                      {m.text}
                    </p>
                  ) : (
                    <>
                      <span className="mb-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#e2b64c]">
                        <ChatMascot className="h-6 w-6" />
                      </span>
                      <div className="max-w-[86%] rounded-2xl rounded-bl-md border border-line bg-white px-3.5 py-3 text-sm text-ink shadow-[0_8px_20px_-16px_rgba(15,41,37,.45)]">
                        <p className="leading-relaxed">{m.text}</p>
                        {m.bullets && m.bullets.length > 0 && (
                          <ul className="mt-2.5 space-y-1.5 text-[0.82rem] text-muted">
                            {m.bullets.map((b) => (
                              <li key={b} className="flex gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        {m.links && m.links.length > 0 && (
                          <div className="mt-3 space-y-1.5">
                            {m.links.map((lk) => (
                              <CtaLink key={lk.href + lk.label} link={lk} onNavigate={() => setOpen(false)} />
                            ))}
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              );
            })}

            <div className="pt-1" data-chat-options="inline">
              <p className="mb-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-brand-700">
                {atRoot ? "Choose a topic" : "What would you like next?"}
              </p>
              {atRoot ? (
                <div className="grid grid-cols-2 gap-1.5">
                  {topicOptions.map((opt) => {
                    const Icon = TOPIC_ICONS[opt.nextId] ?? Globe;
                    return (
                      <button
                        key={opt.nextId + opt.label}
                        type="button"
                        onClick={() => handleSelect(opt)}
                        className="flex cursor-pointer items-center gap-2 rounded-xl border border-line bg-white px-2.5 py-2 text-left transition-colors hover:border-brand-800 hover:bg-gold-50"
                      >
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-brand-900 text-gold-200">
                          <Icon className="h-3 w-3" aria-hidden />
                        </span>
                        <span className="text-[0.74rem] font-semibold leading-snug text-brand-900">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {topicOptions.map((opt) => (
                    <button
                      key={opt.nextId + opt.label}
                      type="button"
                      onClick={() => handleSelect(opt)}
                      className="group inline-flex max-w-full cursor-pointer items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-left text-[0.76rem] font-semibold text-brand-900 transition-colors hover:border-brand-800 hover:bg-gold-50"
                    >
                      <span>{opt.label}</span>
                      <ArrowRight className="h-3 w-3 shrink-0 text-brand-600 transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </button>
                  ))}
                  {backOption && (
                    <button
                      type="button"
                      onClick={() => handleSelect(backOption)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1.5 text-[0.76rem] font-semibold text-muted transition-colors hover:text-brand-800"
                    >
                      <ArrowLeft className="h-3 w-3" aria-hidden />
                      Main menu
                    </button>
                  )}
                </div>
              )}
            </div>
            <div ref={endRef} />
          </div>
        </section>
      )}

      <div className="group fixed bottom-4 right-4 z-50 md:bottom-6 md:right-6">
        {!open && (
          <span
            role="tooltip"
            className="pointer-events-none absolute bottom-[calc(100%+10px)] right-0 hidden whitespace-nowrap rounded-full bg-brand-900 px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-[0_10px_24px_-12px_rgba(15,41,37,.7)] transition-opacity [@media(hover:hover)]:block group-hover:opacity-100 group-focus-within:opacity-100"
          >
            Quick answers
          </span>
        )}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? "Close Makvion Quick Guide" : "Open Makvion Quick Guide"}
          className="grid h-12 w-12 cursor-pointer place-items-center rounded-full bg-[#e2b64c] text-brand-900 shadow-[0_12px_28px_-10px_rgba(15,41,37,.7)] ring-2 ring-white transition-transform hover:scale-[1.04] md:h-14 md:w-14"
        >
          {open ? <X className="h-6 w-6" strokeWidth={2.2} aria-hidden /> : <ChatMascot className="h-8 w-8 md:h-9 md:w-9" animated />}
        </button>
      </div>
    </>
  );
}
