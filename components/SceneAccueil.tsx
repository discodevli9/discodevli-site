"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import Galerie, { type Photo } from "./Galerie";
import { jouerApparition } from "@/lib/sonDisco";

declare global { interface Window { __siteVisible?: boolean } }

// Moi en grand + mur de photos (la priorité), qui apparaissent après l'entrée
export default function SceneAccueil({ moi, photos, children, marques }: { moi: Photo; photos: Photo[]; children: React.ReactNode; marques?: React.ReactNode }) {
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scene.current!;
    const photosEl = el.querySelectorAll(".scene-mur > div > div");
    const perso = el.querySelector(".scene-moi");
    // Visible dès le départ (on l'aperçoit à travers la porte de l'intro), petite mise en mouvement à l'arrivée
    const lancer = () => {
      window.__siteVisible = true;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.timeline()
        .fromTo(perso, { y: 40, scale: 0.95 }, { y: 0, scale: 1, duration: 0.9, ease: "power3.out", onStart: () => jouerApparition() })
        .fromTo(photosEl, { y: 30, rotateX: -15 }, { y: 0, rotateX: 0, duration: 0.8, ease: "power3.out", stagger: 0.05 }, 0.1);
    };
    if (window.__siteVisible) lancer();
    else window.addEventListener("site-visible", lancer, { once: true });
    return () => window.removeEventListener("site-visible", lancer);
  }, []);

  return (
    <div ref={scene} className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1.5fr)]">
      {/* Textes + silhouette collés ensemble : ils restent côte à côte quel que soit le zoom */}
      <div className="flex w-full min-w-0 max-w-full flex-row items-stretch gap-3 sm:items-end sm:gap-6 lg:sticky lg:top-24">
        <div className="w-full min-w-0 max-w-full flex-1 overflow-x-clip">{children}</div>
        <div className="scene-moi relative w-[30%] shrink-0 sm:w-[36%]" style={{ "--r": `${moi.largeur || 3} / ${moi.hauteur || 8}` } as React.CSSProperties}>
          <Image src={moi.src} alt={moi.alt} fill priority sizes="(max-width:640px) 50vw, 20vw"
            className="object-contain object-bottom drop-shadow-[0_0_35px_rgba(225,6,0,.45)]" />
        </div>
      </div>
      {/* téléphone : bandeau des marques entre la présentation et les photos */}
      <div className="min-w-0 overflow-x-clip lg:hidden">{marques}</div>
      <div className="scene-mur [perspective:1200px]">
        <Galerie photos={photos} colonnes="columns-3 gap-1.5 lg:columns-3" sizes="(max-width:768px) 50vw, 20vw" />
      </div>
    </div>
  );
}
