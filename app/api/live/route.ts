import { NextResponse } from "next/server";
import { statutLive } from "@/lib/twitch";
import data from "@/content/reseaux.json";

// Utilisé par le menu pour la pastille rouge "en live" (Twitch est interrogé au maximum toutes les 60 s)
export const revalidate = 60;

export async function GET() {
  const s = await statutLive(data.twitchLogin);
  return NextResponse.json(s ?? { enLive: false, indisponible: true });
}
