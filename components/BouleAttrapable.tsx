"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { jouerSonDisco } from "@/lib/sonDisco";

// Petite boule du logo qu'on attrape à la souris (ou au doigt) : le site s'illumine tant qu'on la tient
export default function BouleAttrapable() {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [tenue, setTenue] = useState(false);
  const decalage = useRef({ x: 0, y: 0 });
  const [mobile, setMobile] = useState(false);
  useEffect(() => setMobile(window.matchMedia("(max-width: 639px)").matches), []);
  const [entre, setEntre] = useState(false);
  useEffect(() => {
    if (window.__siteVisible) { setEntre(true); return; }
    const ok = () => setEntre(true);
    window.addEventListener("site-visible", ok, { once: true });
    return () => window.removeEventListener("site-visible", ok);
  }, []);

  const prendre = (e: React.PointerEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    decalage.current = { x: e.clientX - r.left - r.width / 2, y: e.clientY - r.top - r.height / 2 };
    e.currentTarget.setPointerCapture(e.pointerId);
    setPos({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
    setTenue(true);
    document.documentElement.classList.add("site-illumine");
    jouerSonDisco();
  };
  const bouger = (e: React.PointerEvent) => {
    if (!tenue) return;
    const x = Math.min(innerWidth - 32, Math.max(32, e.clientX - decalage.current.x)), y = Math.min(innerHeight - 32, Math.max(32, e.clientY - decalage.current.y));
    setPos({ x, y });
    document.documentElement.style.setProperty("--lumiere-x", `${x}px`);
    document.documentElement.style.setProperty("--lumiere-y", `${y}px`);
  };
  const lacher = () => {
    setTenue(false);
    document.documentElement.classList.remove("site-illumine");
  };

  if (!entre) return null;
  return (
    <>
      <div aria-hidden className="illumination pointer-events-none fixed inset-0 z-[60]" />
      <button
        type="button"
        aria-label="Attrape la boule à facettes pour illuminer le site"
        onPointerDown={prendre} onPointerMove={bouger} onPointerUp={lacher} onPointerCancel={lacher}
        className={`boule-attrapable fixed z-[70] h-16 w-16 -translate-x-1/2 -translate-y-1/2 touch-none select-none ${tenue ? "cursor-grabbing scale-125" : "cursor-grab"}`}
        style={pos ? { left: pos.x, top: pos.y } : mobile ? { left: 48, bottom: 84 } : { right: 24, bottom: 90 }}
      >
        <span className="logo-halo absolute inset-0 rounded-full" />
        <Image src="/images/logo-boule.png" alt="" width={64} height={64} draggable={false}
          className={`relative h-16 w-16 rounded-full bg-argent p-0.5 ${tenue ? "animate-spin" : "boule-balance"}`} />
      </button>
    </>
  );
}
