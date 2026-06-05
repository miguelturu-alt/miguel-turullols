import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

function sanitizeText(input: unknown, maxLength: number): string {
  if (typeof input !== "string") return "";
  return input
    .trim()
    .slice(0, maxLength)
    .replace(/[<>&"'`]/g, (c) => {
      const escapes: Record<string, string> = {
        "<": "&lt;",
        ">": "&gt;",
        "&": "&amp;",
        '"': "&quot;",
        "'": "&#x27;",
        "`": "&#x60;",
      };
      return escapes[c] ?? c;
    });
}

function isValidEmail(email: string): boolean {
  return /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/.test(email);
}

async function verifyHcaptcha(token: string): Promise<boolean> {
  const secret = process.env.HCAPTCHA_SECRET_KEY;
  if (!secret) return false;
  const res = await fetch("https://api.hcaptcha.com/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ secret, response: token }),
  });
  const data = (await res.json()) as { success: boolean };
  return data.success === true;
}

export async function POST(req: NextRequest) {
  try {
    const body: unknown = await req.json();
    if (typeof body !== "object" || body === null) {
      return NextResponse.json({ error: "Petición inválida." }, { status: 400 });
    }

    const { name, email, message, captchaToken } = body as Record<string, unknown>;

    const cleanName = sanitizeText(name, 100);
    const cleanEmail = sanitizeText(email, 200);
    const cleanMessage = sanitizeText(message, 2000);
    const token = typeof captchaToken === "string" ? captchaToken : "";

    if (!cleanName || !cleanEmail || !cleanMessage || !token) {
      return NextResponse.json({ error: "Faltan campos obligatorios." }, { status: 400 });
    }
    if (!isValidEmail(cleanEmail)) {
      return NextResponse.json({ error: "El email no tiene un formato válido." }, { status: 400 });
    }

    const captchaOk = await verifyHcaptcha(token);
    if (!captchaOk) {
      return NextResponse.json(
        { error: "La verificación captcha ha fallado. Inténtalo de nuevo." },
        { status: 400 }
      );
    }

    const to = process.env.CONTACT_EMAIL;
    if (!to) {
      console.error("CONTACT_EMAIL env var not configured");
      return NextResponse.json({ error: "Error de configuración del servidor." }, { status: 500 });
    }

    await resend.emails.send({
      from: "Formulario web <noreply@miguelturullols.com>",
      to,
      replyTo: cleanEmail,
      subject: `Nuevo mensaje de contacto — ${cleanName}`,
      text: [
        "Has recibido un nuevo mensaje desde el formulario de contacto:",
        "",
        `Nombre:  ${cleanName}`,
        `Email:   ${cleanEmail}`,
        "",
        "Mensaje:",
        cleanMessage,
      ].join("\n"),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json({ error: "Error interno del servidor." }, { status: 500 });
  }
}
