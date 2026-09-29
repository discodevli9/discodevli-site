"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Monoton } from "next/font/google";
import { gsap } from "gsap";
import { lancerPaillettes } from "@/lib/paillettes";
import { debloquerSon, jouerSonDisco } from "@/lib/sonDisco";
import site from "@/content/site.json";

const monoton = Monoton({ weight: "400", subsets: ["latin"] });

// Entrée façon Studio 54 : façade "Studio 17", cordons de velours, on clique la porte -> elle s'ouvre, on entre.
export default function Intro() {
  const [visible, setVisible] = useState(true);
  const entre = useRef(false);
  const racine = useRef<HTMLDivElement>(null);
  const facade = useRef<HTMLDivElement>(null);
  const porteG = useRef<HTMLDivElement>(null);
  const porteD = useRef<HTMLDivElement>(null);
  const lumiere = useRef<HTMLDivElement>(null);
  const textes = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    const tl = gsap.timeline();
    tl.fromTo(facade.current, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" })
      .fromTo(textes.current!.children, { opacity: 0, y: 12 }, { opacity: 1, y: 0, stagger: 0.2, duration: 0.8 }, "-=0.5");
    return () => { tl.kill(); document.documentElement.style.overflow = ""; };
  }, []);

  const entrer = () => {
    if (entre.current) return;
    entre.current = true;
    debloquerSon();
    jouerSonDisco();
    window.dispatchEvent(new Event("entree-site")); // musique : doit partir pendant le clic

    const main = document.querySelector("main");
    const calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fin = () => {
      document.documentElement.style.overflow = "";
      setVisible(false);
      window.dispatchEvent(new Event("site-visible"));
    };
    if (calme) { fin(); return; }

    gsap.timeline({ onComplete: fin })
      .to(textes.current, { opacity: 0, duration: 0.4 })
      .to(porteG.current, { rotateY: -108, duration: 1.3, ease: "power3.inOut" }, 0.1)
      .to(porteD.current, { rotateY: 108, duration: 1.3, ease: "power3.inOut" }, 0.1)
      .to(lumiere.current, { opacity: 1, duration: 1 }, 0.3)
      .add(() => {
        lancerPaillettes(innerWidth / 2, innerHeight * 0.55, 90, -Math.PI / 2, 1.4, 10);
      }, 0.8)
      // on avance dans la porte (effet caméra 3D)
      .to(facade.current, { scale: 5, z: 400, duration: 1.4, ease: "power2.in" }, 1.1)
      .to(racine.current, { opacity: 0, duration: 0.6, ease: "power1.out" }, 2.1)
      .fromTo(main, { opacity: 0, scale: 0.9, rotateX: 12, transformPerspective: 1400, transformOrigin: "50% 0%" },
        { opacity: 1, scale: 1, rotateX: 0, duration: 1.2, ease: "power3.out", clearProps: "all" }, 2.1);
  };

  if (!visible) return null;
  return (
    <div ref={racine} className="studio fixed inset-0 z-[200] overflow-hidden [perspective:1000px]">
      <div ref={facade} className="studio-facade absolute inset-0 flex flex-col items-center justify-end [transform-style:preserve-3d]"
        style={{ transformOrigin: "50% 62%" }}>

        {/* Enseigne lumineuse */}
        <div className="studio-enseigne relative z-10 mb-6 px-10 py-5 md:px-16">
          {site.intro.logoStudio ? (
            <Image src={site.intro.logoStudio} alt="Studio 17" width={520} height={160} priority className="h-20 w-auto md:h-28" />
          ) : (
            <p className={`${monoton.className} studio-titre text-5xl md:text-8xl`}>STUDIO 17</p>
          )}
        </div>

        {/* Porte */}
        <div className="relative mb-[8vh] flex items-end gap-6 md:gap-16">
          <Cordon cote="gauche" />
          <button onClick={entrer} aria-label="Ouvrir la porte et entrer sur le site"
            className="studio-cadre group relative h-[46vh] max-h-[420px] min-h-[260px] w-[min(62vw,340px)] cursor-pointer [perspective:900px]">
            <div ref={lumiere} className="studio-interieur absolute inset-0 opacity-40" />
            <div ref={porteG} className="studio-porte absolute inset-y-0 left-0 w-1/2 origin-left border-r border-or/60 [backface-visibility:hidden]">
              <div className="absolute right-0 top-1/2 h-24 w-24 -translate-y-1/2 translate-x-1/2 overflow-hidden md:h-28 md:w-28" style={{ clipPath: "inset(0 50% 0 0)" }}>
                <Image src="/images/logo-boule.png" alt="" fill sizes="112px" className="rounded-full bg-argent p-1" />
              </div>
              <span className="studio-poignee right-3" />
            </div>
            <div ref={porteD} className="studio-porte absolute inset-y-0 right-0 w-1/2 origin-right border-l border-or/60 [backface-visibility:hidden]">
              <div className="absolute left-0 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 overflow-hidden md:h-28 md:w-28" style={{ clipPath: "inset(0 0 0 50%)" }}>
                <Image src="/images/logo-boule.png" alt="" fill sizes="112px" className="rounded-full bg-argent p-1" />
              </div>
              <span className="studio-poignee left-3" />
            </div>
            <span className="studio-halo-porte pointer-events-none absolute -inset-3 rounded-sm" />
          </button>
          <Cordon cote="droite" />
        </div>

        <div className="studio-trottoir absolute inset-x-0 bottom-0 h-[8vh]" />
      </div>

      <div ref={textes} className="pointer-events-none absolute inset-x-0 top-[6vh] z-20 px-6 text-center">
        <p className="titre-disco text-2xl uppercase md:text-4xl">{site.intro.question}</p>
        <p className="mt-3 text-xs uppercase tracking-[0.35em] text-or">{site.intro.consigne}</p>
      </div>
    </div>
  );
}

// Poteau doré + cordon de velours rouge
function Cordon({ cote }: { cote: "gauche" | "droite" }) {
  return (
    <div className={`hidden items-end sm:flex ${cote === "droite" ? "flex-row-reverse" : ""}`} aria-hidden>
      <span className="studio-poteau" />
      <svg width="110" height="60" viewBox="0 0 110 60" className="mb-[70px] -mx-1">
        <path d="M0 8 Q55 70 110 8" fill="none" stroke="#8e0d0d" strokeWidth="9" strokeLinecap="round" />
        <path d="M0 8 Q55 70 110 8" fill="none" stroke="#e10600" strokeWidth="3" strokeLinecap="round" opacity=".6" />
      </svg>
      <span className="studio-poteau" />
    </div>
  );
}
