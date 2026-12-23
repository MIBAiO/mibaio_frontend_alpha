# MIBAiO website

The [MIBAiO website](https://www.mibaio.in/) introduces retrofit smart-home kits and includes an interactive room demo. The site uses React and Vite and runs as static files on AWS Amplify Hosting.

## Develop locally

Use Node.js 24 and the committed npm lockfile. Run these commands from the repository root.

```sh
npm ci
npm start
```

Open the URL Vite prints in the terminal. Use `npm run build` to write the production build to `dist/`.

## Verify a release

```sh
npm run build
npx playwright install chromium
npm test
```

The tests cover desktop, phone, and tablet views, the room demo, product URLs, metadata, contact details, and public mode. On Windows, use `$env:PLAYWRIGHT_CHANNEL = 'msedge'` in PowerShell to run the suite with an installed copy of Microsoft Edge.

## Where to make changes

| Area | Files |
| --- | --- |
| Homepage, design, and shared navigation | [src/showcase/](src/showcase/) |
| Product specifications, photos, and listed prices | [products.js](src/showcase/products.js) |
| Page titles, descriptions, and canonical URLs | [publicPages.mjs](src/publicPages.mjs) |
| Sitemap and AI reader guide | [sitemap.xml](public/sitemap.xml), [llms.txt](public/llms.txt) |
| Amplify routing | [amplify-rewrites.json](amplify-rewrites.json) |

The live site runs in public mode with `VITE_API_BASE_URL` unset. The room demo simulates the products. Account access, checkout, contact form submission, and device control depend on separate services. Use email and WhatsApp for inquiries.

See [MAINTENANCE.md](MAINTENANCE.md) for publishing to the existing Amplify app, rolling back a deployment, managing DNS, and checking Search Console.
