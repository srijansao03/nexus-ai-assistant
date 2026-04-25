"use client";

import { useCallback, useRef } from "react";
import { useChatStore } from "@/stores/chat-store";
import type { Message } from "@/types/ai";
import { v4 as uuid } from "uuid";

export function useAIChat() {
  const {
    activeConversationId,
    createConversation,
    addMessage,
    updateLastAssistantMessage,
    isStreaming,
    setStreaming,
    getActiveConversation,
  } = useChatStore();

  const abortRef = useRef<AbortController | null>(null);

  const sendMessage = useCallback(
    async (content: string) => {
      if (isStreaming || !content.trim()) return;

      // Ensure we have a conversation
      let convId = activeConversationId;
      if (!convId) {
        convId = createConversation();
      }

      // Add user message
      const userMessage: Message = {
        id: uuid(),
        role: "user",
        content: content.trim(),
        timestamp: Date.now(),
      };
      addMessage(convId, userMessage);

      // Add empty assistant message (will be streamed into)
      const assistantMessage: Message = {
        id: uuid(),
        role: "assistant",
        content: "",
        timestamp: Date.now(),
      };
      addMessage(convId, assistantMessage);

      setStreaming(true);
      abortRef.current = new AbortController();

      try {
        // Get all messages for context
        const conversation = getActiveConversation();
        const allMessages = conversation?.messages || [userMessage];

        const response = await fetch("/api/ai/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: allMessages.filter((m) => m.content), // skip the empty assistant msg
          }),
          signal: abortRef.current.signal,
        });

        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          throw new Error(errData.error || `HTTP ${response.status}`);
        }

        // Read SSE stream
        const reader = response.body?.getReader();
        if (!reader) throw new Error("No response body");

        const decoder = new TextDecoder();
        let accumulated = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n");

          for (const line of lines) {
            if (!line.startsWith("data: ")) continue;
            const data = line.slice(6);

            try {
              const parsed = JSON.parse(data);

              if (parsed.type === "text" && parsed.content) {
                accumulated += parsed.content;
                updateLastAssistantMessage(convId!, accumulated);
              } else if (parsed.type === "error") {
                accumulated += `\n\n⚠️ Error: ${parsed.content}`;
                updateLastAssistantMessage(convId!, accumulated);
              } else if (parsed.type === "done") {
                break;
              }
            } catch {
              // Skip malformed JSON
            }
          }
        }
      } catch (error: any) {
        if (error.name === "AbortError") return;
        updateLastAssistantMessage(
          convId!,
          `⚠️ Failed to get response: ${error.message}`
        );
      } finally {
        setStreaming(false);
        abortRef.current = null;
      }
    },
    [
      activeConversationId,
      isStreaming,
      createConversation,
      addMessage,
      updateLastAssistantMessage,
      setStreaming,
      getActiveConversation,
    ]
  );

  const stopStreaming = useCallback(() => {
    abortRef.current?.abort();
    setStreaming(false);
  }, [setStreaming]);

  return { sendMessage, stopStreaming, isStreaming };
}
