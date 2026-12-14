"use client";

import { useState } from "react";

export function ChatInterface() {
  const [messages, setMessages] = useState<
    { role: "user" | "assistant"; content: string }[]
  >([]);

  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { role: "user", content: input }]);
    setInput("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Response to: "${input.substring(0, 30)}${input.length > 30 ? "..." : ""}"`,
        },
      ]);
    }, 500);
  };

  return (
    <div className="max-w-[1600px] mx-auto w-full flex flex-col gap-4 p-6 bg-background min-h-screen">
      <div className="flex-1 space-y-4">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`p-4 rounded-lg max-w-[calc(100%-2rem)] ${
              msg.role === "user"
                ? "ml-auto bg-primary/10 text-primary"
                : "mr-auto bg-secondary/10 text-secondary"
            }`}
          >
            <p className="whitespace-pre-wrap">{msg.content}</p>
          </div>
        ))}
        {messages.length === 0 && (
          <p className="text-muted-foreground text-sm">
            Start a conversation above
          </p>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="flex gap-4"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type a message..."
          className="flex-1 rounded-lg border bg-muted px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <button
          type="submit"
          className="rounded-lg bg-primary px-5 py-3 text-white hover:bg-primary/90 transition-colors"
        >
          Send
        </button>
      </form>
    </div>
  );
}
