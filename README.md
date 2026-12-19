# Pune Class 1 School Explorer (AY 2028–29)

Interactive static web dashboard comparing **51 English-medium schools** anchored around **Majestique Evolvus, Central Kharadi (near BNY), Pune**—featuring step-by-step **How to Get Admission** guides (including IAF Priority I–V & KVS online lottery), open search radius, multi-grade fee progression, Google Maps links & directions, bus availability, **collective multi-source reviews**, and **objective official records**.

## File Structure

- `index.html` — Standalone single-file build served automatically by GitHub Pages.
- `modular.html` — Split-file dev entry (`css/styles.css`, `data/schools.js`, `data/reviews.js`, `data/admissions.js`, `js/app.js`).
- `data/admissions.js` — Step-by-step Class 1 admission guides, windows, documents checklists, contacts, and portal links (with tailored fallbacks for Lottery, FCFS, Minority, KV, and Defence schools).

## Updating GitHub

Copy these updated files into your local `PuneSchools` folder and run:

```bash
git add .
git commit -m "Add step-by-step How to Get Admission guides for all 51 schools"
git push origin main
```
