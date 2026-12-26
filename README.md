# LiveGreen International

This is an updated Vercel implementation of the LiveGreen building solutions website for Smasimho97/livegreen-vibe. It includes English and Simplified Chinese pages, 42 distinct editorial photos with multiple display sizes, four downloadable project worksheets, and three business inquiry forms.

## Review before merging

This version uses the existing repository and a small Node.js renderer. The original React/Vite source, assets, dependency lock and Git history remain available. The repository-level Vercel configuration switches this branch to the Other preset with two functions and static assets in dist. It does not change domain records, the project owner, or any external service settings. The old site is available locally through npm run dev:legacy or npm run build:legacy after installing the existing dependencies.

Run npm run dev for the updated site, npm run build for tests plus deployment asset output, and npm run preview for local testing of the build. Build excludes the old static robots.txt and sitemap.xml because the renderer returns current routes. The new runtime uses no third-party dependencies.

1. The proposed changes are on a separate review branch. Confirm Vercel’s production branch before merging.
2. Run `npm test` or `npm run build` from the project root using Node.js 22 or newer. This package has no third-party runtime dependencies. Tests use simulated mail responses.
3. Check a Vercel preview before merging. Open the English and Chinese homepages, the ADU collections, an older .html link, a worksheet, and the contact page. Test light images with `?lite=1`. The old link `/contact?project=urban-adus&model=california-800` should select only California 800.
4. Confirm the intended delivery mode and verify all three forms. Review the production deployment and record the last working commit and deployment before release. Production release is a separate decision.

## Where inquiries go

Without server authorization, the form prepares a message to info@livegreeninternational.com in the visitor’s email application. The visitor must click Send. For long messages or a device without a mail application, the visitor can copy the completed inquiry. A direct email address is visible while the form loads.

The optional Zoho integration delivers the inquiry and business contact details directly to that mailbox. The LiveGreen team replies manually and attaches the requested catalogues. There is no public catalogue download, automatic customer mailing, or separate customer database in this package. The authenticated review site and its private inbox remain separate. No owner records, account settings or secrets are included.

## Enabling direct delivery

Confirm the mailbox uses the US Zoho service and can send to itself before enabling this implementation. Use server-side Vercel environment variables scoped to LiveGreen. Keep secret values out of Git, the website and chat. Authorize the mailbox for ZohoMail.messages.CREATE only.

- `ZOHO_MAIL_ACCOUNT_ID` is the numeric account identifier.
- `ZOHO_CLIENT_ID`, `ZOHO_CLIENT_SECRET` and `ZOHO_REFRESH_TOKEN` are server credentials for the authorized sender.
- Set `LIVEGREEN_INQUIRY_DELIVERY` to `zoho` only when all four settings are ready.

Test in an isolated preview with approved sample data. Check the received message in the mailbox, including the reply address in its body, requested collections and reference. API acceptance alone cannot confirm arrival. Configure appropriate submission rate limits for the project before enabling production email. If credentials are incomplete, the website stays in email preparation mode. If the email service fails during submission, visitors keep their entries and receive no success confirmation.

## Source layout

- `web/site.mjs` renders the pages and handles language, legacy addresses and light images.
- `web/text.mjs` and `web/catalogue.mjs` contain the project and collection copy.
- `api/page.js` and `api/inquiry.js` expose the two Vercel functions.
- `web/delivery.mjs` validates inquiries and handles optional email delivery.
- `public/` contains images, licensed fonts, worksheets, styles and the browser script.
- `vercel.json` maps page requests to the renderer and serves the assets built into the dist directory.

Do not change domain or email DNS records when integrating this package.

## Prior React/Vite starter notes

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
