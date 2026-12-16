# Integrating Body Animations

[Explorer setup](../README.md#run-the-explorer) · [Public catalog](https://bodyanimations.imep.dev/catalog.json) · [Commercial license](https://bodyanimations.imep.dev/license/?utm_source=github&utm_medium=referral)

## Check coverage from a script

Run the checker from the repository root. It accepts a UTF-8 file or standard input. The command below asks for two exact IDs.

```sh
printf '%s\n' 'hip-90-90' 'knee-to-wall' | node check.mjs - --json
```

The JSON object contains `matched`, `total` and `rows`. Each nonblank input line produces one row, in order. Repeated entries count separately. The report includes your original input, so keep private lists and reports out of public logs.

| Row status | Returned fields in addition to `query` and `status` |
| --- | --- |
| `matched` | `id`, English `name`, public exercise page `url` |
| `ambiguous` | `ids` of candidate exercises with the same normalized name |
| `unmatched` | No additional fields |

IDs take precedence. Name matching ignores case, accents, punctuation and extra whitespace. It requires the complete normalized name. The explorer supports broader searches by muscle and equipment.

Exit code `0` means every line matched. Code `1` means at least one line needs review. Code `2` means the input, network or catalog could not be read. Errors go to standard error.

## Read the catalog in Node.js

Use the public, read-only catalog to evaluate exercise coverage. It contains names, IDs, muscle groups, muscles, equipment, type and preview metadata. Reloading the explorer or running the checker again fetches the current version. There is no need to poll or download the media collection.

Save this example as `lookup.mjs` in the repository root and run `node lookup.mjs`.

```js
import { loadCatalog, search, exerciseUrl } from "./catalog.mjs";

const items = await loadCatalog();
const results = search(items, "ankle", "Mobility");
console.table(results.map(({ id, name }) => ({ id, name, page: exerciseUrl(id) })));
```

Pass `"Strength"` or `"Mobility"` for the type filter, or leave it out. Store the chosen `id` with your own workout record. Before shipping, confirm that your licensed download contains that movement. A newly published item can appear in the online catalog before it exists in your local files.

## Connect a licensed download

Extract the ZIP into a private working directory. Copy only the formats your product uses into its asset pipeline. The examples assume your app serves these folders at the root of its own origin.

| Relative path in the download | Typical use |
| --- | --- |
| `720-webp/hip-90-90.webp` | Transparent 720 × 720 animated exercise |
| `720-png/hip-90-90.png` | Transparent still for a PDF or reduced-motion display |
| `720-mp4/hip-90-90.mp4` | Video on white for a coaching lesson |
| `360-avif/hip-90-90.avif` or `360-webp/hip-90-90.webp` | Smaller loops on white |
| `180-webp/hip-90-90.webp` | Small animated list item |

### HTML

```html
<picture>
  <source media="(prefers-reduced-motion: reduce)"
          srcset="/720-png/hip-90-90.png" />
  <img src="/720-webp/hip-90-90.webp"
       width="240" height="240"
       alt="90/90 hip mobility with the glutes highlighted in red" />
</picture>
```

### React

Pass an exercise selected from the catalog. This example uses the same ID in both filenames.

```jsx
export function ExercisePreview({ exercise }) {
  const { id, name, groups } = exercise;
  return (
    <picture>
      <source media="(prefers-reduced-motion: reduce)"
              srcSet={`/720-png/${id}.png`} />
      <img src={`/720-webp/${id}.webp`}
           width={240} height={240}
           alt={`${name}. Highlighted muscles: ${groups.join(", ")}.`} />
    </picture>
  );
}
```

### Video

```html
<video controls playsinline preload="none" width="360" height="360"
       poster="/720-png/hip-90-90.png" aria-label="90/90 hip mobility">
  <source src="/720-mp4/hip-90-90.mp4" type="video/mp4" />
</video>
```

### Required attribution

For each example above, include the [model credit](https://bodyanimations.imep.dev/license/?utm_source=github&utm_medium=referral#credit-title) alongside the exercise or on a credits screen. The explorer’s copy button includes it in the generated markup.

> Muscles: human-muscle-rig © 2026 Robin Neubauer (CC BY 4.0), adapted from BodyParts3D © The Database Center for Life Science (CC BY 4.0). Modified: baked onto our own body, animated and rendered.

## Verify the integration

1. Run `node --test` to check the matching logic and markup offline.
2. Open an exercise in your product. Confirm its asset requests resolve to your own licensed files.
3. Turn on reduced motion in your operating system and reload. The picture examples should show the still PNG.
4. Verify the credit is visible and the exercise ID matches the movement you selected.
