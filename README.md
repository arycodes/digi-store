# digi-store

A small Next.js (App Router) template for selling or listing digital products. This README explains how to clone the repo, run it locally, where to add your products, how product links work, and deployment tips.

## Requirements

- Node.js 18+ (recommended)
- pnpm, npm or yarn (instructions use pnpm where appropriate)

## Clone

Open a terminal and run:

```powershell
git clone https://github.com/arycodes/digi-store ; cd digi-store
```

## Install

This project uses the normal Next.js setup. From the project root run:

```powershell
pnpm install
# or npm install
# or yarn
```

## Run in development

Start the Next.js dev server:

```powershell
pnpm dev
# or npm run dev
# or yarn dev
```

Open http://localhost:3000 in your browser.

## Where to add your products

Products are defined in the TypeScript array at `app/Assets/products.tsx`.

- Open `app/Assets/products.tsx`.
- Each product is a plain object. Minimal shape used by the UI:

```ts
{
  id: number,           // unique numeric id used to build product link: /product/<id>
  name: string,
  description: string,
  icon?: string,        // optional - currently unused, reserved for future
  price?: string,
  purchaseUrl?: string, // optional external purchase link
  category?: string,    // used to pick an icon and label
  liveUrl?: string      // optional - link to a live demo site
}
```

Example entry (copy into the `products` array):

```ts
{
  id: 10,
  name: "My Awesome Template",
  description: "A fully responsive landing page template built with Next.js and Tailwind.",
  price: "₹199",
  purchaseUrl: "https://example.com/buy/my-awesome-template",
  category: "Templates",
  liveUrl: "https://my-awesome-template-demo.example.com"
}
```

Notes:
- The `id` should be unique. The product pages and product grid use `/product/<id>` for links (see `components/product-grid.tsx`).
- Add, remove or edit objects in the `products` array to update what's shown on the site.

## Where to place product images / assets

Static public assets should go in the `public/` directory at the repo root.

- Example: place product images at `public/images/products/<your-image>.png`.
- Reference them in your UI by their path starting at `/`, e.g. `/images/products/my-image.png`.

At the moment the starter project uses an `icon` string on the product object but doesn't render it. If you want to surface images in `ProductCard`, edit `components/product-card.tsx` to render an `<img src={product.image || '/images/default.png'} alt={product.name} />` where appropriate.

## Links and routing

- Product listing page uses `components/product-grid.tsx`, which reads the `products` array and links each product to `/product/<id>`.
- If you add a product with `id: 25`, its page link will be `https://your-site.com/product/25` (or `http://localhost:3000/product/25` in dev).

## Build for production

```powershell
pnpm build
pnpm start
# or npm run build && npm run start
```

## Deployment tips

- Vercel: this is a Next.js app, so connecting the Git repository to Vercel will auto-deploy it. Ensure the root directory is selected and the Framework Preset is "Next.js".
- Netlify: you can deploy a Next app with adapter support, but Vercel is the easiest for Next features.
- Environment variables: if you add any runtime secrets (APIs, keys), set them in your hosting dashboard.

## Contributing

PRs welcome. Keep product sample data in `app/Assets/products.tsx`. Add UI changes under `components/` and pages under `app/`.
