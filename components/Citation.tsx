"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Citation plein écran entre deux catégories : les mots s'allument un par un au scroll
export default function Citation({ texte, source, legende }: { texte: string; source: string; legende: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(".citation-mot", { opacity: 0.12 }, {
        opacity: 1, stagger: 0.08, ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top 75%", end: "center 45%", scrub: true },
      });
      gsap.fromTo(".citation-auteur", { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.8, scrollTrigger: { trigger: ref.current, start: "center 55%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} aria-label="Citation" className="relative overflow-hidden px-4 py-14 md:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(225,6,0,.12),transparent_65%)]" />
      <blockquote className="relative mx-auto max-w-5xl text-center">
        <span aria-hidden className="titre-disco block text-7xl leading-none md:text-9xl">“</span>
        <p className="titre-disco text-3xl uppercase leading-tight md:text-6xl">
          {texte.split(" ").map((m, i) => <span key={i} className="citation-mot">{m} </span>)}
        </p>
        <footer className="citation-auteur mt-8">
          <cite className="block text-sm uppercase not-italic tracking-[0.35em] text-or">{source}</cite>
          <span className="mt-2 block text-xs uppercase tracking-[0.3em] text-argent/70">{legende}</span>
        </footer>
      </blockquote>
    </section>
  );
}
