"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";

// Arrivée du site : la boule du logo descend, puis illumine la page. Une fois par visite.
export default function Intro() {
  const [visible, setVisible] = useState(true);
  const voile = useRef<HTMLDivElement>(null);
  const boule = useRef<HTMLDivElement>(null);
  const rayons = useRef<HTMLDivElement>(null);
  const flash = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let dejaVu = false;
    try { dejaVu = sessionStorage.getItem("intro-vue") === "1"; sessionStorage.setItem("intro-vue", "1"); } catch {}
    if (dejaVu || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setVisible(false); return; }

    document.documentElement.style.overflow = "hidden";
    const tl = gsap.timeline({
      onComplete: () => { document.documentElement.style.overflow = ""; setVisible(false); },
    });
    tl.fromTo(boule.current, { y: "-60vh", rotate: -180 }, { y: 0, rotate: 0, duration: 1.2, ease: "bounce.out" })
      .to(boule.current, { scale: 1.3, duration: 0.3, ease: "power2.in" })
      .fromTo(rayons.current, { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 3, duration: 0.8, ease: "power2.out" }, "<0.1")
      .fromTo(flash.current, { opacity: 0 }, { opacity: 0.9, duration: 0.15 }, "<0.2")
      .to(flash.current, { opacity: 0, duration: 0.5 })
      .to(boule.current, { scale: 0, opacity: 0, duration: 0.4 }, "<")
      .to(voile.current, { opacity: 0, duration: 0.7 }, "<");
    return () => { tl.kill(); document.documentElement.style.overflow = ""; };
  }, []);

  if (!visible) return null;
  return (
    <div ref={voile} className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-noir">
      <div ref={rayons} className="intro-rayons absolute h-[60vmax] w-[60vmax] rounded-full opacity-0" />
      <div ref={boule} className="relative">
        <Image src="/images/logo-boule.png" alt="" width={160} height={160} priority
          className="h-40 w-40 rounded-full bg-argent p-1 shadow-[0_0_60px_rgba(245,217,122,.6)]" />
      </div>
      <div ref={flash} className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,#fff,#f5d97a_40%,transparent_75%)] opacity-0" />
    </div>
  );
}
