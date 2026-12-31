# Shiv Shakti Kirana Store - Frontend

A responsive, single-page informational website built with React, Vite and Tailwind CSS.

## Setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Edit store information

Change the dummy values in `src/storeInfo.js`:
- `name`, `tagline`, `description`
- `address`
- `phoneDisplay`
- `phoneLink` (country code + number, digits only)
- `whatsappNumber` (country code + number, digits only)
- `openingTime`, `weeklyOff`
- `mapQuery` (the exact shop name/address used for Google Maps)

## Shop photo

Put your photo at `public/images/store-front.jpg`, or change `storePhoto` in `src/storeInfo.js`.

## Build

```bash
npm run build
npm run preview
```

No backend, database, login, product catalogue, cart, order or payment feature is included.