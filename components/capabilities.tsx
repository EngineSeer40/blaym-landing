import { Icon } from "@iconify/react";

const features = [
  { icon: "lucide:ghost", title: "Ghost view", body: "Move the time slider and see the whole notebook as it was: code, outputs and chat. It is read-only, with changes against now highlighted." },
  { icon: "lucide:git-branch", title: "Branch tree", body: "History is a git-like tree. Continue from any moment and the notebook switches in place; the latest state of every branch is kept." },
  { icon: "lucide:search", title: "Search everything", body: "Find past code, outputs and conversation. “Where did I plot the residuals?”" },
  { icon: "lucide:user-round-cog", title: "Who to Blaym", body: "Every change is marked as yours, the AI’s, or made outside Jupyter, and says how sure Blaym is: known, a guess, or unknown." },
  { icon: "lucide:shield-check", title: "Secrets hidden", body: "Likely API keys, tokens and connection strings are masked before anything is stored, in code, outputs and chat." },
  { icon: "lucide:hard-drive", title: "Local by default", body: "History lives in SQLite on your machine. No account, no sync, and nothing to install beyond the package." },
];

export function Capabilities() {
  return (
    <section id="features" className="border-t py-20 sm:py-24">
      <div className="container">
        <p className="font-mono text-xs text-primary">## features</p>
        <h2 className="mt-3 max-w-3xl font-heading text-3xl font-bold text-balance sm:text-4xl">Review, search and branch your notebook’s history</h2>
        <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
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
