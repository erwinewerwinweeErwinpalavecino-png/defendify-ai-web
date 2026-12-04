"use client";

import { ArrowUpRight, CheckCircle2, LockKeyhole, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { countries, maxEmailLength, maxTextLength, services, validEmail, type Service } from "@/lib/contact";

export default function ContactModal({ service, onClose }: { service: Service; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const formTitle = useRef<HTMLHeadingElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const request = useRef<AbortController | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    formTitle.current?.focus({ preventScroll: true });
    return () => {
      request.current?.abort();
      element.close();
      document.body.style.overflow = overflow;
      opener.current?.focus({ preventScroll: true });
    };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (request.current) return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (typeof data.email !== "string" || !validEmail(data.email.trim())) {
      setStatus("error");
      setError("Introduzca un correo corporativo válido.");
      return;
    }
    const controller = new AbortController();
    request.current = controller;
    setStatus("loading");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: controller.signal,
      });
      const result = await response.json();
      if (response.ok && result.ok === true) {
        formTitle.current?.focus();
        setStatus("success");
      } else {
        setError(result.error || "No pudimos enviar su solicitud.");
        setStatus("error");
      }
    } catch {
      if (controller.signal.aborted) return;
      setError("No pudimos conectar con el servidor. Vuelva a intentarlo.");
      setStatus("error");
    } finally {
      request.current = null;
    }
  }

  return (
    <dialog
      ref={dialog}
      className="contact-dialog"
      aria-labelledby="contact-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const elements = event.currentTarget.querySelectorAll<HTMLElement>("button:not(:disabled), input:not([tabindex='-1']), select");
        const first = elements[0];
        const last = elements[elements.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === formTitle.current)) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
    >
      <div className="contact-panel">
        <button className="icon-button close-dialog" type="button" aria-label="Cerrar formulario" onClick={onClose}><X size={21} /></button>
        <p className="eyebrow"><LockKeyhole size={13} /> CONSULTA CONFIDENCIAL</p>
        <h2 id="contact-title" ref={formTitle} tabIndex={-1} className="metal">{status === "success" ? "Solicitud enviada" : "Hablemos de su seguridad."}</h2>
        {status === "success" ? (
          <p className="contact-status success" role="status"><CheckCircle2 /> Nuestro equipo se pondrá en contacto con usted.</p>
        ) : (
          <form onSubmit={submit} aria-busy={status === "loading"}>
            <div className="contact-fields">
              <label>Nombre completo<input name="name" autoComplete="name" required maxLength={maxTextLength} /></label>
              <label>Cargo<input name="role" autoComplete="organization-title" required maxLength={maxTextLength} /></label>
              <label>Empresa<input name="company" autoComplete="organization" required maxLength={maxTextLength} /></label>
              <label>Correo corporativo<input name="email" type="email" autoComplete="email" required maxLength={maxEmailLength} /></label>
              <label>País<select name="country" autoComplete="country-name" required defaultValue="">
                <option value="" disabled>Seleccione un país</option>
                {countries.map((country) => <option key={country}>{country}</option>)}
              </select></label>
              <label>Servicio de interés<select name="service" required defaultValue={service}>
                {services.map((item) => <option key={item}>{item}</option>)}
              </select></label>
            </div>
            <div hidden><label>Sitio web<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
            <p className="privacy">Utilizaremos sus datos de contacto para gestionar esta solicitud.</p>
            {status === "error" && <p className="contact-status error" role="alert">{error}</p>}
            <button className="button primary" type="submit" disabled={status === "loading"}>
              {status === "loading" ? "Enviando solicitud…" : "Request Confidential Consultation"} <ArrowUpRight size={16} />
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
