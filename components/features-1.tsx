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
    sub: "Every cell edit is captured and shown as a diff. Prompts and AI code are captured with Jupyter AI.",
  },
];

export function Features1() {
  return (
    <section id="how-it-works" className="border-t border-dashed py-20 sm:py-24">
      <div className="container">
        <div className="mx-auto mb-12 text-center">
          <h2 className="font-heading text-2xl font-bold sm:whitespace-nowrap sm:text-3xl">What does it do?</h2>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {pillars.map((p) => (
            <article key={p.id} className="flex flex-col rounded-xl border bg-card p-6">
              <div className="-mx-6 -mt-6 flex items-center justify-between border-b px-4 py-2">
                <span className="font-mono text-xs text-muted-foreground">In [{p.id}]:</span>
                <Icon icon={p.icon} className="size-4 text-primary" />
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
