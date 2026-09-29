"use client";
import { allerA } from "./SmoothScroll";

export default function BoutonsAccueil({ contact, services }: { contact: string; services: string }) {
  return (
    <div className="mt-8 flex flex-wrap gap-4">
      <a href="#contact" onClick={(e) => { e.preventDefault(); allerA("#contact"); }}
        className="glow-rouge rounded-full bg-rouge px-7 py-3 font-semibold uppercase tracking-wider text-white">{contact}</a>
      <a href="#services" onClick={(e) => { e.preventDefault(); allerA("#services"); }}
        className="glow-or rounded-full border border-or px-7 py-3 font-semibold uppercase tracking-wider text-or transition-colors hover:bg-or hover:text-noir">{services}</a>
    </div>
  );
}
