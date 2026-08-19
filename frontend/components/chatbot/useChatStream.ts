"use client";

import { useState, useCallback, useRef } from "react";

export interface Message {
  id: string;
  role: "user" | "bot";
  content: string;
}

export function useChatStream(initialSessionId?: string) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const sessionIdRef = useRef<string>(
    initialSessionId ||
      (typeof window !== "undefined"
        ? localStorage.getItem("chat_session_id") || ""
        : "")
  );

  function ensureSessionId(): string {
    if (!sessionIdRef.current) {
      sessionIdRef.current = crypto.randomUUID();
      if (typeof window !== "undefined") {
        localStorage.setItem("chat_session_id", sessionIdRef.current);
      }
    }
    return sessionIdRef.current;
  }

  const sendMessage = useCallback(async (content: string) => {
    const sessionId = ensureSessionId();
    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content,
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsStreaming(true);

    const botMsgId = crypto.randomUUID();
    setMessages((prev) => [
      ...prev,
      { id: botMsgId, role: "bot", content: "" },
    ]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session_id: sessionId, message: content }),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const reader = res.body?.getReader();
      if (!reader) throw new Error("No reader available");

      const decoder = new TextDecoder();
      let botContent = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = line.slice(6);
            if (data === "[DONE]") continue;
            try {
              const parsed = JSON.parse(data);
              const token = parsed.token || parsed.response || parsed.content || data;
              botContent += token;
              setMessages((prev) =>
                prev.map((msg) =>
                  msg.id === botMsgId ? { ...msg, content: botContent } : msg
                )
              );
            } catch {
              botContent += data;
              setMessages((prev) =>
                prev.map((msg) =>
                  msg.id === botMsgId ? { ...msg, content: botContent } : msg
                )
              );
            }
          }
        }
      }
    } catch (err) {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === botMsgId
            ? { ...msg, content: "Sorry, I encountered an error. Please try again." }
            : msg
        )
      );
    } finally {
      setIsStreaming(false);
    }
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  return { messages, isStreaming, sendMessage, clearMessages };
}
