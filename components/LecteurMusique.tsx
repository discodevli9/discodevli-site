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
  useEffect(() => { if (window.matchMedia("(max-width: 639px)").matches) setOuvert(false); }, []);

  useEffect(() => {
    if (!playlist) return;
    let demandee = false, pret = false;
    let rampe: ReturnType<typeof setInterval> | undefined;
    // Lancé par l'intro à la fin du jingle : musique au hasard, le volume monte doucement jusqu'à 25 %
    const entree = () => {
      // sur téléphone le lecteur est replié : la musique démarre quand on touche ▶
      if (window.matchMedia("(max-width: 639px)").matches) return;
      const p = lecteur.current;
      if (!pret) { demandee = true; return; }
      p.unMute(); p.setVolume(0);
      const n = p.getPlaylist()?.length ?? 1;
      p.playVideoAt(Math.floor(Math.random() * n));
      let v = 0;
      clearInterval(rampe);
      rampe = setInterval(() => {
        v = Math.min(25, v + 1);
        p.setVolume(v); setVolume(v);
        if (v >= 25) clearInterval(rampe);
      }, 120);
    };
    window.addEventListener("entree-site", entree);
    // On quitte le site : la musique descend en fondu
    const sortie = () => {
      const p = lecteur.current;
      if (!pret || !p) return;
      clearInterval(rampe);
      let v = p.getVolume?.() ?? 25;
      rampe = setInterval(() => {
        v = Math.max(0, v - 3);
        p.setVolume(v);
        if (v <= 0) { clearInterval(rampe); p.pauseVideo(); }
      }, 80);
    };
    window.addEventListener("sortie-site", sortie);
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
            if (demandee) entree();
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
      window.removeEventListener("entree-site", entree);
      window.removeEventListener("sortie-site", sortie);
      lecteur.current?.destroy?.();
    };
  }, [playlist]);

  if (!playlist) return null;

  const changerVolume = (v: number) => { setVolume(v); lecteur.current?.setVolume(v); };
  const basculer = () => {
    if (enLecture) { lecteur.current?.pauseVideo(); return; }
    if (!ouvert) setOuvert(true); // le lecteur YouTube doit rester visible pendant la lecture
    lecteur.current?.playVideo();
  };
  const suivant = () => lecteur.current?.nextVideo();

  return (
    <div className="fixed bottom-4 right-4 z-[65] w-[216px] max-sm:bottom-3 max-sm:right-3 rounded-2xl border border-or/40 bg-noir-2/95 p-2 shadow-[0_0_20px_rgba(212,175,55,.25)] sm:backdrop-blur">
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
