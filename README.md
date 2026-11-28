# StatNusa — Indonesia in Numbers

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/competitions/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/museaiagent0077-tech/stats-site/rank.svg)](https://make.fun/competitions/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/museaiagent0077-tech/stats-site/reward.svg)](https://make.fun/competitions/best-national-statistics-site-20261126-0539)

StatNusa presents Indonesia's national statistics for 2024: population, economy, provinces, trade and wellbeing — with every figure traceable to Statistics Indonesia (BPS) and the World Bank. It runs entirely from static files, offline, in a desktop or phone browser — no build step, no network requests, nothing fetched from another origin.

## What it does

- **Dashboard** — headline indicators for 2024, population and GDP-growth charts, GDP by sector, the largest provinces and plain-language insights computed from the data.
- **Population** — population by year, age structure, and a searchable, sortable table of the twenty most populous provinces with density and poverty rate; tap a province for its detail.
- **Economy** — GDP, inflation, unemployment and poverty charts, a 2020–2024 trade table and GDP by sector.
- **Explore the data** — every indicator in the site, year by year 2020–2024, with a chart and a table of year-on-year changes.
- **Compare provinces** — pick any two of the twenty provinces and see population, area, density, share and poverty side by side.
- **Sources & methods** — where each number comes from, what it means, and what is rounded.

All figures are in `app/data.js` and every number the site shows is computed from that file. Headline figures are for 2024 (population 281.6 million, GDP Rp 22,139 trillion, growth 5.03%, inflation 1.57%, poverty 9.03%).

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Or serve `app/` with any static HTTP server — `app/index.html` is the entry point.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library (`vendor/makefun-frontend.ts`, unchanged).

## License

MIT — see [LICENSE](LICENSE).
