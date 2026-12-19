"use client";

import { useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, MessageCircle, TriangleAlert } from "lucide-react";
import { businessTypes, countryCodes, designOptions, siteConfig } from "@/lib/config";
import { whatsappLink } from "@/lib/whatsapp";

type Values = { name: string; business: string; email: string; countryCode: string; whatsapp: string; businessType: string; services: string[]; requirements: string; date: string };
type Errors = Partial<Record<keyof Values, string>>;
type Status = "idle" | "sending" | "sent" | "whatsapp" | "error";

const formEnabled = Boolean(siteConfig.formspreeId);

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (v.business.trim().length < 2) e.business = "Please enter your business name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Please enter a valid email address.";
  const digits = v.whatsapp.replace(/\D/g, "");
  if (v.whatsapp.trim() && (digits.length < 6 || digits.length > 14)) e.whatsapp = "Enter a valid number (digits only, without the country code) or leave it empty.";
  if (!v.businessType) e.businessType = "Please choose your business type.";
  if (v.services.length === 0) e.services = "Select at least one design.";
  return e;
}

function fullPhone(v: Values) {
  const n = v.whatsapp.trim();
  return n ? `${v.countryCode} ${n}` : "";
}

function buildMessage(v: Values) {
  const phone = fullPhone(v);
  return [
    "Hi DoodleKite Studio! I'd like to start a design project.",
    "",
    `Name: ${v.name}`,
    `Business: ${v.business} (${v.businessType || "type not selected"})`,
    `Design needed: ${v.services.length ? v.services.join(", ") : "not selected yet"}`,
    v.requirements.trim() ? `Requirements: ${v.requirements.trim()}` : "",
    v.date ? `Preferred delivery date: ${v.date}` : "",
    v.email.trim() ? `Email: ${v.email.trim()}` : "",
    phone ? `Phone: ${phone}` : "",
  ].filter((line, i) => i === 1 || line !== "").join("\n");
}

