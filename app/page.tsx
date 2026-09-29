import Link from "next/link";
import Marquee from "@/components/Marquee";
import HeroBoule from "@/components/HeroBoule";
import Reveal from "@/components/Reveal";
import MiniBoule from "@/components/MiniBoule";
import site from "@/content/site.json";
import accueil from "@/content/accueil.json";

export default function Accueil() {
  return (
    <>
      <section className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-8 px-4 py-12 lg:grid-cols-2">
        <Reveal className="order-2 lg:order-1">
          <p className="text-sm uppercase tracking-[0.3em] text-rouge-vif">{accueil.surtitre}</p>
          <h1 className="titre-or mt-3 text-6xl uppercase leading-none md:text-8xl">{accueil.titre}</h1>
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
        <div className="order-1 flex justify-center lg:order-2">
          <HeroBoule />
        </div>
      </section>

      <Marquee items={site.marquee} />

      <section className="relative mx-auto max-w-7xl px-4 py-24">
        <MiniBoule taille={40} className="absolute right-6 top-10" />
        <h2 className="titre-argent text-5xl uppercase">Découvrir</h2>
        <Reveal className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {accueil.apercus.map((a) => (
            <Link key={a.lien} href={a.lien}
              className="glow-rouge group rounded-2xl border border-white/10 bg-noir-2 p-6 hover:border-rouge">
              <h3 className="titre-or text-3xl uppercase">{a.titre}</h3>
              <p className="mt-3 text-argent">{a.texte}</p>
              <span className="mt-6 inline-block text-rouge-vif transition-transform group-hover:translate-x-2">→</span>
            </Link>
          ))}
        </Reveal>
      </section>
    </>
  );
}
