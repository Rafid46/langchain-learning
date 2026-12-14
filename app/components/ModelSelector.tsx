"use client";

import { useState } from "react";
import { ChevronDown, Cpu, Sparkles, Zap } from "lucide-react";

export interface ModelOption {
  id: string;
  name: string;
  description: string;
  badge: string;
  icon: typeof Sparkles;
}

const MODELS: ModelOption[] = [
  {
    id: "langchain-agent",
    name: "LangChain Agent",
    description: "ReAct Agent with search & code execution",
    badge: "Recommended",
    icon: Sparkles,
  },
  {
    id: "claude-3-5-sonnet",
    name: "Claude 3.5 Sonnet",
    description: "Most capable for coding & reasoning",
    badge: "Fast",
    icon: Zap,
  },
  {
    id: "gpt-4o",
    name: "GPT-4o",
    description: "Multimodal flagship model",
    badge: "Smart",
    icon: Cpu,
  },
];

interface Props {
  selectedModel: string;
  onSelectModel: (id: string) => void;
}

export function ModelSelector({ selectedModel, onSelectModel }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const currentModel = MODELS.find((m) => m.id === selectedModel) || MODELS[0];
  const Icon = currentModel.icon;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border/60 bg-muted/30 hover:bg-muted/70 transition-colors text-sm font-medium"
      >
        <Icon className="w-4 h-4 text-primary" />
        <span>{currentModel.name}</span>
        <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-primary/10 text-primary font-semibold">
          {currentModel.badge}
        </span>
        <ChevronDown className="w-3.5 h-3.5 text-muted-foreground ml-1" />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full left-0 mt-2 w-72 p-1.5 rounded-xl border border-border bg-popover/95 backdrop-blur-md shadow-xl z-50 space-y-1">
            {MODELS.map((model) => {
              const MIcon = model.icon;
              const isSelected = model.id === selectedModel;
              return (
                <button
                  key={model.id}
                  onClick={() => {
                    onSelectModel(model.id);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left p-2.5 rounded-lg transition-all flex items-start gap-3 ${
                    isSelected
                      ? "bg-accent text-accent-foreground font-medium"
                      : "hover:bg-muted/50"
                  }`}
                >
                  <MIcon className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">{model.name}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-primary/10 text-primary font-medium">
                        {model.badge}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground truncate mt-0.5">
                      {model.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}