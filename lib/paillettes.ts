// Explosion de paillettes (canvas plein écran, se retire tout seul)
const COULEURS = ["#ffffff", "#f5d97a", "#d4af37", "#c9ccd3", "#ff2a1f", "#e10600"];

export function lancerPaillettes(x = window.innerWidth / 2, y = window.innerHeight / 2, nombre = 260) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = document.createElement("canvas");
  const dpr = Math.min(window.devicePixelRatio, 2);
  c.width = innerWidth * dpr; c.height = innerHeight * dpr;
  c.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:300";
  document.body.appendChild(c);
  const ctx = c.getContext("2d")!;
  ctx.scale(dpr, dpr);

  const parts = Array.from({ length: nombre }, () => {
    const a = Math.random() * Math.PI * 2, v = 4 + Math.random() * 14;
    return {
      x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 3,
      t: 3 + Math.random() * 5, r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.4,
      c: COULEURS[Math.floor(Math.random() * COULEURS.length)], etoile: Math.random() < 0.25, vie: 1,
    };
  });

  const image = () => {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    let vivantes = 0;
    for (const p of parts) {
      if (p.vie <= 0) continue;
      vivantes++;
      p.vx *= 0.97; p.vy = p.vy * 0.97 + 0.25; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.vie -= 0.008;
      ctx.save();
      ctx.globalAlpha = Math.max(p.vie, 0);
      ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.fillStyle = p.c;
      if (p.etoile) {
        ctx.shadowColor = p.c; ctx.shadowBlur = 8;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) { const rr = i % 2 ? p.t * 0.35 : p.t * 1.2; ctx.lineTo(Math.cos(i * Math.PI / 4) * rr, Math.sin(i * Math.PI / 4) * rr); }
        ctx.fill();
      } else {
        // paillette plate qui "tourne" (scintille)
        ctx.fillRect(-p.t / 2, (-p.t / 2) * Math.abs(Math.cos(p.r * 3)), p.t, p.t * Math.abs(Math.cos(p.r * 3)));
      }
      ctx.restore();
    }
    if (vivantes) requestAnimationFrame(image); else c.remove();
  };
  requestAnimationFrame(image);
}
