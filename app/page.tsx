import Marquee from "@/components/Marquee";
import site from "@/content/site.json";

export default function Accueil() {
  return (
    <>
      <section className="mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-center px-4">
        <h1 className="titre-or text-6xl uppercase md:text-8xl">Disco Devli</h1>
        <p className="mt-4 text-argent">Accueil complet à l’étape b.</p>
      </section>
      <Marquee items={site.marquee} />
    </>
  );
}
