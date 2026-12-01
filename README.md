# Port of Beirut, played

An interactive, bilingual (English / Arabic) walk through the Port of Beirut's monthly figures, January 2022 – August 2026. Built with React + Vite.

## Run it locally (VS Code)

1. Install [Node.js](https://nodejs.org) 18 or newer.
2. Open this folder in VS Code, then open a terminal (**Terminal → New Terminal**).
3. Install the dependencies once:
   ```bash
   npm install
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```
   Open the address it prints (usually http://localhost:5173).

To check the production build locally: `npm run build` then `npm run preview`.

## Deploy to Vercel

**From GitHub:** push this folder to a GitHub repository, then in Vercel choose **Add New → Project**, import the repo and click **Deploy**. Vercel detects Vite automatically (build command `npm run build`, output folder `dist`).

**From the command line:**
```bash
npm i -g vercel
vercel
```

## Project structure

```
index.html                     Page shell, title and Google Fonts (Cairo)
src/
  main.jsx                     Mounts <App /> and loads the stylesheet
  App.jsx                      Page layout: site header, hero, four sections, footer
  styles.css                   All styles, one section per component (class names kept from the original page)

  data/
    portData.js                Monthly figures + helpers (getValue, sumYear, yearToDate…)
    harbourLayout.js           Drawing positions, zoom targets, scales, timings

  i18n/
    translations.js            All English and Arabic text, metric names/units, the six stamps
    LanguageContext.jsx        Current language (English by default), right-to-left for Arabic, text helpers (useLanguage)

  utils/
    format.js                  Number, percentage and template formatting
    motion.js                  Reads "prefers reduced motion" once

  hooks/
    useEntranceDelays.js       Staggered entrance animations for ships, boxes and cars
    useViewBoxZoom.js          Animated camera zoom on the harbour SVG
    useRevealOnScroll.js       Starts animations when a section scrolls into view
    useElementSize.js          Measures the sparkline container

  components/
    SiteHeader.jsx             Sticky top bar: logo, icon links, "Sections" menu
    Hero.jsx                   Navy header: title, intro and 2025 figures
    ChangeBadge.jsx            Green/red "+x.x%" badge
    YardByYear.jsx             "The yard, year by year"
    KeyFigureStamps.jsx        "Six figures worth stamping" flip cards
    PassengerSeats.jsx         "784 passengers. Then, silence."
    Footer.jsx
    harbour/
      HarbourSection.jsx       Section state: month, opened metric, playback
      HarbourScene.jsx         The SVG harbour, drawn back to front
      SceneDefs.jsx            Gradients, clip path, ship and car icons
      City.jsx                 Generated skyline
      CargoShip.jsx            Big ship that sinks with goods tonnage
      QuayCranes.jsx           Gantry cranes with hoisted containers
      PassengerTerminal.jsx    Terminal that lights up when there were passengers
      MonthlyItems.jsx         Ships, yard boxes and cars that follow the month
      Hotspots.jsx             Tappable markers that open a metric
      Manifest.jsx             Side card: harbour log or one metric in detail
      Sparkline.jsx            Clickable line chart in the metric detail
      MonthLog.jsx             Play / prev / next and the month bar strip
```

## How it fits together

- **Month index.** Every month is one number: 0 = January 2022, 12 = January 2023 … 55 = August 2026. `getValue(metric, monthIndex)` in `portData.js` returns the figure, or `null` if it is unpublished or out of range.
- **Language.** `useLanguage()` gives each component the current text (`t`), plus helpers to fill `{placeholders}` (`fill`), pick from `{ en, ar }` pairs (`pick`) and name a month (`monthName`). The page shows English; changing the starting value in `LanguageContext.jsx` to `'ar'` shows Arabic and sets `dir="rtl"` on `<html>`. The CSS uses logical properties, so the layout mirrors on its own.
- **Styling.** Plain CSS in `styles.css`, with no CSS framework. The short class names (`.mh`, `.ycols`, `.seat`…) come from the original page. Each section of the stylesheet starts with a comment saying what its classes mean.
- **Animation.** Entrance animations are CSS classes (`.sail`, `.drop`, `.drive`) given staggered delays by `useEntranceDelays`. With "reduce motion" switched on in the visitor's system, all animation is turned off (`utils/motion.js` and the end of `styles.css`).
- **No back end.** Everything is static. `npm run build` writes plain HTML, CSS and JS to `dist/`.

## Updating the data

All figures live in `src/data/portData.js` (`MONTHLY_DATA`). When a new month is published:

1. Add the value to each metric's array for that year (`null` if a metric is not out yet).
2. Increase `MONTH_COUNT`, and `INITIAL_MONTH_INDEX` if the page should open on the new month.

Charts, the harbour, the manifest and the seats update by themselves. **This text quotes figures or dates and must be updated by hand:**

| What | Where |
|---|---|
| Date range in the intro ("January 2022 to August 2026") and the source date | `translations.js`: `lede`, `source` (English and Arabic) |
| Four hero figures | `Hero.jsx`: `HEADLINE_STATS`, labels `stat…` in `translations.js` |
| Six flip stamps | `translations.js`: `KEY_FIGURES` |
| Passenger sentences ("784 passengers…") | `translations.js`: `statPassengers`, `seatsTitle`, `seatsPrompt` |
| Last, partial year in "The yard, year by year" | `YardByYear.jsx`: `PARTIAL_YEAR`, `PARTIAL_YEAR_MONTHS`; `translations.js`: `partialYear`, `yardComparisonPartial` |
| Drawing scale (10 vessels per ship, 2,500 TEU per box…) | `harbourLayout.js` constants **and** the matching sentences in `translations.js` (`key…`, `inHarbourExplainer`, `yardIntro`) |

**Adding a new year** (e.g. 2027) also needs: the year added to `YEARS` and to every metric in `MONTHLY_DATA`, and the column count of the yard changed in `styles.css` (`.ycols`, currently `repeat(5, …)`).
