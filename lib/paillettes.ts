// Confettis et paillettes (canvas plein écran partagé, se retire tout seul)
const COULEURS = ["#ffffff", "#f5d97a", "#d4af37", "#c9ccd3", "#ff2a1f", "#e10600", "#fff4c2"];

type Part = { x: number; y: number; vx: number; vy: number; t: number; r: number; vr: number; c: string; forme: number; vie: number; usure: number };
let parts: Part[] = [];
let canvas: HTMLCanvasElement | null = null;

const calme = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function boucle() {
  const ctx = canvas!.getContext("2d")!;
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  parts = parts.filter((p) => p.vie > 0 && p.y < innerHeight + 40);
  for (const p of parts) {
    p.vx *= 0.975; p.vy = p.vy * 0.975 + 0.22; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.vie -= p.usure;
    ctx.save();
    ctx.globalAlpha = Math.min(1, p.vie * 1.5);
    ctx.translate(p.x, p.y); ctx.rotate(p.r);
    ctx.fillStyle = p.c;
    if (p.forme === 0) {
      // étoile scintillante
      ctx.shadowColor = p.c; ctx.shadowBlur = 12;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) { const rr = i % 2 ? p.t * 0.3 : p.t * 1.3; ctx.lineTo(Math.cos(i * Math.PI / 4) * rr, Math.sin(i * Math.PI / 4) * rr); }
      ctx.fill();
    } else if (p.forme === 1) {
      // ruban de confetti
      const s = Math.abs(Math.cos(p.r * 2));
      ctx.fillRect(-p.t, -p.t * 0.3 * s, p.t * 2, p.t * 0.6 * s);
    } else {
      // paillette plate qui clignote
      const s = Math.abs(Math.cos(p.r * 3));
      if (s > 0.8) { ctx.shadowColor = "#fff"; ctx.shadowBlur = 10; }
      ctx.fillRect(-p.t / 2, (-p.t / 2) * s, p.t, p.t * s);
    }
    ctx.restore();
  }
  if (parts.length) requestAnimationFrame(boucle);
  else { canvas!.remove(); canvas = null; }
}

// angle en radians (-PI/2 = vers le haut), ecart = dispersion, force = vitesse
export function lancerPaillettes(x: number, y: number, nombre = 200, angle = 0, ecart = Math.PI * 2, force = 14) {
  if (calme()) return;
  if (!canvas) {
    canvas = document.createElement("canvas");
    const dpr = Math.min(devicePixelRatio, 2);
    canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
    canvas.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:300";
    document.body.appendChild(canvas);
    canvas.getContext("2d")!.scale(dpr, dpr);
    requestAnimationFrame(boucle);
  }
  for (let i = 0; i < nombre; i++) {
    const a = angle + (Math.random() - 0.5) * ecart, v = force * (0.35 + Math.random() * 0.8);
    parts.push({
      x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
      t: 3 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
      c: COULEURS[Math.floor(Math.random() * COULEURS.length)], forme: Math.floor(Math.random() * 3),
      vie: 1, usure: 0.004 + Math.random() * 0.005,
    });
  }
}

// Flash lumineux plein écran
function flash(couleur: string, delai: number) {
  setTimeout(() => {
    const f = document.createElement("div");
    f.style.cssText = `position:fixed;inset:0;z-index:299;pointer-events:none;background:radial-gradient(circle,${couleur},transparent 75%);opacity:.85;transition:opacity .35s`;
    document.body.appendChild(f);
    requestAnimationFrame(() => requestAnimationFrame(() => (f.style.opacity = "0")));
    setTimeout(() => f.remove(), 400);
  }, delai);
}

// Le grand spectacle de l'entrée : explosion centrale, canons, pluie et flashs
export function grandeFete(x = innerWidth / 2, y = innerHeight / 2) {
  if (calme()) return;
  const W = innerWidth, H = innerHeight, haut = -Math.PI / 2;
  lancerPaillettes(x, y, 350, 0, Math.PI * 2, 22);
  flash("rgba(255,255,255,.95)", 0);
  flash("rgba(245,217,122,.8)", 180);
  flash("rgba(255,42,31,.6)", 380);
  flash("rgba(255,255,255,.7)", 620);
  // canons dans les coins bas
  [0, 250, 500, 800].forEach((d) => setTimeout(() => {
    lancerPaillettes(0, H, 120, haut + 0.55, 0.6, 30);
    lancerPaillettes(W, H, 120, haut - 0.55, 0.6, 30);
  }, d));
  // bouquets un peu partout
  [150, 350, 550, 750, 950].forEach((d, i) => setTimeout(() => {
    lancerPaillettes(W * (0.15 + 0.175 * i), H * (0.2 + Math.random() * 0.3), 90, 0, Math.PI * 2, 12);
  }, d));
  // pluie depuis le haut
  setTimeout(() => { for (let i = 0; i < 12; i++) lancerPaillettes((W / 12) * (i + 0.5), -10, 20, Math.PI / 2, 0.8, 4); }, 400);
}
