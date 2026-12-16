import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { getLatestVersion } from "@/lib/pypi";

const repo = "https://github.com/EngineSeer40/blaym-notebook/tree/master/jupyter";

/** Page sections in on-page order, plus docs. */
const navLinks = [
  { href: "/#how-it-works", label: "why blaym" },
  { href: "/#features", label: "features" },
  { href: "/docs", label: "docs" },
];

export async function Header() {
  const version = await getLatestVersion();
  return (
    <header className="sticky top-0 z-50 border-b bg-background/90 py-6 backdrop-blur">
      <div className="container flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2" aria-label="Blaym home">
          <Image src="/images/blaym_logo_dark.svg" alt="" width={40} height={40} className="size-10" />
          <span className="font-heading text-xl font-bold">Blaym</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex" aria-label="Main navigation">
          {navLinks.map((l) => (
            l.href.startsWith("/#")
              ? <a key={l.href} href={l.href} className="hover:text-primary">{l.label}</a>
              : <Link key={l.href} href={l.href} className="hover:text-primary">{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          {version && <span className="border px-1.5 py-0.5 font-mono text-xs text-muted-foreground">v{version}</span>}
          <a href={repo} aria-label="Blaym on GitHub" className="text-primary hover:text-foreground"><Icon icon="mdi:github" className="size-6" /></a>
          <a href="https://www.linkedin.com/in/gary-pate/" target="_blank" rel="noopener noreferrer" aria-label="Gary Pate on LinkedIn" className="text-primary hover:text-foreground"><Icon icon="mdi:linkedin" className="size-6" /></a>
        </div>
      </div>
    </header>
  );
}
