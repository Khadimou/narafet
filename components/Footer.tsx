"use client";

import Link from "next/link";
import Image from "next/image";
import { BRAND } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-black text-neutral-300">
      <div className="section-padding section-max-width space-y-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-neutral-800 to-neutral-900 p-2 ring-1 ring-neutral-700/50">
              <Image
                src="/images/narafet_logo.png"
                alt="Logo NARAFET"
                width={40}
                height={40}
                className="h-full w-full object-contain brightness-110"
              />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.12em] text-white">
                {BRAND.name}
              </p>
              <p className="text-xs text-neutral-400">
                {BRAND.baseline}
              </p>
            </div>
          </div>
          <nav className="flex flex-wrap gap-4 text-xs">
            <Link href="#top" className="hover:text-white transition-colors">
              Accueil
            </Link>
            <Link href="#rituel" className="hover:text-white transition-colors">
              Guide d&apos;utilisation
            </Link>
            <Link href="mailto:contact@narafet.fr" className="hover:text-white transition-colors">
              Contact
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              CGV
            </Link>
          </nav>
        </div>

        <div className="flex flex-col gap-4 border-t border-neutral-800 pt-6 text-xs text-neutral-500 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-neutral-800 text-white hover:bg-neutral-700 transition-colors"
              aria-label="Instagram NARAFET"
            >
              in
            </Link>
            <span>contact@narafet.fr</span>
          </div>
          <div className="space-y-1 text-right md:text-left">
            <p>© {new Date().getFullYear()} NARAFET - Tous droits réservés</p>
            <p className="text-neutral-400">
              Beauté Naturelle, Geste Durable
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

