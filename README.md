# CodeByWilliams — Portfolio

A Next.js portfolio for Williams Jasper, presenting full-stack applications, public web projects, cross-platform prototypes and cybersecurity experience.

## Stack
- Next.js App Router + React + TypeScript
- GSAP + ScrollTrigger
- Custom CSS for Liquid Glass navigation, responsive layouts and project cards

## Development
```bash
npm install
npm run dev
```

## Production
```bash
npm run build
npm start
```

## Pages
- `/` — animated homepage, static portrait and scroll-revealed skill cards
- `/about` — profile and experience
- `/work` — public and private case summaries from the shared portfolio catalogue
- `/services` — full-stack development, agency support, security, tools and instruction
- `/tools` — tools and scripting
- `/learn` — technical instruction
- `/contact` — inquiry form

## Project catalogue and motion

`lib/portfolio-projects.ts` is the shared source for featured and detailed project cards. Private projects contain only anonymised capability summaries and no source links or customer information. Public projects link to their supplied URLs or public source.

The homepage uses oversized hero typography, a static front-facing portrait, opposing scroll-reactive marquees, a character-by-character about reveal, natural-flow skill-card reveals and overlapping project cards. No pinned skills sequence. Reduced motion is respected.

## Contact form email delivery

The contact page posts enquiries to `/api/contact`. To deliver submissions to the inbox, configure these environment variables in Vercel (Production, Preview and Development as needed):

- `RESEND_API_KEY`: an API key from Resend.
- `CONTACT_FROM_EMAIL`: a sender address on a domain verified in Resend, for example `CodeByWilliams <contact@your-domain.com>`.
- `CONTACT_TO_EMAIL`: destination inbox. Defaults to `williamsmillionaire9@gmail.com`.

Copy `.env.example` to `.env.local` for local development. Never commit real API keys. The form includes client-side required fields, server-side validation, a honeypot field and a minimum completion-time check. Until the Resend settings are configured, the form will show a clear setup message and the email/WhatsApp alternatives remain available.
