# SkyBloom Kawaii Birthday Surprise 💙🌻🪷

A mobile-first, multi-theme, 4-digit PIN-protected **Birthday Surprise** web app built with **Next.js (App Router)**, **Tailwind CSS**, **Framer Motion**, **Howler.js**, and the **YouTube IFrame Player API**.

## Features

### Multi-Theme Data-Driven System (`src/lib/themes.ts`)
- **Starting Themes (chosen by Admin)**: **Sky Blue** (default), **Pink Blush**, and **Lavender Night**. The recipient never sees a theme picker.
- **Automatic Story Themes**: Transitions into **Sunflower** (with sky-blue edges) after the Love Game, and melts into **Lotus** (`#FF8FB8`, `#E84A8A`, `#FFD6E7`, `#FFF4F8`, `#5FAF7A`, `#F5C46B`) for the final collage and closing wish.

### Admin 11-Step Wizard (`/admin`)
1. **Theme**: Choose the starting theme with animated kawaii kitten previews.
2. **Details**: Name, nickname, DOB, age turning, relationship, sender name.
3. **Photos (max 12)**: Drag-and-drop upload, client compression, reorder/remove, `"x/12"` badge (blocks 13th), plus per-photo greeting/pickup line with non-repeating **Auto-suggest** from the 30-line library (`src/lib/pickup-lines.ts`).
4. **Song 1 (Reading / Background)**: Upload MP3/M4A (`howler.js`), paste a YouTube link (official YouTube IFrame Player API with **Test Play**), or get a clear Spotify unsupported notice.
5. **Song 2 (Final Romantic Lotus Song)**: Same 3 options + Test Play; crossfades smoothly from Song 1 in Step 9.
6. **Personal Letter**: Large editor with live aged-parchment handwriting preview.
7. **Message 2 + Images**: Romantic message plus up to 4 optional special photo(s) displayed below the final Lotus photo collage.
8. **Cake Flavours**: Edit the two cake flavours (default `Chocolate` and `Mango`).
9. **Closing Wish**: Customize `"Happy Birthday, my love"` and the `"From ____"` signature.
10. **4-Digit PIN**: Numeric keypad + confirm PIN, hashed on the server with `bcryptjs`.
11. **Generate & Share**: Random slug (`/b/<slug>`), copy link, downloadable QR PNG, and Preview link.

### User Experience Flow (`/b/[slug]`)
- **Step 1 – Split PIN Lock Screen**: Animated kawaii baby cats left/top, 4-digit keypad right/bottom. Server-side bcrypt verification (`POST /api/birthdays/[slug]/verify`), 5-attempt rate limit, flying kiss stickers (`💋😘`) on wrong PIN, click SFX & light burst on unlock.
- **Step 2 – Birthday Wishes**: Typewriter `"Happy Birthday {Name}! 🎂"`, confetti, floating hearts, cheering kittens, scroll-up arrow.
- **Step 3 – Cake Flavour & Realistic Layered Cake**: Choose flavour, watch layered SVG gradients/ganache drip/mango glaze + toppings build with Chef Kitty, tap flickering candles to blow them out with smoke wisps & sparkles.
- **Step 4 – Second Wishes**: Sweet handwritten birthday card.
- **Step 5 – 3D Flipbook Photo Album**: 12-page flipbook with CSS 3D `rotateY` page turns, romantic pickup lines, page numbers, and a peeking kitten.
- **Step 6 – "Do you love me?" Game**: 5 `NO` taps shrink `NO` and grow `YES` until `YES` fills the screen; `YES` bursts hearts, switches to Sunflower theme, and starts Song 1.
- **Step 7 – Song 1 + Old-Paper Letter**: Top-right music pill + torn-edge parchment letter revealing line-by-line with non-repeating pickup-line corner stickers.
- **Step 8 – Baby Cats Chorus**: 4 kittens taking turns wishing Happy Birthday with balloon, cake, shy hiding animation, and toggleable meow SFX.
- **Step 9 – Lotus Collage Finale**: Crossfades to Song 2, melts to Lotus pink/cream with falling petals, water ripple, corner blooming lotuses, photo collage, and Message 2.
- **Step 10 – Closing Wish**: Glowing `"Happy Birthday, my love 💖"`, hugging kittens, `"From {sender} 🪷"`, and a sunflower + lotus bouquet above a bed of hearts.

---

## Quick Start (Local Zero-Config)

Double-click **`start-app.bat`** (Windows) or run:

```bash
npm install
npm run dev
```

Open:
- **Home:** `http://localhost:3000`
- **Admin Wizard:** `http://localhost:3000/admin`
- **Seeded Demo Surprise:** `http://localhost:3000/b/demo-sunflower` (4-digit PIN: `1204`)

---

## Connecting Supabase (Postgres + Image & Audio Storage)

1. Copy `.env.example` to `.env.local`.
2. Run [`supabase/schema.sql`](./supabase/schema.sql) in the **Supabase SQL Editor**.
3. Set `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `SESSION_SECRET` in `.env.local`.
4. Restart `npm run dev`.
