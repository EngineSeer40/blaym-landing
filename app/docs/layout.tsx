import Image from "next/image";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { RootProvider } from "fumadocs-ui/provider/next";
import type { ReactNode } from "react";
import { source } from "@/lib/source";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <RootProvider theme={{ enabled: false }}>
      <DocsLayout
        tree={source.pageTree}
        nav={{
          title: (
            <span className="flex items-center gap-2 py-4 font-heading font-bold">
              <Image src="/images/blaym_logo_dark.svg" alt="" width={24} height={24} />
              Blaym
            </span>
          ),
        }}
        links={[{ text: "GitHub", url: "https://github.com/EngineSeer40/blaym-notebook/tree/master/jupyter", external: true }]}
        themeSwitch={{ enabled: false }}
      >
        {children}
      </DocsLayout>
    </RootProvider>
  );
}
