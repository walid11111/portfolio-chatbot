"use client";

import { useState, useCallback, useRef } from "react";

export interface Message {
  id: string;
  role: "user" | "bot";
  content: string;
}

function decodeToken(raw: string): string {
  try {
    const parsed = JSON.parse(raw);
    return typeof parsed === "string" ? parsed : raw;
  } catch {
    return raw;
  }
}

export function useChatStream(initialSessionId?: string) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingBotId, setStreamingBotId] = useState<string | null>(null);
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
    setStreamingBotId(botMsgId);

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
      let buffer = "";

      const appendToken = (token: string) => {
        if (!token) return;
        botContent += token;
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === botMsgId ? { ...msg, content: botContent } : msg
          )
        );
      };

      const handleData = (raw: string) => {
        if (!raw || raw === "[DONE]") return;
        try {
          const parsed = JSON.parse(raw);
          appendToken(typeof parsed === "string" ? parsed : raw);
        } catch {
          appendToken(raw);
        }
      };

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith("data:")) continue;
          handleData(trimmed.slice(5).trim());
        }
      }

      if (buffer.trim().startsWith("data:")) {
        handleData(buffer.trim().slice(5).trim());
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
      setStreamingBotId(null);
    }
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  return { messages, isStreaming, streamingBotId, sendMessage, clearMessages };
}
