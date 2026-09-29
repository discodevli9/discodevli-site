"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { debloquerSon } from "@/lib/sonDisco";
import { ambianceDehors, entrerDansLeClub } from "@/lib/ambiance";
import site from "@/content/site.json";

// Silhouettes (boîte 40 x 120) : homme en manteau, femme cheveux longs, homme au chapeau, veste courte
const SILHOUETTES = [
  "M20 4c4.5 0 7.5 3.6 7.5 8.3S24.6 21 20 21s-7.6-3.9-7.6-8.7S15.5 4 20 4zM17 21.5h6l.6 3.2c4.8.8 8.4 2.6 9.4 6.4l2.6 17.5c1.4 8.3 1.9 13-.6 14.5l-2.8.4-.9 47.5c0 1.6-1.2 2.6-2.8 2.6h-3.3l-1.9-39-1.3-.1-2 39.1h-3.4c-1.6 0-2.7-1-2.8-2.6L7 63.5l-2.7-.3c-2.5-1.6-2-6.3-.7-14.6l2.6-17.5c1-3.8 4.6-5.6 9.5-6.4z",
  "M20 3.5c5.2 0 8.4 4.3 8.4 9.4 0 3.5.9 7.9 3.1 11.6-2.6 1.5-5.6 2-8.5 2.2l.1 1.3c4.6 1.2 7.4 3.8 8.1 8l4 30.5c.4 3.1-.6 4.5-3.2 4.8l-2.4 2.4 1.9 5.9c-2.1.9-4.3 1.4-6.4 1.6l-.9 29.4h-3.2l-1.7-29.3h-1.3l-1.7 29.3h-3.2l-.9-29.4c-2.1-.2-4.3-.7-6.4-1.6l1.9-5.9-2.4-2.4c-2.6-.3-3.6-1.7-3.2-4.8l4-30.5c.7-4.2 3.5-6.8 8.1-8l.1-1.3c-2.9-.2-5.9-.7-8.5-2.2 2.2-3.7 3.1-8.1 3.1-11.6 0-5.1 3.2-9.4 8.4-9.4z",
  "M20 9.5c4.2 0 7 3.4 7 7.8s-2.7 8.2-7 8.2-7-3.8-7-8.2 2.8-7.8 7-7.8zM11 8.5h18l1.2-4.5c.3-1.3-.5-2.2-1.8-2.2H11.6c-1.3 0-2.1.9-1.8 2.2zM7.5 8h25c1 0 1.5 1.5 0 1.9h-25c-1.5-.4-1-1.9 0-1.9zM17 26h6l.5 2.8c4.8.9 8 2.7 9 6.5l2.2 16c1.2 7.6 1.3 11.6-1 12.9l-2.4.3-1.2 46.8c0 1.6-1.2 2.7-2.8 2.7h-3.1l-1.8-37h-1.2l-1.9 37h-3.2c-1.6 0-2.8-1.1-2.8-2.7L8 64.5l-2.4-.3c-2.3-1.3-2.2-5.3-1-12.9l2.2-16c1-3.8 4.2-5.6 9.2-6.5z",
  "M20 5c4.4 0 7.2 3.5 7.2 8.1S24.4 22 20 22s-7.3-4.2-7.3-8.9S15.6 5 20 5zM17.2 22.3h5.6l.5 3c5.2.9 8.6 2.9 9.4 7.2l2.5 18.5c.6 4.4-.3 6.3-2.6 6.8l-1.8.1-.4 5.8-1.7.3 1 47.3c0 1.5-1.1 2.7-2.6 2.7h-3.4l-2.6-40.5h-.4L18.2 119h-3.4c-1.5 0-2.6-1.2-2.6-2.7l1-47.3-1.7-.3-.4-5.8-1.8-.1c-2.3-.5-3.2-2.4-2.6-6.8l2.5-18.5c.8-4.3 4.2-6.3 9.4-7.2z",
];
// x en %, taille, silhouette, rang (0 = derrière, plus petit et plus clair)
const FILE = [
  { x: 23, h: 21, s: 3, r: 0 }, { x: 29, h: 22, s: 1, r: 0 }, { x: 35, h: 21, s: 0, r: 0 },
  { x: 64, h: 22, s: 1, r: 0 }, { x: 70, h: 21, s: 2, r: 0 }, { x: 75.5, h: 22, s: 3, r: 0 },
  { x: 19.5, h: 27, s: 0, r: 1 }, { x: 25.5, h: 25, s: 1, r: 1 }, { x: 31.5, h: 28, s: 2, r: 1 }, { x: 37.5, h: 24, s: 3, r: 1 },
  { x: 60.5, h: 26, s: 3, r: 1 }, { x: 66.5, h: 28, s: 0, r: 1 }, { x: 72.5, h: 24, s: 1, r: 1 }, { x: 78.5, h: 27, s: 2, r: 1 },
  { x: 13, h: 31, s: 2, r: 1 }, { x: 84, h: 30, s: 0, r: 1 },
];

