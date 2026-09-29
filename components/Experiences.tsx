"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import data from "@/content/experiences.json";

// Frise des expériences : photo (format d'origine) + date, lieu, titre, description, lien
export default function Experiences() {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".experience").forEach((el, i) => {
        gsap.fromTo(el, { opacity: 0, x: i % 2 ? 80 : -80 }, {
          opacity: 1, x: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 80%" },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <ol ref={ref} className="relative space-y-16 before:absolute before:bottom-0 before:left-3 before:top-0 before:w-px before:bg-gradient-to-b before:from-rouge before:via-or/50 before:to-transparent md:before:left-1/2">
      {data.experiences.map((x, i) => (
        <li key={i} className={`experience relative grid items-center gap-6 pl-10 md:grid-cols-2 md:gap-14 md:pl-0 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
          <span aria-hidden className="absolute left-1.5 top-2 h-3 w-3 rounded-full bg-rouge shadow-[0_0_12px_#e10600] md:left-1/2 md:top-1/2 md:-ml-1.5" />
          {x.image ? (
            <Image src={x.image} alt={x.titre} width={1200} height={800} sizes="(max-width:768px) 90vw, 45vw"
              className="mx-auto h-auto max-h-[60vh] w-auto max-w-full rounded-lg" />
          ) : <div />}
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-rouge-vif">{[x.date, x.lieu].filter(Boolean).join(" · ")}</p>
            <h3 className="titre-disco mt-2 text-3xl uppercase md:text-4xl">{x.titre}</h3>
            <p className="mt-3 leading-relaxed text-argent">{x.description}</p>
            {x.lien && (
              <a href={x.lien} target="_blank" rel="noopener noreferrer"
                className="glow-or mt-5 inline-block rounded-full border border-or px-5 py-2 text-sm uppercase tracking-wider text-or transition-colors hover:bg-or hover:text-noir">
                En savoir plus
              </a>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
