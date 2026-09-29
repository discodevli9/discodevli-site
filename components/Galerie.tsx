"use client";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

export type Photo = { src: string; alt: string; description?: string; logoEvenement?: string; credit?: string };

// Case carrée qui montre la photo entière (pas de recadrage), fond flouté de la même photo pour l'harmonie
export function CasePhoto({ p, onClick, sizes = "25vw", priority = false }: { p: Photo; onClick?: () => void; sizes?: string; priority?: boolean }) {
  return (
    <button type="button" onClick={onClick} aria-label={`Agrandir : ${p.alt}`}
      className="case-photo group relative aspect-square w-full overflow-hidden rounded-2xl border border-white/10 bg-noir-2">
      <Image src={p.src} alt="" fill sizes="10vw" aria-hidden className="scale-125 object-cover opacity-50 blur-xl" />
      <Image src={p.src} alt={p.alt} fill sizes={sizes} priority={priority}
        className="object-contain transition-transform duration-500 group-hover:scale-105" />
      <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-or/0 transition group-hover:ring-2 group-hover:ring-or/70" />
    </button>
  );
}

// Visionneuse plein écran : flèches, Échap, description et logo de l'évènement
export function Visionneuse({ photos, index, fermer, changer }: { photos: Photo[]; index: number; fermer: () => void; changer: (i: number) => void }) {
  const p = photos[index];
  const aller = useCallback((d: number) => changer((index + d + photos.length) % photos.length), [index, photos.length, changer]);

  useEffect(() => {
    const clavier = (e: KeyboardEvent) => {
      if (e.key === "Escape") fermer();
      if (e.key === "ArrowRight") aller(1);
      if (e.key === "ArrowLeft") aller(-1);
    };
    window.addEventListener("keydown", clavier);
    document.documentElement.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", clavier); document.documentElement.style.overflow = ""; };
  }, [aller, fermer]);

  return (
    <div role="dialog" aria-modal="true" onClick={fermer}
      className="visionneuse fixed inset-0 z-[150] flex flex-col items-center justify-center gap-4 bg-noir/95 p-4 backdrop-blur">
      <div className="relative h-[75vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <Image key={p.src} src={p.src} alt={p.alt} fill sizes="100vw" className="apparition-douce object-contain" />
      </div>
      <div className="flex max-w-3xl items-center gap-4 text-center" onClick={(e) => e.stopPropagation()}>
        {p.logoEvenement && <Image src={p.logoEvenement} alt="" width={64} height={64} className="h-12 w-auto rounded bg-white p-1" />}
        <p className="text-argent">{p.description || p.alt}</p>
      </div>
      {p.credit && <p className="text-xs text-white/50">© {p.credit}</p>}
      <button onClick={fermer} aria-label="Fermer" className="absolute right-4 top-4 text-3xl text-argent hover:text-or">✕</button>
      <button onClick={(e) => { e.stopPropagation(); aller(-1); }} aria-label="Photo précédente"
        className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-noir-2/80 px-4 py-3 text-2xl text-or hover:bg-rouge">‹</button>
      <button onClick={(e) => { e.stopPropagation(); aller(1); }} aria-label="Photo suivante"
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-noir-2/80 px-4 py-3 text-2xl text-or hover:bg-rouge">›</button>
      <p className="text-xs text-white/40">{index + 1} / {photos.length}</p>
    </div>
  );
}

export default function Galerie({ photos, colonnes = "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" }: { photos: Photo[]; colonnes?: string }) {
  const [ouverte, setOuverte] = useState<number | null>(null);
  return (
    <>
      <div className={`grid gap-4 ${colonnes}`}>
        {photos.map((p, i) => <CasePhoto key={p.src} p={p} onClick={() => setOuverte(i)} />)}
      </div>
      {ouverte !== null && <Visionneuse photos={photos} index={ouverte} fermer={() => setOuverte(null)} changer={setOuverte} />}
    </>
  );
}
