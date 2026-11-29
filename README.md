# AngkaNusa — Indonesia dalam Angka

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Berthold-tech/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Berthold-tech/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

A national statistics site for **Indonesia**, built from verified BPS figures
for 2024–2025. Six headline indicators on the home page, seven hash-routed
pages, hand-drawn SVG charts, a sortable and searchable table of the 10 most
populous provinces, per-page CSV downloads, and a small calculator — all
offline, from static files, with no network requests, no trackers and no
external libraries.

## Headline figures (all BPS)

| Indicator | Value | Period |
|---|---|---|
| Population | 284.67 million | SUPAS 2025 |
| Nominal GDP | Rp23,821.1 trillion | 2025 |
| Economic growth | 5.11% | 2025 |
| Inflation (y-on-y) | 1.57% | 2024 |
| Open unemployment (TPT) | 4.91% | Aug 2024 |
| Human Development Index | 75.90 | 2025 |

Every figure on the site names its source and year. Figures that could not
be verified independently (gini ratio, 2020–2023 inflation, 2021–2023 TPT,
poverty by province, provincial HDI except DKI Jakarta, life expectancy)
are shown as "—", never guessed. See the **Tentang** page in the site for the
full source list and the list of figures deliberately left out.

## Pages

- **Beranda** — 6 headline cards, population line chart 2010–2025, GDP bar
  chart 2021–2025, island donut (Java 55.65%, Sumatra 21.89%)
- **Penduduk** — population series, island split, top-10 provinces chart
- **Ekonomi** — GDP, growth 2021–2025, GDP per capita, 2024 trade
  (exports US$264.70 B, imports US$233.66 B, surplus US$31.04 B), plus a
  GDP-per-capita-per-month calculator
- **Harga & Kerja** — inflation 2024 vs the Bank Indonesia target band,
  TPT 4.91% with 2005/2020 context, labour force 152.11 million
- **Kesejahteraan** — poverty 8.57% (24.06 million people, Sep 2024), HDI
  2020–2025, HDI components 2024, DKI Jakarta HDI 84.15
- **Provinsi** — sortable + searchable table of the 10 largest provinces,
  click a row for detail, CSV download
- **Tentang** — methodology, full source list, what is not shown and why

## Run it

```sh
node serve.ts        # http://localhost:8080
```

Open `app/index.html` directly in a browser works too — the site is plain
static files.

## Build the dossier

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output directory and writes `dossier.json`. Running it twice produces
byte-identical output.

## Sources

All figures are from Badan Pusat Statistik (BPS) releases and official
summaries: SUPAS 2025 (BRS No. 51/05/Th. XXIX, 5 May 2026), GDP release
5 Feb 2026, inflation release 2 Jan 2025, Sakernas August 2024, HDI release
5 Nov 2025, BPS 2024 infographics, and trade figures via Kemenkeu (BKF).
Each figure on the site names its source and year.
