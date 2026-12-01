# Port files

Each JSON file in this folder describes one port: its monthly figures, a few settings and its own text. The page components are the same for every port, and only this file changes.

- `beirut.json`: the Port of Beirut (the default).

Which file a build uses is set with the `HARBOUR` environment variable (see the main README, "Building another port"). The file is checked when `npm run dev` or `npm run build` starts. A mistake stops the build with a message naming the exact field, for example `metrics.goods.2024 has 13 values; a year has at most 12.`

## Adding a port

1. Copy `beirut.json` to `tripoli.json` (lower case, no spaces; the file name is the `HARBOUR` value).
2. Set `id`, `name` and `country`.
3. Replace `metrics` with the port's figures. Leave out any metric the port does not publish.
4. Adjust `settings.scales` to the port's size (see below).
5. Rewrite `headlineStats`, `text` and `stamps`.
6. Run `HARBOUR=tripoli npm run dev` and check the page.

## The fields

### `id`, `name`, `country`

```json
"id": "beirut",
"name": { "en": "Port of Beirut", "ar": "مرفأ بيروت" },
"country": { "en": "Lebanon", "ar": "لبنان" }
```

`name` and `country` are used inside shared sentences, for example "Teal boxes begin or end their journey in **Lebanon**".

### `metrics`: the monthly figures

```json
"metrics": {
  "vessels": {
    "2025": [180, 155, 189, 163, 172, 148, 186, 170, 171, 185, 156, 167],
    "2026": [149, 151, 142, 148, 153, 138, 152, 162]
  },
  "teuTotal": { "2025": [...], "2026": [91101, 76783, 74381, 70381, 85365, 73626, 70399, null] }
}
```

- One list per year, January first, at most 12 values. A list can stop early (the months after it are not out yet).
- `null` means "not published yet". Use `0` only for a real zero.
- All metrics must cover the same years, with no gaps between years.

| Metric | Unit | In the drawing |
|---|---|---|
| `vessels` | vessel calls | small ships on the horizon |
| `teuTotal` | TEU (all containers) | the cranes; the month bars by default |
| `teuLocal` | TEU starting or ending in the country | teal stack in the yard |
| `teuTranship` | TEU passing through to another port | amber stack in the yard |
| `goods` | thousand tonnes | how low the big cargo ship sits |
| `cars` | cars | the car park |
| `passengers` | passengers | the terminal lights up; the "seats" section |

**Missing metrics.** Leave a metric out entirely and the page adapts:

| Left out | What changes |
|---|---|
| `vessels` | No small ships, no ship legend |
| `teuLocal` and/or `teuTranship` | One yard stack of `teuTotal` labelled "Containers"; the yard section has no filter buttons and uses `yardIntroTotal` |
| all container metrics | No yard in the drawing, no "The yard, year by year" section |
| `goods` | The cargo ship stays at its highest |
| `cars` | No car park, no car legend |
| `passengers` | Terminal drawn without sign or travellers; no "seats" section |

Hotspots and manifest lines only appear for the metrics present.

**Worked out from the figures** (nothing to type): the years shown, the last month shown, the month the page opens on, the hero numbers, year totals and comparisons, and the partial last year in the yard ("Jan – Jul" and its comparison sentence).

### `settings`

```json
"settings": {
  "openingMonth": "2026-07",
  "yardOpeningYear": 2025,
  "scales": {
    "vesselsPerShip": 10,
    "teuPerYardBox": 2500,
    "carsPerCar": 250,
    "teuPerYearBox": 10000,
    "goodsLightest": 350,
    "goodsHeaviest": 1000
  }
}
```

- `openingMonth` *(optional)*: the month the harbour opens on. Without it, the page opens on the latest month where every metric is published.
- `yardOpeningYear` *(optional)*: the year selected in "The yard, year by year". Without it, the last complete year.
- `scales` *(required)*: how many real units one drawn item stands for. Pick values that give a readable number of items:
  - `vesselsPerShip`: one small ship per this many vessel calls. Up to 20 ships fit on the horizon.
  - `teuPerYardBox`: one yard box per this many TEU in a month. About 35 boxes fit per stack.
  - `carsPerCar`: one drawn car per this many cars. About 16 cars fit.
  - `teuPerYearBox`: one box per this many TEU in a year ("The yard, year by year").
  - `goodsLightest` / `goodsHeaviest`: monthly goods tonnage (thousand tonnes) at which the cargo ship floats highest / sits lowest.

  The legend and explanations quote these values automatically.

### `headlineStats`: the figures in the navy banner

```json
"headlineStats": [
  { "metric": "teuTotal", "year": 2025, "label": { "en": "containers (TEU) in 2025, a record", "ar": "…" } },
  { "metric": "passengers", "year": "all", "label": { "en": "passengers since 2022, …", "ar": "…" } }
]
```

The number is the total of `metric` for `year`, or over all years with `"all"`. It is calculated, not typed. Only the label is written by hand. Four fit best.

### `text`: the port's own sentences

```json
"text": {
  "en": { "pageTitle": "…", "title": "…", "lede": "…", "stampsTitle": "…", "seatsTitle": "…", "seatsIntro": "…", "seatsPrompt": "…" },
  "ar": { "pageTitle": "…", "title": "…", "lede": "…", "stampsTitle": "…", "seatsTitle": "…", "seatsIntro": "…", "seatsPrompt": "…" }
}
```

| Key | Where | Required |
|---|---|---|
| `pageTitle` | Browser tab title | always |
| `title`, `lede` | Banner heading and intro paragraph | always |
| `stampsTitle` | Heading of the stamps section | if there are stamps |
| `seatsTitle`, `seatsIntro`, `seatsPrompt` | The passenger seats section | if `passengers` is present |

`en` and `ar` must have the same keys. Any other key of `src/i18n/translations.js` can also be set here to override it for this port only (for example `harbourIntro`).

These texts are editorial: if they quote figures (like "784 passengers"), update them when the data changes.

### `stamps`: the flip cards

```json
"stamps": [
  {
    "icon": "📦",
    "figure": "+7.6%",
    "label": { "en": "more containers in Jan–Jul 2026 than a year earlier", "ar": "…" },
    "detail": { "en": "542,036 TEU against 503,586 in the same seven months of 2025.", "ar": "…" }
  }
]
```

The front shows `icon`, `figure` and `label`. The back shows `detail`. An empty list hides the section. These are editorial too, so update their figures by hand.