const field = "mt-1.5 w-full rounded-xl border border-beige bg-white px-4 py-3 text-base outline-none transition placeholder:text-charcoal/40 focus:border-terracotta focus:ring-4 focus:ring-terracotta/15";
const label = "text-sm font-semibold";

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  function read(): Values {
    const f = new FormData(formRef.current!);
    const s = (k: string) => String(f.get(k) ?? "");
    return { name: s("name"), business: s("business"), email: s("email"), countryCode: s("countryCode"), whatsapp: s("whatsapp"), businessType: s("businessType"), services: f.getAll("services").map(String), requirements: s("requirements"), date: s("date") };
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const v = read();
    const errs = validate(v);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) { (formRef.current!.elements.namedItem(first === "services" ? "services" : first) as HTMLElement | null)?.focus(); return; }

    const msg = buildMessage(v);
    setMessage(msg);

    if (!formEnabled) {
      // No form backend configured: hand the enquiry to WhatsApp instead of pretending it was sent.
      window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
      setStatus("whatsapp");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${siteConfig.formspreeId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: v.name, business: v.business, email: v.email, phone: fullPhone(v) || "Not provided", businessType: v.businessType,
          designsRequired: v.services.join(", "), requirements: v.requirements.trim() || "Not provided", preferredDeliveryDate: v.date || "Not specified",
          _gotcha: new FormData(formRef.current!).get("_gotcha") ?? "",
        }),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      setStatus("sent");
      formRef.current?.reset();
    } catch {
      setStatus("error");
    }
  }

  function whatsappInstead() {
    const v = read();
    window.open(whatsappLink(buildMessage(v)), "_blank", "noopener,noreferrer");
  }

  if (status === "sent" || status === "whatsapp") {
    return (
      <div role="status" className="rounded-3xl border border-beige bg-white p-8 text-center shadow-sm sm:p-10">
        <CheckCircle2 className="mx-auto text-terracotta" size={48} />
        <h2 className="mt-4 text-2xl font-bold">{status === "sent" ? "Request sent. Thank you!" : "Almost done: send it on WhatsApp"}</h2>
        <p className="mx-auto mt-3 max-w-md text-charcoal/75">
          {status === "sent"
            ? "We've received your details and will get back to you with the next steps. You can also message us on WhatsApp to speed things up."
            : "We opened WhatsApp with your details filled in. Press send in WhatsApp to complete your enquiry. If it didn't open, use the button below."}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white"><MessageCircle size={20} /> Message us on WhatsApp</a>
          <button type="button" onClick={() => setStatus("idle")} className="rounded-full border-2 border-beige px-6 py-3 font-semibold transition hover:border-terracotta">Send another request</button>
        </div>
      </div>
    );
  }

  const err = (k: keyof Values) => errors[k] && <p id={`${k}-error`} role="alert" className="mt-1.5 text-sm font-medium text-red-700">{errors[k]}</p>;
  const a11y = (k: keyof Values) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${k}-error` : undefined });

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="rounded-3xl border border-beige bg-white p-6 shadow-sm sm:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <div><label htmlFor="name" className={label}>Your Name</label><input id="name" name="name" autoComplete="name" className={field} {...a11y("name")} />{err("name")}</div>
        <div><label htmlFor="business" className={label}>Business Name</label><input id="business" name="business" autoComplete="organization" className={field} {...a11y("business")} />{err("business")}</div>
        <div><label htmlFor="email" className={label}>Email Address</label><input id="email" name="email" type="email" autoComplete="email" className={field} {...a11y("email")} />{err("email")}</div>
        <div>
          <label htmlFor="whatsapp" className={label}>WhatsApp / Phone Number <span className="font-normal text-charcoal/60">(optional)</span></label>
          <div className="mt-1.5 flex gap-2">
            <select name="countryCode" aria-label="Country code" defaultValue={countryCodes[0].code} className="w-[7.5rem] shrink-0 rounded-xl border border-beige bg-white px-3 py-3 text-base outline-none transition focus:border-terracotta focus:ring-4 focus:ring-terracotta/15">
              {countryCodes.map((c) => <option key={c.label} value={c.code}>{c.label}</option>)}
            </select>
            <input id="whatsapp" name="whatsapp" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="98765 43210" className="w-full min-w-0 rounded-xl border border-beige bg-white px-4 py-3 text-base outline-none transition placeholder:text-charcoal/40 focus:border-terracotta focus:ring-4 focus:ring-terracotta/15" {...a11y("whatsapp")} />
          </div>
          {err("whatsapp")}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="businessType" className={label}>Business Type</label>
        <select id="businessType" name="businessType" defaultValue="" className={field} {...a11y("businessType")}>
          <option value="" disabled>Select your business type</option>
          {businessTypes.map((b) => <option key={b}>{b}</option>)}
        </select>
        {err("businessType")}
      </div>

      <fieldset className="mt-5" aria-describedby={errors.services ? "services-error" : undefined}>
        <legend className={label}>Design Required <span className="font-normal text-charcoal/60">(select all that apply)</span></legend>
        <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
          {designOptions.map((d, i) => (
            <label key={d} className="flex cursor-pointer items-center gap-3 rounded-xl border border-beige px-4 py-3 text-sm transition has-[:checked]:border-terracotta has-[:checked]:bg-peach/60 hover:border-terracotta/60">
              <input type="checkbox" name="services" value={d} id={i === 0 ? "services" : undefined} className="h-4 w-4 accent-terracotta" /> {d}
            </label>
          ))}
        </div>
        {err("services")}
      </fieldset>

      <div className="mt-5">
        <label htmlFor="requirements" className={label}>Describe Your Requirements <span className="font-normal text-charcoal/60">(optional)</span></label>
        <textarea id="requirements" name="requirements" rows={5} placeholder="e.g. Weekend special: 20% off all coffees. Need an Instagram post and a printed poster." className={field} {...a11y("requirements")} />
        {err("requirements")}
      </div>

      <div className="mt-5 sm:max-w-xs">
        <label htmlFor="date" className={label}>Preferred Delivery Date <span className="font-normal text-charcoal/60">(optional)</span></label>
        <input id="date" name="date" type="date" className={field} />
      </div>

      {/* Hidden spam trap: real people never see or fill this in */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      {status === "error" && (
        <div role="alert" className="mt-6 flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <TriangleAlert className="mt-0.5 shrink-0" size={18} />
          <p>We couldn&apos;t send your request. Please check your internet connection and try again, or send it on WhatsApp instead.</p>
        </div>
      )}

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <button type="submit" disabled={status === "sending"} className="inline-flex items-center gap-2 rounded-full bg-terracotta px-8 py-3.5 font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-terracotta-dark disabled:opacity-70">
          {status === "sending" ? <><Loader2 className="animate-spin" size={18} /> Sending…</> : formEnabled ? "Submit Request" : "Submit via WhatsApp"}
        </button>
        {formEnabled && (
          <button type="button" onClick={whatsappInstead} className="inline-flex items-center gap-2 rounded-full border-2 border-beige px-6 py-3 font-semibold transition hover:border-[#25D366]"><MessageCircle size={18} /> Send on WhatsApp instead</button>
        )}
      </div>
      {!formEnabled && <p className="mt-3 text-sm text-charcoal/65">Your details will open in WhatsApp, ready to send to us.</p>}
    </form>
  );
}