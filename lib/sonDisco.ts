// Petits sons "disco" générés en direct (Web Audio), aucun fichier audio.
let ctx: AudioContext | null = null;

// Gamme de ré mineur pentatonique, sur 2 octaves
const NOTES = [146.8, 174.6, 196, 220, 261.6, 293.7, 349.2, 392, 440, 523.3];
const hasard = <T,>(t: T[]) => t[Math.floor(Math.random() * t.length)];

function enveloppe(g: GainNode, t: number, vol: number, duree: number) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + duree);
}

function osc(c: AudioContext, type: OscillatorType, f: number, sortie: AudioNode, t: number, duree: number) {
  const o = c.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  o.connect(sortie);
  o.start(t);
  o.stop(t + duree + 0.05);
  return o;
}

// Accord de cuivres / synthé court
function stab(c: AudioContext, sortie: AudioNode, t: number) {
  const f = hasard(NOTES.slice(2, 7));
  const filtre = c.createBiquadFilter();
  filtre.type = "lowpass";
  filtre.frequency.setValueAtTime(3000, t);
  filtre.frequency.exponentialRampToValueAtTime(400, t + 0.3);
  const g = c.createGain();
  enveloppe(g, t, 0.18, 0.35);
  filtre.connect(g).connect(sortie);
  [1, 1.19, 1.5].forEach((r) => osc(c, "sawtooth", f * r, filtre, t, 0.35));
}

// Cloche à vache
function cowbell(c: AudioContext, sortie: AudioNode, t: number) {
  const bp = c.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = 800;
  const g = c.createGain();
  enveloppe(g, t, 0.25, 0.3);
  bp.connect(g).connect(sortie);
  osc(c, "square", 540, bp, t, 0.3);
  osc(c, "square", 800, bp, t, 0.3);
}

// Basse "octave" slap
function basse(c: AudioContext, sortie: AudioNode, t: number) {
  const f = hasard(NOTES.slice(0, 4)) / 2;
  [0, 0.12].forEach((d, i) => {
    const g = c.createGain();
    enveloppe(g, t + d, 0.3, 0.18);
    g.connect(sortie);
    osc(c, "square", f * (i + 1), g, t + d, 0.18);
  });
}

// Montée de cordes
function cordes(c: AudioContext, sortie: AudioNode, t: number) {
  const f = hasard(NOTES.slice(4));
  const g = c.createGain();
  enveloppe(g, t, 0.12, 0.5);
  g.connect(sortie);
  const o = osc(c, "sawtooth", f / 2, g, t, 0.5);
  o.frequency.exponentialRampToValueAtTime(f, t + 0.25);
}

// Petit arpège pluck
function arpege(c: AudioContext, sortie: AudioNode, t: number) {
  const base = Math.floor(Math.random() * 5);
  [0, 2, 4].forEach((n, i) => {
    const g = c.createGain();
    enveloppe(g, t + i * 0.07, 0.15, 0.2);
    g.connect(sortie);
    osc(c, "triangle", NOTES[base + n] * 2, g, t + i * 0.07, 0.2);
  });
}

const INSTRUMENTS = [stab, cowbell, basse, cordes, arpege];

function contexte() {
  ctx ??= new AudioContext();
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

// À appeler dans un clic : débloque le son pour la suite
export function debloquerSon() { try { contexte(); } catch {} }

// Apparition : souffle (bruit filtré qui monte) + impact grave + scintillement
export function jouerApparition(hauteur = 1) {
  try {
    const c = contexte(), t = c.currentTime;
    const bruit = c.createBuffer(1, c.sampleRate * 0.4, c.sampleRate);
    const d = bruit.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource(); src.buffer = bruit;
    const bp = c.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 2;
    bp.frequency.setValueAtTime(400, t); bp.frequency.exponentialRampToValueAtTime(5000, t + 0.25);
    const gs = c.createGain(); enveloppe(gs, t, 0.25, 0.3);
    src.connect(bp).connect(gs).connect(c.destination); src.start(t);

    const gi = c.createGain(); enveloppe(gi, t + 0.22, 0.6, 0.35); gi.connect(c.destination);
    const o = osc(c, "sine", 150, gi, t + 0.22, 0.35);
    o.frequency.exponentialRampToValueAtTime(45, t + 0.5);

    [1, 1.5, 2].forEach((r, i) => {
      const g = c.createGain(); enveloppe(g, t + 0.25 + i * 0.04, 0.06, 0.4); g.connect(c.destination);
      osc(c, "triangle", 1046.5 * r * hauteur, g, t + 0.25 + i * 0.04, 0.4);
    });
  } catch {}
}

export function jouerSonDisco() {
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") ctx.resume();
    const maitre = ctx.createGain();
    maitre.gain.value = 0.6;
    maitre.connect(ctx.destination);
    hasard(INSTRUMENTS)(ctx, maitre, ctx.currentTime);
  } catch {
    /* navigateur sans Web Audio : on ignore */
  }
}
