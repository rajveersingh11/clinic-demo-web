# Thoughtful Dental Care

A responsive multispecialty dental clinic website built with React, TypeScript, Vite and Tailwind CSS.

## Run locally

```sh
npm install
npm run dev
```

Build and lint:

```sh
npm run build
npm run lint
```

## Clinic setup

Update the clinic name, city, contact details, hours, map, registration number, editable trust metrics and optional `bookingEndpoint` in [`src/siteConfig.ts`](./src/siteConfig.ts). Replace the sample treatment details in [`src/data/treatments.ts`](./src/data/treatments.ts) and doctor profiles, patient reviews, articles and image URLs in [`src/data/clinicContent.ts`](./src/data/clinicContent.ts) with approved clinic content before launch.

Appointment and assessment forms demonstrate front-end validation and confirmation states. Set `bookingEndpoint` in [`src/siteConfig.ts`](./src/siteConfig.ts) to connect them to a clinic-approved booking/CRM endpoint before collecting real patient requests. Review the privacy policy and replace sample content with clinic-specific, legally reviewed terms before publishing.

## GitHub Pages deployment

This repository includes [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) to lint, build with `/clinic-demo-web/` base path and deploy to GitHub Pages on every push to `main`. In your GitHub repository settings under **Pages → Build and deployment**, ensure **Source** is set to **GitHub Actions**.

## Included routes

- `/`, `/about`, `/doctors`, `/doctors/:slug`, `/virtual-tour`
- `/treatments` and `/treatments/:slug`
- `/reviews`, `/gallery`, `/blog` and `/blog/:slug`
- `/contact`, `/emergency-dentist`, `/pricing`
- `/privacy-policy`, `/terms`, `/thank-you`
