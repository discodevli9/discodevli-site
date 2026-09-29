"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import Galerie, { type Photo } from "./Galerie";
import { jouerApparition } from "@/lib/sonDisco";

declare global { interface Window { __siteVisible?: boolean } }

// Moi en grand + mur de photos (la priorité), qui apparaissent après l'entrée
export default function SceneAccueil({ moi, photos }: { moi: Photo; photos: Photo[] }) {
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scene.current!;
    const photosEl = el.querySelectorAll(".scene-mur > div > div");
    const perso = el.querySelector(".scene-moi");
    gsap.set([photosEl, perso], { opacity: 0 });

    const lancer = () => {
      window.__siteVisible = true;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { gsap.set([photosEl, perso], { opacity: 1 }); return; }
      gsap.timeline()
        .fromTo(perso, { opacity: 0, y: 60, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: "power3.out", onStart: () => jouerApparition() })
        .fromTo(photosEl, { opacity: 0, y: 50, rotateX: -25 }, { opacity: 1, y: 0, rotateX: 0, duration: 0.8, ease: "power3.out", stagger: 0.07 }, 0.15);
    };
    if (window.__siteVisible) lancer();
    else window.addEventListener("site-visible", lancer, { once: true });
    return () => window.removeEventListener("site-visible", lancer);
  }, []);

  return (
    <div ref={scene} className="grid items-start gap-4 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.6fr)]">
      <div className="scene-moi relative mx-auto h-[60vh] w-full md:sticky md:top-24 md:h-[calc(100vh-7rem)]">
        <Image src={moi.src} alt={moi.alt} fill priority sizes="(max-width:768px) 60vw, 25vw"
          className="object-contain object-bottom drop-shadow-[0_0_35px_rgba(225,6,0,.45)]" />
      </div>
      <div className="scene-mur [perspective:1200px]">
        <Galerie photos={photos} colonnes="columns-2 lg:columns-3" sizes="(max-width:768px) 50vw, 20vw" />
      </div>
    </div>
  );
}
