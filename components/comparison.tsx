import { Icon } from "@iconify/react";

const others = [
  { icon: "mdi:git", name: "Git and nbdime", body: "Keeps the milestones you commit and shows how the notebook file differs between them. The work between commits is not recorded." },
  { icon: "lucide:save", name: "Jupyter checkpoints", body: "One checkpoint per notebook, replaced when you create the next. There is no timeline to go back through." },
];

export function Comparison() {
  return (
    <section id="compare" className="border-t py-20 sm:py-24">
      <div className="container">
        <p className="font-mono text-xs text-primary">## compared</p>
        <h2 className="mt-3 max-w-3xl font-heading text-3xl font-bold text-balance sm:text-4xl">How is it different to other tools</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">Blaym operates independently as the realtime lineage layer alongside your notebook environment</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {others.map((o) => (
            <div key={o.name} className="rounded-xl border bg-card p-6">
              <div className="flex items-center gap-2 text-muted-foreground"><Icon icon={o.icon} className="size-5" /><h3 className="font-heading font-semibold text-foreground">{o.name}</h3></div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{o.body}</p>
            </div>
          ))}
        </div>
        {/* <div className="mt-5 rounded-xl border border-primary/40 bg-primary/5 p-6">
          <h3 className="font-heading font-semibold text-primary">Blaym</h3>
          <p className="mt-3 text-sm leading-relaxed text-foreground/90">Records edits, runs, outputs and the AI conversation together, as they happen. Look back at any moment, compare it with now, and branch from it.</p>
        </div> */}
      </div>
    </section>
  );
}
