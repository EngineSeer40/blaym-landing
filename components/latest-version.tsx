import { CodeBlock, Pre } from "fumadocs-ui/components/codeblock";
import { getLatestVersion } from "@/lib/pypi";

export async function LatestVersion() {
  const v = await getLatestVersion();
  return v ? <code>{v}</code> : <>shown on PyPI</>;
}

/** Pin example using the live version, e.g. uv pip install "blaym-jupyter==X.Y.Z" */
export async function PinExample() {
  const v = (await getLatestVersion()) ?? "X.Y.Z";
  return (
    <CodeBlock title="bash">
      <Pre>{`uv pip install "blaym-jupyter==${v}"`}</Pre>
    </CodeBlock>
  );
}

/** Small version tag, e.g. in the docs nav */
export async function VersionTag() {
  const v = await getLatestVersion();
  return v ? <span className="border px-1.5 py-0.5 font-mono text-xs font-normal text-fd-muted-foreground">v{v}</span> : null;
}
