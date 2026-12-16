import assert from "node:assert/strict";
import test from "node:test";
import { checkList, parseCatalog, previewUrl, search } from "../catalog.mjs";
import { snippet } from "../embed.mjs";

const media = "https://bodyanimations-media.imep.dev/p";
const hip = {
  id: "hip-90-90", name: "90/90 hip mobility", type: "Mobility", groups: ["Glutes"],
  muscles: ["Gluteus medius"], equipment: ["Bodyweight"], preview: "aabbcc", previewPx: 160,
};
const curl = {
  ...hip, id: "dumbbell-hammer-curl", name: "Dumbbell hammer curl", type: "Strength",
  equipment: ["Dumbbells"], groups: ["Biceps", "Forearms"], muscles: ["Biceps brachii"],
};
const alternate = { ...curl, id: "alternate", name: "Dumbbell alternate hammer curl" };
const items = [hip, alternate, curl];

test("the catalog accepts new entries and revision changes", () => {
  assert.deepEqual(parseCatalog({ media, exercises: items }), items);
  const [next] = parseCatalog({ media, exercises: [{ ...hip, preview: "bbccdd" }] });
  assert.equal(previewUrl(next, true), media + "/hip-90-90/bbccdd/preview.jpg");
  assert.equal(previewUrl(next, false), media + "/hip-90-90/bbccdd/preview.webp");
});

test("reject unknown origins, invalid IDs and malformed entries", () => {
  for (const input of [
    { media: "https://example.org", exercises: items },
    { media, exercises: [hip, hip] },
    { media, exercises: [] },
    { media, exercises: [{ ...hip, id: "../hip" }] },
    { media, exercises: [{ ...hip, preview: "bad/revision" }] },
    { media, exercises: [{ ...hip, muscles: null }] },
  ]) assert.throws(() => parseCatalog(input));
});

test("search includes muscles and equipment, ranks exact names first and respects type", () => {
  assert.deepEqual(search(items, "bodyweight medius"), [hip]);
  assert.deepEqual(search(items, "Dumbbell hammer curl"), [curl, alternate]);
  assert.deepEqual(search(items, "Dumbbell hammer curl", "Mobility"), []);
  assert.deepEqual(search(items, "", "Strength"), [alternate, curl]);
});

test("the checker keeps order and repeated lines, skips blanks and never guesses a partial name", () => {
  const result = checkList(items, "HIP-90-90\r\n \n90/90 hip MOBILITY \nHammer curl\n");
  assert.equal(result.total, 3);
  assert.equal(result.matched, 2);
  assert.equal(result.rows[0].id, hip.id);
  assert.equal(result.rows[1].id, hip.id);
  assert.equal(result.rows[2].status, "unmatched");
  assert.equal(new URL(result.rows[0].url).pathname, "/exercises/hip-90-90/");
  assert.throws(() => checkList(items, "  \n"));
});

test("return ambiguous names for review and prefer an explicit ID", () => {
  const duplicate = { ...hip, id: "another-exercise" };
  const report = checkList([hip, duplicate], hip.name + "\n" + hip.id);
  assert.equal(report.rows[0].status, "ambiguous");
  assert.deepEqual(report.rows[0].ids, [hip.id, duplicate.id]);
  assert.equal(report.rows[1].id, hip.id);
});

test("markup points to local files, escapes labels and includes motion preferences and attribution", () => {
  const html = snippet({ ...hip, name: 'A <movement> "example" & more' });
  assert.ok(html.includes("A &lt;movement&gt; &quot;example&quot; &amp; more"));
  assert.ok(html.includes('srcset="/720-png/hip-90-90.png"'));
  assert.ok(html.includes('src="/720-webp/hip-90-90.webp"'));
  assert.ok(html.includes("prefers-reduced-motion: reduce"));
  assert.ok(html.includes("Robin Neubauer"));
  assert.ok(!html.includes(media));
  assert.ok(snippet(hip, "react").includes("srcSet="));
  assert.throws(() => snippet({ ...hip, id: "../hip" }));
});
