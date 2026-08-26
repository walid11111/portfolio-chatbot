"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, X, Send, Sparkles } from "lucide-react";
import { ChatMessage } from "./ChatMessage";
import { useChatStream } from "./useChatStream";
import { ScrollArea } from "@/components/ui/scroll-area";

const SUGGESTED_QUESTIONS = [
  "What is Walid's experience with RAG?",
  "Tell me about his latest projects",
  "What tech stack does he use?",
];

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const { messages, isStreaming, streamingBotId, sendMessage } = useChatStream();
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isStreaming]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  function handleSend(e?: React.FormEvent) {
    e?.preventDefault();
    if (!input.trim() || isStreaming) return;
    sendMessage(input.trim());
    setInput("");
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="mb-4 w-[380px] max-w-[calc(100vw-48px)] rounded-xl overflow-hidden shadow-2xl bg-navy-light border border-navy-border flex flex-col"
            style={{ maxHeight: "560px" }}
          >
            <div className="p-4 flex items-center justify-between border-b border-navy-border bg-navy">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-mint/15 flex items-center justify-center text-mint">
                  <Bot size={18} />
                </div>
                <div>
                  <p className="text-slate-lightest font-semibold text-sm">
                    Walid&apos;s AI Assistant
                  </p>
                  <p className="text-mint/80 text-xs flex items-center gap-1.5">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-mint animate-pulse" />
                    Corrective RAG · online
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="text-slate-body hover:text-slate-lightest transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <ScrollArea ref={scrollRef} className="p-4" style={{ height: "360px" }}>
              {messages.length === 0 && !isStreaming && (
                <div className="mt-6 space-y-4 px-1">
                  <div className="flex items-start gap-2.5">
                    <div className="bot-avatar">
                      <Bot size={16} />
                    </div>
                    <div className="chat-message bot !mb-0">
                      <div className="message-text !max-w-none bg-navy-light border border-navy-border text-slate-lightest">
                        Hi! I&apos;m trained on Walid&apos;s CV. Ask me about his
                        experience, skills, or projects.
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2 pl-11">
                    {SUGGESTED_QUESTIONS.map((question) => (
                      <button
                        key={question}
                        onClick={() => sendMessage(question)}
                        className="block w-fit max-w-full text-left rounded-lg border border-navy-border px-3 py-2 text-xs text-slate-light transition-colors hover:border-mint hover:text-mint"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {messages.map((msg) => (
                <ChatMessage
                  key={msg.id}
                  role={msg.role}
                  content={msg.content}
                  isStreaming={msg.id === streamingBotId}
                />
              ))}
              {isStreaming && messages[messages.length - 1]?.content === "" && (
                <div className="typing-indicator">
                  <div className="typing-dot" />
                  <div className="typing-dot" />
                  <div className="typing-dot" />
                </div>
              )}
            </ScrollArea>

            <form
              onSubmit={handleSend}
              className="p-3 border-t border-navy-border flex gap-2 bg-navy"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Walid..."
                maxLength={2000}
                className="flex-1 rounded-lg px-4 py-2.5 text-sm bg-navy-light text-slate-lightest placeholder:text-slate-body/70 border border-navy-border focus:border-mint focus:outline-none transition-colors"
                disabled={isStreaming}
              />
              <button
                type="submit"
                aria-label="Send message"
                disabled={!input.trim() || isStreaming}
                className="w-10 h-10 rounded-lg bg-mint text-navy flex items-center justify-center disabled:opacity-40 hover:bg-mint/85 transition-all shrink-0"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close AI assistant" : "Open AI assistant"}
        className="relative w-14 h-14 rounded-full bg-mint text-navy flex items-center justify-center shadow-xl"
      >
        {isOpen ? <X size={24} /> : <Sparkles size={24} />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-emerald-400 border-2 border-navy animate-pulse" />
        )}
      </motion.button>
    </div>
  );
}
