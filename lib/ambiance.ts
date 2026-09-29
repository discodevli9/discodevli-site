// Sons de l'entrée du Studio 17 (fichiers dans /public/sons, volumes déjà normalisés)
// Dehors : bruit de rue new-yorkaise + foule qui patiente + basse du club étouffée.
// Au clic : la foule applaudit, jingle "Nobody Does It Better", puis la playlist prend le relais.
const VOLUMES = { rue: 0.45, avant: 0.55, apres: 0.9, jingle: 0.85 };

let sons: Record<keyof typeof VOLUMES, HTMLAudioElement> | null = null;
let ctx: AudioContext | null = null;
let basse: GainNode | null = null;
let dehorsLance = false;

function charger() {
  if (sons) return sons;
  const creer = (nom: string, boucle: boolean) => {
    const a = new Audio(`/sons/${nom}.mp3`);
    a.loop = boucle; a.preload = "auto";
    return a;
  };
  sons = { rue: creer("rue", true), avant: creer("public-avant", true), apres: creer("public-apres", false), jingle: creer("jingle", false) };
  return sons;
}

function fondu(a: HTMLAudioElement, vers: number, ms: number, fin?: () => void) {
  const depart = a.volume, t0 = performance.now();
  const pas = () => {
    const k = Math.min(1, (performance.now() - t0) / ms);
    a.volume = depart + (vers - depart) * k;
    if (k < 1) requestAnimationFrame(pas); else fin?.();
  };
  pas();
}

// Musique du club entendue à travers les murs : kick + basse très filtrés
function basseEtouffee() {
  try {
    ctx ??= new AudioContext();
    ctx.resume();
    const c = ctx;
    basse = c.createGain(); basse.gain.value = 0.22; basse.connect(c.destination);
    const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 180; lp.connect(basse);
    const notes = [55, 55, 65.4, 49];
    let n = 0;
    const pas = () => {
      if (!basse) return;
      const t = c.currentTime + 0.05;
      const k = c.createOscillator(), gk = c.createGain();
      k.frequency.setValueAtTime(110, t); k.frequency.exponentialRampToValueAtTime(40, t + 0.15);
      gk.gain.setValueAtTime(0.9, t); gk.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
      k.connect(gk).connect(lp); k.start(t); k.stop(t + 0.3);
      const b = c.createOscillator(), gb = c.createGain();
      b.type = "sawtooth"; b.frequency.value = notes[Math.floor(n / 4) % 4];
      gb.gain.setValueAtTime(0.0001, t + 0.25); gb.gain.exponentialRampToValueAtTime(0.2, t + 0.27); gb.gain.exponentialRampToValueAtTime(0.001, t + 0.48);
      b.connect(gb).connect(lp); b.start(t + 0.25); b.stop(t + 0.5);
      n++;
      setTimeout(pas, 500);
    };
    pas();
  } catch {}
}

// Lance l'ambiance de la rue. Renvoie false si le navigateur exige d'abord un clic.
export async function ambianceDehors(): Promise<boolean> {
  if (dehorsLance) return true;
  const s = charger();
  s.rue.volume = 0; s.avant.volume = 0;
  try {
    await Promise.all([s.rue.play(), s.avant.play()]);
  } catch {
    return false; // son bloqué tant qu'on n'a pas interagi
  }
  dehorsLance = true;
  fondu(s.rue, VOLUMES.rue, 1500);
  fondu(s.avant, VOLUMES.avant, 1500);
  basseEtouffee();
  return true;
}

// Clic sur la porte : applaudissements + jingle ; `apresJingle` est appelé à la fin du jingle
export function entrerDansLeClub(apresJingle: () => void) {
  const s = charger();
  ambianceDehors();
  s.apres.volume = VOLUMES.apres; s.apres.currentTime = 0; s.apres.play().catch(() => {});
  s.jingle.volume = VOLUMES.jingle; s.jingle.currentTime = 0;
  let fini = false;
  const suite = () => { if (!fini) { fini = true; apresJingle(); } };
  s.jingle.onended = suite;
  s.jingle.play().catch(suite);
  // la rue et la foule s'éloignent pendant qu'on entre
  fondu(s.avant, 0, 1800, () => s.avant.pause());
  setTimeout(() => fondu(s.rue, 0, 2500, () => s.rue.pause()), 800);
  if (basse && ctx) { basse.gain.setTargetAtTime(0, ctx.currentTime, 0.4); setTimeout(() => { basse = null; }, 2000); }
}
