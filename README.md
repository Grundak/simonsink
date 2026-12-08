This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Gallery photos

Original photos live in `public/images/gallery`. `npm run dev` and `npm run build` automatically prepare responsive WebP copies and small embedded previews in `public/images/gallery/optimized`. These generated files are ignored by Git; originals remain unchanged. Both the gallery and lightbox use the prepared copies without resizing photos during a page request.

After adding or replacing photos while the development server is running, run `npm run prepare:gallery` and refresh the gallery. Unchanged photos are reused. The display order is configured in `app/gallery/page.tsx`.

## Security headers

`next.config.ts` adds CSP, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy` to pages, static files and 404 responses. Static prerendering remains enabled. HSTS is supplied by Vercel; its existing policy is not overridden here. A standalone `output: 'export'` deployment would need equivalent header rules on its host instead.

CSP is enforced by default. It permits the site's own assets, cdnjs styles/fonts, image previews, and native form submissions to Web3Forms including its success redirects. Regular links to Reservio and social networks continue to work. Camera, microphone, geolocation, object embeds and framing are disabled.

The baseline policy permits inline scripts required by the current static Next.js build and inline styles used by the UI. This limits its protection against injected inline JavaScript; strict hash-based CSP is a separate improvement. `unsafe-eval` and WebSocket allowances are included only in development, and HTTPS upgrading only in production.

To inspect CSP violations without blocking resources, build and start in report-only mode:

```bash
CSP_REPORT_ONLY=true npm run build
CSP_REPORT_ONLY=true npm run start
```

Inspect the browser console while navigating and using the site. No remote report collection endpoint is configured. To enforce CSP again, unset `CSP_REPORT_ONLY`, rebuild and restart; changing the variable after a production build does not rewrite its generated header rules.

Check an enforced production server or deployment with:

```bash
npm run check:security -- http://localhost:3000
npm run check:security -- https://www.realbrandink.com
```

Append `--report-only` when checking a report-only build, or `--development` when checking `npm run dev`. The check only fetches pages and a static file; it never submits the contact form. Local changes affect the public site's scan only after deployment.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
