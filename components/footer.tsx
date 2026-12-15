import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";

const repo = "https://github.com/EngineSeer40/blaym-notebook/tree/master/jupyter";

export function Footer() {
  return (
    <footer className="border-t py-12">
      <div className="container flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
        <Link href="/" className="flex items-center gap-2 font-heading text-lg font-bold">
          <Image src="/images/blaym_logo_dark.svg" alt="" width={32} height={32} className="size-8" />
          Blaym
        </Link>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          <Link href="/docs" className="text-muted-foreground hover:text-primary">Docs</Link>
          <a href={repo} className="flex items-center gap-1.5 text-muted-foreground hover:text-primary">
            <Icon icon="mdi:github" className="size-4" />Source
          </a>
          <a href="https://www.linkedin.com/in/gary-pate/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-muted-foreground hover:text-primary">
            <Icon icon="mdi:linkedin" className="size-4" />LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}
