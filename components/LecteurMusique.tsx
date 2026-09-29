"use client";
import { useEffect, useRef, useState } from "react";
import site from "@/content/site.json";

/* eslint-disable @typescript-eslint/no-explicit-any */
declare global { interface Window { YT: any; onYouTubeIframeAPIReady: () => void } }

// Lecteur officiel YouTube (API IFrame) : playlist aléatoire, volume de départ 25 %.
// Les navigateurs bloquent le son automatique : la musique démarre au premier clic ou toucher sur le site.
export default function LecteurMusique() {
  const playlist = site.playlistYoutube;
  const cible = useRef<HTMLDivElement>(null);
  const lecteur = useRef<any>(null);
  const [volume, setVolume] = useState(25);
  const [enLecture, setEnLecture] = useState(false);
  const [ouvert, setOuvert] = useState(true);

  useEffect(() => {
    if (!playlist) return;
    let demandee = false, pret = false, lancee = false, dedans = false;
    let rampe: ReturnType<typeof setInterval> | undefined;
    const demarrer = () => {
      const p = lecteur.current;
      if (!pret) { demandee = true; return; }
      p.unMute();
      if (!lancee) {
        lancee = true;
        p.setVolume(dedans ? 0 : 4); // dehors : très bas, comme à travers les murs
        const n = p.getPlaylist()?.length ?? 1;
        p.playVideoAt(Math.floor(Math.random() * n));
      }
      if (dedans) {
        // on entre : le son monte progressivement jusqu'à 25 %
        let v = 4;
        clearInterval(rampe);
        rampe = setInterval(() => {
          v = Math.min(25, v + 1);
          p.setVolume(v); setVolume(v);
          if (v >= 25) clearInterval(rampe);
        }, 140);
      }
    };
    const dehors = () => demarrer();
    const entree = () => { dedans = true; demarrer(); };
    // Déclenchés par l'intro : premier clic dans la rue, puis clic sur la porte
    window.addEventListener("ambiance-rue", dehors);
    window.addEventListener("entree-site", entree);
    const creer = () => {
      if (!cible.current) return;
      const zone = document.createElement("div"); // YouTube remplace cet élément par son iframe
      cible.current.replaceChildren(zone);
      lecteur.current = new window.YT.Player(zone, {
        width: 200, height: 200,
        playerVars: { listType: "playlist", list: playlist, autoplay: 0, controls: 1, playsinline: 1 },
        events: {
          onReady: (e: any) => {
            e.target.setShuffle(true);
            e.target.setVolume(25);
            pret = true;
            if (demandee) demarrer();
          },
          onStateChange: (e: any) => setEnLecture(e.data === 1),
        },
      });
    };
    if (window.YT?.Player) creer();
    else {
      window.onYouTubeIframeAPIReady = creer;
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(s);
    }
    return () => {
      clearInterval(rampe);
      window.removeEventListener("ambiance-rue", dehors);
      window.removeEventListener("entree-site", entree);
      lecteur.current?.destroy?.();
    };
  }, [playlist]);

  if (!playlist) return null;

  const changerVolume = (v: number) => { setVolume(v); lecteur.current?.setVolume(v); };
  const basculer = () => (enLecture ? lecteur.current?.pauseVideo() : lecteur.current?.playVideo());
  const suivant = () => lecteur.current?.nextVideo();

  return (
    <div className="fixed bottom-4 left-4 z-[65] w-[216px] rounded-2xl border border-or/40 bg-noir-2/95 p-2 shadow-[0_0_20px_rgba(212,175,55,.25)] backdrop-blur">
      {/* Le lecteur YouTube doit rester visible (règles YouTube) : "réduire" met aussi en pause */}
      <div className={ouvert ? "overflow-hidden rounded-xl" : "hidden"}><div ref={cible} /></div>
      <div className="mt-2 flex items-center gap-2 text-argent">
        <button onClick={basculer} aria-label={enLecture ? "Pause" : "Lecture"} className="text-or">{enLecture ? "❚❚" : "▶"}</button>
        <button onClick={suivant} aria-label="Musique suivante" className="text-or">⏭</button>
        <input type="range" min={0} max={100} value={volume} onChange={(e) => changerVolume(+e.target.value)}
          aria-label="Volume" className="w-full accent-rouge" />
        <button onClick={() => { if (ouvert) lecteur.current?.pauseVideo(); setOuvert(!ouvert); }}
          aria-label={ouvert ? "Réduire" : "Agrandir"} className="text-xs">{ouvert ? "▾" : "▴"}</button>
      </div>
    </div>
  );
}
