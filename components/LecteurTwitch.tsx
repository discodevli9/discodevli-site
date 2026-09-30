"use client";
import { useEffect, useState } from "react";

type Video = { type: "video" | "clip"; id: string; titre: string } | null;

// Intégrations officielles Twitch. Elles exigent le nom du site ("parent"), connu seulement dans le navigateur.
// Le chat officiel permet aux visiteurs de se connecter avec leur compte Twitch pour écrire.
export default function LecteurTwitch({ chaine, enLive, video }: { chaine: string; enLive: boolean; video: Video }) {
  const [hote, setHote] = useState<string | null>(null);
  useEffect(() => setHote(window.location.hostname), []);
  if (!hote) return <div className="mt-8 aspect-video w-full rounded-2xl bg-noir-2" />;

  const p = `parent=${hote}`;
  const source = enLive || !video
    ? `https://player.twitch.tv/?channel=${chaine}&${p}&muted=true`
    : video.type === "video"
      ? `https://player.twitch.tv/?video=${video.id}&${p}&autoplay=false`
      : `https://clips.twitch.tv/embed?clip=${video.id}&${p}&autoplay=false`;

  return (
    <div className={`mt-8 grid gap-4 ${enLive ? "lg:grid-cols-[1fr_340px]" : ""}`}>
      <iframe src={source} title="Lecteur Twitch" allowFullScreen loading="lazy"
        className="aspect-video w-full rounded-2xl border border-white/10" />
      {enLive && (
        <iframe src={`https://www.twitch.tv/embed/${chaine}/chat?${p}&darkpopout`} title="Chat Twitch" loading="lazy"
          className="h-[480px] w-full rounded-2xl border border-white/10 lg:h-full" />
      )}
    </div>
  );
}
