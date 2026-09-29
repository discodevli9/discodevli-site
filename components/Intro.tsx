"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import FouleCartoon from "./FouleCartoon";
import { debloquerSon, jouerSonDisco } from "@/lib/sonDisco";
import { acclamation, demarrerAmbiance, entrerDansLeClub } from "@/lib/ambiance";
import site from "@/content/site.json";

// Entrée du Studio 17, façon dessin animé Fleischer (noir et blanc, grain, scintillement de pellicule).
// La porte est "vitrée" : à travers, on voit le vrai site en couleur. Au clic, la foule saute de joie, la porte s'ouvre, on entre.
export default function Intro() {
  const [visible, setVisible] = useState(true);
  const [son, setSon] = useState(false);
  const entre = useRef(false);
  const racine = useRef<HTMLDivElement>(null);
  const monde = useRef<HTMLDivElement>(null);
  const decor = useRef<HTMLDivElement>(null);
  const porte = useRef<HTMLButtonElement>(null);
  const porteG = useRef<HTMLDivElement>(null);
  const porteD = useRef<HTMLDivElement>(null);
  const foule = useRef<HTMLDivElement>(null);
  const textes = useRef<HTMLDivElement>(null);

  // Découpe un "trou" dans le décor à l'endroit de la porte (on voit le site derrière)
  useLayoutEffect(() => {
    const trou = () => {
      const p = porte.current!, d = decor.current!;
      d.style.setProperty("--tx", `${p.offsetLeft}px`);
      d.style.setProperty("--ty", `${p.offsetTop}px`);
      d.style.setProperty("--tw", `${p.offsetWidth}px`);
      d.style.setProperty("--th", `${p.offsetHeight}px`);
    };
    trou();
    window.addEventListener("resize", trou);
    return () => window.removeEventListener("resize", trou);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    const tl = gsap.timeline();
    tl.fromTo(monde.current, { opacity: 0 }, { opacity: 1, duration: 1.2 })
      .fromTo(textes.current!.children, { opacity: 0, y: 12 }, { opacity: 1, y: 0, stagger: 0.2, duration: 0.8 }, "-=0.5");
    return () => { tl.kill(); document.documentElement.style.overflow = ""; };
  }, []);

  const activerSon = () => {
    if (son) return;
    setSon(true);
    debloquerSon();
    demarrerAmbiance();
    window.dispatchEvent(new Event("ambiance-rue")); // la vraie musique démarre, très bas, "derrière les murs"
  };

  const entrer = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (entre.current) return;
    entre.current = true;
    activerSon();
    jouerSonDisco();
    acclamation();
    window.dispatchEvent(new Event("entree-site"));

    const fin = () => {
      document.documentElement.style.overflow = "";
      setVisible(false);
      window.dispatchEvent(new Event("site-visible"));
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { entrerDansLeClub(); fin(); return; }

    foule.current!.classList.add("joie");
    const fetards = foule.current!.querySelectorAll(".fetard");
    gsap.timeline({ onComplete: fin })
      .to(textes.current, { opacity: 0, duration: 0.3 })
      .to(fetards, { y: -45, duration: 0.22, ease: "power2.out", yoyo: true, repeat: 5, stagger: { each: 0.03, from: "random" } }, 0)
      .to(porteG.current, { rotateY: -105, duration: 1.2, ease: "power3.inOut" }, 0.5)
      .to(porteD.current, { rotateY: 105, duration: 1.2, ease: "power3.inOut" }, 0.5)
      .add(() => entrerDansLeClub(), 1.3)
      .to(monde.current, { scale: 7, duration: 1.5, ease: "power2.in" }, 1.5) // on passe la porte
      .to(racine.current, { opacity: 0, duration: 0.4 }, 2.8);
  };

  if (!visible) return null;
  return (
    <div ref={racine} onPointerDown={activerSon} className="fixed inset-0 z-[200] overflow-hidden">
      <div ref={monde} className="absolute inset-0" style={{ transformOrigin: "50% 64%" }}>
        {/* Tout le décor, sauf la porte (trou découpé) */}
        <div ref={decor} className="fl-decor absolute inset-0">
          <div className="fl-ciel absolute inset-0" />
          <div className="fl-lune absolute right-[10%] top-[12%]" />
          <div className="fl-immeubles absolute inset-x-0 bottom-[20%] h-[45%]" />
          <div className="fl-facade absolute bottom-0 left-1/2 h-[80%] w-[min(92vw,820px)] -translate-x-1/2">
            <div className="fl-marquise absolute inset-x-[-4%] top-[10%] flex h-[24%] items-center justify-center">
              <Image src="/images/logo-studio-17.png" alt="Studio 17" width={1000} height={856} priority className="h-[78%] w-auto" />
            </div>
            <div className="fl-plafond absolute inset-x-[-2%] top-[34%] h-[7%]" />
          </div>
          <div ref={foule} className="absolute inset-x-0 bottom-0 h-[22%]">
            <FouleCartoon className="h-full w-full" />
          </div>
        </div>

        {/* La porte vitrée : on voit le site en couleur à travers */}
        <button ref={porte} onClick={entrer} aria-label="Ouvrir la porte et entrer sur le site"
          className="fl-porte group absolute bottom-[18%] left-[calc(50%-min(20vw,130px))] h-[36%] w-[min(40vw,260px)] cursor-pointer [perspective:900px]">
          <div ref={porteG} className="fl-battant absolute inset-y-0 left-0 w-1/2 origin-left"><span className="fl-poignee right-2" /></div>
          <div ref={porteD} className="fl-battant absolute inset-y-0 right-0 w-1/2 origin-right"><span className="fl-poignee left-2" /></div>
          <span className="absolute left-1/2 top-[14%] block w-[36%] -translate-x-1/2">
            <Image src="/images/logo-boule.png" alt="" width={120} height={120} className="fl-logo-porte aspect-square w-full rounded-full bg-argent p-0.5" />
          </span>
        </button>

        <div className="fl-pellicule pointer-events-none absolute inset-0" />
      </div>

      <div ref={textes} className="pointer-events-none absolute inset-x-0 top-[4vh] z-20 px-6 text-center">
        <p className="titre-disco text-3xl uppercase md:text-5xl">{site.intro.question}</p>
        <p className="mt-3 text-xs uppercase tracking-[0.35em] text-or">{site.intro.consigne}</p>
        {!son && <p className="mt-2 text-[11px] uppercase tracking-[0.25em] text-white/60">🔊 Clique n&apos;importe où pour entendre la rue</p>}
      </div>
    </div>
  );
}
