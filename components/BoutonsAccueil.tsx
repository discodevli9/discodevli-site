"use client";
import { allerA } from "./SmoothScroll";

export default function BoutonsAccueil({ contact, services }: { contact: string; services: string }) {
  return (
    <div className="mt-4 flex flex-wrap gap-2 sm:mt-8 sm:gap-4">
      <a href="#contact" onClick={(e) => { e.preventDefault(); allerA("#contact"); }}
        className="glow-rouge rounded-full bg-rouge px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-white sm:px-7 sm:py-3 sm:text-base">{contact}</a>
      <a href="#services" onClick={(e) => { e.preventDefault(); allerA("#services"); }}
        className="glow-or rounded-full border border-or px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-or sm:px-7 sm:py-3 sm:text-base transition-colors hover:bg-or hover:text-noir">{services}</a>
    </div>
  );
}
