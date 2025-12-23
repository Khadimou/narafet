"use client";

import { Section } from "./Section";

const benefits = [
  {
    title: "Douceur incomparable",
    text: "Le velours de bambou caresse votre peau. Parfait pour peaux sensibles et contour des yeux."
  },
  {
    title: "Naturellement antibactérien",
    text: "Les fibres de bambou possèdent des propriétés naturellement antibactériennes."
  },
  {
    title: "Écologique & économique",
    text: "1 kit = 500+ cotons jetables remplacés = ~120€ économisés/an."
  },
  {
    title: "Durable",
    text: "Lavable 500+ fois. Devient plus doux à chaque lavage."
  }
];

export function Benefits() {
  return (
    <Section id="benefices" className="bg-narafet-egg section-padding">
      <div className="section-max-width space-y-8">
        <div className="max-w-2xl">
          <h2 className="heading-lg">Une expérience qui change tout</h2>
          <p className="mt-3 text-muted">
            Plus qu'un simple geste de démaquillage, un moment de soin que vous
            attendez chaque soir.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {benefits.map((b) => (
            <article key={b.title} className="card p-6 flex flex-col gap-3">
              <h3 className="text-lg font-semibold">{b.title}</h3>
              <p className="text-sm text-neutral-700">{b.text}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}

