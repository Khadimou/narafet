"use client";

import { Section } from "./Section";
import { AmazonButton } from "./AmazonButton";
import { PRODUCT_INFO } from "@/lib/constants";

export function CTA() {
  return (
    <Section
      id="commander"
      className="bg-gradient-to-r from-narafet-kraft/50 via-narafet-kraft/70 to-narafet-terracotta/40 section-padding"
    >
      <div className="section-max-width flex flex-col items-center text-center space-y-6">
        <h2 className="heading-lg">
          Prête à transformer votre routine beauté ?
        </h2>
        <p className="max-w-xl text-muted">
          Offrez à votre peau un rituel démaquillage d'une douceur incomparable,
          tout en réduisant vos déchets et vos dépenses.
        </p>
        <AmazonButton fullWidth>
          Commander sur Amazon – {PRODUCT_INFO.price}
        </AmazonButton>
        <div className="mt-4 flex flex-col gap-2 text-xs text-neutral-700 sm:flex-row sm:items-center sm:justify-center sm:gap-4">
          <span>✓ Livraison rapide Amazon Prime</span>
          <span>✓ Retour gratuit 30 jours</span>
          <span>✓ Paiement sécurisé</span>
        </div>
      </div>
    </Section>
  );
}

