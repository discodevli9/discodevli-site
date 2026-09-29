// Ambiance sonore de la rue devant le club (Web Audio) :
// - un fichier réel de foule si présent (/sons/foule.mp3), sinon un brouhaha synthétique
// - la musique du club entendue "à travers les murs" (grosse caisse + basse étouffées)
// - une acclamation quand on ouvre la porte
let ctx: AudioContext | null = null;
let maitre: GainNode | null = null;
let rue: GainNode | null = null;
let club: GainNode | null = null;
let actif = false;

function bruit(c: AudioContext, secondes: number, brun = false) {
  const b = c.createBuffer(1, c.sampleRate * secondes, c.sampleRate);
  const d = b.getChannelData(0);
  let dernier = 0;
  for (let i = 0; i < d.length; i++) {
    const blanc = Math.random() * 2 - 1;
    d[i] = brun ? (dernier = (dernier + 0.02 * blanc) / 1.02) * 3.5 : blanc;
  }
  return b;
}

// Brouhaha : plusieurs "voix" = bruit filtré sur des formants qui bougent comme des syllabes
function brouhahaSynthetique(c: AudioContext, sortie: AudioNode) {
  for (let v = 0; v < 7; v++) {
    const src = c.createBufferSource(); src.buffer = bruit(c, 4, true); src.loop = true;
    const f = c.createBiquadFilter(); f.type = "bandpass"; f.Q.value = 5;
    const g = c.createGain(); g.gain.value = 0;
    src.connect(f).connect(g).connect(sortie); src.start();
    const parler = () => {
      if (!actif) return;
      const t = c.currentTime;
      const syllabes = 3 + Math.floor(Math.random() * 8);
      for (let s = 0; s < syllabes; s++) {
        const ts = t + s * (0.09 + Math.random() * 0.12);
        f.frequency.setTargetAtTime(300 + Math.random() * 1500, ts, 0.03);
        g.gain.setTargetAtTime(0.12 + Math.random() * 0.2, ts, 0.02);
        g.gain.setTargetAtTime(0.02, ts + 0.08, 0.03);
      }
      g.gain.setTargetAtTime(0, t + syllabes * 0.2, 0.1);
      setTimeout(parler, 600 + Math.random() * 2200 + syllabes * 150);
    };
    setTimeout(parler, Math.random() * 1500);
  }
}

async function fichierFoule(c: AudioContext, sortie: AudioNode) {
  try {
    const r = await fetch("/sons/foule.mp3");
    if (!r.ok) return false;
    const src = c.createBufferSource();
    src.buffer = await c.decodeAudioData(await r.arrayBuffer());
    src.loop = true; src.connect(sortie); src.start();
    return true;
  } catch { return false; }
}

// Musique du club étouffée : kick + basse à 120 BPM derrière un filtre passe-bas
function musiqueEtouffee(c: AudioContext, sortie: AudioNode) {
  const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 220;
  lp.connect(sortie);
  const notes = [55, 55, 65.4, 49];
  let temps = 0;
  const pas = () => {
    if (!actif) return;
    const t = c.currentTime + 0.05;
    const k = c.createOscillator(), gk = c.createGain();
    k.frequency.setValueAtTime(120, t); k.frequency.exponentialRampToValueAtTime(40, t + 0.15);
    gk.gain.setValueAtTime(0.9, t); gk.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
    k.connect(gk).connect(lp); k.start(t); k.stop(t + 0.3);
    const b = c.createOscillator(), gb = c.createGain();
    b.type = "sawtooth"; b.frequency.value = notes[Math.floor(temps / 4) % 4];
    gb.gain.setValueAtTime(0.0001, t + 0.25); gb.gain.exponentialRampToValueAtTime(0.25, t + 0.27); gb.gain.exponentialRampToValueAtTime(0.001, t + 0.48);
    b.connect(gb).connect(lp); b.start(t + 0.25); b.stop(t + 0.5);
    temps++;
    setTimeout(pas, 500);
  };
  pas();
}

export async function demarrerAmbiance() {
  if (actif) return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") await ctx.resume();
    actif = true;
    maitre = ctx.createGain(); maitre.gain.value = 0; maitre.connect(ctx.destination);
    maitre.gain.setTargetAtTime(1, ctx.currentTime, 0.8);
    rue = ctx.createGain(); rue.gain.value = 0.5; rue.connect(maitre);
    club = ctx.createGain(); club.gain.value = 0.35; club.connect(maitre);
    if (!(await fichierFoule(ctx, rue))) brouhahaSynthetique(ctx, rue);
    musiqueEtouffee(ctx, club);
  } catch {}
}

// "Wouhou !" de la foule : souffle qui monte + petits cris
export function acclamation() {
  if (!ctx || !rue) return;
  const c = ctx, t = c.currentTime;
  const src = c.createBufferSource(); src.buffer = bruit(c, 2.5);
  const f = c.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 1200; f.Q.value = 0.8;
  const g = c.createGain(); g.gain.setValueAtTime(0.001, t); g.gain.exponentialRampToValueAtTime(0.5, t + 0.3); g.gain.exponentialRampToValueAtTime(0.001, t + 2.4);
  src.connect(f).connect(g).connect(rue); src.start(t);
  for (let i = 0; i < 6; i++) {
    const ts = t + Math.random() * 0.8, o = c.createOscillator(), go = c.createGain(), fo = c.createBiquadFilter();
    o.type = "sawtooth"; const base = 350 + Math.random() * 350;
    o.frequency.setValueAtTime(base, ts); o.frequency.exponentialRampToValueAtTime(base * 1.8, ts + 0.25); o.frequency.exponentialRampToValueAtTime(base * 1.2, ts + 0.6);
    fo.type = "lowpass"; fo.frequency.value = 1800;
    go.gain.setValueAtTime(0.001, ts); go.gain.exponentialRampToValueAtTime(0.05, ts + 0.08); go.gain.exponentialRampToValueAtTime(0.001, ts + 0.7);
    o.connect(fo).connect(go).connect(rue); o.start(ts); o.stop(ts + 0.75);
  }
}

// On passe la porte : la rue et la musique étouffée s'effacent (la vraie musique prend le relais)
export function entrerDansLeClub() {
  if (!ctx || !maitre) return;
  maitre.gain.setTargetAtTime(0, ctx.currentTime + 0.8, 0.6);
  setTimeout(() => { actif = false; }, 3500);
}
