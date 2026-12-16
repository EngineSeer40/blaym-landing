import { Icon } from "@iconify/react";

const contrast = [
  { icon: "mdi:git", name: "Git", body: "records the commits you make", accent: false },
  { icon: "lucide:history", name: "Blaym", body: "records the work between them", accent: true },
];

const questions = [
  "Which prompt changed this cell?",
  "What did this chart look like before the re-run?",
  "Can I get back to the version that worked?",
];

export function Features1() {
  return (
    <section id="how-it-works" className="border-t border-dashed py-24 sm:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-2xl font-bold sm:text-3xl">why blaym</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Turn it on and everything is stored. View it, search it, branch off when you need it.
          </p>
        </div>

        <ul className="mx-auto mt-10 grid max-w-4xl gap-3 font-mono text-sm sm:grid-cols-3">
          {questions.map((q) => (
            <li key={q} className="border bg-card px-4 py-3 text-foreground/90">
              <span className="mr-2 text-primary">?</span>
              {q}
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-6 grid max-w-4xl gap-4 sm:grid-cols-2">
          {contrast.map((c) => (
            <div key={c.name} className={`flex items-center gap-3 border px-5 py-4 ${c.accent ? "border-primary/40 bg-primary/5" : "bg-card"}`}>
              <Icon icon={c.icon} className={`size-5 shrink-0 ${c.accent ? "text-primary" : "text-muted-foreground"}`} />
              <p className="text-sm text-muted-foreground">
                <span className={`font-heading font-semibold ${c.accent ? "text-primary" : "text-foreground"}`}>{c.name}</span> {c.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
