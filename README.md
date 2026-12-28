# 3D exercise animations and open exercise dataset

An open list of strength and mobility exercises with the muscles worked and the equipment needed, plus tools to use it in a fitness app. Each exercise links to a 3D animation from [Body Animations](https://bodyanimations.com/?utm_source=github&utm_medium=referral) that shows the working muscles in red.

<!-- figures -->
**1,530 exercises:** 1,127 strength and 403 mobility, across 53 types of equipment.
<!-- /figures -->

<table>
<tr>
<td align="center" valign="top" width="20%"><a href="https://bodyanimations.com/exercises/barbell-heel-elevated-squat/?utm_source=github&amp;utm_medium=referral"><img src="media/barbell-heel-elevated-squat.webp" width="150" height="150" alt="Heel-elevated barbell full squat animation with glutes, adductors, quads in red"><br>Heel-elevated barbell full squat</a><br><sub>Glutes, Adductors, Quads</sub></td>
<td align="center" valign="top" width="20%"><a href="https://bodyanimations.com/exercises/thoracic-open/?utm_source=github&amp;utm_medium=referral"><img src="media/thoracic-open.webp" width="150" height="150" alt="Thread the needle with reach animation with upper back in red"><br>Thread the needle with reach</a><br><sub>Upper back</sub></td>
<td align="center" valign="top" width="20%"><a href="https://bodyanimations.com/exercises/cable-lat-pulldown/?utm_source=github&amp;utm_medium=referral"><img src="media/cable-lat-pulldown.webp" width="150" height="150" alt="Cable lat pulldown animation with biceps, upper back, lats in red"><br>Cable lat pulldown</a><br><sub>Biceps, Upper back, Lats</sub></td>
<td align="center" valign="top" width="20%"><a href="https://bodyanimations.com/exercises/dumbbell-fly/?utm_source=github&amp;utm_medium=referral"><img src="media/dumbbell-fly.webp" width="150" height="150" alt="Dumbbell fly animation with shoulders, chest in red"><br>Dumbbell fly</a><br><sub>Shoulders, Chest</sub></td>
<td align="center" valign="top" width="20%"><a href="https://bodyanimations.com/exercises/kettlebell-swing/?utm_source=github&amp;utm_medium=referral"><img src="media/kettlebell-swing.webp" width="150" height="150" alt="Kettlebell swing animation with lower back, glutes, hamstrings in red"><br>Kettlebell swing</a><br><sub>Lower back, Glutes, Hamstrings</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://bodyanimations.com/exercises/triangle-pose/?utm_source=github&amp;utm_medium=referral"><img src="media/triangle-pose.webp" width="150" height="150" alt="Triangle pose animation with obliques, adductors, hamstrings in red"><br>Triangle pose</a><br><sub>Obliques, Adductors, Hamstrings</sub></td>
<td align="center" valign="top" width="20%"><a href="https://bodyanimations.com/exercises/sled-leg-press/?utm_source=github&amp;utm_medium=referral"><img src="media/sled-leg-press.webp" width="150" height="150" alt="45° leg press animation with glutes, quads in red"><br>45° leg press</a><br><sub>Glutes, Quads</sub></td>
<td align="center" valign="top" width="20%"><a href="https://bodyanimations.com/exercises/shoulder-band/?utm_source=github&amp;utm_medium=referral"><img src="media/shoulder-band.webp" width="150" height="150" alt="Band pull-apart animation with shoulders, upper back in red"><br>Band pull-apart</a><br><sub>Shoulders, Upper back</sub></td>
<td align="center" valign="top" width="20%"><a href="https://bodyanimations.com/exercises/cable-high-lateral-raise/?utm_source=github&amp;utm_medium=referral"><img src="media/cable-high-lateral-raise.webp" width="150" height="150" alt="High-cable lateral raise animation with upper back, shoulders in red"><br>High-cable lateral raise</a><br><sub>Upper back, Shoulders</sub></td>
<td align="center" valign="top" width="20%"><a href="https://bodyanimations.com/exercises/bicycle-crunch/?utm_source=github&amp;utm_medium=referral"><img src="media/bicycle-crunch.webp" width="150" height="150" alt="Bicycle crunch animation with abs, obliques in red"><br>Bicycle crunch</a><br><sub>Abs, Obliques</sub></td>
</tr>
</table>

**[Browse all the animations](https://bodyanimations.com/?utm_source=github&utm_medium=referral#catalog) · [Download 10 free](https://bodyanimations.com/free-exercise-animations/?utm_source=github&utm_medium=referral&utm_campaign=free-sample&utm_content=readme) · [Get the dataset](data/) · [Pricing and license](https://bodyanimations.com/license/?utm_source=github&utm_medium=referral)**

## What’s free and what’s paid

| | What you get | Terms |
| --- | --- | --- |
| **Exercise dataset** | Names, muscles, equipment and page links as [JSON](data/exercises.json) and [CSV](data/exercises.csv) | Free, including commercial use, with credit ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)) |
| **Code in this repository** | Explorer, coverage checker, HTML and React examples | Free ([MIT](LICENSE)) |
| **10 sample animations** | Full-quality files to test privately | Free for [evaluation](https://bodyanimations.com/free-exercise-animations/?utm_source=github&utm_medium=referral&utm_campaign=free-sample&utm_content=table) |
| **Whole animation library** | Transparent animated WebP, MP4 and PNG at 720 × 720 px, with lighter copies | $299 once, for commercial use, with a year of updates ([terms](https://bodyanimations.com/license/?utm_source=github&utm_medium=referral)) |

The loops above are [previews](media/) and aren’t covered by the free licenses.

## Use the exercise dataset

```js
const url = "https://raw.githubusercontent.com/Ignaciomendezp/exercise-animations/main/data/exercises.json";
const exercises = await (await fetch(url)).json();
const chest = exercises.filter((e) => e.muscleGroups.includes("Chest") && e.equipment.includes("Dumbbells"));
```

Each row looks like this:

```json
{
  "id": "dumbbell-fly",
  "name": "Dumbbell fly",
  "type": "Strength",
  "muscleGroups": ["Shoulders", "Chest"],
  "muscles": ["Anterior deltoid", "Pectoralis major, clavicular head", "Pectoralis major, sternal head", "Pectoralis major, abdominal head"],
  "equipment": ["Dumbbells", "Bench"],
  "url": "https://bodyanimations.com/exercises/dumbbell-fly/"
}
```

For production, keep a copy in your project instead of requesting it from GitHub each time. The list is refreshed daily from the public catalog. See the [field descriptions](data/README.md).

## Try 10 free exercise animations

[Download the sample ZIP](https://bodyanimations.com/free-exercise-animations/?utm_source=github&utm_medium=referral&utm_campaign=free-sample&utm_content=readme) without an account or email. Extract it and open `index.html` offline. Try the 720 px transparent WebP and PNG files, MP4s, lighter 360 and 180 px files, JSON catalog and React example.

The sample media is for private evaluation. Keep it out of public repositories and production builds. To publish animations in a product, use the [commercial library](https://bodyanimations.com/license/?utm_source=github&utm_medium=referral).

The local explorer and the coverage checker below run without a license key.

## Run the explorer

Use Node.js 22 or newer with an internet connection. There are no package dependencies.

```sh
git clone https://github.com/Ignaciomendezp/exercise-animations.git
cd exercise-animations
node demo.mjs
```

Open the local URL printed in the terminal. Search for `hip`, `dumbbells` or `hamstrings`. Select an exercise, switch between the animation and the still, then copy the HTML or React example. Press Ctrl+C in the terminal to stop.

[![Local explorer showing 90/90 hip mobility, its muscle group, equipment and HTML example](docs/explorer.png)](https://bodyanimations.com/exercises/hip-90-90/?utm_source=github&utm_medium=referral)

The screenshot shows a sample session. Reload the explorer to get the latest [public exercise catalog](https://bodyanimations.com/catalog.json) and preview revisions.

## Check your exercise list

Save one exercise ID or English name per line in a text file. Try the [five sample entries](example-workout.txt) first.

```sh
node check.mjs example-workout.txt
node check.mjs example-workout.txt --json
```

The checker fetches the public catalog once and compares your list locally. Your file contents stay on your computer. Each match includes an exercise ID and a link to its demonstration. An unmatched name might have a different spelling or a more specific variation. Search the explorer to check.

For scripts and coding agents, see [JSON output, matching rules and exit codes](docs/integration.md#check-coverage-from-a-script).

## Choose a movement for your product

| What you’re building | What to compare |
| --- | --- |
| [Workout tracker or fitness app](https://bodyanimations.com/for/fitness-apps/?utm_source=github&utm_medium=referral) | A [90/90 hip mobility loop](https://bodyanimations.com/exercises/hip-90-90/?utm_source=github&utm_medium=referral) and its reduced-motion still |
| [Physiotherapy and rehabilitation materials](https://bodyanimations.com/for/physical-therapy/?utm_source=github&utm_medium=referral) | A [seated heel slide](https://bodyanimations.com/exercises/seated-heel-slide/?utm_source=github&utm_medium=referral) and a [strap-assisted heel slide](https://bodyanimations.com/exercises/strap-heel-slide/?utm_source=github&utm_medium=referral) for a home exercise program |
| [Personal training software](https://bodyanimations.com/for/personal-trainers/?utm_source=github&utm_medium=referral) | [Dumbbell hammer curls](https://bodyanimations.com/exercises/dumbbell-hammer-curl/?utm_source=github&utm_medium=referral) and [Zottman curls](https://bodyanimations.com/exercises/dumbbell-zottman-curl/?utm_source=github&utm_medium=referral) in a client workout |
| [Mobility exercise library](https://bodyanimations.com/mobility/?utm_source=github&utm_medium=referral) | [Shoulder](https://bodyanimations.com/mobility/?utm_source=github&utm_medium=referral#shoulders), [hip](https://bodyanimations.com/mobility/?utm_source=github&utm_medium=referral#hips) and [ankle mobility exercises](https://bodyanimations.com/mobility/?utm_source=github&utm_medium=referral#ankles) by body area |

## Integrate the files

The same exercise ID identifies each format. For example, `hip-90-90` maps to a transparent animated WebP, a still PNG and an MP4 video. The [integration guide](docs/integration.md) covers folder paths, HTML, React, reduced motion and attribution.

Use the online previews for evaluation only. For a shipped product, use files from your licensed download and include the required model credit. Keep the ZIP, downloaded files and credentials out of public repositories. Read the [commercial license](https://bodyanimations.com/license/?utm_source=github&utm_medium=referral) for usage, updates and restrictions.

## Common questions

**Is this an alternative to ExerciseDB or a GIF dataset?** It can be, if you want one consistent 3D body and files you host yourself. There is no media API and no monthly fee: you download the library once and serve it from your own app. If you need an API that delivers the media, this isn’t it.

**Can I use the animations in a commercial app?** Yes, with the [$299 license](https://bodyanimations.com/license/?utm_source=github&utm_medium=referral). It covers all your products, with no limit on users.

**Can I get the 3D models?** No. The library contains rendered animations and stills, not rigged models or FBX and GLB files.

**What if an exercise is missing?** Check the [roadmap](https://bodyanimations.com/roadmap/?utm_source=github&utm_medium=referral). License holders can also [request exercises](https://bodyanimations.com/license/?utm_source=github&utm_medium=referral) during their year of updates.

## Model credit

Muscles: [human-muscle-rig](https://github.com/robin38n/human-muscle-rig) © 2026 Robin Neubauer ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), adapted from [BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/) © The Database Center for Life Science (CC BY 4.0). Modified: baked onto our own body, animated and rendered.
