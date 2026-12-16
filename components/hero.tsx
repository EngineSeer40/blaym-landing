import { Icon } from "@iconify/react";
import { Install } from "@/components/install";
import { NotebookMock } from "@/components/notebook-mock";
import { getLatestVersion } from "@/lib/pypi";

export async function Hero() {
  const version = await getLatestVersion();
  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
      <div className="container grid items-center gap-12 lg:max-w-5xl lg:grid-cols-[1fr_1fr]">
        <div className="flex flex-col items-start gap-6">
          <p className="font-mono text-[0.9rem] text-muted-foreground">Apache 2.0 · Jupyter · VS Code soon</p>
          <h1 className="font-heading text-3xl font-medium leading-snug text-balance sm:text-4xl sm:leading-snug">
            <span className="text-primary">lineage</span> and <span className="text-primary">prompt management</span> for agentic notebooks<span className="ml-1 inline-block h-[0.9em] w-[0.5em] translate-y-[0.1em] animate-pulse bg-primary" aria-hidden="true" />
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            Blaym records every change to a notebook, whether you or an AI made it, along with each run’s output and the conversation behind it. Look back at any moment, branch from it, and keep going. Everything stays on your machine.
          </p>
          <Install />
          <a href="https://github.com/EngineSeer40/blaym-notebook" target="_blank" rel="noopener noreferrer" className="-mt-2 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary">
            <Icon icon="lucide:star" className="size-4" />
            Star on GitHub
          </a>
        </div>
        <NotebookMock version={version} />
      </div>
    </section>
  );
}
