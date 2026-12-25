import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { dataset, figures, fill, toCsv, toJson } from "../update.mjs";

const base = { type: "Strength", groups: ["Chest"], muscles: ["Pectoralis major", "Triceps"], equipment: ["Barbell"], preview: "aa", previewPx: 160 };
const rows = dataset([{ ...base, id: "b", name: 'The "B" press' }, { ...base, id: "a", name: "A", type: "Mobility" }]);

test("rows are sorted, link to their page and leave out preview files", () => {
  assert.deepEqual(rows.map((row) => row.id), ["a", "b"]);
  assert.equal(rows[0].url, "https://bodyanimations.com/exercises/a/");
  assert.ok(!("preview" in rows[0]));
  assert.deepEqual(JSON.parse(toJson(rows)), rows);
});

test("the CSV quotes names and joins lists", () => {
  const lines = toCsv(rows).trim().split("\n");
  assert.equal(lines[0], "id,name,type,muscleGroups,muscles,equipment,url");
  assert.equal(lines[2], '"b","The ""B"" press","Strength","Chest","Pectoralis major; Triceps","Barbell","https://bodyanimations.com/exercises/b/"');
});

test("the README figures are replaced in place", () => {
  const text = fill("x\n<!-- figures -->\nold\n<!-- /figures -->\ny", figures(rows));
  assert.ok(text.includes("**2 exercises:** 1 strength and 1 mobility, across 1 types of equipment."));
  assert.ok(!text.includes("old"));
  assert.throws(() => fill("no block", "x"));
});

test("the published files agree with each other", async () => {
  const saved = JSON.parse(await readFile("data/exercises.json", "utf8"));
  assert.equal(await readFile("data/exercises.csv", "utf8"), toCsv(saved));
  assert.ok((await readFile("README.md", "utf8")).includes(figures(saved)));
});
