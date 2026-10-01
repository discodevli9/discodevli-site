"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import TexteRiche from "./TexteRiche";
import data from "@/content/boutique.json";

// Boutique "Bientôt disponible" avec compte à rebours.
// Prête pour la suite : quand `lienBoutique` est rempli (Shopify, Stripe…), le bouton renvoie vers la vraie boutique.
function decompte(cible: number) {
  const ms = Math.max(0, cible - Date.now());
  return { jours: Math.floor(ms / 864e5), heures: Math.floor(ms / 36e5) % 24, minutes: Math.floor(ms / 6e4) % 60, secondes: Math.floor(ms / 1e3) % 60 };
}

export default function Boutique() {
  const cible = new Date(data.dateOuverture).getTime();
  const [reste, setReste] = useState<ReturnType<typeof decompte> | null>(null);
  useEffect(() => {
    setReste(decompte(cible));
    const id = setInterval(() => setReste(decompte(cible)), 1000);
    return () => clearInterval(id);
  }, [cible]);

  return (
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-rouge-vif">{data.accroche}</p>
        <TexteRiche texte={data.texte} className="mt-4 max-w-xl text-lg text-argent" />
        <div className="mt-8 grid max-w-md grid-cols-4 gap-3 text-center">
          {(["jours", "heures", "minutes", "secondes"] as const).map((u) => (
            <div key={u} className="rounded-xl border border-or/30 bg-noir-2 py-4">
              <p className="titre-disco text-4xl tabular-nums">{reste ? String(reste[u]).padStart(2, "0") : "--"}</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-argent/70">{u}</p>
            </div>
          ))}
        </div>
        <a href={data.lienBoutique || data.lienAlerte} target="_blank" rel="noopener noreferrer"
          className="glow-rouge mt-8 inline-block rounded-full bg-rouge px-7 py-3 font-semibold uppercase tracking-wider text-white">
          {data.lienBoutique ? "Voir la boutique" : data.boutonAlerte}
        </a>
      </div>
      <ul className="grid grid-cols-3 gap-4">
        {data.produits.map((p) => (
          <li key={p.nom} className="group">
            <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-[#1a1a20] to-[#0b0b0f]">
              {p.image ? (
                <Image src={p.image} alt={p.nom} fill sizes="20vw" className="object-cover blur-md transition duration-700 group-hover:blur-sm" />
              ) : (
                <span className="mini-boule" style={{ width: 56, height: 56 }} />
              )}
              <span className="absolute bottom-2 rounded-full bg-black/70 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-or">Bientôt</span>
            </div>
            <p className="mt-2 text-center text-sm text-argent">{p.nom}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
