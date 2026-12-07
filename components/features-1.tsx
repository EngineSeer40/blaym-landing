import { Icon } from "@iconify/react";

const pillars = [
  {
    id: "01",
    icon: "lucide:git-branch",
    title: "Explore without losing focus",
    sub: "Branch into a sub thread to explore an idea. Return back at any point to continue where you left off.",
  },
  {
    id: "02",
    icon: "lucide:chart-line",
    title: "Run output is preserved over time",
    sub: "Check back on what the code produced 6 minutes ago or 6 months ago.",
  },
  {
    id: "03",
    icon: "lucide:users",
    title: "Code evolution from agents and humans",
    sub: "Every cell edit is captured and shown as a diff. Prompt and AI code capture with Jupyter AI is coming in v0.1.0.",
  },
];

export function Features1() {
  return (
    <section id="how-it-works" className="border-t py-20 sm:py-24">
      <div className="container">
        <div className="mb-12 max-w-3xl">
          <p className="font-mono text-xs text-primary">## what it does</p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-balance sm:text-4xl">Data science and ML are iterative. Blaym keeps the record.</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Built for data scientists, ML and data engineers, and analysts who work in Jupyter.
          </p>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {pillars.map((p) => (
            <article key={p.id} className="flex flex-col rounded-xl border bg-card p-6">
              <div className="flex items-center justify-between">
                <Icon icon={p.icon} className="size-5 text-primary" />
                <span className="font-mono text-xs text-muted-foreground">In [{p.id}]:</span>
              </div>
              <h3 className="mt-5 font-heading text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 font-medium leading-relaxed text-foreground/90">{p.sub}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
