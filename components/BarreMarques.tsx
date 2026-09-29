import Image from "next/image";
import data from "@/content/partenaires.json";
import { fondLogo } from "@/lib/marques";

type Marque = { nom: string; logo: string };

function Rangee({ marques, inverse }: { marques: Marque[]; inverse?: boolean }) {
  const liste = [...marques, ...marques];
  return (
    <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
      <div className={`marquee-piste marquee-lente items-center ${inverse ? "marquee-inverse" : ""}`}>
        {liste.map((p, i) => (
          <div key={i} title={p.nom}
            className={`mx-1 flex h-11 w-[88px] shrink-0 items-center justify-center rounded-md p-1.5 transition-transform hover:scale-110 ${fondLogo(p.logo)}`}>
            <Image src={p.logo} alt={p.nom} width={80} height={36} className="max-h-8 w-auto object-contain" />
          </div>
        ))}
      </div>
    </div>
  );
}

// Deux rangées compactes qui défilent en sens inverse : un maximum de marques visibles d'un coup d'œil
// (ordre = content/partenaires.json, les plus connues en premier sur la rangée du haut)
export default function BarreMarques() {
  const m = data.partenaires;
  const moitie = Math.ceil(m.length / 2);
  return (
    <div className="mt-3 flex flex-col gap-2">
      <Rangee marques={m.slice(0, moitie)} />
      <Rangee marques={m.slice(moitie)} inverse />
    </div>
  );
}
