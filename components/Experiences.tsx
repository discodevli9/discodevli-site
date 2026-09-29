"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import data from "@/content/experiences.json";
import { fondLogo } from "@/lib/marques";

type Experience = (typeof data.experiences)[number];

// Expériences classées par année : grande année à gauche (qui reste visible), évènements à droite avec leurs logos
export default function Experiences() {
  const ref = useRef<HTMLDivElement>(null);

  const annees = data.experiences.reduce<Record<string, Experience[]>>((acc, x) => {
    (acc[x.annee] ??= []).push(x);
    return acc;
  }, {});
  const ordre = Object.keys(annees).sort((a, b) => Number(b) - Number(a));

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".experience").forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 30 }, {
          opacity: 1, y: 0, duration: 0.6, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref}>
      <p className="text-sm uppercase tracking-[0.3em] text-or">{data.titre}</p>
      <div className="mt-10 space-y-16">
        {ordre.map((annee) => (
          <section key={annee} className="grid gap-6 md:grid-cols-[180px_1fr]">
            <h3 className="titre-disco text-6xl md:sticky md:top-28 md:self-start md:text-7xl">{annee}</h3>
            <ol className="space-y-4 border-l border-rouge/40 pl-6">
              {annees[annee].map((x, i) => (
                <li key={i} className="experience group relative rounded-xl border border-white/5 bg-noir-2/70 p-5 transition-colors hover:border-rouge/60">
                  <span aria-hidden className="absolute -left-[31px] top-7 h-3 w-3 rounded-full bg-rouge shadow-[0_0_10px_#e10600]" />
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs uppercase tracking-[0.25em] text-rouge-vif">{[x.date, x.lieu].filter(Boolean).join(" · ")}</p>
                      <h4 className="mt-1 text-xl font-semibold text-white md:text-2xl">{x.titre}</h4>
                      {x.role && <p className="mt-1 text-argent">{x.role}</p>}
                      {x.description && <p className="mt-3 leading-relaxed text-argent/90">{x.description}</p>}
                      {x.lien && (
                        <a href={x.lien} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm uppercase tracking-wider text-or hover:text-or-clair">
                          En savoir plus →
                        </a>
                      )}
                    </div>
                    {x.logos.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {x.logos.map((l) => (
                          <span key={l} className={`flex h-12 w-20 items-center justify-center rounded-md p-1.5 transition-transform group-hover:scale-105 ${fondLogo(l)}`}>
                            <Image src={l} alt="" width={80} height={40} className="max-h-9 w-auto object-contain" />
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  {x.image && (
                    <Image src={x.image} alt={x.titre} width={1200} height={800} sizes="(max-width:768px) 90vw, 50vw"
                      className="mt-4 h-auto max-h-80 w-auto max-w-full rounded-lg" />
                  )}
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
