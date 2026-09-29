import SceneAccueil from "@/components/SceneAccueil";
import BarreMarques from "@/components/BarreMarques";
import Section from "@/components/Section";
import BoutonsAccueil from "@/components/BoutonsAccueil";
import accueil from "@/content/accueil.json";
import site from "@/content/site.json";

// Tout le site sur une seule page : on défile d'une catégorie à l'autre
export default function Page() {
  const bientot = site.navigation.filter((l) => !["#accueil"].includes(l.href));
  return (
    <>
      <section id="accueil" className="relative mx-auto max-w-[1500px] px-4 pb-10 pt-8">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)]">
          <div className="lg:sticky lg:top-28">
            <p className="text-sm uppercase tracking-[0.3em] text-rouge-vif">{accueil.surtitre}</p>
            <h1 className="titre-disco mt-3 text-6xl uppercase leading-none md:text-7xl">{accueil.titre}</h1>
            <p className="mt-6 text-lg leading-relaxed text-argent">{accueil.texte}</p>
            <BoutonsAccueil contact={accueil.boutonContact} services={accueil.boutonServices} />
          </div>
          <SceneAccueil moi={accueil.moi} photos={accueil.galerie} />
        </div>
        <p className="mt-12 text-xs uppercase tracking-[0.3em] text-or">{accueil.titreMarques}</p>
        <BarreMarques />
      </section>

      {bientot.map((l) => (
        <Section key={l.href} id={l.href.slice(1)} titre={l.label}>
          <p className="text-argent">Bientôt ici.</p>
        </Section>
      ))}
    </>
  );
}
