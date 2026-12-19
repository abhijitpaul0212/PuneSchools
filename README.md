# Pune Class 1 School Explorer (AY 2028–29)

Interactive static web dashboard comparing **51 English-medium schools** anchored around **Majestique Evolvus, Central Kharadi (near BNY), Pune**—with open-ended search radius, multi-grade fee progression, Class 1 admission/lottery rules, Google Maps links & directions, bus availability, **collective multi-source reviews** (Reddit `r/pune`, Google Maps, Ezyschooling, SchoolScout, Yellow Slate, Justdial), and **objective official records** (CBSE/ICSE/IB affiliation numbers, staff counts, board pass rates, and Mandatory Public Disclosures).

## File Structure

- `index.html` — Single self-contained file (default entry for GitHub Pages; zero build step).
- `modular.html` — Development entry that loads split files below for cleaner editing.
- `css/styles.css` — Custom styles and scrollbar/chip helpers.
- `data/schools.js` — `LOCATIONS` and all `51` `SCHOOLS` records (fees, STR, bus, admission criteria, websites, addresses).
- `data/reviews.js` — `COLLECTIVE_REVIEWS` keyed by school `id` (Reddit `r/pune`, portal ratings, 1–3★ watchouts, official records & MPD links).
- `js/app.js` — Filtering, search, Google Maps URL helpers, Chart.js analytics, compare matrix, modal drawer, and CSV export.

> **Tip:** To update data cleanly later, edit `data/schools.js` or `data/reviews.js` (and keep `index.html` in sync, or rename `modular.html` to `index.html` once you deploy the modular structure).

## Push to GitHub (`PuneSchools`)

Unzip this folder locally, open a terminal inside `PuneSchools/`, and run:

```bash
git init
git add .
git commit -m "Initial commit: Pune Class 1 School Explorer (51 schools)"
git branch -M main
git remote add origin https://github.com/abhijitpaul0212/PuneSchools.git
git push -u origin main
```

## Enable GitHub Pages (Live URL)

1. Open your repository on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Your live portal will be published at `https://abhijitpaul0212.github.io/PuneSchools/`.
