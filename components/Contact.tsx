"use client";
import { useState } from "react";
import data from "@/content/contact.json";
import reseaux from "@/content/reseaux.json";

// Contact volontairement simple : formulaire + liens réseaux
export default function Contact() {
  const [etat, setEtat] = useState<"" | "envoi" | "ok" | "erreur">("");

  const envoyer = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setEtat("envoi");
    const r = await fetch("/api/contact", { method: "POST", body: new FormData(form) }).catch(() => null);
    setEtat(r?.ok ? "ok" : "erreur");
    if (r?.ok) form.reset();
  };

  const champ = "w-full rounded-lg border border-white/15 bg-noir-2 px-4 py-3 text-white outline-none focus:border-or";
  return (
    <div className="max-w-2xl">
      <p className="text-lg text-argent">{data.texte}</p>
      <form onSubmit={envoyer} className="mt-8 space-y-4">
        <input name="nom" required placeholder="Nom" className={champ} />
        <input name="email" type="email" required placeholder="Email" className={champ} />
        <textarea name="message" required rows={6} placeholder="Message" className={champ} />
        {/* champ caché anti-robots */}
        <input name="site" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        <button disabled={etat === "envoi"} className="rounded-full bg-rouge px-7 py-3 font-semibold uppercase tracking-wider text-white disabled:opacity-60">
          {etat === "envoi" ? "Envoi…" : "Envoyer"}
        </button>
        {etat === "ok" && <p className="text-or">Merci, ton message est bien parti !</p>}
        {etat === "erreur" && (
          <p className="text-rouge-vif">
            Oups, l&apos;envoi n&apos;a pas marché.
            {data.email && <> Écris-moi directement : <a className="underline" href={`mailto:${data.email}`}>{data.email}</a></>}
          </p>
        )}
      </form>
      <ul className="mt-10 flex flex-wrap gap-5 text-sm uppercase tracking-widest">
        {reseaux.plateformes.map((p) => (
          <li key={p.nom}><a href={p.lien} target="_blank" rel="noopener noreferrer" className="text-argent hover:text-or">{p.nom}</a></li>
        ))}
      </ul>
    </div>
  );
}
