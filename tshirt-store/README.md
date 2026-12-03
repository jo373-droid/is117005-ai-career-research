# OFFTRAIL / GOODS — prototype tee store

An explorer-minded concept storefront for one plain white T-shirt. The experience uses a product-first layout, clear sample product details, and a demo-only checkout. It does not process payments or collect customer contact details.

## Run locally

```sh
npm install
npm run dev
```

Build the static storefront with `npm run build`.

## Demo order behavior

The demo total is calculated from a sample $24 item price and quantity; shipping and tax are not modeled. Placing a demo order creates a reference, saves the selected size, quantity, and total in browser `localStorage`, and restores the same values after reload. The saved record contains no personal or payment information.

Fabric composition, care, fit, and garment measurements are labeled as placeholders. Replace them with verified product information before using this as a real store.
