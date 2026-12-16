import { Icon } from "@iconify/react";

const features = [
  { icon: "lucide:circle-dot", title: "Records in background", body: "Edits, runs, errors, sessions and charts are captured as they happen, not at save or commit. With Jupyter AI, code edits are linked to the prompt chain that made them." },
  { icon: "lucide:ghost", title: "Ghost view", body: "Preview notebook states, from any moment in history or from across feature branches. Look around without your open notebook changing, and only switch when you are sure." },
  { icon: "lucide:search", title: "Three ways to navigate", body: "Move through history in an event tree, through diff changes, or by AI prompt and code evolution. All code and outputs are searchable through time." },
  { icon: "lucide:hard-drive", title: "Local by default", body: "History lives in SQLite on your machine. Secrets redacted. No account, no sync, and nothing to install beyond the package." },
];

export function Capabilities() {
  return (
    <section id="features" className="border-t border-dashed py-24 sm:py-32">
      <div className="container">
        <h2 className="mx-auto max-w-3xl text-center font-heading text-2xl font-bold text-balance sm:text-3xl">features</h2>
        <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title}>
              <Icon icon={f.icon} className="size-5 text-primary" />
              <h3 className="mt-3 font-heading text-lg font-semibold">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
