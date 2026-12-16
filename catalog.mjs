const site = "https://bodyanimations.imep.dev";
const media = "https://bodyanimations-media.imep.dev/p";
const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const tags = (list) => Array.isArray(list) && list.every((item) => typeof item === "string");

export async function loadCatalog() {
  // A fixed public URL. Exercise lists, search terms and license keys never enter the request.
  const response = await fetch(site + "/catalog.json", {
    headers: { Accept: "application/json", "User-Agent": "BodyAnimations-Examples/1.0 (+https://github.com/Ignaciomendezp/exercise-animations)" },
    signal: AbortSignal.timeout(15000),
    redirect: "error",
  });
  if (!response.ok) throw new Error(`Catalog request failed (HTTP ${response.status})`);
  return parseCatalog(await response.json());
}

export function parseCatalog(data) {
  if (data?.media !== media || !Array.isArray(data.exercises) || !data.exercises.length) {
    throw new Error("Unexpected catalog format");
  }
  const ids = new Set();
  return data.exercises.map(({ id, name, type, equipment, groups, muscles, preview, previewPx }) => {
    if (typeof id !== "string" || !idPattern.test(id) || ids.has(id) ||
        typeof name !== "string" || !name.trim() || !["Strength", "Mobility"].includes(type) ||
        ![equipment, groups, muscles].every(tags) || typeof preview !== "string" ||
        !/^[a-f0-9]+$/.test(preview) || !Number.isInteger(previewPx) || previewPx <= 0) {
      throw new Error("Invalid or duplicate exercise in the public catalog");
    }
    ids.add(id);
    return { id, name, type, equipment, groups, muscles, preview, previewPx };
  });
}

export function previewUrl(item, still) {
  return `${media}/${item.id}/${item.preview}/preview.${still ? "jpg" : "webp"}`;
}

export function exerciseUrl(id) {
  return `${site}/exercises/${id}/?utm_source=github&utm_medium=referral`;
}

const fold = (s) => s.normalize("NFKD").replace(/\p{Mark}/gu, "").toLowerCase()
  .replace(/[^a-z0-9]+/g, " ").trim();

export function search(items, query, type) {
  const key = fold(query);
  const words = key.split(" ");
  const results = items.filter((e) => {
    if (type && e.type !== type) return false;
    const text = fold([e.id, e.name, e.type, ...e.equipment, ...e.groups, ...e.muscles].join(" "));
    return words.every((word) => text.includes(word));
  });
  // Put a complete exercise name ahead of longer variations containing the same words.
  const exact = results.findIndex((e) => e.id === query.trim().toLowerCase() || fold(e.name) === key);
  if (exact > 0) results.unshift(...results.splice(exact, 1));
  return results;
}

// Prefer the exact ID. Ambiguous display names need a person to choose the intended variation.
export function checkList(items, input) {
  const lines = input.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  if (!lines.length) throw new Error("Provide at least one exercise ID or name.");
  const rows = lines.map((query) => {
    const exact = items.find((e) => e.id === query.toLowerCase());
    const key = fold(query);
    const matches = exact ? [exact] : items.filter((e) => key && fold(e.name) === key);
    if (matches.length === 1) {
      const { id, name } = matches[0];
      return { query, status: "matched", id, name, url: exerciseUrl(id) };
    }
    if (matches.length > 1) return { query, status: "ambiguous", ids: matches.map((e) => e.id) };
    return { query, status: "unmatched" };
  });
  return { matched: rows.filter((r) => r.status === "matched").length, total: rows.length, rows };
}
