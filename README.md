# NARAFET Landing Page

Landing page premium pour **NARAFET**, marque française de disques démaquillants réutilisables en velours de bambou.  
Stack : **Next.js 14 (App Router)**, **TypeScript strict**, **Tailwind CSS**, **Framer Motion**.

---

## Prérequis

- Node.js 18+
- npm, pnpm ou yarn

---

## Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de dev
npm run dev
```

L'application sera disponible sur `http://localhost:3000`.

---

## Structure principale

- `app/layout.tsx` : Layout global, fonts (Montserrat & Inter), metadata SEO / OG.
- `app/page.tsx` : Landing page avec toutes les sections.
- `app/globals.css` : Styles globaux + utilitaires Tailwind.
- `components/*` : Composants de sections (Hero, Problem, Differentiation, Product, Benefits, HowToUse, Comparison, FAQ, CTA, Footer) et utilitaires (`Section`, `AmazonButton`).
- `lib/constants.ts` : Textes, constantes, URL Amazon.
- `tailwind.config.ts` : Palette de couleurs NARAFET et config Tailwind.

---

## Configuration du lien Amazon

Dans `lib/constants.ts` :

```ts
export const AMAZON_URL = "#amazon-link";
```

Remplace `#amazon-link` par l'URL réelle de la fiche produit Amazon France.  
Tous les boutons "Découvrir sur Amazon" et "Commander sur Amazon" pointeront automatiquement vers cette URL.

---

## Images & placeholders

Les composants utilisent `next/image` avec les chemins suivants :

- `public/images/hero.jpg` - Photo lifestyle du kit complet
- `public/images/product-flatlay.jpg` - Flatlay des disques, bandeau et sac

### Pour remplacer les images :

1. **Téléchargez vos visuels** (packshot + flatlay + rituels)
2. **Placez-les dans** `public/images/` avec les mêmes noms de fichiers
3. **Adaptez les alt text** dans les composants si nécessaire pour optimiser le SEO

### Placeholders temporaires

Pendant le développement, vous pouvez utiliser des placeholders (par ex. via Unsplash) :

```bash
# Exemple avec curl (Windows PowerShell)
curl -o public/images/hero.jpg "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800"
curl -o public/images/product-flatlay.jpg "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800"
```

---

## Accessibilité & mobile

- Layout **mobile-first**, colonnes empilées en mobile
- Boutons avec classes `focus-ring` (focus visible)
- Contrastes conformes WCAG AA (fond clair / texte sombre, footer sombre / texte clair)
- Composants FAQ accessibles (boutons avec `aria-expanded`)
- Boutons suffisamment grands pour le touch (min 44px de hauteur)

---

## Animations

- **Framer Motion** est utilisé pour :
  - Fade-in au scroll (`Section` avec `whileInView` et `viewport`)
  - Animations d'entrée pour le Hero
- Hover effects subtils sur cards & boutons via Tailwind

---

## Build & déploiement

```bash
# Vérifier qu'il n'y a pas d'erreurs TypeScript/Next
npm run build

# Lancer en mode production
npm run start
```

Pour déployer, vous pouvez utiliser **Vercel** ou toute autre plateforme compatible Next.js 14.

---

## URLs à configurer

Avant le déploiement, mettez à jour :

1. **`lib/constants.ts`** : `AMAZON_URL` avec le lien réel Amazon
2. **`app/layout.tsx`** : `metadataBase` et `openGraph.url` avec votre domaine
3. **`components/Footer.tsx`** : Lien Instagram si disponible

---

## Performance

- Images optimisées avec `next/image` (WebP/AVIF)
- Fonts optimisées avec `next/font`
- Lazy loading des sections avec Framer Motion
- Lighthouse score cible : > 90

---

## Licence

Propriété de NARAFET - Tous droits réservés

