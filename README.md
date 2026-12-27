# Arks Energy corporate website

A responsive Next.js App Router website for Arks Energy Limited. Built with TypeScript, React, Tailwind CSS, Framer Motion, Lucide, React Hook Form and Zod.

## Local setup

Use Node.js 20.9 or newer. Install dependencies with `npm ci`, copy `.env.example` to `.env.local`, then run `npm run dev`. Open http://localhost:3000.

Run `npm run typecheck`, `npm run lint` and `npm run build` before deployment. Run the production build with `npm start`.

## Enquiry delivery

Set `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL` and `ENQUIRY_TO_EMAIL` in the server environment. The sender must belong to a domain verified with Resend. The API sends plain-text enquiries and uses the visitor email as the reply address. Without credentials, submissions return a clear unavailable response. No enquiry data is stored by this application.

The endpoints validate inputs, check browser origins, limit body size, use a honeypot and apply a basic per-process rate limit. For a multi-instance deployment, configure trusted proxy headers and a shared rate limiter or edge protection before launch. Set request size limits at the hosting layer. Review privacy and retention requirements with the company.

## Deployment

Deploy to a Node.js host supporting Next.js or import the repository into Vercel. Set the environment variables in the hosting dashboard, including `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin. Build with `npm run build` and start with `npm start` on a Node host. Configure DNS and HTTPS at the host. Test both forms with a real verified sender before launch. Keep credentials server-side.

## Content

Company details and navigation live in `src/data/company.ts`. Service copy lives in `src/data/services.ts`. Add approved projects to `src/data/portfolio.ts`, with local image paths under `public/images`. Detail pages, filters and sitemap entries are generated from these records. No CMS is installed.

See `CONTENT-REQUIREMENTS.md` for outstanding approvals and `ASSETS.md` for image provenance. Review legal copy before publication. The original website was consulted for the company registration, service descriptions, contact details and HSE commitments.

## Accessibility and motion

The site includes semantic landmarks, a skip link, keyboard focus indicators, accessible form errors and reduced-motion handling. Navigation supports keyboard operation and Escape to close the mobile menu.
