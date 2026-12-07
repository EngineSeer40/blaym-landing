import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { Install } from "@/components/install";
import historyTree from "@/public/images/history-tree.png";
import historyChanges from "@/public/images/history-changes.png";

const repo = "https://github.com/EngineSeer40/blaym-notebook/tree/master/jupyter";

/** Panels cropped from the history view renders in blaym-notebook (scripts/docs-renders/out). */
const panels = [
  {
    icon: "lucide:git-branch",
    label: "tree",
    src: historyTree, // 05-past-moment-good
    className: "w-[182px] sm:w-[225px]",
    offset: "sm:mb-24",
    alt: "Blaym history tree: a main branch and two side branches, with runs, tables, charts, a failed run and kernel restarts as points along each branch",
  },
  {
    icon: "lucide:file-diff",
    label: "changes",
    src: historyChanges, // 06-changes-config-edit
    className: "w-[215px] sm:w-[266px]",
    offset: "sm:mt-24 sm:translate-y-12",
    alt: "Blaym changes list: timestamped runs, a restart and an expanded cell edit showing removed and added lines of a feature config",
  },
];

function HistoryPanels() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-4 lg:justify-end">
      {panels.map((p) => (
        <figure key={p.label} className={`${p.offset} overflow-hidden rounded-xl border bg-[#202528] shadow-2xl shadow-primary/5`}>
          <div className="flex items-center gap-2 border-b px-4 py-2.5 font-mono text-xs text-muted-foreground">
            <Icon icon={p.icon} className="size-4" />
            blaym_demo.ipynb · {p.label}
          </div>
          <Image src={p.src} alt={p.alt} priority className={`h-auto ${p.className}`} />
        </figure>
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
      <div className="container grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
        <div className="flex flex-col items-start gap-6">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="rounded-full border px-3 py-1 text-muted-foreground">Apache 2.0</span>
            <span className="rounded-full border px-3 py-1 text-muted-foreground">Jupyter</span>

            <span className="rounded-full border border-purple/40 bg-purple/10 px-3 py-1 text-purple">VS Code Soon</span>
            <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-primary">Alpha Release</span>
          </div>
          <h1 className="font-heading text-4xl font-bold leading-tight text-balance sm:text-5xl">
            Version history and lineage for <span className="text-primary">agentic notebooks</span>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            Blaym records every change to a notebook, whether you or an AI made it, along with each run’s output and the conversation behind it. Look back at any moment, branch from it, and keep going. Everything stays on your machine.
          </p>
          <Install />
          <Install
            extra="go-kernel"
            label={
              <span className="flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-1 font-mono text-xs uppercase tracking-wide text-amber-400">
                  <Icon icon="lucide:triangle-alert" className="size-3.5" />
                  Experimental
                </span>
                Go kernel
                <span className="rounded-full border border-purple/40 bg-purple/10 px-2 py-0.5 font-mono text-[10px] text-purple">Linux x86_64</span>
              </span>
            }
            note="Records every kernel message with its exact cell, for any kernel you pick. On other systems the standard install is used."
          />
          <div className="flex flex-wrap gap-5 text-sm">
            <Link href="/docs" className="flex items-center gap-1.5 text-foreground hover:text-primary"><Icon icon="lucide:book-open" className="size-4" />Documentation</Link>
            <a href={repo} className="flex items-center gap-1.5 text-foreground hover:text-primary"><Icon icon="mdi:github" className="size-4" />Source on GitHub</a>
          </div>
        </div>
        <HistoryPanels />
      </div>
    </section>
  );
}
