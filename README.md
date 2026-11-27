# Parth & Kusuman — Royal Indian Wedding Invitation (Next.js)

A mobile-first, animated Indian wedding invitation built with **Next.js (App Router)**, **React**, **Tailwind CSS**, and **GSAP + ScrollTrigger**, featuring custom gold-and-maroon SVG illustrations, a two-hearts merging loader, royal door opening experience, background music with fade-in, live countdown, `.ics` calendar downloads, and WhatsApp/Email RSVP.

## Project Structure

- `app/weddingConfig.ts` — Single `WEDDING_CONFIG` object driving all couple details, dates, events, venues, links, and audio path
- `app/layout.tsx` — Google Fonts (`Great Vibes`, `Cormorant Garamond`, `Lato`), Open Graph metadata, and GSAP CDN scripts
- `app/globals.css` — Cream/gold/maroon royal theme, loader & door animations, responsive timeline, and `prefers-reduced-motion` support
- `app/components/WeddingInvitation.tsx` — Interactive invitation sections, countdown, `.ics` generator, RSVP handler, and falling petals canvas
- `app/page.tsx` — Main route rendering the invitation
- `public/assets/` — `bollywood.mp3`, `ganesha.svg`, `og-preview.jpg`, and `events/*.svg`

## How to Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## How to Edit Details

Open `app/weddingConfig.ts` and edit `WEDDING_CONFIG`:
- Search for `[Placeholder:` to fill in missing event times, venues, dress codes, WhatsApp number, email, and hashtag.
- Update `metadataBase` or `openGraph.images` in `app/layout.tsx` with your deployed domain before sharing on WhatsApp.

## How to Deploy

- **Vercel**: Push to GitHub and import the repository in Vercel (zero configuration needed).
- **Netlify**: Connect the repository with build command `npm run build` (using Netlify's Next.js runtime).
