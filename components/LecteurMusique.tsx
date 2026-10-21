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
    let demandee = true, pret = false;
    let rampe: ReturnType<typeof setInterval> | undefined;
    const telephone = () => window.matchMedia("(max-width: 639px)").matches;
    // Lancé par l'intro : "Can't Let Go" d'abord (volume qui monte doucement jusqu'à 25 %), puis le reste au hasard
    const entree = () => {
      if (telephone()) return; // sur téléphone la musique démarre quand on touche ▶
      const p = lecteur.current;
      if (!pret) { demandee = true; return; }
      p.unMute(); p.setVolume(0);
      p.playVideo();
      let v = 0;
      clearInterval(rampe);
      rampe = setInterval(() => {
        v = Math.min(25, v + 1);
        p.setVolume(v); setVolume(v);
        if (v >= 25) clearInterval(rampe);
      }, 120);
    };
    window.addEventListener("entree-site", entree);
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

    // Ordre de lecture : "Can't Let Go" en premier, tout le reste mélangé
    const preparer = async (p: any) => {
      try {
        const ids: string[] = p.getPlaylist() || [];
        if (ids.length) {
          const titres = await Promise.all(ids.map((id) =>
            fetch(`https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=${id}`)
              .then((r) => r.json()).then((j) => String(j.title || "")).catch(() => "")));
          const premier = titres.findIndex((t) => /can['’]?t let go/i.test(t));
          const autres = ids.filter((_, k) => k !== premier);
          for (let k = autres.length - 1; k > 0; k--) { const r = Math.floor(Math.random() * (k + 1)); [autres[k], autres[r]] = [autres[r], autres[k]]; }
          const ordre = premier >= 0 ? [ids[premier], ...autres] : autres;
          p.cuePlaylist(ordre, 0);
        }
      } catch { /* on garde la playlist telle quelle */ }
      p.setVolume(25);
      pret = true;
      if (demandee) entree();
    };

    const creer = () => {
      if (!cible.current) return;
      const zone = document.createElement("div");
      cible.current.replaceChildren(zone);
      lecteur.current = new window.YT.Player(zone, {
        width: 200, height: 200,
        playerVars: { listType: "playlist", list: playlist, autoplay: 0, controls: 1, playsinline: 1 },
        events: {
          onReady: (e: any) => { preparer(e.target); },
          onStateChange: (e: any) => setEnLecture(e.data === 1),
        },
      });
    };
    if (window.YT?.Player) creer();
    else {
      window.onYouTubeIframeAPIReady = creer;
      const sc = document.createElement("script");
      sc.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(sc);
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
  const touche = "flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-or active:bg-white/10 ";

  return (
    <div style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      className="fixed inset-x-0 bottom-0 z-[65] border-t border-or/40 bg-noir-2/95 shadow-[0_-4px_20px_rgba(212,175,55,.2)] sm:backdrop-blur">
      {/* Le lecteur YouTube doit rester visible (règles YouTube) : "réduire" met aussi en pause */}
      <div className={ouvert ? "absolute bottom-full left-3 mb-2 overflow-hidden rounded-xl border border-or/40 bg-noir-2" : "hidden"}><div ref={cible} /></div>
      <div className="mx-auto flex h-14 max-w-5xl items-center gap-2 px-3 text-argent">
        <button onClick={basculer} aria-label={enLecture ? "Pause" : "Lecture"} className={`${touche} text-lg`}>{enLecture ? "❚❚" : "▶"}</button>
        <button onClick={suivant} aria-label="Musique suivante" className={`${touche} text-lg`}>⏭</button>
        <span className="hidden text-xs uppercase tracking-widest text-or sm:inline">Musique</span>
        <input type="range" min={0} max={100} value={volume} onChange={(e) => changerVolume(+e.target.value)}
          aria-label="Volume" className="min-w-0 flex-1 accent-rouge" />
        <button onClick={() => { if (ouvert) lecteur.current?.pauseVideo(); setOuvert(!ouvert); }}
          aria-label={ouvert ? "Réduire" : "Agrandir"} className={`${touche} text-xs`}>{ouvert ? "▾" : "▴"}</button>
      </div>
    </div>
  );
}
