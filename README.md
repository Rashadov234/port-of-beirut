# Port of Beirut, played

An interactive page about the Port of Beirut's monthly figures, January 2022 – August 2026. The figures are drawn as a harbour: ships, containers, cars and a ship that sinks lower with the weight of goods. The page works in English and Arabic.

It is a small static site built with **React 18** and **Vite 5**. It has no back end, no database and no API calls: all figures are in one JavaScript file.

---

## Quick start

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install       # once, creates node_modules/
npm run dev       # local preview at http://localhost:5173, reloads on save
npm run build     # production files in dist/
npm run preview   # serves dist/ locally to check the build
```

`node_modules/` and `dist/` are not part of the source (see `.gitignore`). `npm install` recreates `node_modules/` from `package-lock.json`.

---

## Putting it on the live site

`npm run build` produces a plain static page in `dist/`: `index.html`, plus one CSS file and one JS file in `dist/assets/`. Any static host can serve it. On Vercel, importing the repository is enough: it detects Vite (build command `npm run build`, output folder `dist`).

Before replacing the live page, check:

| | |
|---|---|
| **Header and footer** | Not included. The page starts with the navy title banner and ends after the passenger seats. Add the site's own header and footer around it. The source line that used to be in the footer was: *"Source: Port of Beirut, CAMALL reports issued 4 November 2026. Compiled by the Gherbal Initiative."* |
| **Address (URL path)** | If the page is served from a sub-path rather than the root of a domain, set `base` in `vite.config.js` (there is a comment there). Otherwise the CSS and JS files will not load. |
| **Language** | The page is English. For the Arabic page, change `lang="en"` to `lang="ar"` in `src/App.jsx`. Everything, including right-to-left layout, follows from that. To serve both, build twice, or read the language from the URL at that same spot. |
| **`<head>` tags** | `index.html` only has the title and the Google Fonts link (Cairo). Copy over any description, social-preview tags or analytics from the current live page. |
| **Browser support** | Colours use the CSS `light-dark()` function (supported by browsers since 2024: Chrome 123, Safari 17.5, Firefox 120). Older browsers show the page without its colours. |
| **Dark mode** | The page follows the visitor's system theme. A host page can force one with `<html data-theme="light">` or `data-theme="dark"`. |

---

## Project structure

```
index.html                     Page shell: title, Google Fonts (Cairo), <div id="root">
vite.config.js                 Build settings (set `base` here if served from a sub-path)
src/
  main.jsx                     Entry point: renders <App /> and loads styles.css
  App.jsx                      The page, top to bottom, and the page language
  styles.css                   All styles, one commented section per component

  data/
    portData.js                The monthly figures + helpers to read them
    harbourLayout.js           Drawing positions, zoom targets, scales, colours, timings

  i18n/
    translations.js            All English and Arabic text, metric names and units, the six stamps
    LanguageContext.jsx        Gives components the text for the page language (useLanguage)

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
    Hero.jsx                   Navy banner: title, intro and four 2025 figures
    ChangeBadge.jsx            Green/red "+x.x%" badge
    YardByYear.jsx             Section 2: "The yard, year by year"
    KeyFigureStamps.jsx        Section 3: "Six figures worth stamping" (flip cards)
    PassengerSeats.jsx         Section 4: "784 passengers. Then, silence."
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

### Data: one number per month

All figures live in `MONTHLY_DATA` in `src/data/portData.js`: for each metric, for each year, twelve monthly values. `null` means not published yet.

The rest of the code addresses a month with a single number, the **month index**: 0 = January 2022, 12 = January 2023 … 55 = August 2026. Use the helpers instead of reading `MONTHLY_DATA` directly:

| Helper | Returns |
|---|---|
| `getValue(metric, monthIndex)` | One month's figure, or `null` |
| `sumYear(metric, year, monthCount?)` | Total of a year (or of its first months) |
| `yearToDate(metric, monthIndex)` | Year-to-date total and the same months a year earlier |
| `seriesMax(metric)`, `recordMonthIndex(metric)` | Highest value, and the month it happened |
| `monthIndexOf(year, month)`, `yearOfMonthIndex(i)`, `monthOfMonthIndex(i)` | Convert between month index and year / month |

The seven metric keys are listed in `METRICS`: `vessels`, `teuTotal`, `teuLocal`, `teuTranship`, `goods`, `cars`, `passengers`.

### Text and language

No text is written inside the components. Every sentence is in `src/i18n/translations.js`, once in English (`en`) and once in Arabic (`ar`); both must have the same keys. Components read it through `useLanguage()`:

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

- `monthIndex`: the month shown. It opens on `INITIAL_MONTH_INDEX` (July 2026).
- `focusedMetric`: the metric opened by a hotspot or a manifest line, or `null` for the whole harbour. When set, the drawing zooms to that part (`HOTSPOTS[metric].zoomViewBox` in `harbourLayout.js`), the manifest shows its detail, and the month bars show that metric.
- `isPlaying`: whether the months advance on their own (every `PLAY_STEP_MS`).

How many ships, boxes and cars are drawn comes from the month's figures divided by the scales in `harbourLayout.js` (`VESSELS_PER_SHIP`, `TEU_PER_YARD_BOX`, `CARS_PER_CAR`). The zoom animates the SVG `viewBox` directly, frame by frame (`useViewBoxZoom`), so React does not re-render during it.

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

When a new month is published, in `src/data/portData.js`:

1. Add the value to each metric's array for that year (`null` if a metric is not out yet).
2. Increase `MONTH_COUNT`, and `INITIAL_MONTH_INDEX` if the page should open on the new month.

The harbour, manifest, month bars, sparkline, yard columns and seats update by themselves. **The following text quotes figures or dates and must be updated by hand**, in English and Arabic:

| What | Where |
|---|---|
| Date range in the intro ("January 2022 to August 2026") | `translations.js`: `lede` |
| Four figures in the banner | `Hero.jsx`: `HEADLINE_STATS`; labels `stat…` in `translations.js` |
| Six flip stamps | `translations.js`: `KEY_FIGURES` |
| Passenger sentences ("784 passengers…") | `translations.js`: `statPassengers`, `seatsTitle`, `seatsPrompt` |
| The last, partial year in "The yard, year by year" | `YardByYear.jsx`: `PARTIAL_YEAR`, `PARTIAL_YEAR_MONTHS`, `INITIAL_YEAR`; `translations.js`: `partialYear`, `yardComparisonPartial` |
| Drawing scales (10 vessels per ship, 2,500 TEU per box…) | Constants in `harbourLayout.js` **and** the sentences that quote them in `translations.js` (`key…`, `inHarbourExplainer`, `yardIntro`) |

**Adding a new year** (e.g. 2027) also needs:
- the year added to `YEARS` and to every metric in `MONTHLY_DATA`;
- the number of yard columns changed in `styles.css` (`.ycols`, currently `repeat(5, …)`).

---

## Editing tips

- **New text**: add the key to both `en` and `ar` in `translations.js`, then use `t.yourKey` in the component.
- **New colours**: add a custom property at the top of `styles.css` rather than a raw colour value, so dark mode can have its own value.
- **Positions in the drawing**: everything is in SVG units of a 1200 × 600 picture. Shared positions and scales are in `harbourLayout.js`; one-off shapes are written directly in the component that draws them.
