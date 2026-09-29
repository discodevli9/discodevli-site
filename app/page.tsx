import Link from "next/link";
import Image from "next/image";
import MosaiqueHero from "@/components/MosaiqueHero";
import Reveal from "@/components/Reveal";
import MiniBoule from "@/components/MiniBoule";
import BarreMarques from "@/components/BarreMarques";
import Galerie from "@/components/Galerie";
import accueil from "@/content/accueil.json";

export default function Accueil() {
  return (
    <>
      <section className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-8 px-4 py-12 lg:grid-cols-2">
        <div className="order-2 min-w-0 lg:order-1">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.3em] text-rouge-vif">{accueil.surtitre}</p>
            <h1 className="titre-disco mt-3 text-6xl uppercase leading-none md:text-8xl">{accueil.titre}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-argent">{accueil.texte}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="glow-rouge rounded-full bg-rouge px-7 py-3 font-semibold uppercase tracking-wider text-white">
                {accueil.boutonContact}
              </Link>
              <Link href="/services" className="glow-or rounded-full border border-or px-7 py-3 font-semibold uppercase tracking-wider text-or transition-colors hover:bg-or hover:text-noir">
                {accueil.boutonServices}
              </Link>
            </div>
          </Reveal>
          <p className="mt-10 text-xs uppercase tracking-[0.3em] text-or">{accueil.titreMarques}</p>
          <BarreMarques />
        </div>
        <div className="order-1 flex justify-center lg:order-2">
          <MosaiqueHero photos={accueil.galerie} mascotte={accueil.mascotte} />
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 py-24">
        <div className="mb-10 flex items-end justify-between gap-4">
          <h2 className="titre-disco text-5xl uppercase md:text-7xl">{accueil.titreGalerie}</h2>
          <Image src={accueil.mascotte} alt="La mascotte boule à facettes de Disco Devli" width={180} height={180}
            className="mascotte w-28 md:w-44" />
        </div>
        <MiniBoule taille={40} className="absolute left-2 top-10" />
        <Galerie photos={accueil.galerie} />
      </section>
    </>
  );
}
