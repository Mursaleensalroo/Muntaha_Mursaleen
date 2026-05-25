# Our Keepsake

A private, beautifully-designed wedding keepsake site — a hero with a live countdown, a chaptered love story, and a mixed gallery with featured photos and grouped albums.

Built with **Next.js 14**, **Tailwind CSS**, and **TypeScript**. Deploys to Vercel in two clicks.

---

## What's inside

```
wedding-app/
├── app/
│   ├── page.tsx              ← Home (hero + countdown + story preview + gallery preview)
│   ├── story/page.tsx        ← Our Story (chapter-by-chapter)
│   ├── gallery/page.tsx      ← Gallery (featured + albums list)
│   ├── album/[slug]/page.tsx ← Individual album view
│   ├── layout.tsx            ← Root layout (fonts, nav, footer)
│   └── globals.css           ← Styling (paper texture, animations)
├── components/
│   ├── Nav.tsx               ← Top navigation
│   ├── Countdown.tsx         ← Live countdown timer
│   ├── Photo.tsx             ← Image with graceful fallback placeholder
│   ├── PhotoGrid.tsx         ← Editorial / masonry photo grid
│   └── Lightbox.tsx          ← Full-screen photo viewer
├── lib/
│   └── config.ts             ← ⭐ EDIT THIS to personalize everything
└── public/
    └── photos/               ← Drop your photos here
```

## Personalizing the site

**Everything you'll want to edit lives in one file**: `lib/config.ts`.

There you can change:
- Your **names**, **wedding date**, and **location**
- The **tagline** and **opening quote**
- Every **chapter** of your story — title, date, body text, optional photo
- **Featured photos** for the gallery
- **Albums** — title, date, description, cover, and photos

The file has comments showing exactly where to edit. Open it in any code editor.

## Adding photos

1. Drop your photos into `public/photos/`
2. Either:
   - **Easy**: Rename your photos to match the filenames already in `config.ts` (e.g. `featured-01.jpg`, `story-01.jpg`, `engagement-cover.jpg`)
   - **Flexible**: Edit `config.ts` to point to whatever you've named your files

Recommended:
- JPG or WEBP, at least 1600px on the long side
- Under ~2MB each (Next.js will auto-optimize on serve)
- Any missing photo shows an elegant placeholder, so you can deploy first and add photos over time

## Running locally

You need [Node.js 18+](https://nodejs.org) installed.

```bash
# install dependencies
npm install

# start the dev server
npm run dev
```

Then open http://localhost:3000

## Deploying to Vercel

### Option 1 — via GitHub (recommended)

1. Create a new repo on GitHub (make it **private** if you want)
2. Push this folder to it:
   ```bash
   git init
   git add .
   git commit -m "initial keepsake"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```
3. Go to [vercel.com/new](https://vercel.com/new), import the repo
4. Click **Deploy**. Done.

Every time you push to the repo, Vercel will redeploy automatically.

### Option 2 — via Vercel CLI

```bash
npm i -g vercel
vercel
```

Follow the prompts.

## Design notes

The aesthetic is a refined editorial style — think a private love letter pressed into the pages of a magazine. Specifically:

- **Typography**: Playfair Display for editorial display type, Cormorant Garamond for body serif, Inter as a quiet sans for utility
- **Palette**: Warm cream paper, deep ink, soft gold accents, sage and rose for highlights
- **Texture**: A subtle SVG grain overlay gives it the feel of printed paper
- **Motion**: Slow, reveal-on-load animations — nothing flashy, everything graceful

## Adding sections later

Want to add letters, a wedding-day details page, a guest book, or a music playlist? The structure is set up to make it easy:

1. Create a new folder under `app/` (e.g. `app/letters/`)
2. Add a `page.tsx` inside
3. Add a link in `components/Nav.tsx`

Ask Claude for help with any of these.

---

Built with care for **August 16, 2026**.
