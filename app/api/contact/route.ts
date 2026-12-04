import { countries, maxTextLength, services, validEmail } from "@/lib/contact";
import { NextResponse } from "next/server";

const maxBytes = 4096;
const attempts = new Map<string, { count: number; until: number }>();
const windowMs = 60_000;

function fail(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

async function readPayload(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return;
  const decoder = new TextDecoder();
  let size = 0;
  let text = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) {
      await reader.cancel();
      return;
    }
    text += decoder.decode(value, { stream: true });
  }
  const data: unknown = JSON.parse(text + decoder.decode());
  if (data && typeof data === "object" && !Array.isArray(data)) {
    return data as Record<string, unknown>;
  }
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host") ?? new URL(request.url).host;
  try {
    if (origin && new URL(origin).host !== host) return fail("Solicitud no permitida.", 403);
  } catch {
    return fail("Solicitud no permitida.", 403);
  }
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return fail("Formato de solicitud no válido.", 415);
  }

  const now = Date.now();
  attempts.forEach((entry, key) => {
    if (entry.until <= now) attempts.delete(key);
  });
  const ip = request.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim() || "local";
  const entry = attempts.get(ip) ?? { count: 0, until: now + windowMs };
  if (entry.count >= 5 || (!attempts.has(ip) && attempts.size >= 2000)) {
    return fail("Demasiados intentos. Vuelva a intentarlo en un minuto.", 429);
  }
  entry.count++;
  attempts.set(ip, entry);

  const data = await readPayload(request).catch(() => undefined);
  if (!data || data.website !== "") return fail("Solicitud no válida.", 400);
  const field = (key: string) => typeof data[key] === "string" ? data[key].trim() : "";
  const name = field("name");
  const role = field("role");
  const company = field("company");
  const email = field("email");
  const country = countries.find((item) => item === field("country"));
  const service = services.find((item) => item === field("service"));
  if ([name, role, company].some((item) => !item || item.length > maxTextLength || /[\r\n]/.test(item)) ||
      !validEmail(email) || !country || !service) {
    return fail("Revise los campos obligatorios y el correo corporativo.", 400);
  }

  const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL || !validEmail(CONTACT_TO_EMAIL)) {
    return fail("El formulario aún no tiene habilitado el envío. Puede escribir a contacto@defendifyai.com.", 503);
  }
  try {
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: [CONTACT_TO_EMAIL],
        reply_to: email,
        subject: `Defendify AI · ${service}`,
        text: [`Nombre: ${name}`, `Cargo: ${role}`, `Empresa: ${company}`, `Correo: ${email}`, `País: ${country}`, `Servicio: ${service}`].join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (result.ok) {
      const receipt: { id?: string } = await result.json();
      if (receipt.id) return NextResponse.json({ ok: true });
    }
  } catch {
    // Provider details and contact data stay out of the public response.
  }
  return fail("No pudimos enviar su solicitud. Intente nuevamente o escriba a contacto@defendifyai.com.", 502);
}
