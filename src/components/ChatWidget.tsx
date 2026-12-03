"use client";

import { useEffect, useRef, useState } from "react";

type Message = { id: number; from: "bot" | "user"; text: string };

// Dummy messages for now. The real API connection comes in a later task.
const START_MESSAGES: Message[] = [
  {
    id: 1,
    from: "bot",
    text: "Hi! This is a preview of our chat window. Live answers are coming soon.",
  },
];

const DEMO_REPLY =
  "Thanks for your message! This is a demo reply. Live answers are coming soon.";

const SHADOW = "shadow-[0_12px_28px_-10px_rgba(15,41,37,.7)]";

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [messages, setMessages] = useState<Message[]>(START_MESSAGES);
  const endRef = useRef<HTMLDivElement>(null);

  // Keep the newest message in view.
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, open]);

  // Escape closes the window.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function send(e: React.FormEvent) {
    e.preventDefault();
    const clean = text.trim();
    if (!clean) return;
    setMessages((m) => [
      ...m,
      { id: m.length + 1, from: "user", text: clean },
      { id: m.length + 2, from: "bot", text: DEMO_REPLY },
    ]);
    setText("");
  }

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label="Chat with Makvion"
          className={`fixed bottom-[136px] left-4 right-4 z-50 flex h-[min(70vh,480px)] max-h-[calc(100dvh_-_152px)] flex-col overflow-hidden rounded-2xl border border-line bg-white sm:bottom-[160px] sm:left-auto sm:right-6 sm:max-h-[calc(100dvh_-_176px)] sm:w-[380px] ${SHADOW}`}
        >
          {/* Header */}
          <div className="flex items-center justify-between bg-brand-500 px-4 py-3 text-white">
            <p className="text-base font-semibold">Chat with Makvion</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="grid h-8 w-8 place-items-center rounded-full"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-2 overflow-y-auto bg-cream px-3 py-3" aria-live="polite">
            {messages.map((m) => (
              <div key={m.id} className={m.from === "user" ? "flex justify-end" : "flex justify-start"}>
                <p
                  className={
                    m.from === "user"
                      ? "max-w-[85%] rounded-2xl rounded-br-sm bg-gold-300 px-3 py-2 text-sm text-ink"
                      : "max-w-[85%] rounded-2xl rounded-bl-sm border border-line bg-white px-3 py-2 text-sm text-ink"
                  }
                >
                  {m.text}
                </p>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <form onSubmit={send} className="flex gap-2 border-t border-line bg-white p-2">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={500}
              placeholder="Type your question"
              aria-label="Your message"
              className="min-w-0 flex-1 rounded-full border border-line px-3 py-2 text-base text-ink sm:text-sm"
            />
            <button type="submit" className="rounded-full bg-brand-500 px-4 text-sm font-semibold text-white">
              Send
            </button>
          </form>
        </div>
      )}

      {/* Round button, just above the WhatsApp button */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Close chat" : "Open chat"}
        className={`fixed bottom-[76px] right-4 z-50 grid h-12 w-12 place-items-center rounded-full bg-brand-500 text-white ring-2 ring-white sm:bottom-[92px] sm:right-6 sm:h-14 sm:w-14 ${SHADOW}`}
      >
        {open ? (
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z" />
          </svg>
        )}
      </button>
    </>
  );
}