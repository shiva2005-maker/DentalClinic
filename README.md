# Sakthi Dental Clinic Website

A responsive React and Vite website for a dental clinic, with treatment discovery, FAQs, testimonials, appointment requests, local contact actions, clinic hours, maps, and SEO metadata.

## Features

- React Router pages for home, about, treatments, FAQs, contact, privacy, and 404 handling
- Responsive Tailwind CSS interface using the existing clinic assets
- Validated appointment request form with loading, success, and error states
- Formspree submission support without hard-coded secrets
- Call, WhatsApp, Google Maps, directions, and Google Reviews configuration
- Route-aware titles, descriptions, canonical URLs, Open Graph metadata, and Dentist JSON-LD
- Accessible mobile navigation and FAQ accordion
- Asset-backed clinic gallery and doctor/trust placeholder section

## Tech stack

React 18, Vite, React Router, Tailwind CSS, and Swiper.

## Installation

```bash
npm install
npm run dev
```

## Environment variables

Copy `.env.example` to `.env.local` and replace the placeholders:

- `VITE_FORMSPREE_ENDPOINT`: Formspree endpoint for appointment submissions
- `VITE_WHATSAPP_NUMBER`: WhatsApp number in international format without `+` or spaces
- `VITE_GOOGLE_MAPS_URL`: Google Maps directions/search URL
- `VITE_GOOGLE_MAPS_EMBED_URL`: Google Maps embed URL
- `VITE_GOOGLE_REVIEWS_URL`: Google Business Profile review URL
- `VITE_SITE_URL`: production site URL

These are public frontend values. Never place private API keys in them.

## Development and build

```bash
npm run dev
npm run lint
npm run build
npm run preview
```

## Client customization

Update `src/config/clinic.js` for clinic contact information, hours, links, doctor details, and the form endpoint. Replace clearly marked doctor placeholders only with clinic-approved, verified information. Update the assets in `public/` with real clinic-approved photography and descriptive alt text.

Before launch, configure the Formspree endpoint, WhatsApp number, Maps URLs, review URL, production domain, social links, verified doctor credentials, and legal/privacy wording. Also update the domain in `public/robots.txt` and `public/sitemap.xml`.

## Deployment

Build with `npm run build` and deploy the generated `dist/` directory to a static host such as Netlify, Vercel, GitHub Pages, or a configured web server. Configure the host to serve `index.html` for client-side routes.

## Production checklist

- Connect and test the appointment form
- Verify every phone number, address, hour, credential, and external URL
- Confirm consent and privacy wording with the clinic
- Test keyboard navigation and mobile layouts
- Test all route URLs on the deployed host
- Submit the sitemap to the relevant search console
