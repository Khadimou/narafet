"use client";

import { Section } from "./Section";

export function Problem() {
  return (
    <Section
      id="probleme-solution"
      className="bg-narafet-gray section-padding"
    >
      <div className="section-max-width grid gap-10 lg:grid-cols-2 lg:items-center">
        {/* Problème */}
        <div className="space-y-5">
          <h2 className="heading-lg">
            Vous en avez assez des cotons jetables qui irritent et polluent ?
          </h2>
          <p className="text-muted text-base sm:text-lg">
            Chaque jour, des milliers de cotons jetables finissent à la poubelle,
            irritent les peaux sensibles et gaspillent vos produits démaquillants.
          </p>
          <ul className="mt-4 space-y-3 text-sm text-neutral-800">
            <li className="flex gap-3">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-neutral-700" />
              <span>Rougeurs, tiraillements et inconfort sur le contour des yeux.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-neutral-700" />
              <span>Des déchets quotidiens difficiles à recycler.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-neutral-700" />
              <span>Une consommation de produits démaquillants plus importante que nécessaire.</span>
            </li>
          </ul>
        </div>

        {/* Solution */}
        <div className="card p-8 space-y-4">
          <h3 className="text-xl sm:text-2xl font-semibold">
            NARAFET combine efficacité, douceur naturelle et écologie
          </h3>
          <p className="text-muted">
            Les disques en velours de bambou noir NARAFET ont été conçus pour
            celles qui aiment leur rituel beauté et veulent le sublimer, sans
            compromis sur la douceur ni sur l'environnement.
          </p>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3">
              <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-narafet-terracotta/10 text-narafet-terracotta">
                ✓
              </span>
              <span>Démaquillage tout en douceur, même sur les peaux sensibles.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-narafet-terracotta/10 text-narafet-terracotta">
                ✓
              </span>
              <span>Fibres de bambou naturelles pour une gestuelle plus responsable.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-narafet-terracotta/10 text-narafet-terracotta">
                ✓
              </span>
              <span>Réutilisables et lavables, pour réduire drastiquement vos déchets.</span>
            </li>
          </ul>
        </div>
      </div>
    </Section>
  );
}

