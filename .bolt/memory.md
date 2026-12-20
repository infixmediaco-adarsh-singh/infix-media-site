# Project memory

## Product intent & audience

- Infix Media Agency Platform: full-stack creative agency site (vite-react frontend) + Node.js REST API for enquiries/admin.
- Audience: ambitious brands needing branding, video, social, ads, web, influencer, photography, motion services.
- Core features: 3D immersive site, Project Cost Estimator (pre-fills enquiry form), 4-step multi-step enquiry form, JWT-protected admin dashboard (enquiry table, detail drawer, status workflow, notes, CSV export, summary cards + chart).

## Brand personality & voice

- "Midnight Violet" theme: dark, luxurious, creative; confident, bold, human copy; short punchy sentences, no agency clichés; specific outcomes/numbers over vague claims.

## Visual design & UX direction

- Colors: near-black bg #07050F, electric violet #7C3AED → #A855F7 primary, lavender #C4B5FD glow, magenta #E879F9 for CTAs only, white headings, #B8B3C7 body. Light mode: white bg with violet accents (dark/light toggle exists).
- Typography: Clash Display/Space Grotesk headings (huge, tight tracking; hero 8–12vw), Inter body.
- Styling: glassmorphism cards (backdrop-blur, white/10 borders), 4% grain overlay, sparing gradient glows; 8px spacing grid; consistent easing cubic-bezier(0.16, 1, 0.3, 1); no layout shift.
- 3D/motion: morphing glossy violet blob hero (MeshDistortMaterial) with orbiting media elements; cinematic INFIX particle preloader with counter and curtain reveal; magnetic cursor ("VIEW" over projects); Lenis inertial scroll with scroll-linked camera; violet wipe page transitions (AnimatePresence); persistent reactive particle background; floating WhatsApp button with pulse; text-scramble nav hover.
- 3D is lazy-loaded, 60fps target, with static-gradient fallback for low-power/mobile and prefers-reduced-motion; site fully responsive.
- Home sections: trust marquee, count-up stats bar, tilt 3D service cards with cursor-glow, parallax work tiles with video-preview hover, scroll-drawn process timeline, bento "Why Infix" grid, 3D testimonial carousel, particle-tunnel CTA, outlined INFIX footer wordmark.
- Extras shipped: showreel modal, dark/light toggle, scroll progress bar, glass cookie banner, "infix" easter-egg particle burst, SEO meta/OG/schema.org.
- Accessibility: keyboard navigable, visible focus, WCAG AA contrast, reduced-motion support.

## Decisions, constraints & rationale

- Frontend fully built; production build and typecheck pass. Backend is a separate Express + Mongoose API under `/server` (routes: public POST enquiry, admin-only others; bcrypt + JWT auth; helmet, origin-locked CORS, rate limiting, zod validation, mongo-sanitize, nodemailer notification + auto-reply, CSV export, stats endpoint, error middleware, deployment README for Render/Railway).
- Frontend consumes API via `VITE_API_URL` env var.
- Stack constraint: JSX + Tailwind + lucide-react icons only; avoid extra UI/icon packages unless necessary. Use `@/` path alias.
- Admin auth is required (JWT); secrets/credentials (JWT secret, SMTP creds, admin login, Mongo URI) must live in env config — never hardcoded or stored in code/memory.
- API not yet running: enquiry form shows friendly error and admin dashboard reports it can't load until server is up and seeded.

## Open questions & assumptions

- Placeholder logos, imagery, blog content, stats (100+ projects, 28+ brands, 10M+ reach, 98% retention), and contact details need replacing with real data.
- User must provision MongoDB and set backend env vars (connection string, JWT secret, SMTP credentials, admin email/password) to connect frontend + API.
- Currency assumed INR (₹) for budget ranges; confirm final budget tiers.
- No real client testimonial data or case-study metrics yet.
- Hosting/domain and production SEO assets (OG image) not yet finalized.