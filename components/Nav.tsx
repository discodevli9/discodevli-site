"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import site from "@/content/site.json";

export default function Nav() {
  const chemin = usePathname();
  const [ouvert, setOuvert] = useState(false);
  const enLive = false; // branché sur l'API Twitch à l'étape e

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-noir/80 backdrop-blur">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="titre-or text-2xl tracking-wide">{site.nom.toUpperCase()}</Link>

        <button className="lg:hidden text-argent" onClick={() => setOuvert(!ouvert)} aria-label="Menu">
          {ouvert ? "✕" : "☰"}
        </button>

        <ul className={`${ouvert ? "flex" : "hidden"} absolute inset-x-0 top-20 flex-col gap-4 bg-noir p-6 lg:static lg:flex lg:flex-row lg:gap-6 lg:bg-transparent lg:p-0`}>
          {site.navigation.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOuvert(false)}
                className={`relative text-sm uppercase tracking-widest transition-colors hover:text-or ${chemin === l.href ? "text-rouge-vif" : "text-argent"}`}
              >
                {l.label}
                {l.href === "/live" && enLive && (
                  <span className="absolute -right-3 -top-1 h-2 w-2 animate-pulse rounded-full bg-rouge" />
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
