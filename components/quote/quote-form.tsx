"use client";
import { useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { clsx } from "clsx";
import { ArrowLeft, ArrowRight, Check, Loader2, Phone } from "lucide-react";
import {
  emptyQuote, frequencyOptions, hoursOptions, industryOptions, serviceOptions, sizeOptions, startOptions,
  stepFields, validate, type Errors, type QuoteData,
} from "@/lib/quote";
import { site } from "@/lib/site";

const stepsMeta = [
  { t: "Facility details", d: "Where and what we'd be cleaning." },
  { t: "Cleaning requirements", d: "Scope, frequency and timing." },
  { t: "Contact information", d: "How we'll follow up." },
];

export function QuoteForm({ initialService }: { initialService?: string }) {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [data, setData] = useState<QuoteData>(() => ({
    ...emptyQuote,
    services: initialService && (serviceOptions as readonly string[]).includes(initialService) ? [initialService] : [],
  }));
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const reduce = useReducedMotion();

  const set = <K extends keyof QuoteData>(k: K, v: QuoteData[K]) => {
    setData((d) => ({ ...d, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const focusFirstError = (errs: Errors) => {
    const first = Object.keys(errs)[0];
    if (!first) return;
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus());
  };

  const next = () => {
    const errs = validate(data, stepFields[step]);
    setErrors(errs);
    if (Object.keys(errs).length) return focusFirstError(errs);
    setDir(1);
    setStep((s) => s + 1);
    formRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };
  const back = () => {
    setDir(-1);
    setStep((s) => Math.max(0, s - 1));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 2) return next();
    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const firstStep = stepFields.findIndex((f) => f.some((k) => errs[k]));
      if (firstStep !== step) setStep(firstStep);
      return focusFirstError(errs);
    }
    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch("/api/quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        if (json.errors) setErrors(json.errors);
        throw new Error(json.error || "Something went wrong.");
      }
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  if (status === "done") return <Confirmation data={data} />;

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * 24 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * -24 }),
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
      {/* Progress rail */}
      <aside className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <p className="eyebrow text-steel-dark">Step {step + 1} of 3</p>
          <div className="mt-4 h-1 overflow-hidden rounded-full bg-ink/[0.07] lg:hidden" aria-hidden>
            <motion.div className="h-full bg-ink" animate={{ width: `${((step + 1) / 3) * 100}%` }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} />
          </div>
          <ol className="mt-6 hidden space-y-1 lg:block" aria-label="Form progress">
            {stepsMeta.map((s, i) => (
              <li key={s.t} aria-current={i === step ? "step" : undefined} className="relative flex gap-4 pb-6 last:pb-0">
                {i < 2 && <span className={clsx("absolute left-[11px] top-7 h-[calc(100%-1.75rem)] w-px transition-colors duration-500", i < step ? "bg-ink" : "bg-ink/10")} />}
                <span className={clsx("relative flex size-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-mono transition-all duration-500", i < step ? "border-ink bg-ink text-mint" : i === step ? "border-ink bg-paper text-ink" : "border-ink/15 text-steel")}>
                  {i < step ? <Check className="size-3.5" strokeWidth={2.5} /> : i + 1}
                </span>
                <span>
                  <span className={clsx("block text-[15px] font-medium transition-colors", i === step ? "text-ink" : i < step ? "text-ink/70" : "text-ink/35")}>{s.t}</span>
                  <span className={clsx("block text-[13px] transition-colors", i === step ? "text-steel-dark" : "text-steel/70")}>{s.d}</span>
                </span>
              </li>
            ))}
          </ol>
          <Summary data={data} />
        </div>
      </aside>

      {/* Form card */}
      <div className="lg:col-span-8">
        <form ref={formRef} onSubmit={submit} noValidate className="scroll-mt-28 overflow-hidden rounded-[12px] bg-white shadow-[0_30px_80px_-40px_rgba(16,25,35,0.35)] ring-1 ring-ink/[0.07]">
          <div className="flex items-center justify-between border-b border-ink/[0.07] px-6 py-4 md:px-10">
            <h2 className="text-[15px] font-medium">{stepsMeta[step].t}</h2>
            <div className="flex gap-1.5" aria-hidden>
              {[0, 1, 2].map((i) => (
                <span key={i} className={clsx("h-1 w-8 rounded-full transition-colors duration-500", i <= step ? "bg-ink" : "bg-ink/10")} />
              ))}
            </div>
          </div>

          {/* honeypot */}
          <div className="hidden" aria-hidden>
            <label>Website<input tabIndex={-1} autoComplete="off" value={data.company_website} onChange={(e) => set("company_website", e.target.value)} /></label>
          </div>

          <div className="relative min-h-[460px] px-6 py-8 md:px-10 md:py-10">
            <AnimatePresence mode="wait" custom={dir} initial={false}>
              <motion.div key={step} custom={dir} variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} className="space-y-7">
                {step === 0 && (
                  <>
                    <Field label="Business name" name="businessName" error={errors.businessName}>
                      <input data-field="businessName" id="businessName" autoComplete="organization" value={data.businessName} onChange={(e) => set("businessName", e.target.value)} className={inputCls(errors.businessName)} placeholder="e.g. Harbourview Dental" aria-invalid={!!errors.businessName} aria-describedby={errors.businessName ? "businessName-err" : undefined} />
                    </Field>
                    <Field label="Facility address" name="address" hint="Street address, or neighbourhood and city." error={errors.address}>
                      <input data-field="address" id="address" autoComplete="street-address" value={data.address} onChange={(e) => set("address", e.target.value)} className={inputCls(errors.address)} placeholder="Street, city" aria-invalid={!!errors.address} aria-describedby={errors.address ? "address-err" : "address-hint"} />
                    </Field>
                    <ChoiceGroup label="Industry" name="industry" options={industryOptions} value={data.industry} onChange={(v) => set("industry", v)} error={errors.industry} cols="sm:grid-cols-3" />
                    <Field label="Approximate square footage" name="squareFootage" error={errors.squareFootage}>
                      <select data-field="squareFootage" id="squareFootage" value={data.squareFootage} onChange={(e) => set("squareFootage", e.target.value)} className={clsx(inputCls(errors.squareFootage), "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 fill=%22none%22 stroke=%22%23101923%22 stroke-width=%221.5%22><path d=%22M2 4l4 4 4-4%22/></svg>')] bg-[right_1rem_center] bg-no-repeat pr-10", !data.squareFootage && "text-steel")} aria-invalid={!!errors.squareFootage}>
                        <option value="">Select a range</option>
                        {sizeOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </Field>
                  </>
                )}
                {step === 1 && (
                  <>
                    <fieldset>
                      <legend className="text-[14px] font-medium">Required services <span className="font-normal text-steel-dark">— select all that apply</span></legend>
                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {serviceOptions.map((o, i) => {
                          const on = data.services.includes(o);
                          return (
                            <button
                              key={o}
                              type="button"
                              role="checkbox"
                              aria-checked={on}
                              data-field={i === 0 ? "services" : undefined}
                              onClick={() => set("services", on ? data.services.filter((x) => x !== o) : [...data.services, o])}
                              className={clsx("flex items-center gap-3 rounded-[8px] px-4 py-3.5 text-left text-[14px] ring-1 ring-inset transition-all duration-200", on ? "bg-ink text-paper ring-ink" : "bg-paper/60 text-ink ring-ink/10 hover:ring-ink/30", errors.services && !on && "ring-red-300")}
                            >
                              <span className={clsx("flex size-[18px] shrink-0 items-center justify-center rounded-[4px] border transition-colors", on ? "border-mint bg-mint text-ink" : "border-ink/25")}>
                                {on && <Check className="size-3" strokeWidth={3} />}
                              </span>
                              {o}
                            </button>
                          );
                        })}
                      </div>
                      <ErrorText id="services-err" msg={errors.services} />
                    </fieldset>
                    <ChoiceGroup label="Cleaning frequency" name="frequency" options={frequencyOptions} value={data.frequency} onChange={(v) => set("frequency", v)} error={errors.frequency} cols="sm:grid-cols-3" />
                    <ChoiceGroup label="Preferred cleaning hours" name="hours" options={hoursOptions} value={data.hours} onChange={(v) => set("hours", v)} error={errors.hours} cols="grid-cols-2 sm:grid-cols-5" />
                    <ChoiceGroup label="Approximate start date" name="startDate" options={startOptions} value={data.startDate} onChange={(v) => set("startDate", v)} error={errors.startDate} cols="grid-cols-2 sm:grid-cols-4" />
                  </>
                )}
                {step === 2 && (
                  <>
                    <Field label="Your name" name="name" error={errors.name}>
                      <input data-field="name" id="name" autoComplete="name" value={data.name} onChange={(e) => set("name", e.target.value)} className={inputCls(errors.name)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
                    </Field>
                    <div className="grid gap-7 sm:grid-cols-2">
                      <Field label="Email" name="email" error={errors.email}>
                        <input data-field="email" id="email" type="email" inputMode="email" autoComplete="email" value={data.email} onChange={(e) => set("email", e.target.value)} className={inputCls(errors.email)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
                      </Field>
                      <Field label="Phone" name="phone" error={errors.phone}>
                        <input data-field="phone" id="phone" type="tel" inputMode="tel" autoComplete="tel" value={data.phone} onChange={(e) => set("phone", e.target.value)} className={inputCls(errors.phone)} placeholder="604-000-0000" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-err" : undefined} />
                      </Field>
                    </div>
                    <Field label="Additional requirements" name="notes" optional hint="Access, security, special surfaces, current challenges…" error={errors.notes}>
                      <textarea data-field="notes" id="notes" rows={5} value={data.notes} onChange={(e) => set("notes", e.target.value)} className={clsx(inputCls(errors.notes), "h-auto resize-y py-3")} aria-describedby="notes-hint" />
                    </Field>
                    <p className="text-[12.5px] leading-relaxed text-steel-dark">
                      By submitting, you agree that PrimeCore may contact you about this enquiry. See our <a href="/privacy" className="underline underline-offset-2">Privacy Policy</a>.
                    </p>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {status === "error" && (
            <div role="alert" className="mx-6 mb-6 rounded-[8px] bg-red-50 px-4 py-3 text-[14px] text-red-900 ring-1 ring-red-200 md:mx-10">
              {serverError} Please try again, or call us at{" "}
              <a href={site.phone.href} className="font-medium underline">{site.phone.display}</a>.
            </div>
          )}

          <div className="flex items-center justify-between gap-4 border-t border-ink/[0.07] bg-paper/50 px-6 py-5 md:px-10">
            {step > 0 ? (
              <button type="button" onClick={back} className="inline-flex h-11 items-center gap-2 rounded-[6px] px-3 text-[14.5px] text-ink/70 transition-colors hover:bg-ink/[0.04] hover:text-ink">
                <ArrowLeft className="size-4" strokeWidth={1.75} /> Back
              </button>
            ) : (
              <a href={site.phone.href} className="hidden items-center gap-2 text-[13.5px] text-steel-dark hover:text-ink sm:inline-flex">
                <Phone className="size-3.5" strokeWidth={1.75} /> Prefer to talk? {site.phone.display}
              </a>
            )}
            <button type="submit" disabled={status === "sending"} className="ml-auto inline-flex h-11 items-center gap-2 rounded-[6px] bg-ink px-5 text-[14.5px] font-medium text-paper transition-colors hover:bg-slate disabled:opacity-60">
              {status === "sending" ? (
                <><Loader2 className="size-4 animate-spin" /> Sending…</>
              ) : step < 2 ? (
                <>Continue <ArrowRight className="size-4" strokeWidth={1.75} /></>
              ) : (
                <>Submit request <ArrowRight className="size-4" strokeWidth={1.75} /></>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const inputCls = (err?: string) =>
  clsx(
    "mt-2 block h-12 w-full rounded-[8px] bg-paper/60 px-4 text-[15px] text-ink placeholder:text-steel/80 ring-1 ring-inset outline-none transition-all duration-200 focus:bg-white focus:ring-2 focus:ring-ink",
    err ? "ring-red-400" : "ring-ink/10 hover:ring-ink/25",
  );

function Field({ label, name, hint, optional, error, children }: { label: string; name: string; hint?: string; optional?: boolean; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="flex items-baseline justify-between text-[14px] font-medium">
        {label}
        {optional && <span className="text-[12px] font-normal text-steel">Optional</span>}
      </label>
      {children}
      {hint && !error && <p id={`${name}-hint`} className="mt-2 text-[12.5px] text-steel-dark">{hint}</p>}
      <ErrorText id={`${name}-err`} msg={error} />
    </div>
  );
}

function ErrorText({ id, msg }: { id: string; msg?: string }) {
  return (
    <AnimatePresence>
      {msg && (
        <motion.p id={id} role="alert" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-2 text-[12.5px] text-red-700">
          {msg}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

function ChoiceGroup({ label, name, options, value, onChange, error, cols }: { label: string; name: string; options: readonly string[]; value: string; onChange: (v: string) => void; error?: string; cols: string }) {
  return (
    <fieldset>
      <legend className="text-[14px] font-medium">{label}</legend>
      <div role="radiogroup" aria-label={label} className={clsx("mt-3 grid gap-2", cols)}>
        {options.map((o, i) => {
          const on = value === o;
          return (
            <button
              key={o}
              type="button"
              role="radio"
              aria-checked={on}
              data-field={i === 0 ? name : undefined}
              tabIndex={on || (!value && i === 0) ? 0 : -1}
              onClick={() => onChange(o)}
              onKeyDown={(e) => {
                const k = e.key;
                if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(k)) return;
                e.preventDefault();
                const idx = options.indexOf(value);
                const n = (idx + (k === "ArrowRight" || k === "ArrowDown" ? 1 : -1) + options.length) % options.length;
                onChange(options[n]);
                const btns = (e.currentTarget.parentElement as HTMLElement).querySelectorAll<HTMLButtonElement>("button");
                btns[n]?.focus();
              }}
              className={clsx(
                "min-h-12 rounded-[8px] px-3.5 py-3 text-left text-[13.5px] leading-snug ring-1 ring-inset transition-all duration-200",
                on ? "bg-ink text-paper ring-ink" : "bg-paper/60 text-ink ring-ink/10 hover:ring-ink/30",
                error && !on && "ring-red-300",
              )}
            >
              {o}
            </button>
          );
        })}
      </div>
      <ErrorText id={`${name}-err`} msg={error} />
    </fieldset>
  );
}

function Summary({ data }: { data: QuoteData }) {
  const rows = [
    ["Business", data.businessName],
    ["Industry", data.industry],
    ["Size", data.squareFootage],
    ["Services", data.services.length ? `${data.services.length} selected` : ""],
    ["Frequency", data.frequency],
    ["Hours", data.hours],
  ].filter(([, v]) => v);
  if (!rows.length) return null;
  return (
    <div className="mt-8 hidden rounded-[10px] border border-dashed border-ink/15 p-5 lg:block">
      <p className="eyebrow text-steel-dark">Your request so far</p>
      <dl className="mt-4 space-y-2">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 text-[13px]">
            <dt className="text-steel-dark">{k}</dt>
            <dd className="truncate text-right text-ink">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Confirmation({ data }: { data: QuoteData }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="mx-auto max-w-3xl overflow-hidden rounded-[12px] bg-white ring-1 ring-ink/[0.07] shadow-[0_30px_80px_-40px_rgba(16,25,35,0.35)]" role="status" aria-live="polite">
      <div className="bg-ink p-8 text-paper md:p-12">
        <motion.span initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.15, type: "spring", stiffness: 260, damping: 18 }} className="flex size-12 items-center justify-center rounded-full bg-mint text-ink">
          <Check className="size-6" strokeWidth={2.5} />
        </motion.span>
        <h2 className="mt-8 text-h2 font-medium">Request received.</h2>
        <p className="mt-4 max-w-lg text-lead text-paper/70">
          Thank you, {data.name.split(" ")[0]}. We&apos;ve received the details for {data.businessName} and will be in touch to arrange next steps.
        </p>
      </div>
      <div className="grid gap-8 p-8 md:grid-cols-2 md:p-12">
        <div>
          <p className="eyebrow text-steel-dark">What happens next</p>
          <ol className="mt-5 space-y-4">
            {["We review your facility details and requirements.", "We contact you to confirm scope and arrange an assessment.", "You receive a proposal with a defined scope and schedule."].map((t, i) => (
              <li key={t} className="flex gap-4 text-[14.5px] text-ink/80">
                <span className="font-mono text-[12px] text-mint-deep">0{i + 1}</span>{t}
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-[10px] bg-paper p-6">
          <p className="eyebrow text-steel-dark">Need to talk sooner?</p>
          <a href={site.phone.href} className="mt-4 flex items-center gap-3 text-2xl font-medium tracking-[-0.02em] tabular-nums">
            <Phone className="size-5 text-mint-deep" strokeWidth={1.5} /> {site.phone.display}
          </a>
          <p className="mt-3 text-[13.5px] text-steel-dark">Reference your business name when you call.</p>
        </div>
      </div>
    </motion.div>
  );
}
