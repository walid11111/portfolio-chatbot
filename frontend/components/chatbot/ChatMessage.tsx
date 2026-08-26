"use client";

import { Bot } from "lucide-react";
import ReactMarkdown from "react-markdown";

interface ChatMessageProps {
  role: "user" | "bot";
  content: string;
  isStreaming?: boolean;
}

export function ChatMessage({ role, content, isStreaming = false }: ChatMessageProps) {
  return (
    <div className={`chat-message ${role}`}>
      {role === "bot" && (
        <div className="bot-avatar">
          <Bot size={16} />
        </div>
      )}
      <div className={`message-text text-sm max-w-none ${isStreaming ? "stream-cursor" : ""}`}>
        {role === "bot" ? (
          <ReactMarkdown
            components={{
              h1: ({ children }) => (
                <h1 className="text-lg font-bold mt-4 mb-3 text-white">{children}</h1>
              ),
              h2: ({ children }) => (
                <h2 className="text-base font-bold mt-4 mb-2 text-white">{children}</h2>
              ),
              h3: ({ children }) => (
                <h3 className="text-sm font-bold mt-3 mb-2 text-white">{children}</h3>
              ),
              strong: ({ children }) => (
                <strong className="font-semibold text-white">{children}</strong>
              ),
              ul: ({ children }) => (
                <ul className="list-disc ml-5 my-3 space-y-2">{children}</ul>
              ),
              ol: ({ children }) => (
                <ol className="list-decimal ml-5 my-3 space-y-4">{children}</ol>
              ),
              li: ({ children }) => (
                <li className="text-sm leading-relaxed mb-3">{children}</li>
              ),
              p: ({ children }) => (
                <p className="my-3 leading-7 text-gray-100">{children}</p>
              ),
              code: ({ children, className }) => {
                const isInline = !className;
                return isInline ? (
                  <code className="bg-white/10 px-1.5 py-0.5 rounded text-xs font-mono">
                    {children}
                  </code>
                ) : (
                  <code className={className}>{children}</code>
                );
              },
              pre: ({ children }) => (
                <pre className="bg-white/10 p-3 rounded text-xs my-3 overflow-x-auto">
                  {children}
                </pre>
              ),
              br: () => <br className="my-2" />,
            }}
          >
            {content}
          </ReactMarkdown>
        ) : (
          <p>{content}</p>
        )}
      </div>
    </div>
  );
}
