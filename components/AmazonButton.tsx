"use client";

import { AMAZON_URL } from "@/lib/constants";
import Link from "next/link";
import { ReactNode } from "react";

interface AmazonButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary";
  fullWidth?: boolean;
}

export function AmazonButton({
  children,
  variant = "primary",
  fullWidth = false
}: AmazonButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm sm:text-base font-semibold transition-colors duration-300 focus-ring";
  const variantClasses =
    variant === "primary"
      ? "bg-black text-white hover:bg-neutral-800"
      : "bg-white text-black border border-neutral-200 hover:bg-neutral-50";
  const widthClasses = fullWidth ? "w-full sm:w-auto" : "";

  return (
    <Link
      href={AMAZON_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseClasses} ${variantClasses} ${widthClasses}`}
      aria-label="Voir le kit NARAFET sur Amazon"
    >
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#FF9900] text-[0.7rem] font-bold text-black">
        a
      </span>
      <span>{children}</span>
    </Link>
  );
}

