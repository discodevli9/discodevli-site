const ICONES: Record<string, React.ReactNode> = {
  twitch: <path d="M4 2 2.5 6v14h5v3h3l3-3h4l5-5V2zm16 12-3 3h-5l-3 3v-3H5V4h15zM15 7h2v5h-2zm-5 0h2v5h-2z" />,
  youtube: <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9l5.8 3.1z" />,
  tiktok: <path d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.1-2.8V9.1a6.3 6.3 0 1 0 5.5 6.3V8.7a8 8 0 0 0 4.9 1.6V6.9a4.8 4.8 0 0 1-4.9-4.9z" />,
  instagram: <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 3.8c2.7 0 3 0 4 .1 2.7.1 4 1.4 4.1 4.1.1 1 .1 1.3.1 4s0 3-.1 4c-.1 2.7-1.4 4-4.1 4.1-1 .1-1.3.1-4 .1s-3 0-4-.1c-2.7-.1-4-1.4-4.1-4.1-.1-1-.1-1.3-.1-4s0-3 .1-4C4 5.3 5.3 4 8 3.9c1 0 1.3-.1 4-.1zM12 2C9.3 2 8.9 2 7.9 2 4.2 2.2 2.2 4.2 2 7.9 2 8.9 2 9.3 2 12s0 3.1.1 4.1c.2 3.7 2.2 5.7 5.9 5.9 1 .1 1.4.1 4.1.1s3.1 0 4.1-.1c3.7-.2 5.7-2.2 5.9-5.9.1-1 .1-1.4.1-4.1s0-3.1-.1-4.1c-.2-3.7-2.2-5.7-5.9-5.9C15.1 2 14.7 2 12 2z" />,
  x: <path d="M17.8 3h3.1l-6.8 7.7 8 10.3h-6.2l-4.9-6.3L5.4 21H2.3l7.2-8.3L1.8 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z" />,
};

function formater(n: number) {
  return n >= 1000 ? `${(n / 1000).toLocaleString("fr-FR", { maximumFractionDigits: 1 })} k` : n.toLocaleString("fr-FR");
}

export default function CarteReseau({ nom, icone, lien, abonnes, mention }: { nom: string; icone: string; lien: string; abonnes: number | null; mention: string }) {
  return (
    <a href={lien} target="_blank" rel="noopener noreferrer"
      className="carte-reseau group relative flex flex-col items-center overflow-hidden rounded-2xl border border-white/8 bg-gradient-to-b from-[#17171d] to-[#0b0b0f] p-7 text-center transition duration-300 hover:-translate-y-2 hover:border-rouge/70 hover:shadow-[0_20px_40px_rgba(0,0,0,.6),0_0_30px_rgba(225,6,0,.3)]">
      <svg viewBox="0 0 24 24" className="h-12 w-12 fill-argent transition duration-300 group-hover:scale-110 group-hover:fill-or" aria-hidden>{ICONES[icone]}</svg>
      <h3 className="titre-disco mt-4 text-3xl uppercase">{nom}</h3>
      <p className="mt-2 text-3xl font-semibold text-white">{abonnes != null ? formater(abonnes) : "—"}</p>
      <p className="text-xs uppercase tracking-[0.25em] text-argent/70">abonnés</p>
      {mention && <p className="mt-3 text-[11px] text-argent/50">{mention}</p>}
      <span className="mt-5 text-xs uppercase tracking-[0.3em] text-rouge-vif transition-transform group-hover:translate-x-1">Suivre →</span>
    </a>
  );
}
