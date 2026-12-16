"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";

/** A scaled mockup of the Blaym Jupyter history panel (tree / changes / prompts). Colours follow the viewer's dark tokens in blaym-notebook (core/ts/src/viewer/tokens.ts). */

type Kind = "run" | "chart" | "table" | "restart" | "fail" | "edit" | "prompt";

const KIND: Record<Kind, { color: string; icon: string; name: string }> = {
  run: { color: "#5b9bff", icon: "lucide:play", name: "Run finished" },
  chart: { color: "#ffa51f", icon: "lucide:chart-column", name: "Chart" },
  table: { color: "#2fd0bd", icon: "lucide:table-2", name: "Table" },
  restart: { color: "#d19a66", icon: "lucide:rotate-cw", name: "Kernel restarted" },
  fail: { color: "#f0647f", icon: "lucide:x", name: "Run failed" },
  edit: { color: "#4cc380", icon: "lucide:pencil", name: "Code edit" },
  prompt: { color: "#4cc380", icon: "lucide:message-circle", name: "Chat prompt" },
};

function Marker({ kind, size = 24 }: { kind: Kind; size?: number }) {
  const k = KIND[kind];
  return (
    <span className="flex items-center justify-center text-black" style={{ width: size, height: size, background: k.color }}>
      <Icon icon={k.icon} style={{ width: size * 0.62, height: size * 0.62 }} />
    </span>
  );
}

/* ---------- tree ---------- */

const ROW = 40;
const LANE_X = [26, 88];
const LABEL_X = 124;
const round: Kind[] = ["chart", "restart", "edit"];
// Top to bottom. `label` is drawn for every node that has `show`, and for the selected one.
const nodes: { lane: 0 | 1; kind: Kind; label: string; extra?: string; show?: boolean }[] = [
  { lane: 1, kind: "restart", label: "Kernel restarted", extra: "+4", show: true },
  { lane: 1, kind: "chart", label: "Chart · cell 7 · svd…" },
  { lane: 1, kind: "chart", label: "Chart · cell 7 · svd…", show: true, extra: "+2" },
  { lane: 1, kind: "table", label: "Table · cell 5 · vec…", show: true, extra: "+1" },
  { lane: 1, kind: "table", label: "Table · cell 5 · vec…" },
  { lane: 1, kind: "run", label: "Run finished · cell 7" },
  { lane: 1, kind: "fail", label: "Run failed · cell 7 · svd…", show: true },
  { lane: 1, kind: "edit", label: "Code edit · cell 7" },
  { lane: 1, kind: "restart", label: "Kernel restarted", extra: "+3", show: true },
  { lane: 0, kind: "chart", label: "Chart · cell 7" },
  { lane: 0, kind: "table", label: "Table · cell 5 · vec…", show: true, extra: "+1" },
  { lane: 0, kind: "table", label: "Table · cell 5" },
  { lane: 0, kind: "run", label: "Run finished · cell 7" },
  { lane: 0, kind: "restart", label: "Kernel restarted", extra: "+3", show: true },
  { lane: 0, kind: "chart", label: "Chart · cell 7 · svd…", extra: "+1", show: true },
];
const LANE_COLOR = ["#6aa9cc", "#666666"];

function TreeMarker({ kind, on }: { kind: Kind; on: boolean }) {
  const k = KIND[kind];
  return (
    <span
      className="flex size-[26px] items-center justify-center text-[#141414]"
      style={{ background: k.color, borderRadius: round.includes(kind) ? "50%" : 6, boxShadow: on ? "0 0 0 2px #1f1f1f, 0 0 0 4px #e8eef2" : "0 0 0 2px #1f1f1f" }}
    >
      <Icon icon={k.icon} className="size-[17px]" />
    </span>
  );
}

