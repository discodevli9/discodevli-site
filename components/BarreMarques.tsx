import Image from "next/image";
import data from "@/content/partenaires.json";

// Barre qui défile avec les logos des marques (ordre = content/partenaires.json)
export default function BarreMarques() {
  const liste = [...data.partenaires, ...data.partenaires];
  return (
    <div className="marquee relative overflow-hidden py-4 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className="marquee-piste marquee-lente items-center">
        {liste.map((p, i) => (
          <div key={i} title={p.nom}
            className="mx-3 flex h-16 w-32 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-white to-argent p-2 shadow-[0_0_12px_rgba(201,204,211,.25)] transition-transform hover:scale-110">
            <Image src={p.logo} alt={p.nom} width={112} height={48} className="max-h-12 w-auto object-contain" />
          </div>
        ))}
      </div>
    </div>
  );
}
