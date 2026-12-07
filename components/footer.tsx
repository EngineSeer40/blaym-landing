import Link from "next/link";
import { Icon } from "@iconify/react";

const repo = "https://github.com/EngineSeer40/blaym-notebook/tree/master/jupyter";

export function Footer() {
  return (
    <footer className="border-t py-12">
      <div className="container flex flex-col justify-between gap-8 sm:flex-row">
        <div className="max-w-xs">
          <Link href="/" className="font-heading text-lg font-bold">Blaym</Link>
          <p className="mt-2 text-sm text-muted-foreground">Version history and lineage for agentic notebooks. Open source, local first.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          <Link href="/docs" className="text-muted-foreground hover:text-foreground">Docs</Link>
          <a href={repo} className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground">
            <Icon icon="mdi:github" className="size-4" />Source
          </a>
        </nav>
      </div>
    </footer>
  );
}
