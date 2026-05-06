const KEY = "sth_recent";

export function addRecent(slug: string) {
  if (typeof window === "undefined") return;
  try {
    const list = JSON.parse(localStorage.getItem(KEY) || "[]") as string[];
    const next = [slug, ...list.filter(s => s !== slug)].slice(0, 5);
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
}

export function getRecent(): string[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
}
