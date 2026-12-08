// Floating portfolio assistant

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BotMessageSquare, Send, X } from "lucide-react";
import { answer, SUGGESTIONS, type ChatLink, type Reply } from "./engine";

type Message = Reply & { from: "bot" | "user" };

const GREETING: Message = {
  from: "bot",
  text: "Hi! I can answer questions about Devleena and her background, experience, projects, skills, education and contact details. What would you like to know?",
};

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [opened, setOpened] = useState(false); // hides the teaser after first use
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [draft, setDraft] = useState("");
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const ask = (question: string) => {
    const text = question.trim();
    if (!text) return;
    setMessages((prev) => [...prev, { from: "user", text }, { from: "bot", ...answer(text) }]);
    setDraft("");
  };

  const close = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(draft);
  };

  // Bring the latest question to the top so long answers read from their start
  useEffect(() => {
    const log = logRef.current;
    const question = log?.querySelectorAll<HTMLElement>("[data-from=user]");
    const latest = question?.[question.length - 1];
    if (log && latest) log.scrollTo({ top: latest.offsetTop - 16 });
  }, [messages, open]);

  // Focus the input on open, except on touch screens where it would pop the keyboard
  useEffect(() => {
    if (open && window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus();
  }, [open]);

  const followLink = (link: ChatLink) => {
    // On small screens the panel covers the page, so close it before jumping to a section
    if (link.href.startsWith("#") && window.innerWidth < 640) setOpen(false);
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            id="portfolio-chat"
            role="dialog"
            aria-label="Ask about Devleena"
            onKeyDown={(e) => e.key === "Escape" && close()}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            className="fixed right-3 bottom-21 z-50 flex h-[min(34rem,calc(100dvh-10rem))] w-[min(24rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-lg border border-fg bg-surface text-fg shadow-2xl sm:right-4"
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3">
              <span className="flex size-9 items-center justify-center rounded-md bg-lime text-ink" aria-hidden>
                <BotMessageSquare className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display leading-tight font-bold">Ask about Devleena</p>
                <p className="text-xs text-subtle">Automated answers from this portfolio only</p>
              </div>
              <button type="button" onClick={close} aria-label="Close chat" className="rounded-md p-2 hover:bg-bg">
                <X className="size-4" aria-hidden />
              </button>
            </div>

            <div ref={logRef} role="log" aria-live="polite" className="relative flex-1 space-y-3 overflow-y-auto overscroll-contain bg-bg p-4">
              {messages.map((message, i) => (
                <div
                  key={i}
                  data-from={message.from}
                  className={message.from === "user" ? "flex justify-end" : "flex flex-col items-start"}
                >
                  <p
                    className={`max-w-[88%] rounded-md px-3 py-2 text-sm leading-relaxed break-words whitespace-pre-line ${
                      message.from === "user" ? "bg-fg text-bg" : "border border-line bg-surface"
                    }`}
                  >
                    {message.text}
                  </p>
                  {message.links && (
                    <div className="mt-1.5 flex max-w-[88%] flex-wrap gap-1.5">
                      {message.links.map((link) => (
                        <a
                          key={link.href + link.label}
                          href={link.href}
                          onClick={() => followLink(link)}
                          {...(link.href.startsWith("http") || link.href.startsWith("mailto:")
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                          {...(link.href.endsWith(".pdf") ? { download: true } : {})}
                          className="inline-flex items-center gap-1 rounded-md border border-line px-2 py-1 text-xs font-semibold text-brand transition-colors hover:border-brand"
                        >
                          {link.label}
                          <ArrowUpRight className="size-3" aria-hidden />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex gap-1.5 overflow-x-auto border-t border-line px-3 py-2" role="group" aria-label="Suggested questions">
              {SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => ask(suggestion)}
                  className="shrink-0 rounded-md border border-line px-2.5 py-1.5 text-xs text-soft transition-colors hover:border-fg hover:text-fg"
                >
                  {suggestion}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="flex gap-2 border-t border-line p-3">
              <input
                ref={inputRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                aria-label="Your question about Devleena"
                placeholder="Ask about projects, skills…"
                maxLength={200}
                autoComplete="off"
                enterKeyHint="send"
                className="h-10 min-w-0 flex-1 rounded-md border border-line bg-bg px-3 text-base placeholder:text-subtle sm:text-sm"
              />
              <button
                type="submit"
                disabled={!draft.trim()}
                aria-label="Send question"
                className="flex size-10 shrink-0 items-center justify-center rounded-md bg-fg text-bg disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="size-4" aria-hidden />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed right-3 bottom-4 z-50 flex items-center gap-3 sm:right-4">
        {!opened && (
          <motion.span
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.5 }}
            className="pointer-events-none hidden rounded-md border border-fg bg-surface px-3 py-2 text-sm font-semibold text-fg shadow-lg sm:block"
            aria-hidden
          >
            Ask me about Devleena
          </motion.span>
        )}
        <button
          ref={buttonRef}
          type="button"
          onClick={() => {
            setOpen((value) => !value);
            setOpened(true);
          }}
          aria-label={open ? "Close chat" : "Open chat about Devleena"}
          aria-expanded={open}
          aria-controls="portfolio-chat"
          className="flex size-14 items-center justify-center rounded-full border-2 border-ink bg-lime text-ink shadow-xl transition-transform hover:scale-105"
        >
          {open ? <X className="size-6" aria-hidden /> : <BotMessageSquare className="size-6" aria-hidden />}
        </button>
      </div>
    </>
  );
};

export default Chatbot;
