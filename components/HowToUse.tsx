"use client";

import { Section } from "./Section";

const steps = [
  {
    title: "Préparez",
    icon: "💧",
    description:
      "Humidifiez le disque. Appliquez votre démaquillant habituel."
  },
  {
    title: "Démaquillez",
    icon: "👩",
    description:
      "Massez en mouvements circulaires. La douceur du velours fait la différence."
  },
  {
    title: "Entretenez",
    icon: "🧺",
    description:
      "Rincez après usage. Lavage machine 30-40°C tous les 2-3 jours."
  }
];

export function HowToUse() {
  return (
    <Section id="rituel" className="bg-narafet-gray section-padding">
      <div className="section-max-width space-y-10">
        <div className="max-w-2xl">
          <h2 className="heading-lg">Votre rituel en 3 étapes</h2>
          <p className="mt-3 text-muted">
            Un protocole simple, intuitif et agréable qui s'intègre à votre
            routine actuelle.
          </p>
        </div>

        <div className="relative">
          <div className="hidden h-px w-full bg-neutral-300 sm:block" />
          <div className="grid gap-8 sm:grid-cols-3">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="relative flex flex-col items-start gap-3 sm:items-center text-left sm:text-center"
              >
                <div className="flex items-center gap-3 sm:flex-col sm:gap-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-narafet-terracotta text-white text-lg font-semibold shadow-soft">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div className="text-2xl" aria-hidden>
                    {step.icon}
                  </div>
                </div>
                <h3 className="text-base sm:text-lg font-semibold">
                  {step.title}
                </h3>
                <p className="text-sm text-neutral-700">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

