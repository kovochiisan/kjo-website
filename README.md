# KJO Prints & Advertising Solutions — Website Prototype

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-purple)](https://motion.dev/)

A responsive company website frontend developed during an IT internship, designed to showcase KJO's printing and advertising services, portfolio and company information.

[View prototype](https://kjo-website.vercel.app/) · [Developer portfolio](https://kovochiisan.vercel.app/)

## Features

- Responsive editorial website inspired by KJO's existing lime-green, cyan-blue and gray logo. Includes an image-led hero, searchable service grid, gallery of eight portfolio samples with a modal image viewer, About section and quotation form.
- React 19, Vite 7, JavaScript, Tailwind CSS 4 and React Icons. Framer Motion 12 provides coordinated entrances, viewport reveals, desktop image parallax, animated service reflow and navigation feedback alongside lightweight CSS interactions.
- Keyboard-friendly navigation, focus indicators, active section state, reduced-motion support, lazy-loaded gallery images and social sharing metadata.
- Service-specific quotation draft preparation (quantity, specifications, artwork status, preferred deadline and project details), copy and a link to the existing Facebook page. The optional backend remains disabled until configured; there is no pricing engine or analytics.

## Prototype status

This is a portfolio frontend prototype, not a confirmed official business website. The phone, email and street address previously in the demo were not verified and are not presented as actionable contacts. The existing Facebook link and automatically loaded satellite map for KJO are included; business contact information and permission to use the site commercially must be confirmed before production use. Preparing a draft keeps it in browser memory only; explicit online submission is available only after backend activation.

## Local development

```bash
git clone https://github.com/kovochiisan/kjo-website.git
cd kjo-website
npm install
npm run dev
```

```bash
npm test
npm run lint
npm run build
npm run preview
```

## Structure

- `src/App.jsx`: page composition.
- `src/components/`: Navbar, Header, Portfolio, Services, About, Contacts and Footer.
- `src/assets/`: gallery photographs and logo.
- `src/index.css`: Tailwind and shared accessibility styles.
- `public/`: favicon and web app assets.

## Maintenance

Review navigation, mobile layout, keyboard operation, reduced-motion settings, inquiry draft and copy flow, and production build before publishing. Original JPEG assets are unchanged. Responsive WebP delivery on Vercel uses a small set of allowed widths and a JPEG fallback; off Vercel, the original files are used. The gallery's full-size image is not requested until the viewer is first opened.

## Gallery and quotation workflow

Select any of the eight existing photographs to view it at a larger size. Previous/next buttons and arrow keys navigate the viewer; Escape closes it. Two inspected images are labeled as a printed tote and polo shirt; other samples retain generic labels until verified.

The eight existing services are organized into Printing, Signage & Events, and Design & Branding. Search and category filters narrow the service list. View Details opens a dedicated service detail panel; Add to Quote selects the service in a multi-line quotation form. The form builds a copyable multi-service request with a text download and browser Print / Save PDF option; it does not calculate prices or deliver messages. Visitors may open the existing Facebook page to send the request manually. Service descriptions and input suggestions are inquiry prompts, not confirmed availability, prices or production specifications.

Service definitions are in `src/data/services.js`; validation and draft formatting are in `src/lib/quotation.js`. `npm test` runs the included unit tests. A verified email endpoint, business-confirmed catalog details, pricing, submission management and CMS remain future production requirements.

## Visual direction

The existing KJO logo is preserved. Approximate logo-derived colors are lime #95c63d and cyan #23a6d2, balanced with charcoal, paper-white surfaces, and a darker cyan for legible text. The design uses the existing product photography and a restrained typographic grid, with no new stock or AI-generated imagery. Service navigation is placed before the gallery to prioritize customer inquiries. The layout uses responsive CSS and accessible native controls. No commercial approval, published prices or actual submission backend is implied.

## Motion design

The original KJO brand overhaul layout, photographs and quotation flow are preserved. The motion helpers in `src/lib/motion.js` provide 0.55–0.7 second ease-out entrances, small stagger delays, and one-time viewport reveals. Hero photographs and the About photograph have limited scroll-linked movement on fine-pointer screens wider than 860px; touch devices and reduced-motion users receive a static presentation. The active navigation indicator and service grid use layout animations. The native gallery dialog fades in and out where discrete CSS transitions are supported, and remains functional on older browsers. Focused controls remain visible during reveal effects. Reduced-motion preferences suppress motion through media-query subscriptions and CSS. Verify scroll navigation, mobile layouts, keyboard focus, category filters, gallery controls, and the inquiry form in a browser before merging.

## Phase 5 — Performance and SEO

Responsive image delivery uses the native Vercel image optimization endpoint with a local `/assets/` allowlist, one quality (75), WebP output and five candidate widths. Hero images are prioritized appropriately, while the gallery and about imagery retain lazy loading. Vercel image transformations, requests and transfers can count toward usage or charges under the hosting plan. Set `VITE_IMAGE_OPTIMIZATION=false` in the Vercel project environment and redeploy to disable the optimizer; originals remain available. On a custom domain, set `VITE_IMAGE_OPTIMIZATION=true` to enable it. See https://vercel.com/docs/image-optimization for details.

The satellite map still loads directly as requested; third-party map resources can contribute to initial loading time. The revised local font stack does not download webfonts. Added a sitemap, robots.txt, a custom branded 600 × 315 PNG social preview and complete social metadata, a named web app manifest and a GitHub Actions workflow running unit tests, lint and production build on pull requests and main pushes. Responsive adjustments address narrow tablets and small form controls. Validate actual optimized responses, browser layout, and Lighthouse metrics on the deployed preview; no measured speed improvements are claimed.

## Phase 6 — Advanced customer workflow

All eight services have dedicated detail dialogs with examples and planning questions. The multi-service request supports up to eight independently editable lines, with individual quantities, specifications and artwork status. Customers can select up to five local reference files (20 MiB each); only filenames and sizes are retained in memory and included in the request. The Phase 6 reference picker does not upload, read or persist files; optional online attachments are a separate Phase 7 feature. The draft is invalidated when any request detail changes. Customers can copy the request, download UTF-8 text, or use the browser print dialog to save a print-formatted PDF. The native FAQ accordion explains the workflow and limitations. The existing Facebook destination and automatically loaded satellite map remain unchanged.

The request is not an issued quotation, invoice, order or delivery confirmation. Phase 7 adds optional backend code; actual operation still requires approved business contacts, provider configuration and verification. Service details are in `src/data/serviceDetails.js`, multi-line validation and formatting are in `src/lib/request.js`. Test multi-line editing, native dialogs, PDF print layout, mobile form controls and manual sending before production use.

## Phase 7 — optional backend and staff workspace

Server-only Vercel API functions, a Supabase SQL migration, staff authentication and UUID allowlisting, request inbox/status management, service-description editing, optional private artwork intake and Resend staff notifications are included. The default deployment remains a manual frontend prototype until explicitly configured and enabled. Open `/admin` to access the staff workspace; the server refuses unauthorized requests. No real email, storage or database resources are configured by this code. Follow [backend setup](docs/backend-setup.md) before enabling customer submissions. The public website continues to work with local static service descriptions and draft/export functionality when the backend is unavailable.
