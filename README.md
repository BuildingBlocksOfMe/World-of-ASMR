# World of ASMR

A curated directory of 50 of the world's most popular ASMR artists, built with Next.js and Tailwind CSS.

## Features

- **50 ASMR Artists** from 15+ countries, organized into 4 categories
- **Real-time filtering** by category, country, and text search
- **Artist detail pages** with descriptions, subscriber counts, and YouTube links
- **Responsive design** optimized for mobile, tablet, and desktop
- **Dark mode** aesthetic designed for a relaxing browsing experience

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Static export** ready for deployment anywhere

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
```

### Start (production)

```bash
npm start
```

## Project Structure

```
src/
  app/
    layout.tsx           # Root layout with dark theme
    page.tsx             # Home page (hero + artist grid)
    globals.css          # Global styles & animations
    artist/[slug]/
      page.tsx           # Artist detail page
    about/
      page.tsx           # About page
  components/
    Header.tsx           # Navigation header
    Footer.tsx           # Site footer
    HeroSection.tsx      # Hero banner
    ArtistCard.tsx       # Artist card component
    ArtistGrid.tsx       # Filterable artist grid
    FilterBar.tsx        # Category/country/search filters
    CategoryBadge.tsx    # Category badge component
  data/
    artists.ts           # 50 artist entries + helper functions
  lib/
    utils.ts             # Utility functions
```

## Categories

| Category | Description |
|---|---|
| Food & Mukbang | Eating sounds, cooking, and food content |
| Roleplay & Whisper | Character roleplays, soft whispers, personal attention |
| Satisfying & Triggers | Kinetic sand, soap cutting, tapping, sensory content |
| Cinematic & Ambient | High-production ambient experiences and lifestyle |

## License

This project is open source. Artist data and subscriber counts are approximate and sourced from public information.
