import Image from "next/image";
import Reveal from "./Reveal";

type Photo = { src: string; alt: string; credit?: string };

export default function Galerie({ photos }: { photos: Photo[] }) {
  return (
    <Reveal className="columns-2 gap-4 md:columns-3 lg:columns-4">
      {photos.map((p) => (
        <figure key={p.src} className="group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-white/10">
          <Image src={p.src} alt={p.alt} width={800} height={1000} sizes="(max-width:768px) 50vw, 25vw"
            className="h-auto w-full transition-transform duration-700 group-hover:scale-110" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-rouge/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          {p.credit && <figcaption className="absolute bottom-1 right-2 text-[10px] text-white/70">© {p.credit}</figcaption>}
        </figure>
      ))}
    </Reveal>
  );
}
