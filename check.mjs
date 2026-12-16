import { readFile } from "node:fs/promises";
import { stdin } from "node:process";
import { text } from "node:stream/consumers";
import { checkList, loadCatalog } from "./catalog.mjs";

const args = process.argv.slice(2);
const json = args.includes("--json");
const files = args.filter((a) => a !== "--json");

try {
  if (files.length !== 1) throw new Error("Usage: node check.mjs <file or -> [--json]");
  const input = files[0] === "-" ? await text(stdin) : await readFile(files[0], "utf8");
  const report = checkList(await loadCatalog(), input);
  if (json) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    for (const row of report.rows) {
      const detail = row.url || row.ids?.join(", ") || "Check the spelling or search for a variation.";
      console.log(`${row.status.padEnd(10)} ${row.query}  ${detail}`);
    }
    console.log(`\n${report.matched} of ${report.total} entries matched.`);
  }
  if (report.matched !== report.total) process.exitCode = 1;
} catch (error) {
  console.error(error.message);
  process.exitCode = 2;
}
