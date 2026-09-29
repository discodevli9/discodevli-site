"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { jouerApparition } from "@/lib/sonDisco";

type Photo = { src: string; alt: string };

// Emplacements des photos rondes "souvenir" autour de moi (en % du cadre)
const BULLES = [
  { l: 2, t: 4, d: 26 }, { l: 30, t: 0, d: 18 }, { l: 72, t: 2, d: 24 },
  { l: 84, t: 34, d: 17 }, { l: 0, t: 40, d: 18 }, { l: 60, t: 22, d: 14 },
  { l: 18, t: 26, d: 13 }, { l: 44, t: 16, d: 12 },
];

declare global { interface Window { __siteVisible?: boolean } }

export default function SceneAccueil({ moi, souvenirs, mascotte }: { moi: Photo[]; souvenirs: Photo[]; mascotte: string }) {
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scene.current!;
    const personnes = el.querySelectorAll(".scene-moi");
    const bulles = el.querySelectorAll(".scene-bulle");
    const perso = el.querySelector(".scene-mascotte");
    gsap.set([personnes, bulles, perso], { opacity: 0 });

    const lancer = () => {
      window.__siteVisible = true;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set([personnes, bulles, perso], { opacity: 1 }); return;
      }
      const tl = gsap.timeline();
      personnes.forEach((p, i) => {
        tl.fromTo(p, { opacity: 0, y: 120, scale: 0.7, filter: "blur(12px) brightness(3)" },
          { opacity: 1, y: 0, scale: 1, filter: "blur(0px) brightness(1)", duration: 0.45, ease: "back.out(1.8)",
            onStart: () => jouerApparition(1 + i * 0.25) }, i * 0.28);
      });
      tl.fromTo(bulles, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(2)", stagger: 0.06 }, "-=0.2")
        .fromTo(perso, { opacity: 0, x: 60, rotate: 20 }, { opacity: 1, x: 0, rotate: 0, duration: 0.6, ease: "back.out(2)" }, "-=0.4");
    };

    if (window.__siteVisible) lancer();
    else window.addEventListener("site-visible", lancer, { once: true });
    return () => window.removeEventListener("site-visible", lancer);
  }, []);

  return (
    <div ref={scene} className="relative mx-auto h-[62vh] min-h-[420px] w-full max-w-[640px] lg:h-[78vh]">
      {BULLES.map((b, i) => souvenirs[i] && (
        <div key={i} className="scene-bulle absolute" style={{ left: `${b.l}%`, top: `${b.t}%`, width: `${b.d}%` }}>
          <div className="bulle-souvenir" style={{ animationDelay: `${i * -0.7}s` }}>
            <Image src={souvenirs[i].src} alt={souvenirs[i].alt} width={260} height={260} sizes="160px"
              className="aspect-square w-full rounded-full object-cover" />
          </div>
        </div>
      ))}

      <div className="absolute inset-x-0 bottom-0 flex h-[78%] items-end justify-center">
        {moi.map((p, i) => (
          <div key={p.src} className={`scene-moi relative h-full ${["w-[28%] -mr-[2%]", "z-10 w-[28%]", "w-[46%] -ml-[6%]"][i] ?? "w-1/3"}`}>
            <Image src={p.src} alt={p.alt} fill priority sizes="(max-width:1024px) 40vw, 22vw"
              className={`object-contain object-bottom drop-shadow-[0_0_25px_rgba(225,6,0,.45)] ${i === 0 ? "scale-90 origin-bottom" : ""}`} />
          </div>
        ))}
      </div>

      <Image src={mascotte} alt="La mascotte boule à facettes de Disco Devli" width={220} height={220}
        className="scene-mascotte absolute -right-2 bottom-0 z-20 w-24 md:w-36" />
    </div>
  );
}
