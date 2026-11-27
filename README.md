# DealRadar — Black Friday Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/bocork0/makefun-black-friday-deals/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/bocork0/makefun-black-friday-deals/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A Black Friday and Cyber Monday deal finder with 32 real deals, each found and checked by hand on 27 Nov 2026. Every deal shows its product, store, store link, sale price, usual price, discount, and when and where its price was checked — plus an honest verdict on whether it is really a deal.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. The site is plain static files under `app/` — no build step, no network requests; all deals live in `app/data.js`.

To build the entry output:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `out/dossier.json` with the vendored make.fun library.

## What makes a deal real here

Each deal was read in a deals source that names the store (CNN Underscored, 9to5Toys, Product Bible, Redmond Pie, and others — named on every card). The verdict on each deal is honest, not marketing:

* **All-time low** — the lowest price the source has tracked.
* **Strong deal** — a big cut on a real price.
* **Good deal** — a genuine saving, not a record.
* **Routine sale** — a modest cut worth a second look before buying.

The site says on every card when the price was checked and where it was read, and every store link opens the product at its store so you can see the live price before you buy. Prices were read on 27 Nov 2026 and can change.

## Features

* Search across products, brands, stores, and deal notes.
* Filters by category, store, and minimum discount.
* Sort by verdict, biggest % off, biggest $ saving, or price.
* A detail page for every deal with the full price breakdown and the evidence behind its verdict.
* A phone layout that keeps the cards readable on a small screen.

## Layout

* `main.ts` — the program: copies `app/` and `screenshots/` to the output and writes `dossier.json`.
* `app/` — the static site: `index.html`, `style.css`, `data.js` (the 32 checked deals), `filters.js` (filtering and sorting), `render.js` (cards and detail view), `main.js` (controls and routing).
* `serve.ts` — a tiny static server for local testing.
* `vendor/makefun-frontend.ts` — make.fun's dossier library, copied unchanged from the competition kit.
* `screenshots/` — renders of the site's own code, desktop and phone.

## License

MIT — see `LICENSE`.

---

Entered on [make.fun](https://make.fun/?ref=7wt04jdt&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards
