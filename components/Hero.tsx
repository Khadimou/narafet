"use client";

import Image from "next/image";
import { BRAND, HERO_CONTENT, PRODUCT_INFO } from "@/lib/constants";
import { AmazonButton } from "./AmazonButton";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative min-h-[80vh] bg-narafet-egg">
      <div className="section-padding section-max-width flex flex-col items-center gap-10 lg:flex-row lg:gap-16">
        {/* Colonne texte */}
        <div className="flex-1 text-center lg:text-left">
          {/* Logo / marque */}
          <motion.div
            className="mb-8 inline-flex items-center gap-4"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="relative flex-shrink-0">
              {/* Effet de glow derrière le logo */}
              <div className="absolute inset-0 scale-110 rounded-2xl bg-gradient-to-br from-narafet-terracotta/20 to-narafet-kraft/30 blur-xl" />

              {/* Container du logo avec cadre premium */}
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-white to-narafet-egg p-2 shadow-[0_8px_24px_rgba(0,0,0,0.08)] ring-1 ring-narafet-kraft/20">
                <Image
                  src="/images/narafet_logo.png"
                  alt="Logo NARAFET"
                  width={56}
                  height={56}
                  className="h-full w-full object-contain"
                  priority
                />
              </div>
            </div>

            <div className="space-y-0.5">
              <p className="font-bold text-xl tracking-[0.08em] text-neutral-900">
                {BRAND.name}
              </p>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-neutral-600">
                {BRAND.baseline}
              </p>
            </div>
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h1 className="heading-xl">
              {HERO_CONTENT.headline}
            </h1>
            <p className="text-base sm:text-lg text-muted max-w-xl mx-auto lg:mx-0">
              {HERO_CONTENT.subheadline}
            </p>
            <ul className="mt-4 flex flex-wrap items-center justify-center gap-3 text-sm text-neutral-700 lg:justify-start">
              {PRODUCT_INFO.items.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-narafet-terracotta" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-start">
              <AmazonButton>{HERO_CONTENT.ctaText}</AmazonButton>
              <p className="text-xs text-neutral-600">
                Disponible sur Amazon France – {PRODUCT_INFO.price}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Colonne image */}
        <motion.div
          className="flex-1"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="relative">
            {/* Effet de halo en arrière-plan */}
            <div className="absolute inset-0 -z-10 translate-y-8 scale-110 blur-3xl">
              <div className="h-full w-full rounded-full bg-gradient-to-br from-narafet-terracotta/30 via-narafet-kraft/40 to-transparent" />
            </div>

            {/* Card produit premium */}
            <div className="relative mx-auto max-w-md">
              <div className="rounded-[2.5rem] bg-gradient-to-br from-white via-narafet-kraft/20 to-narafet-gray/30 p-8 shadow-soft backdrop-blur-sm">
                {/* Badge premium en haut */}
                <div className="absolute -right-2 -top-2 z-10">
                  <div className="flex items-center gap-2 rounded-full bg-gradient-to-r from-narafet-terracotta to-narafet-kraft px-4 py-2 text-xs font-semibold text-white shadow-lg">
                    <span>✨</span>
                    <span>Premium</span>
                  </div>
                </div>

                {/* Cercles décoratifs */}
                <div className="absolute -left-4 top-20 h-24 w-24 rounded-full bg-narafet-terracotta/10 blur-2xl" />
                <div className="absolute -right-6 bottom-16 h-32 w-32 rounded-full bg-narafet-kraft/20 blur-2xl" />

                {/* Image produit */}
                <div className="relative">
                  <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-[2rem] bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
                    <Image
                      src="/images/pad_noir_blanc.jpg"
                      alt="Disque démaquillant NARAFET en velours de bambou - Premium quality"
                      width={640}
                      height={640}
                      className="h-full w-full object-contain drop-shadow-2xl"
                      priority
                    />
                  </div>

                  {/* Badge rotation */}
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2">
                    <div className="rounded-full bg-gradient-to-r from-neutral-900 to-neutral-800 px-5 py-2 text-xs font-medium text-white shadow-lg">
                      <span className="text-narafet-terracotta">★</span> Double face : lisse & texturée
                    </div>
                  </div>
                </div>

                {/* Indicateurs de qualité */}
                <div className="mt-8 flex items-center justify-center gap-4 text-[0.7rem] text-neutral-700">
                  <div className="flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1.5 backdrop-blur-sm">
                    <span className="text-emerald-500">●</span>
                    <span>80% bambou</span>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1.5 backdrop-blur-sm">
                    <span className="text-blue-500">●</span>
                    <span>OEKO-TEX</span>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1.5 backdrop-blur-sm">
                    <span className="text-purple-500">●</span>
                    <span>500+ lavages</span>
                  </div>
                </div>
              </div>

              {/* Badge économie flottant */}
              <div className="pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2">
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-medium shadow-[0_12px_40px_rgba(0,0,0,0.15)]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50">
                    <span className="text-sm">💚</span>
                  </span>
                  <span className="font-semibold text-emerald-700">500+ cotons jetables économisés</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

