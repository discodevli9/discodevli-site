"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Une catégorie du site : apparition 3D quand on y arrive en défilant
export default function Section({ id, titre, children, className = "" }: { id: string; titre?: string; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const tel = window.matchMedia("(max-width: 767px)").matches;
    const ctx = gsap.context(() => {
      gsap.fromTo(".section-titre", { opacity: 0, y: tel ? 40 : 80, rotateX: tel ? 0 : -60, ...(tel ? {} : { letterSpacing: "0.3em" }) },
        { opacity: 1, y: 0, rotateX: 0, ...(tel ? {} : { letterSpacing: "0em" }), duration: 1.1, ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 80%" } });
      gsap.fromTo(".section-contenu", { opacity: 0, y: 60, rotateX: 12, scale: 0.96, transformPerspective: 1200, transformOrigin: "50% 0%" },
        { opacity: 1, y: 0, rotateX: 0, scale: 1, duration: 1.1, ease: "power3.out", clearProps: "transform",
          scrollTrigger: { trigger: ref.current, start: "top 70%" } });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id={id} className={`relative scroll-mt-20 px-4 py-24 [perspective:1200px] ${className}`}>
      <div className="mx-auto max-w-7xl">
        {titre && <h2 className="section-titre titre-disco mb-12 text-5xl uppercase md:text-7xl">{titre}</h2>}
        <div className="section-contenu">{children}</div>
      </div>
    </section>
  );
}