// Entrée du Studio 17 inspirée des photos du Studio 54 (New York, fin des années 70), en version réaliste :
// façade en pierre, marquise noire avec le logo, file d'attente, rue la nuit. La porte vitrée fumée laisse deviner le site.
export default function Intro() {
  const [visible, setVisible] = useState(true);
  const [sonActif, setSonActif] = useState(false);
  const entre = useRef(false);
  const racine = useRef<HTMLDivElement>(null);
  const monde = useRef<HTMLDivElement>(null);
  const decor = useRef<HTMLDivElement>(null);
  const porte = useRef<HTMLButtonElement>(null);
  const porteG = useRef<HTMLDivElement>(null);
  const porteD = useRef<HTMLDivElement>(null);
  const file = useRef<HTMLDivElement>(null);
  const textes = useRef<HTMLDivElement>(null);

  // "Trou" dans le décor à l'emplacement de la porte : le vrai site est derrière la vitre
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
    ambianceDehors().then(setSonActif); // marche seulement si le navigateur autorise le son d'office
    const tl = gsap.timeline();
    tl.fromTo(monde.current, { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1, duration: 2.2, ease: "power2.out" })
      .fromTo(textes.current!.children, { opacity: 0, y: 12 }, { opacity: 1, y: 0, stagger: 0.2, duration: 0.9 }, "-=1");
    // lent travelling avant, comme une caméra
    const camera = gsap.to(monde.current, { scale: 1.04, duration: 30, ease: "none", delay: 2.2 });
    return () => { tl.kill(); camera.kill(); document.documentElement.style.overflow = ""; };
  }, []);

  const activerSon = () => {
    if (sonActif) return;
    debloquerSon();
    ambianceDehors().then(setSonActif);
  };

  const entrer = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (entre.current) return;
    entre.current = true;
    debloquerSon();
    // applaudissements + jingle ; la playlist démarre à la fin du jingle
    entrerDansLeClub(() => window.dispatchEvent(new Event("entree-site")));

    const fin = () => {
      document.documentElement.style.overflow = "";
      setVisible(false);
      window.dispatchEvent(new Event("site-visible"));
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { fin(); return; }

    gsap.killTweensOf(monde.current);
    const gens = file.current!.querySelectorAll(".rue-personne");
    gsap.timeline({ onComplete: fin })
      .to(textes.current, { opacity: 0, duration: 0.4 })
      .to(gens, { y: -14, duration: 0.18, ease: "power2.out", yoyo: true, repeat: 3, stagger: { each: 0.04, from: "random" } }, 0)
      .to(porteG.current, { rotateY: -100, duration: 1.3, ease: "power3.inOut" }, 0.5)
      .to(porteD.current, { rotateY: 100, duration: 1.3, ease: "power3.inOut" }, 0.5)
      .to(decor.current, { filter: "grayscale(0) contrast(1.05) brightness(1)", duration: 1.2 }, 0.6)
      .to(monde.current, { scale: 8, duration: 1.7, ease: "power3.in" }, 1.4) // on passe la porte
      .to(racine.current, { opacity: 0, duration: 0.5 }, 2.8);
  };

  if (!visible) return null;
  return (
    <div ref={racine} onPointerDown={activerSon} className="fixed inset-0 z-[200] overflow-hidden">
      <div ref={monde} className="absolute inset-0" style={{ transformOrigin: "50% 70%" }}>
        <div ref={decor} className="rue-decor absolute inset-0">
          {/* Façade en pierre avec fenêtres */}
          <div className="rue-facade absolute inset-x-0 top-0 h-[84%]">
            <div className="rue-corniche absolute inset-x-0 top-[3%] h-[3%]" />
            <div className="absolute inset-x-[4%] top-[9%] grid h-[22%] grid-cols-7 gap-[2.5%]">
              {Array.from({ length: 7 }, (_, i) => <div key={i} className={`rue-fenetre ${i === 2 || i === 5 ? "allumee" : ""}`} />)}
            </div>
            <div className="rue-enseigne-v absolute right-[3%] top-[8%] h-[42%] w-[3.2%]"><span>STUDIO</span></div>
            {/* vitrines voisines */}
            <div className="rue-vitrine absolute bottom-[4%] left-[1%] h-[34%] w-[13%]"><span className="rue-numero">254</span></div>
            <div className="rue-vitrine absolute bottom-[4%] right-[1%] h-[34%] w-[13%]" />
          </div>

          {/* Renfoncement de l'entrée + portes vitrées latérales */}
          <div className="rue-renfoncement absolute bottom-[16%] left-[22%] right-[22%] top-[52%]" />
          <div className="rue-vitres absolute bottom-[16%] left-[25%] right-[25%] top-[56%]" />

          {/* Marquise noire avec le logo */}
          <div className="absolute left-[16%] right-[16%] top-[33%]">
            <div className="rue-marquise flex h-[15vh] items-center justify-end pr-[5%]">
              <Image src="/images/logo-studio-17.png" alt="Studio 17" width={1000} height={856} priority className="h-[74%] w-auto opacity-95" />
            </div>
            <div className="rue-sous-marquise h-[5vh]" />
          </div>

          {/* Trottoir, bordure, chaussée */}
          <div className="rue-trottoir absolute inset-x-0 bottom-[6%] h-[10%]" />
          <div className="rue-chaussee absolute inset-x-0 bottom-0 h-[6%]" />
          <div className="rue-phares pointer-events-none absolute inset-0" />

          {/* La file d'attente */}
          <div ref={file} className="absolute inset-x-0 bottom-[7%] h-[30%]">
            {FILE.map((p, i) => (
              <svg key={i} viewBox="0 0 40 120" className={`rue-personne absolute ${p.r ? "bottom-0" : "bottom-[9%] rang-fond"}`}
                style={{ left: `${p.x}%`, height: `${p.h * 3.4}%`, transform: `scaleX(${i % 2 ? -1 : 1})`, animationDelay: `${-i * 0.37}s` }} aria-hidden>
                <path d={SILHOUETTES[p.s]} />
              </svg>
            ))}
          </div>
          <div className="rue-grain pointer-events-none absolute inset-0" />
        </div>

        {/* Porte vitrée fumée (floutée) : le site se devine derrière */}
        <button ref={porte} onClick={entrer} aria-label="Ouvrir la porte et entrer sur le site"
          className="rue-porte group absolute bottom-[16%] left-[calc(50%-max(90px,8vw))] h-[26%] w-[max(180px,16vw)] cursor-pointer [perspective:900px]">
          <div ref={porteG} className="rue-battant absolute inset-y-0 left-0 w-1/2 origin-left"><span className="rue-poignee right-[8%]" /></div>
          <div ref={porteD} className="rue-battant absolute inset-y-0 right-0 w-1/2 origin-right"><span className="rue-poignee left-[8%]" /></div>
          <span className="rue-logo-porte absolute left-1/2 top-[12%] block w-[26%] -translate-x-1/2">
            <Image src="/images/logo-boule.png" alt="" width={100} height={100} className="aspect-square w-full rounded-full bg-argent/90 p-0.5" />
          </span>
        </button>
        <div className="rue-vignette pointer-events-none absolute inset-0" />
      </div>

      <div ref={textes} className="pointer-events-none absolute inset-x-0 top-[5vh] z-20 px-6 text-center">
        <p className="titre-disco text-3xl uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,.9)] md:text-5xl">{site.intro.question}</p>
        <p className="mt-3 text-xs uppercase tracking-[0.35em] text-or drop-shadow-[0_2px_6px_rgba(0,0,0,.9)]">{site.intro.consigne}</p>
        {!sonActif && <p className="mt-2 text-[11px] uppercase tracking-[0.25em] text-white/70">🔊 Clique n&apos;importe où pour entendre la rue</p>}
      </div>
    </div>
  );
}
