# Vasilios Seitaridis - Personal Portfolio Website

A multi-page personal portfolio built with React, TypeScript, and React Router. The site showcases my academic coursework in Software Development at Boston University, my resume, distance running race history and personal records, and a photo gallery.

**Live Site:** [https://vaseitar99.github.io/portfolio](https://vaseitar99.github.io/portfolio)

## Pages

* **Home (`/`)**
  A personal biography introduction featuring a profile overview and quick-navigation cards linking to Coursework, Running Results, and the Gallery.

* **Coursework (`/coursework`)**
  A two-column layout highlighting my Master's in Software Development at Boston University alongside cards detailing completed and current graduate computer science courses.

* **Resume (`/resume`)**
  An embedded PDF resume viewer styled within the site layout, paired with a direct download fallback link for mobile browsers.

* **Running (`/running`)**
  A dynamic race dashboard powered by structured JSON data (`runningResults.json`). Automatically calculates Personal Records (PRs) sorted from longest to shortest distance, computes per-mile pace, and provides interactive distance filter pills for the full race history table.

* **Gallery (`/gallery`)**
  A responsive, category-filterable photo grid with a keyboard-accessible Lightbox modal for viewing full-size images from races, outdoors, and travel.

## Technologies Used

* **React & TypeScript (`.tsx` / `.ts`)**
  Used across all pages and components for state management (category filters, active modals), type-safe props, and helper utilities (`runningUtils.ts`) that parse race times and calculate per-mile paces.
* **React Router (`react-router-dom`)**
  Used in `App.tsx`, `Layout.tsx`, `Header.tsx`, and `ScrollToTop.tsx` via `<HashRouter>` for GitHub Pages-compatible client-side routing, active route highlighting (`<NavLink>`), and automatic scroll-to-top resets on navigation.
* **HTML5 SVG (`<svg>`)**
  Used in `Header.tsx` to render a custom scalable vector monogram logo (`VS`) with a linear gradient fill.
* **Semantic HTML5**
  Used across the layout and pages (`<header>`, `<nav>`, `<main>`, `<aside>`, `<article>`, `<figure>`, `<footer>`, and `<iframe>`) for accessible document structure and embedded PDF rendering on the Resume page.
* **CSS3 (Grid, Flexbox & Media Queries)**
  Used in component-scoped stylesheets (`Header.css`, `Footer.css`, `Coursework.css`, `Running.css`, `Resume.css`, `Gallery.css`) for responsive multi-column layouts, sticky navigation, CSS counters on course cards, and keyboard focus indicators.
* **JSON Data Parsing**
  Used on the Running page (`runningResults.json`) to dynamically generate Personal Record cards and populate the sortable/filterable race history table.
* **Create React App, npm & GitHub Pages**
  Used for local development, TypeScript compilation, production bundling, and static deployment via `gh-pages`.

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the local development server:**
   ```bash
   npm start
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Deploy to GitHub Pages:**
   ```bash
   npm run deploy
   ```
