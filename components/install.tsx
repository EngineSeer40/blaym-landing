"use client";

import { useState, type ReactNode } from "react";
import { Icon } from "@iconify/react";

export function Install({ extra, label, note }: { extra?: string; label?: ReactNode; note?: ReactNode }) {
  // Quote the package when it has extras, so shells like zsh don't glob the brackets
  const pkg = extra ? `"blaym_jupyter[${extra}]"` : "blaym_jupyter";
  const commands = { uv: `uv pip install ${pkg}`, pip: `pip install ${pkg}` };
  const [tool, setTool] = useState<keyof typeof commands>("uv");
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(commands[tool]);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="w-full max-w-md">
      {label && <p className="mb-2 text-sm font-medium text-foreground">{label}</p>}
      <div className="overflow-hidden rounded-lg border bg-card">
        <div className="flex border-b font-mono text-xs">
          {(Object.keys(commands) as (keyof typeof commands)[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setTool(key)}
              className={`px-4 py-2 ${tool === key ? "border-b-2 border-primary text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {key}
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between gap-3 px-4 py-3 font-mono text-sm">
          <code><span className="select-none text-muted-foreground">$ </span>{commands[tool]}</code>
          <button type="button" onClick={copy} aria-label="Copy install command" className="text-muted-foreground hover:text-foreground">
            <Icon icon={copied ? "lucide:check" : "lucide:copy"} className="size-4" />
          </button>
        </div>
      </div>
      {note && <p className="mt-2 text-xs text-muted-foreground">{note}</p>}
    </div>
  );
}
