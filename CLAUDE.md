# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

NARAFET landing page - French brand selling reusable bamboo makeup remover pads. Single-page marketing site built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Development Commands

```bash
# Development server
npm run dev

# Production build
npm run build

# Production server
npm start

# Linting
npm run lint
```

## Architecture

**Single-page landing structure**: All sections rendered in `app/page.tsx` as a vertical stack of components imported from `components/`.

**Content management**: All copy, URLs, and constants live in `lib/constants.ts`. Never hardcode text in components - always import from constants.

**Styling approach**:
- Custom color palette defined in `tailwind.config.ts` under `narafet.*` colors (black, terracotta, kraft, egg, gray)
- Mobile-first responsive design
- No global component library - each component is self-contained

**Animation pattern**: All sections use the `Section` wrapper component which applies consistent Framer Motion `whileInView` animations (fade-in from bottom with `once: true` viewport).

**Font configuration**: Two Google Fonts loaded in `app/layout.tsx`:
- Montserrat (headings) - CSS variable `--font-heading`
- Inter (body) - CSS variable `--font-body`

## Key Files to Update

**Before deployment**, these files need real values:

1. `lib/constants.ts` - Replace `AMAZON_URL = "#amazon-link"` with actual Amazon product URL
2. `app/layout.tsx` - Update `metadataBase` and `openGraph.url` from "https://example.com" to actual domain
3. `components/Footer.tsx` - Add real Instagram link if available

## Image Requirements

All images use `next/image` with automatic WebP/AVIF optimization (configured in `next.config.mjs`).

Expected paths:
- `public/images/hero.jpg` - Lifestyle photo of complete kit
- `public/images/product-flatlay.jpg` - Flat lay of pads, headband, and bag

Missing images will cause build errors. Use placeholders during development or provide actual product photos.

## TypeScript Configuration

Strict TypeScript enabled. All components are typed. Common patterns:
- Component props always define explicit interfaces
- Use `ReactNode` for children props
- Framer Motion requires explicit `Variants` typing for animations
