import SceneAccueil from "@/components/SceneAccueil";
import BarreMarques from "@/components/BarreMarques";
import Section from "@/components/Section";
import BoutonsAccueil from "@/components/BoutonsAccueil";
import TexteRiche from "@/components/TexteRiche";
import Services from "@/components/Services";
import Citation from "@/components/Citation";
import Experiences from "@/components/Experiences";
import Partenaires from "@/components/Partenaires";
import Reseaux from "@/components/Reseaux";
import Live from "@/components/Live";
import Boutique from "@/components/Boutique";
import Contact from "@/components/Contact";
import { Fragment } from "react";
import accueil from "@/content/accueil.json";
import site from "@/content/site.json";

// Les chiffres Twitch/YouTube sont rafraîchis au plus toutes les 60 s
export const revalidate = 60;

// Tout le site sur une seule page : on défile d'une catégorie à l'autre
export default function Page() {
  const bientot = site.navigation.filter((l) => !["#accueil"].includes(l.href));
  // Contenu de chaque catégorie (les autres arrivent aux prochaines étapes)
  const contenus: Record<string, React.ReactNode> = {
    "#services": <Services />,
    "#experiences": <Experiences />,
    "#partenaires": <Partenaires />,
    "#reseaux": <Reseaux />,
    "#live": <Live />,
    "#boutique": <Boutique />,
    "#contact": <Contact />,
  };
  return (
    <>
      <section id="accueil" className="relative mx-auto max-w-[1500px] px-4 pb-10 pt-8">
        <SceneAccueil moi={accueil.moi} photos={accueil.galerie}>
          <p className="text-[10px] uppercase tracking-[0.2em] text-rouge-vif sm:text-xs md:text-sm">{accueil.surtitre}</p>
          <h1 className="titre-disco mt-2 text-4xl uppercase sm:mt-3 sm:text-6xl leading-none md:text-7xl">{accueil.titre}</h1>
          <div className="mt-6"><TexteRiche texte={accueil.texte} className="text-sm leading-relaxed text-argent sm:text-base md:text-lg" /></div>
          <BoutonsAccueil contact={accueil.boutonContact} services={accueil.boutonServices} />
          <div className="hidden lg:block">
            <p className="mt-8 text-xs uppercase tracking-[0.3em] text-or">{accueil.titreMarques}</p>
            <BarreMarques />
          </div>
        </SceneAccueil>

      </section>

      {bientot.map((l) => (
        <Fragment key={l.href}>
        {/* citation en respiration juste avant les Services */}
        {l.href === "#services" && <Citation {...site.citation} />}
        <Section id={l.href.slice(1)} titre={l.label}>
          {contenus[l.href] ?? <p className="text-argent">Bientôt ici.</p>}
        </Section>
        {/* téléphone : les marques défilent juste sous les services */}
        {l.href === "#services" && (
          <div className="overflow-x-clip px-4 pb-8 lg:hidden">
            <p className="text-[10px] uppercase tracking-[0.3em] text-or">{accueil.titreMarques}</p>
            <BarreMarques />
          </div>
        )}
        </Fragment>
      ))}
    </>
  );
}
