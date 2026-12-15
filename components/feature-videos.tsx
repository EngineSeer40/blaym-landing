"use client";

import { useEffect, useRef } from "react";

const items = {
  history: { src: "/videos/vid010_history.mp4", title: "History", body: "View the history of a notebook’s code evolution and the outputs generated over time. Filter by date and event type as well as keyword search." },
  prompts: { src: "/videos/vid010_prompts.mp4", title: "Prompts", body: "Capture AI code generation as it occurs, linked to the prompts that generated it, along with the diffs and output that it produces." },
  branch: { src: "/videos/vid010_branch.mp4", title: "Branch", body: "Store and switch between branches for testing features or recovering work. Not git branches, but simply branch points in the code stored locally." },
} as const;

function AutoVideo({ src, title }: { src: string; title: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return <video ref={ref} src={src} aria-label={title} muted loop playsInline preload="metadata" className="aspect-[1344/720] w-full bg-black" />;
}

export function FeatureVideo({ name }: { name: keyof typeof items }) {
  const v = items[name];
  return (
    <section id={name} className="border-t border-dashed">
      <div className="container flex min-h-[75vh] flex-col items-center justify-center py-8">
        <div className="mb-8 max-w-3xl text-center">
          <h3 className="font-heading text-2xl font-bold sm:text-3xl">{v.title}</h3>
          <p className="mt-3 text-muted-foreground">{v.body}</p>
        </div>
        <div className="w-full border bg-card sm:w-4/5">
          <div className="flex items-center justify-between border-b px-3 py-1.5 font-mono text-xs text-muted-foreground">
            <span>~/blaym_demo.ipynb · {name}</span>
            <span className="text-primary">● rec</span>
          </div>
          <AutoVideo src={v.src} title={v.title} />
        </div>
      </div>
    </section>
  );
}