function Tree() {
  const [sel, setSel] = useState(6);
  const n = nodes.length;
  const y = (r: number) => r * ROW + 28;
  const h = y(n - 1) + 36;
  const joinRow = n - 2; // the side lane leaves the main lane just above the root node
  return (
    <div className="relative" style={{ height: h }}>
      <svg className="absolute inset-0" width="100%" height={h} aria-hidden="true">
        <path d={`M ${LANE_X[1]} 0 L ${LANE_X[1]} ${y(joinRow - 2)} Q ${LANE_X[1]} ${y(joinRow)} ${LANE_X[0] + 24} ${y(joinRow) + 10} L ${LANE_X[0]} ${y(n - 1)}`} fill="none" stroke={LANE_COLOR[1]} strokeWidth="6" strokeLinecap="round" />
        <line x1={LANE_X[0]} y1={0} x2={LANE_X[0]} y2={y(n - 1)} stroke={LANE_COLOR[0]} strokeWidth="6" />
      </svg>
      {nodes.map((nd, i) => {
        const on = sel === i;
        const cx = LANE_X[nd.lane];
        const k = KIND[nd.kind];
        return (
          <button key={i} type="button" onClick={() => setSel(i)} aria-label={nd.label} aria-pressed={on} className="absolute left-0 w-full text-left" style={{ top: y(i) - 18, height: 36 }}>
            <span className="absolute" style={{ left: cx - 13, top: 5 }}><TreeMarker kind={nd.kind} on={on} /></span>
            {(nd.show || on) && (
              <span className={`absolute flex items-center gap-2 whitespace-nowrap font-mono text-[12px] ${on ? "text-[#6aa9cc]" : "text-[#b8b8b8]"}`} style={{ left: LABEL_X, top: 9 }}>
                <span className="flex size-[16px] items-center justify-center text-[#141414]" style={{ background: k.color, borderRadius: round.includes(nd.kind) ? "50%" : 4 }}>
                  <Icon icon={k.icon} className="size-[11px]" />
                </span>
                {nd.label}
                {nd.extra && <span className="text-[10px] text-[#808080]">{nd.extra}</span>}
              </span>
            )}
          </button>
        );
      })}
      <span className="pointer-events-none absolute inset-x-0 h-px bg-[#f0647f]/70" style={{ top: y(n - 1) }} />
    </div>
  );
}

/* ---------- changes ---------- */

type Row = { t: string; kind: "Run" | "Edit" | "Restart" | "Gap"; cell?: string; note?: string };
const rows: Row[] = [
  { t: "16:02", kind: "Gap" },
  { t: "16:02", kind: "Restart" },
  { t: "15:58", kind: "Run", cell: "cell 7", note: "ok" },
  { t: "15:58", kind: "Run", cell: "cell 6", note: "ok" },
  { t: "15:58", kind: "Edit", cell: "cell 4", note: "+3 −3" },
  { t: "15:58", kind: "Run", cell: "cell 7", note: "output changed" },
  { t: "15:58", kind: "Run", cell: "cell 5", note: "ok" },
  { t: "15:57", kind: "Run", cell: "cell 4", note: "ok" },
  { t: "15:57", kind: "Run", cell: "cell 3", note: "ok" },
];
const diff: [" " | "-" | "+", string][] = [
  [" ", "# --- FEATURE CONFIG ---"],
  ["-", "NGRAM_RANGE = (1, 3)"],
  ["-", "SUNBURST_FEATURES = 20"],
  ["+", "NGRAM_RANGE = (5, 6)"],
  ["+", "SUNBURST_FEATURES = 2"],
  [" ", "SVD_FEATURES = ("],
  ["-", "    500"],
  ["+", "    2"],
];
const FILTERS = ["all", "Run", "Edit", "Restart"] as const;

