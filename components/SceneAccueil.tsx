"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { CasePhoto, Visionneuse, type Photo } from "./Galerie";
import { jouerApparition } from "@/lib/sonDisco";

declare global { interface Window { __siteVisible?: boolean } }

// Accueil : moi (photo détourée) juste à côté d'une grille de photos carrées cliquables
export default function SceneAccueil({ moi, photos, mascotte }: { moi: Photo; photos: Photo[]; mascotte: string }) {
  const scene = useRef<HTMLDivElement>(null);
  const [ouverte, setOuverte] = useState<number | null>(null);
  const grille = photos.slice(0, 6);

  useEffect(() => {
    const el = scene.current!;
    const cases = el.querySelectorAll(".scene-case");
    const perso = el.querySelectorAll(".scene-moi, .scene-mascotte");
    gsap.set([cases, perso], { opacity: 0 });

    const lancer = () => {
      window.__siteVisible = true;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { gsap.set([cases, perso], { opacity: 1 }); return; }
      gsap.timeline()
        .fromTo(cases, { opacity: 0, rotateY: -70, z: -200 }, { opacity: 1, rotateY: 0, z: 0, duration: 0.9, ease: "power3.out", stagger: 0.08 })
        .fromTo(perso, { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: 0.8, ease: "power3.out", stagger: 0.2, onStart: () => jouerApparition() }, 0.3);
    };
    if (window.__siteVisible) lancer();
    else window.addEventListener("site-visible", lancer, { once: true });
    return () => window.removeEventListener("site-visible", lancer);
  }, []);

  return (
    <div ref={scene} className="relative w-full max-w-[680px] [perspective:1200px]">
      <div className="ml-[28%] grid grid-cols-2 gap-3 sm:grid-cols-3">
        {grille.map((p, i) => (
          <div key={p.src} className="scene-case">
            <CasePhoto p={p} onClick={() => setOuverte(i)} priority={i < 3} sizes="(max-width:1024px) 30vw, 15vw" />
          </div>
        ))}
      </div>
      <div className="scene-moi pointer-events-none absolute -left-4 bottom-0 top-[-8%] w-[40%]">
        <Image src={moi.src} alt={moi.alt} fill priority sizes="(max-width:1024px) 40vw, 20vw"
          className="object-contain object-bottom drop-shadow-[0_0_30px_rgba(225,6,0,.5)]" />
      </div>
      <Image src={mascotte} alt="La mascotte boule à facettes de Disco Devli" width={200} height={200}
        className="scene-mascotte mascotte absolute -bottom-10 -right-4 z-10 w-20 md:w-28" />
      {ouverte !== null && <Visionneuse photos={grille} index={ouverte} fermer={() => setOuverte(null)} changer={setOuverte} />}
    </div>
  );
}
