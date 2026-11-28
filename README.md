# NusaData — Atlas Statistik Indonesia

[![make.fun bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![make.fun rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Stalkerindie/makefun-natstats/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![make.fun reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Stalkerindie/makefun-natstats/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

NusaData is a static national-statistics site for Indonesia. It runs from the files in `app/` with no build step and no network requests: a dashboard, topic pages for demography, economy, health, education and regions, hand-built SVG charts, a searchable and sortable indicator explorer, year filters, province profiles, and CSV download for the filtered table.

## Run locally

```bash
node serve.ts
```

Then open `http://localhost:8080`.

## Hand in the dossier

```bash
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun frontend library.

## Data note

The figures are rounded public snapshots in the style of BPS, World Bank, and Indonesian ministry releases, each shown with a source and year in the interface. Use the official releases for formal decisions.

## License

MIT. See `LICENSE`.
