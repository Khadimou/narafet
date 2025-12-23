"use client";

import { useState } from "react";
import { Section } from "./Section";
import { FAQ_ITEMS } from "@/lib/constants";

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

function FAQItem({ question, answer, isOpen, onToggle }: FAQItemProps) {
  return (
    <div className="border-b border-neutral-200">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-4 py-4 text-left focus-ring"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="font-medium text-neutral-900">{question}</span>
        <span
          className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-300 text-xs text-neutral-700"
          aria-hidden
        >
          {isOpen ? "−" : "+"}
        </span>
      </button>
      {isOpen && (
        <div className="pb-4 text-sm text-neutral-700">
          {answer}
        </div>
      )}
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="faq" className="bg-white section-padding">
      <div className="section-max-width grid gap-8 lg:grid-cols-[1.1fr,1.4fr]">
        <div className="space-y-4">
          <h2 className="heading-lg">Questions fréquentes</h2>
          <p className="text-muted">
            Tout ce que vous devez savoir pour intégrer NARAFET à votre
            routine beauté.
          </p>
        </div>
        <div className="card p-4 sm:p-6">
          {FAQ_ITEMS.map((item, index) => (
            <FAQItem
              key={item.question}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onToggle={() =>
                setOpenIndex(openIndex === index ? null : index)
              }
            />
          ))}
        </div>
      </div>
    </Section>
  );
}

