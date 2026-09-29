"use client";
import Link from "next/link";
import Image from "next/image";
import { jouerSonDisco } from "@/lib/sonDisco";

export default function LogoDisco({ nom }: { nom: string }) {
  return (
    <Link href="/" onMouseEnter={jouerSonDisco} className="logo-disco group flex items-center gap-3" aria-label={`${nom} — accueil`}>
      <span className="relative block h-12 w-12 shrink-0">
        <span className="logo-halo absolute inset-0 rounded-full" />
        <Image src="/images/logo-boule.png" alt="" width={48} height={48} priority
          className="logo-boule relative h-12 w-12 rounded-full bg-argent p-0.5 transition-transform duration-500 group-hover:rotate-[360deg] group-hover:scale-110" />
        <span className="etincelle" style={{ top: "0%", left: "75%" }} />
        <span className="etincelle" style={{ top: "65%", left: "-5%", animationDelay: ".6s" }} />
        <span className="etincelle" style={{ top: "85%", left: "80%", animationDelay: "1.2s" }} />
      </span>
      <span className="titre-disco text-2xl tracking-wide">{nom.toUpperCase()}</span>
    </Link>
  );
}
