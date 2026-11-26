# national-statistics-site-20261126

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/gokonk-7/national-statistics-site-20261126/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/gokonk-7/national-statistics-site-20261126/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

NusaStats — Indonesia in numbers. A national statistics site that answers the questions people actually ask: how many people live here, how big the economy is, where people live, how long they live. Every figure carries its source and year, every control works, and the whole site is static files that run offline — no network requests, no tracking, no cookies.

The angle: a statistics site written as questions, not tables. Six pages — Overview, People, Economy, Regions, Daily life, Methods & sources — with hand-drawn SVG charts (GDP trend, sector shares, a population pyramid, life expectancy), a searchable and sortable table of all 38 provinces, and a year slider on the GDP chart.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a desktop browser or on a phone. Or serve `app/` with any static server — `app/index.html` is the entry point and every file it loads sits under `app/`.

To build the hand-in dossier:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=sqj6a0rx&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
