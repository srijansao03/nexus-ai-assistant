import { NextRequest } from "next/server";
import { getAnthropicClient, DEFAULT_MODEL, MAX_TOKENS } from "@/lib/ai/client";
import { NEXUS_SYSTEM_PROMPT } from "@/lib/ai/prompts/system";

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return Response.json({ error: "Messages are required" }, { status: 400 });
    }

    const client = getAnthropicClient();

    // Convert our message format to Anthropic's format
    const anthropicMessages = messages
      .filter((m: any) => m.role !== "system")
      .map((m: any) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      }));

    // Create streaming response
    const stream = await client.messages.stream({
      model: DEFAULT_MODEL,
      max_tokens: MAX_TOKENS,
      system: NEXUS_SYSTEM_PROMPT,
      messages: anthropicMessages,
    });

    // Create a ReadableStream for SSE
    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const event of stream) {
            if (
              event.type === "content_block_delta" &&
              event.delta.type === "text_delta"
            ) {
              const data = JSON.stringify({
                type: "text",
                content: event.delta.text,
              });
              controller.enqueue(encoder.encode(`data: ${data}\n\n`));
            }
          }

          // Send done signal
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ type: "done" })}\n\n`)
          );
          controller.close();
        } catch (error: any) {
          const errorData = JSON.stringify({
            type: "error",
            content: error.message || "Stream error",
          });
          controller.enqueue(encoder.encode(`data: ${errorData}\n\n`));
          controller.close();
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error: any) {
    console.error("[AI Chat Error]", error);
    return Response.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
