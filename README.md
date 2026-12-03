# KJO Prints & Advertising Solutions — Website Prototype

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-purple)](https://motion.dev/)

A responsive company website frontend developed during an IT internship, designed to showcase KJO's printing and advertising services, portfolio and company information.

[View prototype](https://kjo-website.vercel.app/) · [Developer portfolio](https://kovochiisan.vercel.app/)

## Features

- Responsive navigation, gradient hero, animated gallery of eight portfolio samples, service cards, About section and contact section.
- React 19, Vite 7, JavaScript, Tailwind CSS 4, Framer Motion 12 and React Icons.
- Keyboard-friendly navigation, focus indicators, active section state, reduced-motion support, lazy-loaded gallery images and social sharing metadata.
- Local inquiry draft preparation with copy and a link to the existing Facebook page. No email delivery, database, quotation backend, analytics or form-submission service is configured.

## Prototype status

This is a portfolio frontend prototype, not a confirmed official business website. The phone, email and street address previously in the demo were not verified and are not presented as actionable contacts. The existing Facebook link and map embed are retained from the project; business contact information and permission to use the site commercially must be confirmed before production use. The inquiry form keeps its draft in browser memory only and never reports a successful delivery.

## Local development

```bash
git clone https://github.com/kovochiisan/kjo-website.git
cd kjo-website
npm install
npm run dev
```

```bash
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

Review navigation, mobile layout, keyboard operation, reduced-motion settings, inquiry draft and copy flow, and production build before publishing. Images are lazy-loaded where appropriate; original JPEG assets are unchanged. Use visual review and measured performance before selecting compression settings or replacing images.

A future commercial rollout could include a verified email endpoint, quotation requests, an expanded service catalog and a content management system. These are not implemented in this frontend prototype.
