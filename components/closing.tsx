import Link from "next/link";
import { Icon } from "@iconify/react";
import { Install } from "@/components/install";

export function Closing() {
  return (
    <section className="border-t border-dashed py-24 sm:py-32">
      <div className="container flex flex-col items-center text-center">
        <h2 className="font-heading text-2xl font-bold text-balance sm:text-3xl">try it on your next notebook</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">Install into the Python environment where Jupyter runs, then switch recording on from the notebook toolbar.</p>
        <div className="mt-8 flex w-full justify-center">
          <Install
            note={
              <>
                On Linux x86_64 there is also an experimental Go kernel recorder.{" "}
                <Link href="/docs/how-to/go-kernel-recorder" className="underline hover:text-primary">Learn more</Link>
              </>
            }
          />
        </div>
        <Link href="/docs/how-to/get-started" className="mt-6 text-sm text-foreground hover:text-primary">Read the get started guide →</Link>
        <p className="mt-10 text-sm text-muted-foreground">
          If Blaym is useful to you, a{" "}
          <a href="https://github.com/EngineSeer40/blaym-notebook" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-foreground underline underline-offset-4 hover:text-primary">
            <Icon icon="lucide:star" className="size-3.5" />
            star on GitHub
          </a>{" "}
          helps others find it.
        </p>
      </div>
    </section>
  );
}
