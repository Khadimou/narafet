"use client";

import Image from "next/image";
import { Section } from "./Section";

const features = [
  "12 disques en velours de bambou premium",
  "Face lisse : démaquillage quotidien doux",
  "Face texturée : nettoyage en profondeur",
  "Logo brodé sur chaque disque",
  "Bandeau spa pour maintenir les cheveux",
  "Sac de lavage renforcé",
  "Packaging Kraft premium recyclable"
];

export function Product() {
  return (
    <Section id="produit" className="bg-narafet-kraft/40 section-padding">
      <div className="section-max-width grid gap-10 lg:grid-cols-[1.4fr,1fr] lg:items-center">
        <div className="space-y-6">
          <h2 className="heading-lg">Kit complet pour votre rituel beauté</h2>
          <p className="text-muted">
            Un kit pensé dans les moindres détails pour sublimer chaque geste de
            votre démaquillage.
          </p>
          <ul className="mt-4 space-y-3 text-sm">
            {features.map((f) => (
              <li key={f} className="flex gap-3">
                <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full border border-narafet-terracotta text-narafet-terracotta text-xs">
                  ✓
                </span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="relative mx-auto max-w-md rounded-2xl bg-gradient-to-br from-narafet-kraft/40 to-narafet-terracotta/20 p-6 shadow-soft">
            <div className="relative overflow-hidden rounded-2xl bg-white p-4">
              <Image
                src="/images/pad_noir_blanc.jpg"
                alt="Disque démaquillant NARAFET en velours de bambou noir - double face lisse et texturée"
                width={640}
                height={640}
                className="h-full w-full object-contain"
                loading="lazy"
              />
            </div>
            {/* Annotations simples */}
            <div className="mt-4 grid grid-cols-2 gap-3 text-[0.75rem] text-neutral-800">
              <div className="rounded-lg bg-white/80 p-2">
                <p className="font-semibold">Disques double face</p>
                <p>Face lisse &amp; face texturée pour s'adapter à chaque besoin.</p>
              </div>
              <div className="rounded-lg bg-white/80 p-2">
                <p className="font-semibold">Bandeau spa</p>
                <p>Maintient confortablement vos cheveux pendant le rituel.</p>
              </div>
              <div className="rounded-lg bg-white/80 p-2">
                <p className="font-semibold">Sac de lavage</p>
                <p>Protège vos disques à chaque passage en machine.</p>
              </div>
              <div className="rounded-lg bg-white/80 p-2">
                <p className="font-semibold">Packaging kraft</p>
                <p>Éco-conçu, minimaliste et entièrement recyclable.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

