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
  App.jsx                      Page layout: hero, four sections, footer
  styles.css                   All styles (unchanged from the original page)

  data/
    portData.js                Monthly figures + helpers (getValue, sumYear, yearToDate…)
    harbourLayout.js           Drawing positions, zoom targets, scales, timings

  i18n/
    translations.js            All English and Arabic text, metric names/units, the six stamps
    LanguageContext.jsx        Current language, RTL switch, text helpers (useLanguage)

  utils/
    format.js                  Number, percentage and template formatting
    motion.js                  Reads "prefers reduced motion" once

  hooks/
    useEntranceDelays.js       Staggered entrance animations for ships, boxes and cars
    useViewBoxZoom.js          Animated camera zoom on the harbour SVG
    useRevealOnScroll.js       Starts animations when a section scrolls into view
    useElementSize.js          Measures the sparkline container

  components/
    Hero.jsx                   Navy header with the language switch and 2025 figures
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

## Updating the data

All figures live in `src/data/portData.js` (`MONTHLY_DATA`). When a new month is published:

1. Add the value to each metric's array for that year.
2. Increase `MONTH_COUNT` (and `INITIAL_MONTH_INDEX` if you want the page to open on the new month).
3. Update any text that quotes figures (hero stats in `Hero.jsx`, stamps and sentences in `translations.js`).
