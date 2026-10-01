import TexteRiche from "./TexteRiche";
import CarteReseau from "./CarteReseau";
import data from "@/content/reseaux.json";
import { abonnesTwitch } from "@/lib/twitch";
import { abonnesYoutube } from "@/lib/youtube";

// Une carte par plateforme. Twitch et YouTube : abonnés mis à jour automatiquement (API officielles).
// Les autres : chiffre saisi à la main dans /admin, avec la date de mise à jour.
export default async function Reseaux() {
  const [twitch, youtube] = await Promise.all([abonnesTwitch(data.twitchLogin), abonnesYoutube(data.youtubeChaineId)]);
  const auto: Record<string, number | null> = { twitch, youtube };

  return (
    <>
      <TexteRiche texte={data.intro} className="max-w-2xl text-lg text-argent" />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {(data.plateformes as { nom: string; icone: string; lien: string; abonnes?: number | null; miseAJour?: string; auto?: boolean }[]).map((p) => {
          const direct = p.auto ? auto[p.icone] : null;
          return (
            <CarteReseau key={p.nom} nom={p.nom} icone={p.icone} lien={p.lien}
              abonnes={direct ?? (p.abonnes || null)}
              mention={direct != null ? "Mis à jour automatiquement" : p.miseAJour ? `Mis à jour le ${p.miseAJour}` : ""} />
          );
        })}
      </div>
    </>
  );
}
