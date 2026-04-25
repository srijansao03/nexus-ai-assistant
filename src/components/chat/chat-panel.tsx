"use client";

import React, { useRef, useEffect, useState } from "react";
import { useChatStore } from "@/stores/chat-store";
import { useAIChat } from "@/hooks/use-ai-chat";
import { MessageBubble } from "@/components/chat/message-bubble";
import { Button } from "@/components/ui/button";
import {
  Send,
  Square,
  Plus,
  Sparkles,
  ArrowDown,
} from "lucide-react";

export function ChatPanel() {
  const { getActiveConversation, createConversation, activeConversationId } = useChatStore();
  const { sendMessage, stopStreaming, isStreaming } = useAIChat();
  const [input, setInput] = useState("");
  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const conversation = getActiveConversation();
  const messages = conversation?.messages || [];

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, messages[messages.length - 1]?.content]);

  // Track scroll position
  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setShowScrollBtn(distanceFromBottom > 100);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = "0";
      el.style.height = Math.min(el.scrollHeight, 200) + "px";
    }
  }, [input]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isStreaming) return;
    sendMessage(input);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  // Empty state
  if (!activeConversationId) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center px-6">
        <div className="relative w-24 h-24 mb-8">
          <div className="absolute inset-0 bg-indigo-500 rounded-full blur-2xl opacity-20 animate-pulse" />
          <div className="absolute inset-3 bg-gradient-to-tr from-indigo-600 to-blue-500 rounded-full shadow-lg" />
        </div>
        <h2 className="text-2xl font-light text-white/80 mb-2">How can I help you, sir?</h2>
        <p className="text-white/30 text-sm mb-8 max-w-md">
          I can assist with coding, research, file management, scheduling, and much more.
        </p>
        <Button onClick={() => {
          createConversation();
          textareaRef.current?.focus();
        }}>
          <Plus className="w-4 h-4" />
          Start New Chat
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Messages */}
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto"
      >
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-6">
            <Sparkles className="w-8 h-8 text-indigo-400/50 mb-4" />
            <p className="text-white/30 text-sm">
              Start the conversation. I&apos;m ready.
            </p>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto py-6">
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Scroll to bottom indicator */}
      {showScrollBtn && (
        <div className="absolute bottom-32 left-1/2 -translate-x-1/2">
          <Button
            variant="secondary"
            size="sm"
            onClick={scrollToBottom}
            className="rounded-full shadow-lg"
          >
            <ArrowDown className="w-3 h-3" />
          </Button>
        </div>
      )}

      {/* Input area */}
      <div className="border-t border-white/[0.06] p-4 bg-[#0c0c14]/80 backdrop-blur-xl">
        <form
          onSubmit={handleSubmit}
          className="max-w-3xl mx-auto flex items-end gap-3"
        >
          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Message NEXUS..."
              rows={1}
              disabled={isStreaming}
              className="w-full rounded-2xl border border-white/[0.08] bg-white/[0.04] px-4 py-3 pr-12 text-sm text-white placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/30 resize-none transition-all disabled:opacity-50"
            />
          </div>

          {isStreaming ? (
            <Button
              type="button"
              variant="danger"
              size="icon"
              onClick={stopStreaming}
              className="rounded-xl shrink-0"
            >
              <Square className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              type="submit"
              size="icon"
              disabled={!input.trim()}
              className="rounded-xl shrink-0"
            >
              <Send className="w-4 h-4" />
            </Button>
          )}
        </form>

        <p className="text-center text-[10px] text-white/15 mt-2 max-w-3xl mx-auto">
          NEXUS uses Claude for reasoning. Responses may not always be accurate.
        </p>
      </div>
    </div>
  );
}
