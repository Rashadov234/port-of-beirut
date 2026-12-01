# Port pages, played

An interactive page about a port's monthly figures, drawn as a harbour: ships, containers, cars and a ship that sinks lower with the weight of goods. The page works in English and Arabic.

**The page is the same for every port; only the data changes.** Each port is one JSON file in `src/ports/` (figures, settings and its own text). The first one is the Port of Beirut, January 2022 – August 2026 (`src/ports/beirut.json`). A Port of Tripoli page needs only a `tripoli.json`; see "Building another port".

It is a small static site built with **React 18** and **Vite 5**. It has no back end, no database and no API calls: the port's JSON is bundled into the page at build time.

---

## Quick start

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install       # once, creates node_modules/
npm run dev       # local preview at http://localhost:5173, reloads on save (Beirut)
npm run build     # production files in dist/
npm run preview   # serves dist/ locally to check the build
```

`node_modules/` and `dist/` are not part of the source (see `.gitignore`). `npm install` recreates `node_modules/` from `package-lock.json`.

---

## Building another port

1. Add `src/ports/<name>.json`. Copy `beirut.json` and follow `src/ports/README.md`, which explains every field.
2. Build with the `HARBOUR` environment variable set to that name (it defaults to `beirut`):

   | Where | How |
   |---|---|
   | macOS / Linux / Git Bash | `HARBOUR=tripoli npm run dev` (or `npm run build`) |
   | PowerShell | `$env:HARBOUR='tripoli'; npm run dev` |
   | Vercel | One Vercel project per port, all from the same repository. In each project: **Settings → Environment Variables**, add `HARBOUR` = `tripoli` |

The port file is checked before every build. A mistake stops the build with a message naming the field (for example `text.ar.title is missing.`).

If a port does not publish a metric (no passengers, no transshipment split…), leave it out of the JSON and the page hides what depends on it. The table is in `src/ports/README.md`.

---

## Putting it on the live site

`npm run build` produces a plain static page in `dist/`: `index.html`, plus one CSS file and one JS file in `dist/assets/`. Any static host can serve it. On Vercel, importing the repository is enough: it detects Vite (build command `npm run build`, output folder `dist`).

Before replacing the live page, check:

| | |
|---|---|
| **Header and footer** | Not included. The page starts with the navy title banner and ends after the last section. Add the site's own header and footer around it. The Beirut source line that used to be in the footer was: *"Source: Port of Beirut, CAMALL reports issued 4 November 2026. Compiled by the Gherbal Initiative."* |
| **Address (URL path)** | If the page is served from a sub-path rather than the root of a domain, set `base` in `vite.config.js` (there is a comment there). Otherwise the CSS and JS files will not load. |
| **Language** | The page is English. For the Arabic page, change `lang="en"` to `lang="ar"` in `src/App.jsx`. Everything, including right-to-left layout, follows from that. To serve both, build twice, or read the language from the URL at that same spot. |
| **`<head>` tags** | `index.html` only has the title (taken from the port JSON at build time) and the Google Fonts link (Cairo). Copy over any description, social-preview tags or analytics from the current live page. |
| **Browser support** | Colours use the CSS `light-dark()` function (supported by browsers since 2024: Chrome 123, Safari 17.5, Firefox 120). Older browsers show the page without its colours. |
| **Dark mode** | The page follows the visitor's system theme. A host page can force one with `<html data-theme="light">` or `data-theme="dark"`. |

---

## Project structure

```
index.html                     Page shell: title, Google Fonts (Cairo), <div id="root">
vite.config.js                 Picks the port (HARBOUR) and checks its JSON; set `base` here if needed
src/
  main.jsx                     Entry point: renders <App /> and loads styles.css
  App.jsx                      The page, top to bottom, and the page language
  styles.css                   All styles, one commented section per component

  ports/
    beirut.json                Everything specific to Beirut: figures, scales, text, stamps
    README.md                  The JSON format, field by field

  data/
    portData.js                Reads the port JSON: helpers, derived years / months / totals
    validatePort.js            Checks a port JSON and lists every problem
    harbourLayout.js           Drawing positions, zoom targets, colours, timings (same for all ports)

  i18n/
    translations.js            Text shared by all ports (buttons, labels, metric names and units)
    LanguageContext.jsx        Merges shared + port text for the page language (useLanguage)

  utils/
    format.js                  Number, percentage and template formatting
    classNames.js              Joins CSS class names, skipping empty ones
    motion.js                  Reads the visitor's "reduce motion" setting

  hooks/
    useEntranceDelays.js       Staggered entrance animations for ships, boxes and cars
    useViewBoxZoom.js          Animated camera zoom on the harbour drawing
    useRevealOnScroll.js       Starts an animation when a section scrolls into view
    useElementSize.js          Measures an element (used by the sparkline)

  components/
    Hero.jsx                   Navy banner: title, intro and headline figures
    ChangeBadge.jsx            Green/red "+x.x%" badge
    YardByYear.jsx             Section 2: "The yard, year by year"
    KeyFigureStamps.jsx        Section 3: flip cards ("Six figures worth stamping")
    PassengerSeats.jsx         Section 4: one seat per month ("784 passengers. Then, silence.")
    harbour/                   Section 1: "Step into the harbour"
      HarbourSection.jsx         Holds the section's state; lays out the three parts below
      HarbourScene.jsx           The SVG harbour drawing, drawn back to front
        SceneDefs.jsx              Gradients, clip path, ship and car icons
        City.jsx                   Generated skyline
        CargoShip.jsx              Big ship that sinks with goods tonnage
        QuayCranes.jsx             Gantry cranes with hoisted containers
        PassengerTerminal.jsx      Terminal that lights up in months with passengers
        MonthlyItems.jsx           Ships, yard boxes and cars whose number follows the month
        Hotspots.jsx               Round markers that open a metric
      Manifest.jsx               Card beside the drawing: all metrics, or one in detail
        Sparkline.jsx              Clickable line chart in the metric detail
      MonthLog.jsx               Play / previous / next and the strip of month bars
