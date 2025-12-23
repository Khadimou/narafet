"use client";

import { Section } from "./Section";

const cards = [
  {
    title: "Naturel avant technique",
    bullets: [
      "80% fibres de bambou naturelles",
      "Velours doux vs microfibre synthétique",
      "Certification OEKO-TEX"
    ]
  },
  {
    title: "Avec vos produits préférés",
    bullets: [
      "Compatible huile démaquillante, eau micellaire, lait",
      "Absorption optimale sans gaspillage",
      "Efficace même sur waterproof"
    ]
  },
  {
    title: "Kit complet premium",
    bullets: [
      "12 disques noirs + bandeau spa + sac lavage",
      "Packaging éco-premium",
      "19,90€ - Meilleur rapport qualité/prix"
    ]
  }
];

export function Differentiation() {
  return (
    <Section id="pourquoi-narafet" className="bg-white section-padding">
      <div className="section-max-width space-y-10">
        <div className="max-w-2xl">
          <h2 className="heading-lg">Pourquoi choisir NARAFET ?</h2>
          <p className="mt-3 text-muted">
            Une alternative premium, naturelle et sensorielle aux solutions
            ultra-techniques. NARAFET accompagne vos produits favoris sans les
            remplacer.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <article key={card.title} className="card p-6 flex flex-col gap-4">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-narafet-terracotta/10 text-narafet-terracotta">
                <div className="h-4 w-4 rounded-full border border-current" />
              </div>
              <h3 className="text-lg font-semibold">{card.title}</h3>
              <ul className="space-y-2 text-sm text-neutral-700">
                {card.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-1 h-1 w-4 rounded-full bg-narafet-terracotta" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}

