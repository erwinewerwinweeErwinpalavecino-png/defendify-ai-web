const countries = new Set(["Chile", "Paraguay", "República Dominicana", "Otro"]);
const services = new Set([
  "Attack Surface Audit",
  "vCISO as a Service",
  "Offensive Security & PTaaS",
  "Fast-Track Compliance",
  "Human Firewall",
]);
const maxBytes = 4096;

function reply(status, data) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

async function readJson(request) {
  const reader = request.body?.getReader();
  if (!reader) return;
  const decoder = new TextDecoder();
  let bytes = 0;
  let body = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) return JSON.parse(body + decoder.decode());
    bytes += value.byteLength;
    if (bytes > maxBytes) {
      await reader.cancel();
      return;
    }
    body += decoder.decode(value, { stream: true });
  }
}

const validEmail = (value) => value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get("Origin");
  if (origin && origin !== new URL(request.url).origin) {
    return reply(403, { error: "Solicitud no permitida." });
  }
  if (request.headers.get("Content-Type")?.split(";")[0].trim() !== "application/json") {
    return reply(415, { error: "Formato de solicitud no válido." });
  }

  const data = await readJson(request).catch(() => undefined);
  if (!data || data.website !== "") return reply(400, { error: "Solicitud no válida." });

  const field = (key) => typeof data[key] === "string" ? data[key].trim() : "";
  const name = field("name");
  const role = field("role");
  const company = field("company");
  const email = field("email");
  const country = field("country");
  const service = field("service");
  if (
    [name, role, company].some((value) => !value || value.length > 120 || /[\r\n]/.test(value)) ||
    !validEmail(email) || !countries.has(country) || !services.has(service)
  ) {
    return reply(400, { error: "Revise los campos obligatorios y el correo corporativo." });
  }

  const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL } = env;
  if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL || !validEmail(CONTACT_TO_EMAIL)) {
    return reply(503, { error: "El envío aún no está habilitado. Puede escribir a contacto@defendifyai.com." });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: [CONTACT_TO_EMAIL],
        reply_to: email,
        subject: `Defendify AI · ${service}`,
        text: [
          `Nombre: ${name}`, `Cargo: ${role}`, `Empresa: ${company}`,
          `Correo: ${email}`, `País: ${country}`, `Servicio: ${service}`,
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (response.ok && (await response.json()).id) return reply(200, { ok: true });
  } catch {
    // Keep provider errors and personal data out of the client response.
  }
  return reply(502, { error: "No pudimos enviar su solicitud. Escriba a contacto@defendifyai.com." });
}

export function onRequest() {
  return new Response(null, { status: 405, headers: { Allow: "POST", "Cache-Control": "no-store" } });
}
