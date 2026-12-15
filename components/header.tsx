import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";

const repo = "https://github.com/EngineSeer40/blaym-notebook/tree/master/jupyter";

/** Page sections in on-page order, plus docs. */
const navLinks = [
  { href: "/#how-it-works", label: "What it does" },
  { href: "/#demo", label: "Demo" },
  { href: "/#features", label: "Features" },
  { href: "/#compare", label: "Compared" },
  { href: "/docs", label: "Docs" },
];

export function Header() {
  return (
    <header className="border-b bg-background/90 py-6 backdrop-blur">
      <div className="container flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2" aria-label="Blaym home">
          <Image src="/images/blaym_logo_dark.svg" alt="" width={32} height={32} className="size-8" />
          <span className="font-heading text-xl font-bold">Blaym</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex" aria-label="Main navigation">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-primary">{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <a href={repo} aria-label="Blaym on GitHub" className="text-primary hover:text-foreground"><Icon icon="mdi:github" className="size-6" /></a>
          <a href="https://www.linkedin.com/in/gary-pate/" target="_blank" rel="noopener noreferrer" aria-label="Gary Pate on LinkedIn" className="text-primary hover:text-foreground"><Icon icon="mdi:linkedin" className="size-6" /></a>
        </div>
      </div>
    </header>
  );
}
