# Security headers design

Implement the user's approved variant 1 for the existing static Next.js website on Vercel. Add `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, a Permissions Policy disabling camera, microphone and geolocation, and a Content Security Policy on every route.

Keep static prerendering and the current dependencies. Use `next.config.ts`; leave the existing Vercel-managed HSTS policy unchanged. Do not deploy or send real contact messages.

CSP allows first-party resources, inline scripts required by the current Next.js build, inline styles used by the UI, images including data/blob previews, and cdnjs styles/fonts. Native form submissions may go to Web3Forms, including its documented success destination. Block object embeds, frames and external framing, and restrict the base URL. Development additionally permits eval and WebSocket connections for Next.js tooling; production must not permit eval.

Start validation with `CSP_REPORT_ONLY=true`, then validate the enforced production default. Report-only violations are inspected in the browser; no report collection backend is added. Document the inline-script limitation and the report-only switch. Strict hash-based CSP is deferred; nonce-based dynamic rendering was not selected.

Verification covers HTTP headers on all five pages, a static file and a missing route; static production output; browser navigation, translations, theme, mobile menu, gallery/lightbox, image/font loading and contact submission intercepted before any external request. Confirm CSP actually blocks an unapproved external source. Preserve existing layout and content.
