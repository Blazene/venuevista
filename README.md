# VenueVista

A premium event venue discovery and enquiry platform. Visitors can browse venues for weddings, corporate events and private celebrations, filter and compare them, and send a validated enquiry that is stored in PostgreSQL.

**Live site:** [https://venuevista-mu.vercel.app](https://venuevista-mu.vercel.app)

**Repository:** [github.com/Blazene/venuevista](https://github.com/Blazene/venuevista)

## Features

- **Landing page with 9 sections:** hero with search, occasion categories, featured venues rail, explore and filter, pricing bands, how it works with live stats, closing enquiry CTA, and footer.
- **Live filters:** event type, city, guest capacity and budget, with animated card reflow and a result count. The hero search, occasion tiles and pricing cards all drive the same filter state.
- **Venue detail drawer:** photo gallery, amenities, capacity, pricing and a pre-filled enquiry form. Focus is trapped while it is open and Escape closes it.
- **Compare venues:** shortlist up to 3 venues and view them side by side, with the lowest price and largest capacity highlighted.
- **Enquiry API with validation:** a Zod schema shared by the client and the server, venue-aware checks, a honeypot field and rate limiting.
- **Complete UI states:** loading spinner, inline field errors, error banner with retry, and an animated success screen with a reference code.
- **Responsive and accessible:** tested on mobile, tablet and desktop. Skip link, visible focus states, ARIA labels, and `prefers-reduced-motion` support.

## Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js (App Router) with TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Motion (`motion/react`) and Lenis smooth scroll |
| Forms and validation | React Hook Form and Zod |
| Database | PostgreSQL (local in development, Neon in production) |
| ORM | Drizzle ORM |
| DB driver | `pg` (node-postgres), with Neon's pooled connection string in production |
| Icons | Lucide |
| Fonts | Fraunces and Manrope via `next/font` |
| Images | Unsplash via `next/image` |
| Hosting | Vercel |

## Getting started

### Prerequisites

- Node.js 20.6 or newer
- PostgreSQL 14 or newer (local), or a free Neon project

### 1. Install

    git clone https://github.com/Blazene/venuevista.git
    cd venuevista
    npm install

### 2. Configure the environment

    cp .env.example .env.local

Set `DATABASE_URL` in `.env.local`.

Local Postgres example (macOS with Homebrew):

    brew install postgresql@16
    brew services start postgresql@16
    createdb venuevista
    DATABASE_URL="postgresql://YOUR_USERNAME@localhost:5432/venuevista"

Neon example:

    DATABASE_URL="postgresql://user:password@ep-xxxx-pooler.region.aws.neon.tech/neondb?sslmode=require"

The same `pg` client is used locally and in production. In production, use Neon's pooled connection string (the host contains `-pooler`) and leave out any `channel_binding` parameter.

### 3. Create the tables and seed the venues

    npm run db:push
    npm run db:seed

### 4. Run

    npm run dev

Open http://localhost:3000.

### Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `NEXT_PUBLIC_SITE_URL` | No | Absolute site URL used for share-preview metadata |
| `DEV_ORIGIN` | No | Local network IP, used by `npm run dev:phone` for testing on a phone |

### Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run dev:phone` | Dev server reachable from a phone on the same Wi-Fi (macOS) |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run lint` | Lint the project |
| `npm run db:push` | Create or update tables from the Drizzle schema |
| `npm run db:seed` | Insert or update the sample venues |

## Project structure

    app/
      api/enquiries/route.ts   POST: validate and store an enquiry
      api/venues/route.ts      GET: list venues with optional filters
      layout.tsx, page.tsx     metadata and the landing page
      error.tsx, not-found.tsx
    components/                UI sections, drawer, compare, enquiry form
    db/
      schema.ts                venues and enquiries tables
      index.ts                 node-postgres connection pool
      seed.ts, venues-data.ts  sample data
      venue-images.json        image sources and photographer credits
    lib/
      validation.ts            shared Zod schema
      constants.ts             event types and labels
      rate-limit.ts            in-memory rate limiter
      format.ts, motion.ts, scroll.ts, events.ts, images.ts
    docs/credits.md            image credits, design references, AI disclosure

## Database

**venues:** `id` (slug, primary key), `name`, `city`, `area`, `tagline`, `description`, `event_types[]`, `capacity_min`, `capacity_max`, `price_per_day` (INR), `amenities[]`, `images[]`, `featured`.

**enquiries:** `id` (uuid), `name`, `email`, `phone`, `venue_id` (foreign key to venues, indexed), `event_type`, `event_date`, `guest_count`, `message`, `created_at`.

## API

### POST /api/enquiries

Body (JSON): `name`, `email`, `phone`, `venueId`, `eventType`, `eventDate` (YYYY-MM-DD), `guestCount`, and an optional `message`.

| Status | Meaning |
|---|---|
| 201 | Saved. Returns `{ success: true, id }` |
| 400 | Validation failed. Returns `{ success: false, message, errors: { field: message } }` |
| 429 | Rate limit exceeded (5 requests per 10 minutes per IP). Includes `Retry-After` |
| 500 | Unexpected server error. Details are logged, not returned |

The server also rejects requests that are well-formed but do not make sense for the chosen venue, for example more guests than the venue's maximum capacity, or an event type the venue does not host.

### GET /api/venues

Optional query parameters: `eventType`, `city`, `guests`, `maxPrice`. Returns `{ success, count, venues }`.

## Key decisions

- **One Zod schema for client and server.** The form and the API enforce identical rules, and the server never trusts the client.
- **Venue-aware validation in the API.** Zod checks the shape of the data. The route then checks the enquiry against the venue's capacity and event types, so nonsensical enquiries are never stored.
- **Server-side data fetching, client-side filtering.** The page loads all venues once in a server component. Filtering runs in the browser, which gives instant results and smooth layout animation. This suits a small catalogue. A large catalogue would move filtering to the `/api/venues` endpoint with pagination.
- **One Postgres driver everywhere.** node-postgres with a small pool (one connection per serverless instance on Vercel) and Neon's pooled connection string, so many short-lived instances do not exhaust Postgres connections.
- **Honeypot and rate limiting.** A hidden field catches basic bots, and the API returns a fake success so they learn nothing. Together with the rate limiter this deters simple spam without a captcha.
- **Custom events for cross-section interaction.** The hero search, occasion tiles and pricing cards trigger the explore filters through a small event helper, which keeps these sections decoupled.
- **Accessibility built in.** Dialogs trap focus and restore it on close. The page respects `prefers-reduced-motion`, and form fields are at least 16px on mobile to prevent iOS zoom.

## Known limitations

- The rate limiter is in memory, so it is per serverless instance. A production deployment would use a shared store such as Upstash Redis.
- Schema changes use `drizzle-kit push`. A production project would use versioned migrations.
- There is no authentication, payment or live availability, as the brief excludes them.
- Venue details, prices and capacities are sample data.
- Images are hotlinked from Unsplash through `next/image`.

## AI disclosure

- **Claude (Anthropic):** project planning and architecture, the design system (palette, typography, motion), generation of the Next.js components, API routes, Drizzle schema and Zod validation, debugging of setup, database and deployment issues, and drafting this README.

I chose the venue photographs and the hero and CTA images myself, ran and tested the code locally and on a real phone, verified the API behaviour with curl and in the browser, and deployed the project to Vercel with a Neon database.

**Design references and templates:** no external templates were used. The visual direction (warm editorial luxury: ivory, ink, brass accent, serif display type) was chosen in response to the brief's request for a premium feel.

## Credits

Photography from [Unsplash](https://unsplash.com) under the Unsplash License. Photographer credits are listed in `docs/credits.md`.

## Author

Anurag Raut
