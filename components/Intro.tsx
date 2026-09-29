"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import Logo17 from "./Logo17";
import { lancerPaillettes } from "@/lib/paillettes";
import { debloquerSon, jouerSonDisco } from "@/lib/sonDisco";
import site from "@/content/site.json";

// Entrée inspirée des photos du Studio 54 (New York, fin des années 70) : rue de nuit en noir et blanc,
// grosse marquise noire avec le logo 17, spots au plafond, foule devant. On clique la porte -> elle s'ouvre, la couleur arrive.
export default function Intro() {
  const [visible, setVisible] = useState(true);
  const entre = useRef(false);
  const racine = useRef<HTMLDivElement>(null);
  const monde = useRef<HTMLDivElement>(null);
  const porteG = useRef<HTMLDivElement>(null);
  const porteD = useRef<HTMLDivElement>(null);
  const lumiere = useRef<HTMLDivElement>(null);
  const textes = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    const tl = gsap.timeline();
    tl.fromTo(monde.current, { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 1.6, ease: "power2.out" })
      .fromTo(textes.current!.children, { opacity: 0, y: 12 }, { opacity: 1, y: 0, stagger: 0.2, duration: 0.8 }, "-=0.6");
    return () => { tl.kill(); document.documentElement.style.overflow = ""; };
  }, []);

  const entrer = () => {
    if (entre.current) return;
    entre.current = true;
    debloquerSon();
    jouerSonDisco();
    window.dispatchEvent(new Event("entree-site")); // la musique doit partir pendant le clic

    const fin = () => {
      document.documentElement.style.overflow = "";
      setVisible(false);
      window.dispatchEvent(new Event("site-visible"));
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { fin(); return; }

    const main = document.querySelector("main");
    gsap.timeline({ onComplete: fin })
      .to(textes.current, { opacity: 0, duration: 0.4 })
      .to(porteG.current, { rotateY: -105, duration: 1.3, ease: "power3.inOut" }, 0.1)
      .to(porteD.current, { rotateY: 105, duration: 1.3, ease: "power3.inOut" }, 0.1)
      .to(lumiere.current, { opacity: 1, duration: 1 }, 0.3)
      .to(monde.current, { filter: "grayscale(0) contrast(1)", duration: 1.2 }, 0.3) // la couleur arrive
      .add(() => lancerPaillettes(innerWidth / 2, innerHeight * 0.7, 80, -Math.PI / 2, 1.2, 9), 0.8)
      .to(monde.current, { scale: 6, duration: 1.4, ease: "power2.in" }, 1.1) // on entre par la porte
      .to(racine.current, { opacity: 0, duration: 0.6 }, 2.1)
      .fromTo(main, { opacity: 0, scale: 0.9, rotateX: 12, transformPerspective: 1400, transformOrigin: "50% 0%" },
        { opacity: 1, scale: 1, rotateX: 0, duration: 1.2, ease: "power3.out", clearProps: "all" }, 2.1);
  };

  if (!visible) return null;
  return (
    <div ref={racine} className="fixed inset-0 z-[200] overflow-hidden bg-black">
      <div ref={monde} className="studio-monde absolute inset-0" style={{ transformOrigin: "62% 68%" }}>
        {/* rue et immeubles au loin */}
        <div className="studio-rue absolute inset-0" />
        <div className="studio-lampadaire absolute left-[14%] top-[38%]" />

        {/* façade du club, à droite */}
        <div className="absolute bottom-0 right-0 top-[8%] w-[78%] md:w-[64%]">
          <div className="studio-mur absolute inset-0" />

          {/* porte vitrée sous la marquise */}
          <button onClick={entrer} aria-label="Ouvrir la porte et entrer sur le site"
            className="studio-cadre group absolute bottom-[12%] left-[30%] h-[36%] w-[30%] cursor-pointer [perspective:900px]">
            <div ref={lumiere} className="studio-interieur absolute inset-0 opacity-30" />
            <div ref={porteG} className="studio-porte absolute inset-y-0 left-0 w-1/2 origin-left">
              <span className="studio-poignee right-2" />
            </div>
            <div ref={porteD} className="studio-porte absolute inset-y-0 right-0 w-1/2 origin-right">
              <span className="studio-poignee left-2" />
            </div>
            <span className="absolute left-1/2 top-[18%] block w-[34%] -translate-x-1/2">
              <Image src="/images/logo-boule.png" alt="" width={120} height={120} className="studio-logo-porte aspect-square w-full rounded-full bg-argent p-0.5" />
            </span>
            <span className="studio-halo-porte pointer-events-none absolute -inset-2" />
          </button>

          {/* marquise : face avant avec le logo, dessous avec les spots */}
          <div className="absolute left-0 right-0 top-[4%]">
            <div className="studio-marquise flex h-[22vh] items-center px-[6%]">
              <Logo17 className="h-[70%] w-auto text-white" />
              <span className="ml-[5%] hidden text-sm uppercase tracking-[0.6em] text-white/70 md:block">Studio</span>
            </div>
            <div className="studio-plafond h-[10vh]" />
          </div>
        </div>

        {/* la foule devant */}
        <svg className="studio-foule pointer-events-none absolute inset-x-0 bottom-0 h-[26vh] w-full" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden>
          {Array.from({ length: 26 }, (_, i) => {
            const x = (i * 41 + (i % 3) * 13) % 1020 - 10, y = 150 + ((i * 37) % 70), r = 26 + (i % 4) * 4;
            return <g key={i} className="studio-tete" style={{ animationDelay: `${(i % 7) * -0.4}s` }}>
              <circle cx={x} cy={y} r={r} />
              <path d={`M${x - r * 2.2} 300 Q${x - r * 2} ${y + r * 1.1} ${x} ${y + r * 0.9} Q${x + r * 2} ${y + r * 1.1} ${x + r * 2.2} 300 Z`} />
            </g>;
          })}
        </svg>
        <div className="studio-grain pointer-events-none absolute inset-0" />
      </div>

      <div ref={textes} className="pointer-events-none absolute inset-x-0 top-[5vh] z-20 px-6 text-center md:text-left md:left-[4%] md:right-auto md:max-w-[34%]">
        <p className="titre-disco text-2xl uppercase md:text-4xl">{site.intro.question}</p>
        <p className="mt-3 text-xs uppercase tracking-[0.35em] text-or">{site.intro.consigne}</p>
      </div>
    </div>
  );
}
