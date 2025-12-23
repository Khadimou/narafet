"use client";

import Image from "next/image";
import { Section } from "./Section";

export function Comparison() {
  return (
    <Section id="comparaison" className="bg-white section-padding">
      <div className="section-max-width space-y-8">
        <div className="max-w-2xl">
          <h2 className="heading-lg">Le meilleur rapport qualité/prix</h2>
          <p className="mt-3 text-muted">
            Un investissement unique pour une peau plus douce et une salle de
            bain plus responsable.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-neutral-200 text-left text-xs uppercase tracking-wide text-neutral-500">
                <th className="py-4 pr-4">Critère</th>
                <th className="py-4 px-4">
                  <div className="flex flex-col items-center gap-2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100">
                      <span className="text-2xl">🧴</span>
                    </div>
                    <span>Cotons jetables</span>
                  </div>
                </th>
                <th className="py-4 px-4 bg-narafet-kraft/20">
                  <div className="flex flex-col items-center gap-2">
                    <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-narafet-terracotta">
                      <Image
                        src="/images/pad_noir_blanc.jpg"
                        alt="NARAFET"
                        width={48}
                        height={48}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <span className="font-semibold">NARAFET</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-neutral-200 transition-colors hover:bg-neutral-50">
                <td className="py-4 pr-4 font-medium">Prix/an</td>
                <td className="py-4 px-4 text-center text-neutral-600">~150€</td>
                <td className="py-4 px-4 bg-narafet-kraft/20 text-center font-semibold text-narafet-terracotta">
                  19,90€ (une seule fois)
                </td>
              </tr>
              <tr className="border-b border-neutral-200 transition-colors hover:bg-neutral-50">
                <td className="py-4 pr-4 font-medium">Déchets</td>
                <td className="py-4 px-4 text-center text-neutral-600">1000+ cotons/an</td>
                <td className="py-4 px-4 bg-narafet-kraft/20 text-center font-semibold text-emerald-600">
                  0 coton jetable
                </td>
              </tr>
              <tr className="border-b border-neutral-200 transition-colors hover:bg-neutral-50">
                <td className="py-4 pr-4 font-medium">Douceur</td>
                <td className="py-4 px-4 text-center">
                  <div className="inline-flex gap-0.5 text-amber-400">
                    ★★<span className="text-neutral-300">★★★</span>
                  </div>
                </td>
                <td className="py-4 px-4 bg-narafet-kraft/20 text-center">
                  <div className="inline-flex gap-0.5 text-amber-400">
                    ★★★★★
                  </div>
                </td>
              </tr>
              <tr className="border-b border-neutral-200 transition-colors hover:bg-neutral-50">
                <td className="py-4 pr-4 font-medium">Naturel</td>
                <td className="py-4 px-4 text-center">
                  <div className="inline-flex gap-0.5 text-emerald-500">
                    ★<span className="text-neutral-300">★★★★</span>
                  </div>
                </td>
                <td className="py-4 px-4 bg-narafet-kraft/20 text-center">
                  <div className="inline-flex gap-0.5 text-emerald-500">
                    ★★★★★
                  </div>
                </td>
              </tr>
              <tr className="transition-colors hover:bg-neutral-50">
                <td className="py-4 pr-4 font-medium">Durabilité</td>
                <td className="py-4 px-4 text-center text-neutral-600">Usage unique</td>
                <td className="py-4 px-4 bg-narafet-kraft/20 text-center font-semibold text-emerald-600">
                  500+ lavages
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mx-auto max-w-2xl rounded-2xl bg-gradient-to-br from-narafet-kraft/30 to-narafet-terracotta/20 p-6 text-center shadow-soft">
          <p className="text-lg font-semibold text-neutral-900">
            💰 Économisez plus de 130€ par an
          </p>
          <p className="mt-2 text-sm text-neutral-700">
            Tout en réduisant votre impact environnemental et en offrant à votre peau
            une douceur incomparable.
          </p>
        </div>
      </div>
    </Section>
  );
}

