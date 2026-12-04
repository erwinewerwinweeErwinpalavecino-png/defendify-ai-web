export const title = "Defendify AI | Ciberseguridad Enterprise & vCISO en Latinoamérica";
export const description = "Consultoría estratégica en ciberseguridad, Attack Surface Audit, vCISO as a Service, Pentesting y Compliance para empresas en Chile, Paraguay y República Dominicana.";

export function productionOrigin() {
  if (process.env.VERCEL_ENV !== "production" || !process.env.SITE_URL) return;
  try {
    const url = new URL(process.env.SITE_URL);
    if (url.protocol === "https:" && !url.username && !url.password) return url.origin;
  } catch {
    // A canonical URL requires a configured production origin.
  }
}
