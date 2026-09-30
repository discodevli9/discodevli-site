// API officielle Twitch (Helix), appelée uniquement côté serveur. Sans clés : tout renvoie null, le site fonctionne quand même.
import "server-only";

let jeton: { valeur: string; expire: number } | null = null;

async function jetonApp() {
  const id = process.env.TWITCH_CLIENT_ID, secret = process.env.TWITCH_CLIENT_SECRET;
  if (!id || !secret) return null;
  if (jeton && jeton.expire > Date.now()) return jeton.valeur;
  const r = await fetch("https://id.twitch.tv/oauth2/token", {
    method: "POST",
    body: new URLSearchParams({ client_id: id, client_secret: secret, grant_type: "client_credentials" }),
    cache: "no-store",
  });
  if (!r.ok) return null;
  const d = await r.json();
  jeton = { valeur: d.access_token, expire: Date.now() + (d.expires_in - 300) * 1000 };
  return jeton.valeur;
}

async function helix<T>(chemin: string, cacheSecondes: number): Promise<T | null> {
  try {
    const t = await jetonApp();
    if (!t) return null;
    const r = await fetch(`https://api.twitch.tv/helix/${chemin}`, {
      headers: { "Client-Id": process.env.TWITCH_CLIENT_ID!, Authorization: `Bearer ${t}` },
      next: { revalidate: cacheSecondes },
    });
    return r.ok ? await r.json() : null;
  } catch { return null; }
}

async function utilisateur(login: string) {
  const d = await helix<{ data: { id: string }[] }>(`users?login=${login}`, 86400);
  return d?.data[0]?.id ?? null;
}

// Est-ce que je suis en live ? (cache ~60 s)
export async function statutLive(login: string) {
  const d = await helix<{ data: { title: string; game_name: string; viewer_count: number }[] }>(`streams?user_login=${login}`, 60);
  if (!d) return null;
  const s = d.data[0];
  return s ? { enLive: true, titre: s.title, jeu: s.game_name, spectateurs: s.viewer_count } : { enLive: false };
}

export async function abonnesTwitch(login: string) {
  const id = await utilisateur(login);
  if (!id) return null;
  const d = await helix<{ total: number }>(`channels/followers?broadcaster_id=${id}&first=1`, 3600);
  return d?.total ?? null;
}

// Dernière rediffusion, sinon quelques clips
export async function derniereVideo(login: string) {
  const id = await utilisateur(login);
  if (!id) return null;
  const v = await helix<{ data: { id: string; title: string }[] }>(`videos?user_id=${id}&type=archive&first=1`, 3600);
  if (v?.data[0]) return { type: "video" as const, id: v.data[0].id, titre: v.data[0].title };
  const c = await helix<{ data: { id: string; title: string }[] }>(`clips?broadcaster_id=${id}&first=1`, 3600);
  if (c?.data[0]) return { type: "clip" as const, id: c.data[0].id, titre: c.data[0].title };
  return null;
}
