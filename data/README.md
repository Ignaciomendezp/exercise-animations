# Exercise dataset

`exercises.json` and `exercises.csv` hold the same rows, refreshed daily from the [public catalog](https://bodyanimations.com/catalog.json).

| Field | Content |
| --- | --- |
| `id` | Stable identifier, also used in the file names of the licensed library |
| `name` | English name |
| `type` | `Strength` or `Mobility` |
| `muscleGroups` | Groups highlighted in the animation, such as `Glutes` |
| `muscles` | Individual muscles highlighted, such as `Gluteus medius` |
| `equipment` | Equipment used, or `Bodyweight` |
| `url` | Page with the animated preview |

Lists are arrays in the JSON and are separated by `; ` in the CSV.

## License

The dataset is available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Use it in commercial products too, with a credit such as:

> Exercise data: [Body Animations](https://bodyanimations.com/) (CC BY 4.0)

The license covers these two files. It doesn't cover the animations, stills or videos on the linked pages.
