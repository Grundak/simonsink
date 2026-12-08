# Security Headers Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Add and verify the user's approved baseline security headers while keeping static rendering and existing functionality.

**Architecture:** One Next.js header rule covers pages, assets and missing routes. CSP has an explicit report-only switch and an enforced default, with development-only allowances for Next.js tooling.

**Tech Stack:** Existing Next.js 15, TypeScript, Node.js and installed Chrome; no new application dependencies.

**Spec:** `docs/superpowers/specs/2026-12-08-security-headers-design.md`

## Global Constraints

- Continue in the user-selected checkout used by the local preview.
- Keep static prerendering, existing UI and Vercel-managed HSTS.
- Do not deploy, push, commit or send real contact messages.
- Production CSP must not allow eval or arbitrary external resource hosts.

## Review Focus

- All five pages, static assets and 404 responses receive the headers.
- Next.js hydration, client navigation and development tooling remain usable.
- CDN fonts, gallery previews and lightbox images remain permitted.
- Native Web3Forms POST and success redirects remain permitted.
- Report-only mode is explicit; the finished production default enforces CSP.

## Task 1: Configure and verify the headers

**Files:** Modify `next.config.ts`, `package.json` and `README.md`; create `scripts/check-security-headers.mjs`.

- [x] Add an HTTP integration check and confirm that the current server fails because the headers are absent.
- [x] Add the shared headers and environment-aware CSP, plus an npm verification command and documentation.
- [x] Build and run production in report-only mode; check the headers and browser violations during normal interactions.
- [x] Build and run the enforced production default; repeat HTTP checks and verify browser behavior, including a blocked external source and an intercepted contact submission.
- [x] Review the final diff independently, resolve material findings and restore the local development preview.

## Execution record

- User approved variant 1 after the proposal in chat. The design above records that approval; no additional design gate is needed.
- Work stays in the established user-selected checkout. Build validation will temporarily stop the development server to avoid sharing its `.next` directory.
- The repository has no existing test command. The new HTTP check validates served behavior and can be reused after deployment.
- RED: the HTTP check against the original development server failed on `/` because `X-Content-Type-Options` was absent, as expected.
- Report-only production build passed; all five routes remain static. All seven HTTP checks passed. Browser checks passed for hydration, both languages, theme, CDN fonts, client navigation, 26 gallery images, lightbox, About image, mobile menu and guide anchors. An intentional disallowed script produced a report-only violation and still executed, confirming observation works. The intercepted native form POST and external success redirect passed without sending a message.
- Independent read-only review found no configuration defect. It identified a checker gap: an unapproved `connect-src` could pass, reproduced with a local HTTP fixture. The checker now compares complete source sets and rejects duplicate directives; four negative fixtures were then rejected and the genuine report-only server still passed. A flag-only CLI invocation also reproduced `ERR_INVALID_URL`; arguments are now parsed independently of the optional URL and will be rechecked against the restored development server.
- The build's only warning was the pre-existing missing `metadataBase`, unrelated to these headers. No application dependency was added.
- Enforced production build passed and all pages remained static. All seven HTTP responses passed. Browser checks passed again; the enforced policy blocked both an unapproved script source and an external connection. The native form POST and success redirect were intercepted locally and passed without sending any email.
- Follow-up read-only review confirmed both checker findings resolved, with no remaining actionable issues. Live deployment and real message delivery were intentionally excluded from the review and implementation scope.
- Restored the detached development preview on `http://localhost:3000` as user david and returned generated/new files to david ownership. The previously failing flag-only CLI invocation now passed all seven development HTTP checks. Browser checks also passed in development, including a successful HMR WebSocket handshake. Temporary production servers were stopped.
- Final scope: only Next.js configuration, the npm verification command, README, the HTTP checker and these design/plan records changed. No deployment, commit, dependency update or real form submission occurred.
