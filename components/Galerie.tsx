"use client";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

export type Photo = { src: string; alt: string; largeur?: number | null; hauteur?: number | null; description?: string; logoEvenement?: string };

// Photo à son format d'origine, sans recadrage ni bordure
export function PhotoBrute({ p, onClick, sizes = "25vw", priority = false }: { p: Photo; onClick?: () => void; sizes?: string; priority?: boolean }) {
  return (
    <button type="button" onClick={onClick} aria-label={`Agrandir : ${p.alt}`} className="group block w-full overflow-hidden rounded-md">
      <Image src={p.src} alt={p.alt} width={p.largeur || 1200} height={p.hauteur || 800} sizes={sizes} priority={priority}
        className="h-auto w-full transition duration-500 group-hover:scale-[1.03] group-hover:brightness-110" />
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
    window.__lenis?.stop();
    return () => { window.removeEventListener("keydown", clavier); window.__lenis?.start(); };
  }, [aller, fermer]);

  return (
    <div role="dialog" aria-modal="true" onClick={fermer}
      className="fixed inset-0 z-[150] flex flex-col items-center justify-center gap-4 bg-noir/95 p-4 backdrop-blur">
      <div className="relative h-[75vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <Image key={p.src} src={p.src} alt={p.alt} fill sizes="100vw" className="apparition-douce object-contain" />
      </div>
      <div className="flex max-w-3xl items-center gap-4 text-center" onClick={(e) => e.stopPropagation()}>
        {p.logoEvenement && <Image src={p.logoEvenement} alt="" width={64} height={64} className="h-12 w-auto" />}
        <p className="text-argent">{p.description || p.alt}</p>
      </div>
      <button onClick={fermer} aria-label="Fermer" className="absolute right-4 top-4 text-3xl text-argent hover:text-or">✕</button>
      <button onClick={(e) => { e.stopPropagation(); aller(-1); }} aria-label="Photo précédente"
        className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-noir-2/80 px-4 py-3 text-2xl text-or hover:bg-rouge">‹</button>
      <button onClick={(e) => { e.stopPropagation(); aller(1); }} aria-label="Photo suivante"
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-noir-2/80 px-4 py-3 text-2xl text-or hover:bg-rouge">›</button>
      <p className="text-xs text-white/40">{index + 1} / {photos.length}</p>
    </div>
  );
}

// Mur de photos en colonnes (formats d'origine conservés)
export default function Galerie({ photos, colonnes = "columns-2 md:columns-3 lg:columns-4", sizes = "25vw", classePhoto = "" }:
  { photos: Photo[]; colonnes?: string; sizes?: string; classePhoto?: string }) {
  const [ouverte, setOuverte] = useState<number | null>(null);
  return (
    <>
      <div className={`${colonnes.includes("gap-") ? "" : "gap-3"} ${colonnes}`}>
        {photos.map((p, i) => (
          <div key={p.src} className={`mb-1.5 break-inside-avoid sm:mb-3 ${classePhoto}`}>
            <PhotoBrute p={p} onClick={() => setOuverte(i)} sizes={sizes} priority={i < 4} />
          </div>
        ))}
      </div>
      {ouverte !== null && <Visionneuse photos={photos} index={ouverte} fermer={() => setOuverte(null)} changer={setOuverte} />}
    </>
  );
}
