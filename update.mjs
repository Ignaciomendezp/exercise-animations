// Refresh data/ and the figures in README.md from the public catalog.
import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { loadCatalog } from "./catalog.mjs";

const page = (id) => `https://bodyanimations.com/exercises/${id}/`;
const number = (n) => n.toLocaleString("en-US");
const cell = (value) => `"${value.replaceAll('"', '""')}"`;

export function dataset(items) {
  return [...items].sort((a, b) => (a.id < b.id ? -1 : 1)).map(({ id, name, type, groups, muscles, equipment }) =>
    ({ id, name, type, muscleGroups: groups, muscles, equipment, url: page(id) }));
}

// One exercise per line keeps the diffs readable.
export const toJson = (rows) => `[\n${rows.map((row) => JSON.stringify(row)).join(",\n")}\n]\n`;

export function toCsv(rows) {
  const lines = rows.map((row) => Object.values(row).map((v) => cell(Array.isArray(v) ? v.join("; ") : v)).join(","));
  return [Object.keys(rows[0]).join(","), ...lines].join("\n") + "\n";
}

export function figures(rows) {
  const count = (type) => rows.filter((row) => row.type === type).length;
  const equipment = new Set(rows.flatMap((row) => row.equipment).filter((item) => item !== "Bodyweight"));
  return `**${number(rows.length)} exercises:** ${number(count("Strength"))} strength and ${number(count("Mobility"))} mobility, across ${equipment.size} types of equipment.`;
}

export function fill(readme, text) {
  const block = /(<!-- figures -->)[^]*?(<!-- \/figures -->)/;
  if (!block.test(readme)) throw new Error("README.md has no figures block");
  return readme.replace(block, (_, open, close) => `${open}\n${text}\n${close}`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const rows = dataset(await loadCatalog());
  const before = JSON.parse(await readFile("data/exercises.json", "utf8").catch(() => "[]"));
  // A partial catalog must not wipe the dataset.
  if (rows.length < before.length * 0.9) throw new Error(`Only ${rows.length} exercises, down from ${before.length}`);
  await writeFile("data/exercises.json", toJson(rows));
  await writeFile("data/exercises.csv", toCsv(rows));
  await writeFile("README.md", fill(await readFile("README.md", "utf8"), figures(rows)));
  console.log(`${rows.length} exercises`);
}
