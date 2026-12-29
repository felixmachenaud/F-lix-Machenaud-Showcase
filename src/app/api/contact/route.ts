import { NextResponse } from "next/server";
import { Resend } from "resend";
import { CONTACT_EMAIL } from "@/lib/site";

const MAX_NAME = 200;
const MAX_MESSAGE = 10_000;
const MAX_EMAIL = 254;
/** Corps JSON maximum accepté (nom + e-mail + message + marge). */
const MAX_BODY_BYTES = 32_000;

/** Envois acceptés par adresse IP sur la fenêtre. */
const MAX_SENDS = 5;
const WINDOW_MS = 10 * 60_000;
// shortcut: compteur en mémoire, propre à chaque instance serveur ; passer au pare-feu Vercel en cas d’abus réel.
const sends = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (sends.size > 1000) sends.clear();
  const recent = (sends.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_SENDS) return true;
  sends.set(ip, [...recent, now]);
  return false;
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Message trop long." }, { status: 413 });
  }

  let body: unknown;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Message trop long." }, { status: 413 });
    }
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  if (
    typeof body !== "object" ||
    body === null ||
    !("name" in body) ||
    !("email" in body) ||
    !("message" in body)
  ) {
    return NextResponse.json({ error: "Champs manquants." }, { status: 400 });
  }

  const raw = body as {
    name: unknown;
    email: unknown;
    message: unknown;
    privacyAccepted?: unknown;
    website?: unknown;
  };

  // Piège à robots rempli : on répond « ok » sans rien envoyer.
  if (typeof raw.website === "string" && raw.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  if (raw.privacyAccepted !== true) {
    return NextResponse.json(
      { error: "L’acceptation de la politique de confidentialité est requise." },
      { status: 400 }
    );
  }

  // Retire les caractères de contrôle (retours à la ligne compris) : le nom part dans l’objet du mail.
  const name = String(raw.name ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  const email = String(raw.email ?? "").trim();
  const message = String(raw.message ?? "").trim();

  if (!name || name.length > MAX_NAME) {
    return NextResponse.json({ error: "Nom invalide." }, { status: 400 });
  }
  if (!email || email.length > MAX_EMAIL || !isValidEmail(email)) {
    return NextResponse.json({ error: "Email invalide." }, { status: 400 });
  }
  if (!message || message.length > MAX_MESSAGE) {
    return NextResponse.json({ error: "Message invalide." }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "inconnue";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Trop de messages envoyés. Réessayez dans quelques minutes." },
      { status: 429 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Envoi d’email non configuré. Ajoutez RESEND_API_KEY sur le serveur.",
      },
      { status: 503 }
    );
  }

  const resend = new Resend(apiKey);

  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "WebSite Studio <onboarding@resend.dev>";

  const to = process.env.CONTACT_TO_EMAIL?.trim() || CONTACT_EMAIL;

  const { error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: email,
    subject: `Contact site — ${name}`,
    text: `Nom : ${name}\nEmail : ${email}\n\n${message}`,
  });

  if (error) {
    console.error("[contact]", error);
    return NextResponse.json(
      { error: "L’envoi a échoué. Réessayez plus tard." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
