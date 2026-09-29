"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

type Photo = { src: string; alt: string };

// Mosaïque de photos qui se renouvellent toutes seules, avec la mascotte devant
export default function MosaiqueHero({ photos, mascotte }: { photos: Photo[]; mascotte: string }) {
  const CASES = 6;
  const [indices, setIndices] = useState(() => Array.from({ length: CASES }, (_, i) => i));

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let suivant = CASES;
    const id = setInterval(() => {
      setIndices((prev) => {
        const copie = [...prev];
        copie[Math.floor(Math.random() * CASES)] = suivant % photos.length;
        suivant++;
        return copie;
      });
    }, 2500);
    return () => clearInterval(id);
  }, [photos.length]);

  const formes = ["row-span-2", "", "", "col-span-2", "col-span-2", ""];

  return (
    <div className="relative w-full max-w-[620px]">
      <div className="grid h-[70vh] max-h-[620px] min-h-[420px] grid-cols-3 grid-rows-3 gap-3">
        {indices.map((idx, i) => (
          <div key={i} className={`relative overflow-hidden rounded-2xl border border-white/10 ${formes[i]}`}>
            <Image key={idx} src={photos[idx].src} alt={photos[idx].alt} fill priority={i < 3}
              sizes="(max-width:1024px) 50vw, 25vw" className="apparition-photo object-cover" />
          </div>
        ))}
      </div>
      <Image src={mascotte} alt="La mascotte boule à facettes de Disco Devli" width={260} height={260} priority
        className="mascotte absolute -bottom-10 -left-8 w-36 md:-left-16 md:w-56" />
    </div>
  );
}
