"use client";

import Image from "next/image";
import {
  ArrowRight, ArrowUpRight, ClipboardCheck, Crosshair, Fingerprint, Globe2,
  Menu, Radar, ScanLine, ShieldCheck, UsersRound, X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { services, type Service } from "@/lib/contact";
import ContactModal from "@/components/ui/ContactModal";
import Orb from "@/components/ui/Orb";
import Telemetry from "@/components/telemetry";

const links = [
  ["Solutions", "#solutions"],
  ["vCISO", "#vciso"],
  ["LatAm Coverage", "#latam"],
  ["Metodología", "#framework"],
];
const offerings = [
  { title: services[0], sub: "Radiografía Express", icon: ScanLine, price: "Desde USD $650", cta: "Request Audit", body: "Identifique vulnerabilidades, activos expuestos y riesgos críticos de su organización mediante un diagnóstico ejecutivo priorizado." },
  { title: services[1], sub: "Essential & Corporate", icon: ShieldCheck, price: "Desde USD $1.500 / mes", cta: "Request vCISO", body: "Acceda a liderazgo estratégico en ciberseguridad, gestión de riesgos, gobernanza y acompañamiento ejecutivo, sin asumir el costo de contratar un CISO a tiempo completo." },
  { title: services[2], icon: Crosshair, price: "Desde USD $2.500", cta: "Request Assessment", body: "Identifique debilidades antes de que sean explotadas mediante evaluaciones ofensivas autorizadas y Penetration Testing as a Service." },
  { title: "Fast-Track Compliance (GRC)", icon: ClipboardCheck, price: "A medida", cta: "Request Proposal", body: "Acelere su estrategia de gobernanza, gestión de riesgos y cumplimiento normativo mediante frameworks internacionales y automatización inteligente." },
  { title: services[4], icon: UsersRound, price: "Desde USD $350 / mes", cta: "Protect Your Team", body: "Fortalezca el factor humano de su organización mediante capacitación, concientización y simulaciones de ingeniería social autorizadas." },
];
const markets = [
  { code: "CL", name: "Chile", title: "Regulatory & Enterprise Security", items: ["Ley Marco de Ciberseguridad", "Ley de Protección de Datos Personales", "Gestión de riesgos tecnológicos", "Corporate Security & Compliance"] },
  { code: "PY", name: "Paraguay", title: "Cyber Resilience & Business Protection", items: ["Prevención de ransomware", "Mitigación de fraude digital", "Protección de activos críticos", "vCISO On-Demand"] },
  { code: "RD", name: "República Dominicana", title: "International Security Standards", items: ["PCI-DSS", "Cloud Security", "Seguridad para organizaciones financieras", "Estándares internacionales"] },
];
const stages = [
  { title: "Discover", icon: Radar, detail: "Identificación de activos, exposición digital, vulnerabilidades y contexto de negocio." },
  { title: "Prioritize", icon: Fingerprint, detail: "Clasificación de riesgos, impacto financiero y construcción de un roadmap ejecutivo de remediación." },
  { title: "Defend & Scale", icon: ShieldCheck, detail: "Implementación, gobernanza, monitoreo según el servicio contratado y evolución continua de la estrategia de ciberseguridad." },
];
const metrics = [
  ["5 Días", "Objetivo de entrega para el diagnóstico express, sujeto al alcance contratado."],
  ["-60% Costo", "Objetivo de eficiencia frente a una estructura interna tradicional, sujeto al alcance contratado."],
  ["3 Mercados", "CL · PY · RD"],
  ["100% Board-Ready", "Entregables orientados a la toma de decisiones ejecutivas."],
];

function Brand() {
  return <a className="brand" href="#inicio"><Image src="/defendify.svg" alt="" width={36} height={36} /> Defendify <span>AI</span></a>;
}

export default function Landing() {
  const [service, setService] = useState<Service | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 16);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div className="defendify" id="inicio">
      <a href="#main" className="skip-link">Saltar al contenido</a>
      <header className={`site-header${scrolled ? " scrolled" : ""}`}>
        <div className="shell nav-shell">
          <Brand />
          <button type="button" className="icon-button menu-toggle" aria-label={menuOpen ? "Cerrar navegación" : "Abrir navegación"} aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav id="main-nav" className={menuOpen ? "nav-open" : ""} aria-label="Navegación principal" onKeyDown={(event) => {
            if (event.key === "Escape" && menuOpen) {
              setMenuOpen(false);
              document.querySelector<HTMLButtonElement>(".menu-toggle")?.focus();
            }
          }}>
            {links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
            <button type="button" className="button nav-cta" onClick={() => setService(services[0])}>Request Attack Surface Audit <ArrowUpRight size={15} /></button>
          </nav>
        </div>
      </header>
      <main id="main">
        <section className="hero relative isolate overflow-hidden" aria-labelledby="hero-title">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-orb absolute z-0 pointer-events-none" aria-hidden="true">
            <Orb colors={["#3879ff", "#3ae4ff", "#6032ce"]} backgroundColor="#0b1120" size={0.86} speed={0.32} opacity={0.86} glow={1.25} />
          </div>
          <div className="shell hero-layout relative z-10">
            <div className="hero-copy">
              <p className="eyebrow"><span className="signal" /> AI-DRIVEN CYBERSECURITY ADVISORY · CHILE · PARAGUAY · REPÚBLICA DOMINICANA</p>
              <h1 id="hero-title" className="metal">Ciberseguridad de nivel Enterprise. <span>Velocidad de IA.</span> Criterio de un vCISO Senior.</h1>
              <p className="hero-description">Proteja su organización, reduzca su exposición digital y transforme la ciberseguridad en una ventaja competitiva. Inteligencia artificial y liderazgo estratégico en seguridad, sin la estructura de costos de un departamento corporativo tradicional.</p>
              <div className="hero-actions">
                <button type="button" className="button primary" onClick={() => setService(services[0])}>Request Attack Surface Audit <ArrowUpRight size={16} /></button>
                <button type="button" className="button secondary" onClick={() => setService(services[1])}>Explore vCISO Services <ArrowRight size={16} /></button>
              </div>
            </div>
            <Telemetry />
          </div>
        </section>

        <section className="section coverage" id="latam" aria-labelledby="latam-title">
          <div className="shell">
            <p className="eyebrow"><Globe2 size={15} /> REGIONAL EXPERTISE. GLOBAL STANDARDS.</p>
            <h2 className="metal" id="latam-title">Tres mercados. Una estrategia de defensa.</h2>
            <p className="section-description">Conocimiento regional, estándares internacionales y soluciones adaptadas a los desafíos regulatorios y operacionales de cada mercado.</p>
            <div className="market-grid">
              {markets.map(({ code, name, title, items }) => (
                <article className="market surface" key={code}>
                  <div className="market-label"><span>{name}</span><span className="market-code">{code}</span></div>
                  <h3>{title}</h3>
                  <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section solutions" id="solutions" aria-labelledby="solutions-title">
          <div className="shell">
            <p className="eyebrow"><span className="signal" /> ENTERPRISE SECURITY SOLUTIONS</p>
            <h2 className="metal" id="solutions-title">La capacidad de un equipo Enterprise. La agilidad de la inteligencia artificial.</h2>
            <div className="bento">
              {offerings.map(({ title, sub, icon: Icon, price, cta, body }, index) => (
                <article id={index === 1 ? "vciso" : undefined} className={`offering surface offer-${index + 1}`} key={title}>
                  <div className="offer-head"><span className="service-icon"><Icon size={22} /></span>{index === 1 && <span className="popular">MOST POPULAR</span>}</div>
                  <h3>{title}</h3>
                  {sub && <p className="offer-sub">{sub}</p>}
                  <p className="offer-body">{body}</p>
                  <div className="offer-bottom">
                    <strong>{price}</strong>
                    <button type="button" className="service-cta" onClick={() => setService(services[index])}>{cta} <ArrowUpRight size={16} /></button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section framework" id="framework" aria-labelledby="framework-title">
          <div className="shell">
            <p className="eyebrow"><span className="signal" /> THE DEFENDIFY FRAMEWORK</p>
            <h2 className="metal" id="framework-title">De la exposición digital a la resiliencia operacional.</h2>
            <ol className="stages">
              {stages.map(({ title, detail, icon: Icon }, index) => (
                <li key={title}><span className="stage-icon"><Icon size={21} /></span><p className="stage-number">SPRINT 0{index + 1}</p><h3>{title}</h3><p>{detail}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="metric-strip" aria-label="Objetivos y cobertura">
          <dl className="shell metrics">
            {metrics.map(([value, detail]) => <div key={value}><dt className="metal">{value}</dt><dd>{detail}</dd></div>)}
          </dl>
        </section>

        <section className="section final-section" aria-labelledby="final-title">
          <div className="shell">
            <div className="final-cta">
              <span className="service-icon"><ShieldCheck size={25} /></span>
              <h2 className="metal" id="final-title">El próximo incidente no debería definir el futuro de su organización.</h2>
              <p>Conozca su exposición digital y transforme sus riesgos en una estrategia de defensa concreta.</p>
              <strong>Bonificamos el 100% del valor de su diagnóstico inicial al contratar vCISO as a Service.</strong>
              <button type="button" className="button primary" onClick={() => setService(services[0])}>Request Attack Surface Audit <ArrowUpRight size={16} /></button>
              <small>Confidential · Executive-Level · AI-Driven</small>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="shell">
          <div className="footer-main">
            <div><Brand /><p>AI-Driven Cybersecurity Advisory.</p></div>
            <nav aria-label="Secciones principales">{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
            <div><p>Chile · Paraguay · República Dominicana.</p><a href="mailto:contacto@defendifyai.com">contacto@defendifyai.com</a></div>
          </div>
          <p className="copyright">© {new Date().getUTCFullYear()} Defendify AI.</p>
        </div>
      </footer>
      {service && <ContactModal service={service} onClose={() => setService(null)} />}
    </div>
  );
}
