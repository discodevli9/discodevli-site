"use client";
import { useEffect } from "react";

// Porte qui claque : coup sourd + craquement du bois + petite vibration
function claquerPorte() {
  try {
    const c = new AudioContext(), t = c.currentTime;
    const coup = c.createOscillator(), gc = c.createGain();
    coup.frequency.setValueAtTime(95, t); coup.frequency.exponentialRampToValueAtTime(38, t + 0.3);
    gc.gain.setValueAtTime(1, t); gc.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
    coup.connect(gc).connect(c.destination); coup.start(t); coup.stop(t + 0.5);

    const b = c.createBuffer(1, c.sampleRate * 0.5, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (c.sampleRate * 0.04));
    const bruit = c.createBufferSource(); bruit.buffer = b;
    const f = c.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 900; f.Q.value = 0.7;
    const gb = c.createGain(); gb.gain.value = 0.9;
    bruit.connect(f).connect(gb).connect(c.destination); bruit.start(t);

    const vib = c.createOscillator(), gv = c.createGain();
    vib.type = "square"; vib.frequency.value = 180;
    gv.gain.setValueAtTime(0.0001, t + 0.05); gv.gain.exponentialRampToValueAtTime(0.03, t + 0.07); gv.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
    vib.connect(gv).connect(c.destination); vib.start(t); vib.stop(t + 0.4);
  } catch {}
}

// Quand on quitte le site par un lien vers un autre site : la musique baisse, la porte claque, puis on part
export default function SortieSite() {
  useEffect(() => {
    const clic = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || !a.href || a.target === "_blank") return;
      const url = new URL(a.href, location.href);
      if (url.origin === location.origin || !url.protocol.startsWith("http")) return;
      e.preventDefault();
      window.dispatchEvent(new Event("sortie-site"));
      claquerPorte();
      setTimeout(() => { location.href = url.href; }, 900);
    };
    document.addEventListener("click", clic);
    return () => document.removeEventListener("click", clic);
  }, []);
  return null;
}
