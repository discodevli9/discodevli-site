// API officielle YouTube Data v3, côté serveur. Sans clé : null.
import "server-only";

export async function abonnesYoutube(chaineId: string) {
  const cle = process.env.YOUTUBE_API_KEY;
  if (!cle) return null;
  try {
    const r = await fetch(`https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${chaineId}&key=${cle}`, { next: { revalidate: 3600 } });
    if (!r.ok) return null;
    const d = await r.json();
    const n = Number(d.items?.[0]?.statistics?.subscriberCount);
    return Number.isFinite(n) ? n : null;
  } catch { return null; }
}
