import data from "@/content/partenaires.json";

// Classe du petit cadre derrière un logo : clair par défaut, sombre pour les logos blancs
export function fondLogo(logo: string) {
  const sombre = data.partenaires.find((p) => p.logo === logo)?.fondSombre;
  return sombre ? "bg-gradient-to-b from-[#26262c] to-[#111114] ring-1 ring-white/10" : "bg-gradient-to-b from-white to-argent";
}
