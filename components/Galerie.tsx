import Image from "next/image";
import Reveal from "./Reveal";

type Photo = { src: string; alt: string; credit?: string };

// Photos rondes "souvenir", légèrement décalées pour un effet vivant
export default function Galerie({ photos }: { photos: Photo[] }) {
  return (
    <Reveal className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
      {photos.map((p, i) => (
        <figure key={p.src} className={i % 2 ? "sm:translate-y-10" : ""}>
          <div className="bulle-souvenir" style={{ animationDelay: `${i * -0.6}s` }}>
            <Image src={p.src} alt={p.alt} width={400} height={400} sizes="(max-width:640px) 45vw, 25vw"
              className="aspect-square w-full rounded-full object-cover" />
          </div>
          {p.credit && <figcaption className="mt-2 text-center text-[10px] text-white/60">© {p.credit}</figcaption>}
        </figure>
      ))}
    </Reveal>
  );
}
