# Quote Builder

A small React web app for building and saving product quotes. Prices are shown in Philippine pesos (PHP).

## Features

- Browse and filter 30 products, with up to 25 products per page.
- Adjust quantities in increments of 1 or 10.
- Get a 10% discount on a product line when its quantity is 100 or more.
- Review quote totals and save quotes in the browser.
- View saved quotes from the same browser.

## locally run manual I
##                    V 

Requires Node.js and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite.

## Scripts

```sh
npm run build    # Create a production build
npm run preview  # Preview the production build
npm run lint     # Run Oxlint
```

Saved quotes use browser `localStorage` and are not synced between devices.

## Illustrations

Product illustrations are from [Irasutoya](https://www.irasutoya.com/), credited to Takashi Mifune. Six illustrations are reused across the catalog. Review the [Irasutoya usage terms](https://www.irasutoya.com/p/terms.html) before redistributing or using the app commercially.
