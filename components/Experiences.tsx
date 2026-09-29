"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import data from "@/content/experiences.json";
import { fondLogo } from "@/lib/marques";

// Frise chronologique horizontale, de la plus ancienne (à gauche) à la plus récente (à droite).
// Sur ordinateur, la frise défile de gauche à droite pendant qu'on scrolle ; sur mobile, on la fait glisser au doigt.
export default function Experiences() {
  const racine = useRef<HTMLDivElement>(null);
  const zone = useRef<HTMLDivElement>(null);
  const piste = useRef<HTMLOListElement>(null);
  const liste = [...data.experiences].reverse();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const distance = () => piste.current!.scrollWidth - zone.current!.clientWidth;
      gsap.to(piste.current, {
        x: () => -distance(), ease: "none",
        scrollTrigger: { trigger: racine.current, start: "top 25%", end: () => `+=${distance()}`, pin: true, pinReparent: true, scrub: 0.6, invalidateOnRefresh: true },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={racine}>
      <p className="text-sm uppercase tracking-[0.3em] text-or">{data.titre}</p>
      <div ref={zone} className="-mx-4 mt-8 overflow-x-auto px-4 pb-6 md:overflow-hidden">
        <ol ref={piste} className="relative flex w-max gap-4 pt-10">
          {/* la ligne de la frise */}
          <span aria-hidden className="absolute inset-x-0 top-[1.1rem] h-px bg-gradient-to-r from-transparent via-rouge to-or" />
          {liste.map((x, i) => {
            const nouvelleAnnee = i === 0 || liste[i - 1].annee !== x.annee;
            return (
              <li key={i} className="relative w-52 shrink-0">
                {/* repère d'année sur la ligne */}
                {nouvelleAnnee && (
                  <span className="titre-disco absolute -top-11 left-0 text-3xl">{x.annee}</span>
                )}
                <span aria-hidden className={`absolute -top-[1.35rem] left-3 rounded-full ${nouvelleAnnee ? "h-3.5 w-3.5 bg-or shadow-[0_0_12px_#d4af37]" : "h-2 w-2 bg-rouge"}`} />
                <div className="group mt-2 h-full rounded-xl border border-white/5 bg-noir-2/80 p-4 transition hover:-translate-y-1 hover:border-rouge/60">
                  <div className="flex h-12 items-center gap-1.5">
                    {x.logos.length > 0 ? x.logos.slice(0, 3).map((l) => (
                      <span key={l} className={`flex h-11 w-16 items-center justify-center rounded-md p-1 ${fondLogo(l)}`}>
                        <Image src={l} alt="" width={64} height={36} className="max-h-8 w-auto object-contain" />
                      </span>
                    )) : (
                      <span className="flex h-11 w-11 items-center justify-center rounded-md border border-or/30 text-lg text-or">✦</span>
                    )}
                  </div>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-rouge-vif">{x.date}</p>
                  <h3 className="mt-1 font-semibold leading-snug text-white">{x.titre}</h3>
                  {x.role && <p className="mt-1 text-sm leading-snug text-argent/80">{x.role}</p>}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
