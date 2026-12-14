"use client";

import { Code2, Database, Terminal, Workflow } from "lucide-react";

interface Props {
  onSelect: (prompt: string) => void;
}

const SUGGESTIONS = [
  {
    icon: Workflow,
    title: "Build LangChain Agent",
    description: "Create a ReAct agent with WebSearch and Python execution tools.",
    prompt: "Show me how to create a LangChain ReAct agent with custom tool bindings in TypeScript.",
  },
  {
    icon: Database,
    title: "Vector Store Retriever",
    description: "Setup RAG pipeline with Chroma or Pinecone embeddings.",
    prompt: "Explain how to set up a RAG retriever pipeline using LangChain and vector embeddings.",
  },
  {
    icon: Code2,
    title: "LCEL Runnable Syntax",
    description: "Chain prompts, models, and output parsers declaratively.",
    prompt: "Give me an example of LCEL (LangChain Expression Language) with prompt template and output parser.",
  },
  {
    icon: Terminal,
    title: "Conversation Memory",
    description: "Maintain chat context using BufferMemory and SummaryMemory.",
    prompt: "How do I implement persistent conversation summary memory in LangChain?",
  },
];

export function PromptSuggestions({ onSelect }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-3xl mx-auto w-full my-6">
      {SUGGESTIONS.map((item, idx) => {
        const Icon = item.icon;
        return (
          <button
            key={idx}
            onClick={() => onSelect(item.prompt)}
            className="group p-4 rounded-xl border border-border/60 bg-muted/20 hover:bg-muted/60 hover:border-border transition-all text-left flex flex-col justify-between space-y-2 cursor-pointer shadow-sm hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                <Icon className="w-4 h-4 text-primary" />
                {item.title}
              </span>
            </div>
            <p className="text-xs text-muted-foreground line-clamp-2">
              {item.description}
            </p>
          </button>
        );
      })}
    </div>
  );
}