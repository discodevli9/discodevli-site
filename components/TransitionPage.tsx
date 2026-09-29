"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";

export default function TransitionPage({ children }: { children: React.ReactNode }) {
  const chemin = usePathname();
  const rideau = useRef<HTMLDivElement>(null);
  const contenu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tl = gsap.timeline();
    tl.set(rideau.current, { scaleY: 1, transformOrigin: "top" })
      .to(rideau.current, { scaleY: 0, duration: 0.6, ease: "power3.inOut" })
      .fromTo(contenu.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.3");
    return () => { tl.kill(); };
  }, [chemin]);

  return (
    <>
      <div ref={rideau} className="pointer-events-none fixed inset-0 z-[90] origin-top scale-y-0 bg-gradient-to-b from-rouge to-noir" />
      <main ref={contenu} className="pt-20">{children}</main>
    </>
  );
}
