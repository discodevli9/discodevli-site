"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Curseur() {
  const point = useRef<HTMLDivElement>(null);
  const anneau = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const px = gsap.quickTo(point.current, "x", { duration: 0.1 });
    const py = gsap.quickTo(point.current, "y", { duration: 0.1 });
    const ax = gsap.quickTo(anneau.current, "x", { duration: 0.4 });
    const ay = gsap.quickTo(anneau.current, "y", { duration: 0.4 });
    const bouge = (e: MouseEvent) => {
      px(e.clientX); py(e.clientY); ax(e.clientX); ay(e.clientY);
      const cliquable = (e.target as HTMLElement).closest("a,button");
      gsap.to(anneau.current, { scale: cliquable ? 1.8 : 1, duration: 0.25 });
    };
    window.addEventListener("mousemove", bouge);
    return () => window.removeEventListener("mousemove", bouge);
  }, []);

  return (
    <>
      <div ref={point} className="curseur pointer-events-none fixed left-0 top-0 z-[100] -ml-1 -mt-1 h-2 w-2 rounded-full bg-rouge" />
      <div ref={anneau} className="curseur pointer-events-none fixed left-0 top-0 z-[100] -ml-4 -mt-4 h-8 w-8 rounded-full border border-or/70" />
    </>
  );
}