```

---

## How the code works

### Data flow

```
src/ports/<HARBOUR>.json --(vite.config.js: check, alias @port)--> src/data/portData.js --> components
src/i18n/translations.js (shared text) --> LanguageContext.jsx <-- portData.js (port text, names, scales)
```

`portData.js` is the only file that reads the JSON. Components import from it, never from the JSON.

### Data: one number per month

The figures are `metrics` in the port JSON: for each metric, for each year, up to twelve monthly values (`null` = not published yet). In code they are `MONTHLY_DATA`.

The rest of the code addresses a month with a single number, the **month index**: 0 = January of the first year (January 2022 for Beirut), 12 = January of the second year, and so on. Use the helpers instead of reading `MONTHLY_DATA` directly:

| Helper | Returns |
|---|---|
| `getValue(metric, monthIndex)` | One month's figure, or `null` |
| `sumYear(metric, year, monthCount?)` | Total of a year (or of its first months) |
| `yearToDate(metric, monthIndex)` | Year-to-date total and the same months a year earlier |
| `seriesMax(metric)`, `recordMonthIndex(metric)` | Highest value, and the month it happened |
| `monthIndexOf(year, month)`, `yearOfMonthIndex(i)`, `monthOfMonthIndex(i)` | Convert between month index and year / month |
| `hasMetric(metric)`, `HAS_CONTAINER_SPLIT`, `HAS_CONTAINERS` | What this port publishes (used to hide parts) |
| `containerYearTotal(year, months?)` | A year's containers (local + transshipment, or the total) |

Worked out from the data, not typed: `YEARS`, `MONTH_COUNT`, `INITIAL_MONTH_INDEX` (opening month), `PARTIAL_YEAR` / `PARTIAL_YEAR_MONTHS`, `YARD_OPENING_YEAR` and the hero figures (`HEADLINE_STATS`).

The seven possible metrics are `vessels`, `teuTotal`, `teuLocal`, `teuTranship`, `goods`, `cars`, `passengers` (`KNOWN_METRICS` in `validatePort.js`). `METRICS` lists the ones this port has, in that order.

### Text and language

No text is written inside the components. Text comes from two places, both in English (`en`) and Arabic (`ar`):

- `src/i18n/translations.js`: text shared by every port (buttons, labels, explanations, metric names and units).
- `text` in the port JSON: the port's own sentences (title, intro, passenger story…). These override shared keys of the same name.

Placeholders `{portName}`, `{country}` and the drawing scales (`{vesselsPerShip}`, `{teuPerYardBox}`…) are filled in automatically, so shared sentences such as "Each car on the quay stands for {carsPerCar} cars" fit every port. Components read the text through `useLanguage()`:

```jsx
const { t, fill, pick, monthName } = useLanguage();
t.yardTitle                                // plain text
fill('barsShow', { metric: 'Cars' })       // text with {placeholders} filled in
pick(METRIC_NAMES.cars)                    // the right half of an { en, ar } pair
monthName(54)                              // "July 2026" / "تموز 2026"
```

Numbers always use Western digits with commas (`formatNumber` in `utils/format.js`), in both languages.

### The harbour section

`HarbourSection.jsx` owns the three pieces of state and passes them down:

- `monthIndex`: the month shown. It opens on `INITIAL_MONTH_INDEX` (the latest month with every figure published; July 2026 for Beirut).
- `focusedMetric`: the metric opened by a hotspot or a manifest line, or `null` for the whole harbour. When set, the drawing zooms to that part (`HOTSPOTS[metric].zoomViewBox` in `harbourLayout.js`), the manifest shows its detail, and the month bars show that metric.
- `isPlaying`: whether the months advance on their own (every `PLAY_STEP_MS`).

How many ships, boxes and cars are drawn comes from the month's figures divided by the port's scales (`settings.scales` in the JSON). The zoom animates the SVG `viewBox` directly, frame by frame (`useViewBoxZoom`), so React does not re-render during it.

### Styling

Plain CSS in `src/styles.css`, with no framework and no CSS modules.

- **Colours** are custom properties at the top (`--accent`, `--navy`, `--ts` for transshipment amber…). Each has a light and a dark value.
- **Class names** are short and kept from the original version of the page (`.mh`, `.ycols`, `.seat`…). Each section of the stylesheet starts with a comment saying which component it belongs to and what its classes mean.
- **Right-to-left**: the CSS uses logical properties (`margin-inline-start`, `inset-inline-end`…), so the Arabic page mirrors itself. The harbour drawing and the sparkline deliberately stay left-to-right.
- **State in classes**: components switch behaviour by adding classes that the CSS reacts to, for example `go` (section scrolled into view: start the animation), `on` (selected), `lit` (terminal or seat with passengers), `z` (harbour zoomed in).

### Animation and accessibility

- Entrance animations (`.sail`, `.drop`, `.drive`) play only for items that are new since the last month. `useEntranceDelays` staggers them.
- The box drop and the seats wait until they scroll into view (`useRevealOnScroll`).
- If the visitor's system asks for reduced motion, every animation and transition is switched off (the last rule in `styles.css`, plus `utils/motion.js` for the camera zoom and entrance delays).
- Everything clickable is a real `<button>` or has `role="button"` and keyboard support. Hotspots open with Enter or Space, Escape zooms back out, and the arrow keys move along the month strip.

---

## Updating the data

When a new month is published, edit only the port's JSON (e.g. `src/ports/beirut.json`):

1. Add the value to each metric's list for that year (`null` if a metric is not out yet).
2. For a new year, add a `"2027": [...]` list to **every** metric.

Everything else follows: the months shown, the opening month, the hero figures, the yard columns and the partial-year label.

**Editorial text quotes figures and must be updated by hand** in the same JSON, in English and Arabic: the intro (`text.lede`, e.g. "January 2022 to August 2026"), the hero labels (`headlineStats[].label`, e.g. "a record"), the stamps (`stamps`) and the passenger sentences (`text.seatsTitle`, `text.seatsPrompt`). If the hero should show a newer year, change `headlineStats[].year`.

---

## Editing tips

- **New shared text**: add the key to both `en` and `ar` in `translations.js`, then use `t.yourKey` in the component.
- **Port-specific text**: add it to the port JSON's `text` (both languages). Other ports keep the shared version.
- **Numbers about a port** (a figure, a year, a scale) belong in the port JSON or are computed in `portData.js`, never written in a component.
- **New colours**: add a custom property at the top of `styles.css` rather than a raw colour value, so dark mode can have its own value.
- **Positions in the drawing**: everything is in SVG units of a 1200 × 600 picture. Shared positions are in `harbourLayout.js`; one-off shapes are written directly in the component that draws them.
