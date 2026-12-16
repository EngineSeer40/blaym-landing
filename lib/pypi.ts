/** Latest published blaym-jupyter version on PyPI; cached for an hour, returns null if PyPI is unreachable. */
export async function getLatestVersion(): Promise<string | null> {
  try {
    const res = await fetch("https://pypi.org/pypi/blaym-jupyter/json", { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.info?.version ?? null;
  } catch {
    return null;
  }
}
