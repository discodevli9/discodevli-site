"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TexteRiche from "./TexteRiche";
import data from "@/content/services.json";

// Icônes simples au trait (couleur or)
const ICONES: Record<string, React.ReactNode> = {
  foule: <><circle cx="8" cy="8" r="3" /><circle cx="16" cy="8" r="3" /><path d="M2 20c0-4 3-6 6-6s6 2 6 6M10 20c0-4 3-6 6-6s6 2 6 6" /></>,
  badge: <><rect x="4" y="3" width="16" height="18" rx="2" /><circle cx="12" cy="10" r="3" /><path d="M8 17h8M9 3v3h6V3" /></>,
  micro: <><rect x="9" y="2" width="6" height="12" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8" /></>,
  manette: <><path d="M6 8h12a4 4 0 0 1 4 4l-1 5a2 2 0 0 1-3.6 1L15 16H9l-2.4 2A2 2 0 0 1 3 17l-1-5a4 4 0 0 1 4-4z" /><path d="M7 11v3M5.5 12.5h3" /><circle cx="16" cy="12" r=".8" /><circle cx="18" cy="14" r=".8" /></>,
  projecteur: <><path d="M4 20l5-9M20 20l-5-9" /><circle cx="12" cy="7" r="4" /><path d="M12 11v9M8 20h8" /></>,
  boule: <><circle cx="12" cy="11" r="8" /><path d="M4 11h16M12 3v16M6 6c3 2 9 2 12 0M6 16c3-2 9-2 12 0" /><path d="M12 19v3" /></>,
};

export default function Services() {
  const grille = useRef<HTMLDivElement>(null);

  // Apparition en cascade au scroll
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(".carte-service", { opacity: 0, y: 60, rotateX: -20 }, {
        opacity: 1, y: 0, rotateX: 0, duration: 0.8, ease: "power3.out", stagger: 0.1,
        scrollTrigger: { trigger: grille.current, start: "top 80%" },
      });
    }, grille);
    return () => ctx.revert();
  }, []);

  // Inclinaison 3D qui suit la souris + reflet
  const bouger = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget, r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - y) * 10}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 12}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };
  const sortir = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  return (
    <>
      <TexteRiche texte={data.intro} className="max-w-2xl text-lg text-argent" />
      <div ref={grille} className="mt-12 grid gap-6 [perspective:1200px] sm:grid-cols-2 lg:grid-cols-3">
        {data.services.map((s, i) => (
          <article key={s.titre} onMouseMove={bouger} onMouseLeave={sortir} className="carte-service group flex flex-col">
            <span className="text-xs tracking-[0.3em] text-rouge-vif">{String(i + 1).padStart(2, "0")}</span>
            <svg viewBox="0 0 24 24" className="mt-4 h-12 w-12 fill-none stroke-or stroke-[1.4] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" aria-hidden>
              {ICONES[s.icone]}
            </svg>
            <h3 className="titre-disco mt-5 text-3xl uppercase">{s.titre}</h3>
            <p className="mt-3 leading-relaxed text-argent">{s.texte}</p>
            {/* photo d'illustration, format d'origine (pas de recadrage) */}
            <figure className="mt-auto overflow-hidden rounded-lg pt-6">
              <Image src={s.photo.src} alt={s.titre} width={s.photo.largeur || 1200} height={s.photo.hauteur || 800}
                sizes="(max-width:640px) 90vw, (max-width:1024px) 45vw, 30vw"
                className="h-auto w-full transition-transform duration-700 group-hover:scale-105" />
              {"credit" in s.photo && s.photo.credit && <figcaption className="mt-1 text-right text-[10px] text-white/50">© {s.photo.credit}</figcaption>}
            </figure>
          </article>
        ))}
      </div>
    </>
  );
}
