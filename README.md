# LegacyScent — Perfume Catalog Demo

**Responsive perfume catalog prototype** built with React, TypeScript, and Vite.

> **Demo only:** This is a portfolio prototype, not an operational e-commerce store. Orders are not processed, and prices, product availability, and any business contact details must be verified independently before real-world use.

## What it demonstrates

- A responsive catalog interface with search and product-format filters.
- Product detail views and perfume presentation variants.
- A client-side shopping cart with quantity updates and price calculations.
- A copyable **demonstration order summary**.
- A JSON-backed product catalog with separately organized UI components.

The cart is **session-local** and does not submit purchases, reserve inventory, process payments, or integrate with a production backend.

## Technology

- React 19
- TypeScript
- Vite
- CSS

## Structure

```text
src/
  App.tsx           # Catalog page and navigation
  ProductDetail.tsx # Product information
  CartPanel.tsx     # Cart interface
  cart.ts           # Cart and total calculations
  catalog.ts        # Catalog normalization and display helpers
  filters.ts        # Search and filtering
  styles.css        # Responsive UI styles
products.json       # Demonstration catalog data
public/catalog/     # Catalog imagery
```

## Run locally

Requires Node.js 22 or a compatible version supported by the installed Vite release.

```bash
npm ci
npm run dev
```

Vite prints the local URL in the terminal.

## Validate and build

```bash
npm run build
npm run preview
```

The build script runs the TypeScript check followed by the Vite production build.

## Deployment

For Vercel, import the repository and use:

| Setting | Value |
| --- | --- |
| Framework | Vite |
| Install | `npm ci` |
| Build | `npm run build` |
| Output directory | `dist` |

A successful build does not imply that product details, contacts, or fulfillment workflows are verified.

## Current scope and limitations

- The catalog is loaded from local JSON rather than a live inventory service.
- Prices and availability are **demonstration data subject to confirmation**.
- The cart does not persist orders to a database.
- Checkout, payments, administration, and inventory synchronization are not implemented.
- This repository is a **software demonstration**, not evidence of a paid client engagement.

## Content and permissions

Before publishing or sharing a live demonstration, confirm permission to use any business names, social-media identifiers, phone numbers, product photography, and marketing images. Replace unverifiable contact details and unlicensed content with fictional/demo assets.

---

*Portfolio focus: React · TypeScript · Vite · Responsive UI · Client-Side State*


