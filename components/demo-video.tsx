import { Icon } from "@iconify/react";

// Set to an embed URL (YouTube, Loom, Vimeo, ...) to use a hosted player instead of the local file.
const embedUrl: string | null = null;
// Local file in public/ (1968x1080, so the player uses its exact 82/45 aspect). Set to null to show the placeholder.
const video: { src: string; poster: string } | null = { src: "/videos/demo.mp4", poster: "/videos/demo-poster.jpg" };

export function DemoVideo() {
  return (
    <section id="demo" className="border-t py-20 sm:py-24">
      <div className="container">
        <p className="font-mono text-xs text-primary">## demo</p>
        <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">See it in a notebook</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">Record a session, look back at an earlier moment, and branch from it.</p>
        <div className="mx-auto mt-8 w-full overflow-hidden rounded-xl border bg-card sm:w-4/5">
          {embedUrl ? (
            <iframe src={embedUrl} title="Blaym demo" className="aspect-video w-full" allow="fullscreen; picture-in-picture" allowFullScreen />
          ) : video ? (
            <video src={video.src} poster={video.poster} controls playsInline preload="none" className="aspect-[82/45] w-full bg-black" />
          ) : (
            <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-card to-card">
              <span className="flex size-16 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-primary"><Icon icon="lucide:play" className="size-7" /></span>
              <p className="font-mono text-xs text-muted-foreground">Demo video coming soon</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
