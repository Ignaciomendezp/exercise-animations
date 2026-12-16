# 3D exercise animations for fitness apps

Check whether [Body Animations](https://bodyanimations.imep.dev/for/fitness-apps/?utm_source=github&utm_medium=referral) covers your workout list before you buy. Search strength and mobility exercises, preview the muscles each movement highlights, and generate HTML or React markup for your own app.

**[Try the exercise previews](https://bodyanimations.imep.dev/for/fitness-apps/?utm_source=github&utm_medium=referral) · [Browse the catalog](https://bodyanimations.imep.dev/?utm_source=github&utm_medium=referral#catalog) · [See pricing and license terms](https://bodyanimations.imep.dev/license/?utm_source=github&utm_medium=referral)**

## Try 10 free exercise animations

[Download the sample ZIP](https://bodyanimations.imep.dev/free-exercise-animations/?utm_source=github&utm_medium=referral&utm_campaign=free-sample&utm_content=readme) without an account or email. Extract it and open `index.html` offline. Try the 720 px transparent WebP and PNG files, MP4s, lighter 360 and 180 px files, JSON catalog and React example.

The sample media is for private evaluation. Keep it out of public repositories and production builds. To publish animations in a product, use the [commercial library](https://bodyanimations.imep.dev/license/?utm_source=github&utm_medium=referral).

This repository contains a local explorer, a command-line coverage checker and integration examples. You can run both tools without a license key.

## Run the explorer

Use Node.js 22 or newer with an internet connection. There are no package dependencies.

```sh
git clone https://github.com/Ignaciomendezp/exercise-animations.git
cd exercise-animations
node demo.mjs
```

Open the local URL printed in the terminal. Search for `hip`, `dumbbells` or `hamstrings`. Select an exercise, switch between the animation and the still, then copy the HTML or React example. Press Ctrl+C in the terminal to stop.

[![Local explorer showing 90/90 hip mobility, its muscle group, equipment and HTML example](docs/explorer.png)](https://bodyanimations.imep.dev/exercises/hip-90-90/?utm_source=github&utm_medium=referral)

The screenshot shows a sample session. Reload the explorer to get the latest [public exercise catalog](https://bodyanimations.imep.dev/catalog.json) and preview revisions.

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
| [Workout tracker or fitness app](https://bodyanimations.imep.dev/for/fitness-apps/?utm_source=github&utm_medium=referral) | A [90/90 hip mobility loop](https://bodyanimations.imep.dev/exercises/hip-90-90/?utm_source=github&utm_medium=referral) and its reduced-motion still |
| [Physiotherapy and rehabilitation materials](https://bodyanimations.imep.dev/for/physical-therapy/?utm_source=github&utm_medium=referral) | A [seated heel slide](https://bodyanimations.imep.dev/exercises/seated-heel-slide/?utm_source=github&utm_medium=referral) and a [strap-assisted heel slide](https://bodyanimations.imep.dev/exercises/strap-heel-slide/?utm_source=github&utm_medium=referral) for a home exercise program |
| [Personal training software](https://bodyanimations.imep.dev/for/personal-trainers/?utm_source=github&utm_medium=referral) | [Dumbbell hammer curls](https://bodyanimations.imep.dev/exercises/dumbbell-hammer-curl/?utm_source=github&utm_medium=referral) and [Zottman curls](https://bodyanimations.imep.dev/exercises/dumbbell-zottman-curl/?utm_source=github&utm_medium=referral) in a client workout |
| [Mobility exercise library](https://bodyanimations.imep.dev/mobility/?utm_source=github&utm_medium=referral) | [Shoulder](https://bodyanimations.imep.dev/mobility/?utm_source=github&utm_medium=referral#shoulders), [hip](https://bodyanimations.imep.dev/mobility/?utm_source=github&utm_medium=referral#hips) and [ankle mobility exercises](https://bodyanimations.imep.dev/mobility/?utm_source=github&utm_medium=referral#ankles) by body area |

## Integrate the files

The same exercise ID identifies each format. For example, `hip-90-90` maps to a transparent animated WebP, a still PNG and an MP4 video. The [integration guide](docs/integration.md) covers folder paths, HTML, React, reduced motion and attribution.

Use the online previews for evaluation only. For a shipped product, use files from your licensed download and include the required model credit. Keep the ZIP, downloaded files and credentials out of public repositories. Read the [commercial license](https://bodyanimations.imep.dev/license/?utm_source=github&utm_medium=referral) for usage, updates and restrictions.

## Model credit

Muscles: [human-muscle-rig](https://github.com/robin38n/human-muscle-rig) © 2026 Robin Neubauer ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), adapted from [BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/) © The Database Center for Life Science (CC BY 4.0). Modified: baked onto our own body, animated and rendered.
