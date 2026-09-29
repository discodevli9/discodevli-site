"use client";
import dynamic from "next/dynamic";
import MiniBoule from "./MiniBoule";

// Chargée seulement côté navigateur, après le reste de la page
const DiscoBall3D = dynamic(() => import("./DiscoBall3D"), {
  ssr: false,
  loading: () => <div className="flex h-full items-center justify-center"><MiniBoule taille={200} /></div>,
});

export default function HeroBoule() {
  return (
    <div className="relative aspect-square w-full max-w-[520px]">
      <div className="absolute inset-[15%] rounded-full bg-rouge/25 blur-3xl" />
      <DiscoBall3D />
    </div>
  );
}
