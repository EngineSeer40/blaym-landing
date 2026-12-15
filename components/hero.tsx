import Link from "next/link";
import { Icon } from "@iconify/react";
import { Install } from "@/components/install";
import { NotebookMock } from "@/components/notebook-mock";

const repo = "https://github.com/EngineSeer40/blaym-notebook/tree/master/jupyter";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
      <div className="container grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
        <div className="flex flex-col items-start gap-6">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="rounded-none border px-3 py-1 text-muted-foreground">Apache 2.0</span>
            <span className="rounded-none border px-3 py-1 text-muted-foreground">Jupyter</span>

            <span className="rounded-none border px-3 py-1 text-muted-foreground">VS Code Soon</span>
          </div>
          <h1 className="font-heading text-4xl font-bold leading-tight text-balance sm:text-5xl">
            <span className="text-primary">Lineage</span> and <span className="text-primary">Prompt management</span> for Agentic Notebooks<span className="ml-1 inline-block h-[0.9em] w-[0.5em] translate-y-[0.1em] animate-pulse bg-primary" aria-hidden="true" />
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
                <span className="rounded-none border px-2 py-0.5 font-mono text-[10px] text-muted-foreground">Linux x86_64</span>
              </span>
            }
          />
          <div className="flex flex-wrap gap-5 text-sm">
            <Link href="/docs" className="flex items-center gap-1.5 text-foreground hover:text-primary"><Icon icon="lucide:book-open" className="size-4" />Documentation</Link>
            <a href={repo} className="flex items-center gap-1.5 text-foreground hover:text-primary"><Icon icon="mdi:github" className="size-4" />Github</a>
            <a href="https://www.linkedin.com/in/gary-pate/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-foreground hover:text-primary"><Icon icon="mdi:linkedin" className="size-4" />LinkedIn</a>
          </div>
        </div>
        <NotebookMock />
      </div>
    </section>
  );
}
