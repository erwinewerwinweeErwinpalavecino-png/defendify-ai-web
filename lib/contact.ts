export const countries = ["Chile", "Paraguay", "República Dominicana", "Otro"] as const;

export const services = [
  "Attack Surface Audit",
  "vCISO as a Service",
  "Offensive Security & PTaaS",
  "Fast-Track Compliance",
  "Human Firewall",
] as const;

export type Service = (typeof services)[number];

export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const maxEmailLength = 254;
export const maxTextLength = 120;

export function validEmail(value: string) {
  return value.length <= maxEmailLength && emailPattern.test(value);
}