function Changes() {
  const [open, setOpen] = useState<number | null>(4);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");
  return (
    <div className="font-mono text-xs">
      <div className="flex gap-2 border-b px-3 py-2">
        {FILTERS.map((f) => (
          <button key={f} type="button" onClick={() => setFilter(f)} className={`border px-2 py-0.5 ${filter === f ? "border-primary text-primary" : "text-muted-foreground hover:text-primary"}`}>{f}</button>
        ))}
      </div>
      {rows.map((r, i) => {
        if (filter !== "all" && r.kind !== filter) return null;
        const isOpen = open === i;
        const expandable = r.kind === "Edit";
        return (
          <div key={i} className={isOpen ? "border-l-2 border-primary bg-primary/10" : "border-l-2 border-transparent"}>
            <button type="button" disabled={!expandable} onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center gap-4 px-3 py-2.5 text-left enabled:hover:bg-primary/5">
              <span className="w-12 text-muted-foreground">{expandable ? (isOpen ? "▾ " : "▸ ") : ""}{r.t}</span>
              <span className="w-14 font-bold">{r.kind}</span>
              <span className="w-14 text-muted-foreground">{r.cell}</span>
              <span className={r.kind === "Edit" ? "ml-auto text-muted-foreground" : "ml-auto text-muted-foreground"}>{r.note}</span>
            </button>
            {isOpen && (
              <div className="px-3 pb-3">
                {diff.map(([s, line], j) => (
                  <div key={j} className="whitespace-pre px-2 py-px" style={{ background: s === "-" ? "#f0647f26" : s === "+" ? "#4cc38026" : "transparent" }}>
                    <span className="mr-2" style={{ color: s === "-" ? "#f0647f" : "#4cc380" }}>{s === " " ? " " : s}</span>{line}
                  </div>
                ))}
                <p className="mt-2 px-2 text-primary underline">show in notebook</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ---------- prompts ---------- */

const prompts = [
  { time: "22:54", text: "Change the contour density plot to a regression with visible errors to the mean", counts: "2 messages · 1 change · 1 run", chat: ["user: Change the contour density plot to a regression…", "AI: Replaced the contour plot with a seaborn regplot and added a 95% band."], code: [["edit", "cell 7", "+9 −14"], ["run", "cell 7", "ok · chart"]] },
  { time: "23:02", text: "can you format cell 6 into functions that I can then call in a sequence in another cell", counts: "2 messages · 2 changes · 1 run", chat: ["user: can you format cell 6 into functions…", "AI: Split cell 6 into load(), clean() and embed(), and added cell 7 to call them."], code: [["edit", "cell 6", "+22 −18"], ["edit", "cell 7", "+4"], ["run", "cell 7", "ok"]] },
  { time: "23:03", text: "pls respond", counts: "2 messages · no changes", chat: ["user: pls respond", "AI: An error occurred while processing your message."], code: [] },
] as const;

function Prompts() {
  const [open, setOpen] = useState(0);
  return (
    <div className="font-mono text-xs">
      <div className="border-b px-3 py-2 text-muted-foreground">{prompts.length} prompts</div>
      {prompts.map((p, i) => {
        const on = open === i;
        return (
          <div key={i} className={on ? "border-l-2 border-primary bg-primary/10" : "border-l-2 border-transparent"}>
            <button type="button" onClick={() => setOpen(on ? -1 : i)} className="block w-full px-3 py-3 text-left hover:bg-primary/5">
              <span className="flex gap-3"><span className="text-muted-foreground">{on ? "▾" : "▸"} {p.time}</span><Marker kind="prompt" size={16} /></span>
              <span className="mt-1.5 block leading-relaxed text-foreground">{p.text}</span>
              <span className="mt-1 block text-muted-foreground">{p.counts}</span>
            </button>
            {on && (
              <div className="space-y-3 px-3 pb-3">
                <div>
                  <p className="mb-1 text-primary">▾ Chat</p>
                  {p.chat.map((m, j) => (
                    <p key={j} className="border-l border-border py-1 pl-2"><span className={m.startsWith("AI") ? "text-[#b86afa]" : "text-[#5b9bff]"}>{m.split(":")[0]}</span>{m.slice(m.indexOf(":"))}</p>
                  ))}
                </div>
                {p.code.length > 0 && (
                  <div>
                    <p className="mb-1 text-primary">▾ Code</p>
                    {p.code.map(([k, c, n], j) => (
                      <p key={j} className="flex gap-3 border-l border-border py-1 pl-2"><span className="w-10 font-bold">{k === "edit" ? "Edit" : "Run"}</span><span className="text-muted-foreground">{c}</span><span className="ml-auto text-muted-foreground">{n}</span></p>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ---------- shell ---------- */

const TABS = [
  { id: "tree", label: "tree", view: Tree },
  { id: "changes", label: "changes", view: Changes },
  { id: "prompts", label: "prompts", view: Prompts },
] as const;

export function NotebookMock({ version }: { version: string | null }) {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("tree");
  return (
    <div className="w-full max-w-[420px] border-[3px] bg-[#1f1f1f] shadow-[0_24px_60px_-8px_rgba(0,0,0,0.45),0_0_40px_rgba(0,0,0,0.3)] sm:ml-auto" style={{ zoom: 0.9 }}>
      <div className="flex items-center gap-2 border-b px-3 py-2 font-mono text-xs text-muted-foreground">
        <Icon icon="lucide:notebook" className="size-4" />
        blaym_demo.ipynb <span className="font-bold text-primary">main ●</span>
        <span className="ml-auto">{version ? `v${version}` : ""}</span>
      </div>
      <div role="tablist" className="flex border-b font-mono text-xs">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} type="button" onClick={() => setTab(t.id)} className={`px-4 py-2 ${tab === t.id ? "border-b-2 border-primary text-primary" : "text-muted-foreground hover:text-primary"}`}>
            {t.label}
          </button>
        ))}
      </div>
      {/* All tabs share one grid cell, so the window is as tall as the tallest tab and never scrolls. */}
      <div className="grid">
        {TABS.map((t) => (
          <div key={t.id} role="tabpanel" aria-hidden={tab !== t.id} className={`[grid-area:1/1] ${tab === t.id ? "" : "invisible"}`}>
            <t.view />
          </div>
        ))}
      </div>
    </div>
  );
}
