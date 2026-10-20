"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

declare global { interface Window { __lenis?: Lenis } }

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(hover: none)").matches) return; // téléphone : scroll natif, plus fluide
    const lenis = new Lenis({ lerp: 0.09 });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); window.__lenis = undefined; };
  }, []);
  return null;
}

// Défilement doux vers une section (#id)
export function allerA(ancre: string) {
  const cible = document.querySelector(ancre) as HTMLElement | null;
  if (!cible) return;
  if (window.__lenis) window.__lenis.scrollTo(cible, { offset: -80, duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
  else cible.scrollIntoView({ behavior: "smooth" });
  history.replaceState(null, "", ancre);
}
