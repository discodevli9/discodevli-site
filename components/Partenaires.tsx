"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import data from "@/content/partenaires.json";
import { fondLogo } from "@/lib/marques";

// Grille "Ils m'ont fait confiance" : les logos apparaissent en vague
export default function Partenaires() {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(".logo-partenaire", { opacity: 0, scale: 0.6, rotateY: 90 }, {
        opacity: 1, scale: 1, rotateY: 0, duration: 0.6, ease: "back.out(1.6)",
        stagger: { each: 0.04, grid: "auto", from: "start" },
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <p className="max-w-2xl text-lg text-argent">Ils m&apos;ont fait confiance.</p>
      <ul ref={ref} className="mt-10 grid grid-cols-3 gap-4 [perspective:1000px] sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7">
        {data.partenaires.map((p) => (
          <li key={p.nom} title={p.nom}
            className={`logo-partenaire group flex aspect-[3/2] items-center justify-center rounded-xl p-3 ${fondLogo(p.logo)} transition duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(225,6,0,.35)]`}>
            {p.logo && <Image src={p.logo} alt={p.nom} width={160} height={100} className="max-h-full w-auto object-contain transition-transform duration-300 group-hover:scale-110" />}
          </li>
        ))}
      </ul>
    </>
  );
}
