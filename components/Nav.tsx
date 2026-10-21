"use client";
import { useEffect, useState } from "react";
import site from "@/content/site.json";
import contact from "@/content/contact.json";
import LogoDisco from "./LogoDisco";
import { allerA } from "./SmoothScroll";

export default function Nav() {
  const [ouvert, setOuvert] = useState(false);
  const [actif, setActif] = useState("#accueil");
  const [enLive, setEnLive] = useState(false);

  // Pastille rouge "en live" : on demande au serveur (qui interroge Twitch au plus toutes les 60 s)
  useEffect(() => {
    const verifier = () => fetch("/api/live").then((r) => r.json()).then((d) => setEnLive(d.enLive === true)).catch(() => {});
    verifier();
    const id = setInterval(verifier, 60_000);
    return () => clearInterval(id);
  }, []);

  // Surligne la catégorie visible à l'écran
  useEffect(() => {
    const obs = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => e.isIntersecting && setActif(`#${e.target.id}`));
    }, { rootMargin: "-45% 0px -50% 0px" });
    site.navigation.forEach((l) => { const s = document.querySelector(l.href); if (s) obs.observe(s); });
    return () => obs.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-noir/95 lg:bg-noir/80 lg:backdrop-blur">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4">
        <LogoDisco nom={site.nom} />

        <div className="flex items-center gap-2 lg:hidden">
          {/* Contact direct visible dès l'arrivée sur téléphone */}
          <a href={contact.email ? `mailto:${contact.email}` : "#contact"}
            onClick={(e) => { if (!contact.email) { e.preventDefault(); setOuvert(false); allerA("#contact"); } }}
            aria-label="Me contacter par mail"
            className="flex items-center gap-1.5 rounded-full bg-rouge px-3 py-2 text-xs font-semibold uppercase tracking-wider text-white">
            <span aria-hidden>✉</span> Contact
          </a>
          <button className="px-2 text-argent" onClick={() => setOuvert(!ouvert)} aria-label="Menu">
            {ouvert ? "✕" : "☰"}
          </button>
        </div>

        <ul className={`${ouvert ? "flex" : "hidden"} absolute inset-x-0 top-20 flex-col gap-4 bg-noir p-6 lg:static lg:flex lg:flex-row lg:gap-6 lg:bg-transparent lg:p-0`}>
          {site.navigation.map((l) => (
            <li key={l.href}>
              <a href={l.href}
                onClick={(e) => { e.preventDefault(); setOuvert(false); allerA(l.href); }}
                className={`relative text-sm uppercase tracking-widest transition-colors hover:text-or ${actif === l.href ? "text-rouge-vif" : "text-argent"}`}>
                {l.label}
                {l.href === "#live" && enLive && (
                  <span className="absolute -right-3 -top-1 h-2 w-2 animate-pulse rounded-full bg-rouge" />
                )}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
