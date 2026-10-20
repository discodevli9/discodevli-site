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
  // caché (et YouTube pas encore chargé) tant qu'on n'a pas passé la porte de l'intro
  const [entre, setEntre] = useState(false);
  useEffect(() => {
    if (window.__siteVisible) { setEntre(true); return; }
    const ok = () => setEntre(true);
    window.addEventListener("entree-site", ok, { once: true });
    window.addEventListener("site-visible", ok, { once: true });
    return () => { window.removeEventListener("entree-site", ok); window.removeEventListener("site-visible", ok); };
  }, []);
  useEffect(() => { if (window.matchMedia("(max-width: 639px)").matches) setOuvert(false); }, []);

  useEffect(() => {
    if (!playlist || !entre) return;
    // le lecteur n'est créé qu'une fois entré : la musique est donc déjà demandée
    let demandee = true, pret = false;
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
  }, [playlist, entre]);

  if (!playlist || !entre) return null;

  const changerVolume = (v: number) => { setVolume(v); lecteur.current?.setVolume(v); };
  const basculer = () => {
    if (enLecture) { lecteur.current?.pauseVideo(); return; }
    if (!ouvert) setOuvert(true); // le lecteur YouTube doit rester visible pendant la lecture
    lecteur.current?.playVideo();
  };
  const suivant = () => lecteur.current?.nextVideo();
  // zones tactiles de 44 px sur téléphone
  const touche = "flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-or active:bg-white/10 sm:h-auto sm:w-auto sm:rounded-none";

  return (
    <div style={{ bottom: "max(12px, env(safe-area-inset-bottom, 0px))", right: "max(12px, env(safe-area-inset-right, 0px))" }}
      className={`fixed z-[65] border border-or/40 bg-noir-2/95 shadow-[0_0_20px_rgba(212,175,55,.25)] sm:bottom-4 sm:right-4 sm:backdrop-blur ${
        ouvert ? "w-[216px] rounded-2xl p-2" : "rounded-full p-1 sm:w-[216px] sm:rounded-2xl sm:p-2"}`}>
      {/* Le lecteur YouTube doit rester visible (règles YouTube) : "réduire" met aussi en pause */}
      <div className={ouvert ? "overflow-hidden rounded-xl" : "hidden"}><div ref={cible} /></div>
      <div className={`flex items-center gap-1 text-argent sm:mt-2 sm:gap-2 ${ouvert ? "mt-2" : ""}`}>
        <button onClick={basculer} aria-label={enLecture ? "Pause" : "Lecture"} className={`${touche} text-lg sm:text-base`}>{enLecture ? "❚❚" : "▶"}</button>
        <button onClick={suivant} aria-label="Musique suivante" className={`${touche} text-lg sm:text-base`}>⏭</button>
        <input type="range" min={0} max={100} value={volume} onChange={(e) => changerVolume(+e.target.value)}
          aria-label="Volume" className={`min-w-0 flex-1 accent-rouge ${ouvert ? "" : "max-sm:hidden"}`} />
        <button onClick={() => { if (ouvert) lecteur.current?.pauseVideo(); setOuvert(!ouvert); }}
          aria-label={ouvert ? "Réduire" : "Agrandir"} className={`${touche} text-xs`}>{ouvert ? "▾" : "▴"}</button>
      </div>
    </div>
  );
}
