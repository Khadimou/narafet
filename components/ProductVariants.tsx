"use client";

import Image from "next/image";
import { Section } from "./Section";

export function ProductVariants() {
  return (
    <Section id="variantes" className="bg-narafet-egg section-padding">
      <div className="section-max-width space-y-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="heading-lg">Deux élégances, une même douceur</h2>
          <p className="mt-4 text-muted">
            Choisissez la couleur qui sublime votre rituel. Les deux versions offrent
            la même qualité premium en velours de bambou.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Disques noirs */}
          <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-neutral-900 to-neutral-800 p-8 shadow-soft transition-transform hover:scale-[1.02]">
            <div className="absolute inset-0 bg-gradient-to-br from-narafet-terracotta/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="relative">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-narafet-terracotta" />
                <span>Premium Collection</span>
              </div>

              <div className="relative mx-auto mb-6 h-64 w-64">
                <Image
                  src="/images/pad_noir_blanc.jpg"
                  alt="Disque démaquillant NARAFET noir en velours de bambou"
                  width={400}
                  height={400}
                  className="h-full w-full object-contain drop-shadow-2xl"
                  loading="lazy"
                />
              </div>

              <h3 className="mb-3 text-2xl font-bold text-white">Velours Noir</h3>
              <p className="mb-4 text-sm leading-relaxed text-neutral-300">
                Élégance intemporelle et sophistication. Le velours noir révèle une
                texture incomparable et sublime chaque geste de votre rituel beauté.
              </p>

              <ul className="space-y-2 text-sm text-neutral-400">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-narafet-terracotta" />
                  <span>Face lisse ultra-douce</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-narafet-terracotta" />
                  <span>Face texturée nettoyante</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-narafet-terracotta" />
                  <span>Logo brodé discret</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Disques blancs */}
          <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white to-narafet-gray p-8 shadow-soft transition-transform hover:scale-[1.02]">
            <div className="absolute inset-0 bg-gradient-to-br from-narafet-kraft/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="relative">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-narafet-terracotta/10 px-4 py-2 text-xs font-medium text-neutral-800">
                <span className="h-2 w-2 rounded-full bg-narafet-terracotta" />
                <span>Pure Collection</span>
              </div>

              <div className="relative mx-auto mb-6 h-64 w-64">
                <Image
                  src="/images/pad_blanc.jpg"
                  alt="Disque démaquillant NARAFET blanc en velours de bambou"
                  width={400}
                  height={400}
                  className="h-full w-full object-contain drop-shadow-2xl"
                  loading="lazy"
                />
              </div>

              <h3 className="mb-3 text-2xl font-bold text-neutral-900">Velours Blanc</h3>
              <p className="mb-4 text-sm leading-relaxed text-neutral-700">
                Pureté et douceur naturelle. Le velours blanc incarne la fraîcheur
                et apporte une touche de luminosité à votre salle de bain.
              </p>

              <ul className="space-y-2 text-sm text-neutral-600">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-narafet-terracotta" />
                  <span>Face lisse ultra-douce</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-narafet-terracotta" />
                  <span>Face texturée nettoyante</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-narafet-terracotta" />
                  <span>Logo brodé discret</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm text-neutral-600">
            <span className="font-semibold">Note :</span> Les deux versions offrent la même
            qualité premium, durabilité exceptionnelle et douceur incomparable. Le choix
            se fait uniquement selon vos préférences esthétiques.
          </p>
        </div>
      </div>
    </Section>
  );
}
