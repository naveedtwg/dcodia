# OneOrbit Systems website

Company profile for **OneOrbit Systems** — a Lahore software house that takes custom software and web projects, and markets **WorkTre**.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (default `http://localhost:5173`).

## What is on the site

- Home, Services, Work, About, Contact — studio pages for inbound project work
- WorkTre — product page that sends buyers to [welcome.worktre.com](https://welcome.worktre.com/)
- Contact form opens the visitor’s mail app to `hello@oneorbitsystems.com`

Edit phone, email, and copy in `src/content.ts`.

## Build

```bash
npm run build
npm run preview
```

Deploy the `dist` folder to Vercel, Netlify, or any static host. For pretty URLs on a static host, rewrite unknown paths to `index.html`.
