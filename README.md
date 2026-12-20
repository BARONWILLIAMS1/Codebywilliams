# CodeByWilliams — Portfolio

A Next.js portfolio for Williams Jasper, built around the original 3D portfolio reference supplied for this project.

## Stack
- Next.js App Router + React + TypeScript
- Three.js via React Three Fiber / Drei
- GSAP + ScrollTrigger
- Custom CSS for Liquid Glass navigation, responsive layouts and the physical 3D book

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
- `/` — cinematic homepage and scroll-controlled technology book
- `/about` — profile and experience
- `/work` — seven supplied live projects
- `/services` — development, security, tools and instruction
- `/tools` — tools and scripting
- `/learn` — technical instruction
- `/contact` — inquiry form

## Motion
The homepage carries over the original reference's oversized hero typography, magnetic centrepiece, opposing scroll-reactive marquees, character-by-character about reveal, staggered service entrances and overlapping sticky project cards. The book is pinned while scroll controls its cover and page turns. The pinned scene has an opaque background. The hero object has no idle float animation after its entrance.

The hero is a branded 3D glass monogram rather than a portrait because no personal portrait asset was supplied for this rebuild.


## Contact form email delivery

The contact page posts enquiries to `/api/contact`. To deliver submissions to the inbox, configure these environment variables in Vercel (Production, Preview and Development as needed):

- `RESEND_API_KEY`: an API key from Resend.
- `CONTACT_FROM_EMAIL`: a sender address on a domain verified in Resend, for example `CodeByWilliams <contact@your-domain.com>`.
- `CONTACT_TO_EMAIL`: destination inbox. Defaults to `williamsmillionaire9@gmail.com`.

Copy `.env.example` to `.env.local` for local development. Never commit real API keys. The form includes client-side required fields, server-side validation, a honeypot field and a minimum completion-time check. Until the Resend settings are configured, the form will show a clear setup message and the email/WhatsApp alternatives remain available.
