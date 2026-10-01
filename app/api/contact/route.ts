import { NextResponse } from "next/server";

// Envoie le message du formulaire par email via Resend (gratuit jusqu'à 3000 mails/mois).
// Réglages dans .env.local : RESEND_API_KEY et CONTACT_EMAIL (l'adresse qui reçoit les messages).
export async function POST(req: Request) {
  const f = await req.formData();
  if (f.get("site")) return NextResponse.json({ ok: true }); // robot anti-spam
  const nom = String(f.get("nom") || "").slice(0, 200);
  const email = String(f.get("email") || "").slice(0, 200);
  const message = String(f.get("message") || "").slice(0, 5000);
  if (!nom || !email.includes("@") || !message) return NextResponse.json({ ok: false }, { status: 400 });

  const cle = process.env.RESEND_API_KEY, vers = process.env.CONTACT_EMAIL;
  if (!cle || !vers) return NextResponse.json({ ok: false, raison: "non configuré" }, { status: 503 });

  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${cle}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Site Disco Devli <onboarding@resend.dev>",
      to: vers,
      reply_to: email,
      subject: `Nouveau message de ${nom}`,
      text: `${nom} <${email}>\n\n${message}`,
    }),
  });
  return NextResponse.json({ ok: r.ok }, { status: r.ok ? 200 : 502 });
}
