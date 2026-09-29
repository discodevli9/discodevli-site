"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { grandeFete } from "@/lib/paillettes";
import { debloquerSon, jouerSonDisco } from "@/lib/sonDisco";
import site from "@/content/site.json";

// Porte d'entrée : on clique la boule du logo -> paillettes, musique, puis le site apparaît en douceur.
export default function Intro() {
  const [visible, setVisible] = useState(true);
  const entre = useRef(false);
  const voile = useRef<HTMLDivElement>(null);
  const boule = useRef<HTMLButtonElement>(null);
  const textes = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    const tl = gsap.timeline();
    tl.fromTo(boule.current, { y: -80, scale: 0.6, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 1.2, ease: "elastic.out(1, 0.6)" })
      .fromTo(textes.current!.children, { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.15, duration: 0.7 }, "-=0.6");
    return () => { tl.kill(); document.documentElement.style.overflow = ""; };
  }, []);

  const entrer = () => {
    if (entre.current) return;
    entre.current = true;
    window.dispatchEvent(new Event("entree-site")); // lance la musique (dans le clic, sinon bloqué par le navigateur)

    debloquerSon();
    jouerSonDisco();
    const r = boule.current!.getBoundingClientRect();
    grandeFete(r.left + r.width / 2, r.top + r.height / 2);

    const main = document.querySelector("main");
    gsap.timeline({ onComplete: () => {
      document.documentElement.style.overflow = "";
      setVisible(false);
      window.dispatchEvent(new Event("site-visible")); // lance l'apparition des photos de l'accueil
    } })
      .to(boule.current, { scale: 1.6, rotate: 360, duration: 0.6, ease: "back.in(1.5)" })
      .to(textes.current, { opacity: 0, y: 20, duration: 0.4 }, "<")
      .to(boule.current, { scale: 0, opacity: 0, duration: 0.35 })
      .to(voile.current, { opacity: 0, backdropFilter: "blur(0px)", duration: 1.1, ease: "power2.inOut" }, "-=0.2")
      .fromTo(main, { scale: 1.06, filter: "blur(8px)" }, { scale: 1, filter: "blur(0px)", duration: 1.1, ease: "power2.out", clearProps: "all" }, "<");
  };

  if (!visible) return null;
  return (
    <div ref={voile} className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-10 overflow-hidden bg-noir px-6 text-center">
      <div aria-hidden className="intro-rayons absolute h-[80vmax] w-[80vmax] animate-[spin_40s_linear_infinite] rounded-full opacity-40" />
      <button ref={boule} onClick={entrer} aria-label="Entrer sur le site" className="group relative cursor-pointer">
        <span className="logo-halo absolute -inset-6 rounded-full" />
        <Image src="/images/logo-boule.png" alt="" width={200} height={200} priority
          className="boule-balance relative h-40 w-40 rounded-full bg-argent p-1 shadow-[0_0_60px_rgba(245,217,122,.6)] transition-transform group-hover:scale-110 md:h-52 md:w-52" />
        <span className="etincelle" style={{ top: "5%", left: "80%" }} />
        <span className="etincelle" style={{ top: "70%", left: "0%", animationDelay: ".6s" }} />
        <span className="etincelle" style={{ top: "90%", left: "85%", animationDelay: "1.2s" }} />
      </button>
      <div ref={textes} className="relative max-w-2xl">
        <p className="titre-disco text-4xl uppercase leading-tight md:text-6xl">{site.intro.question}</p>
        <p className="mt-5 text-sm uppercase tracking-[0.3em] text-or">{site.intro.consigne}</p>
      </div>
    </div>
  );
}
