import data from "@/content/reseaux.json";
import { derniereVideo, statutLive } from "@/lib/twitch";
import LecteurTwitch from "./LecteurTwitch";

// En live : lecteur + chat Twitch officiels. Sinon : dernière rediffusion (ou un clip) + bouton pour me suivre.
export default async function Live() {
  const [statut, video] = await Promise.all([statutLive(data.twitchLogin), derniereVideo(data.twitchLogin)]);
  const enLive = statut?.enLive === true;
  return (
    <div>
      <div className="flex flex-wrap items-center gap-4">
        {enLive ? (
          <p className="flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-rouge-vif">
            <span className="h-3 w-3 animate-pulse rounded-full bg-rouge shadow-[0_0_12px_#e10600]" /> En direct
            {"titre" in statut! && <span className="normal-case tracking-normal text-argent"> — {statut.titre}</span>}
          </p>
        ) : (
          <p className="text-argent">Je ne suis pas en live pour le moment{video ? " : voici ma dernière vidéo." : "."}</p>
        )}
        <a href={`https://www.twitch.tv/${data.twitchLogin}`} target="_blank" rel="noopener noreferrer"
          className="glow-rouge ml-auto rounded-full bg-[#9146ff] px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white">
          Me suivre sur Twitch
        </a>
      </div>
      <LecteurTwitch chaine={data.twitchLogin} enLive={enLive} video={video} />
    </div>
  );
}
