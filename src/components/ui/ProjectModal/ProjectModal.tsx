"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent, type PointerEvent } from "react";
import { footerContent } from "@/data/site";
import s from "./ProjectModal.module.css";

/* Any link with one of these hrefs opens the popup instead of navigating. */
const TRIGGER = 'a[href="/#contact"], a[href="#contact"], a[href="#start-project"]';

/* Edit the options here. */
const TYPES = ["New build", "Interiors", "Renovation", "Extension", "Furniture & objects", "Not sure yet"];
const SIZES = ["Under 100 m²", "100 to 250 m²", "250 to 500 m²", "500 m² +"];
const STAGES = ["I have a site or property", "Looking for a site", "Drawings already exist"];
const BUDGETS = ["Under ₹1 crore", "₹1 to ₹3 crore", "₹3 to ₹6 crore", "₹6 crore +", "Not decided yet"];
const TIMING = ["As soon as possible", "Within 3 months", "3 to 6 months", "Just exploring"];

const STEPS = [
  { t: "Project", h: "What are you planning?", p: "Choose everything that applies." },
  { t: "Place", h: "Tell us about the place", p: "A rough idea is enough at this stage." },
  { t: "Budget", h: "Budget and timing", p: "This helps us suggest the right way to work together." },
  { t: "You", h: "How can we reach you?", p: "We reply personally, usually within two working days." },
];

interface Data {
  types: string[]; location: string; size: string; stage: string; budget: string; timing: string;
  name: string; email: string; phone: string; message: string; company: string;
}
const EMPTY: Data = { types: [], location: "", size: "", stage: "", budget: "", timing: "", name: "", email: "", phone: "", message: "", company: "" };

function Chips({ label, opts, val, on }: { label: string; opts: string[]; val: string; on: (v: string) => void }) {
  return (
    <fieldset className={s.group}>
      <legend>{label}</legend>
      <div className={s.chips}>
        {opts.map((o) => (
          <button key={o} type="button" aria-pressed={val === o} className={s.chip} onClick={() => on(val === o ? "" : o)}>{o}</button>
        ))}
      </div>
    </fieldset>
  );
}

export function ProjectModal() {
  const [show, setShow] = useState(false);
  const [closing, setClosing] = useState(false);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState<"fwd" | "back">("fwd");
  const [data, setData] = useState<Data>(EMPTY);
  const [err, setErr] = useState("");
  const [sending, setSending] = useState(false);

  const sheet = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLHeadingElement>(null);
  const last = useRef<HTMLElement | null>(null);
  const stepRef = useRef(0);
  const drag = useRef({ y: 0, dy: 0, on: false });
  stepRef.current = step;

  const set = <K extends keyof Data>(k: K, v: Data[K]) => { setData((d) => ({ ...d, [k]: v })); setErr(""); };

  const open = useCallback(() => {
    last.current = document.activeElement as HTMLElement | null;
    if (stepRef.current === 4) { setStep(0); setData(EMPTY); }
    setClosing(false);
    setShow(true);
  }, []);

  const close = useCallback(() => {
    setClosing(true);
    window.setTimeout(() => { setShow(false); setClosing(false); last.current?.focus?.(); }, 320);
  }, []);

  /* Open from any "Start a project" link (or window.dispatchEvent(new Event("open-start-project"))) */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.(TRIGGER);
      if (!a) return;
      e.preventDefault();
      open();
    };
    document.addEventListener("click", onClick, true);
    window.addEventListener("open-start-project", open);
    return () => { document.removeEventListener("click", onClick, true); window.removeEventListener("open-start-project", open); };
  }, [open]);

  /* Lock page scroll, Esc to close, keep Tab inside the dialog */
  useEffect(() => {
    if (!show) return;
    const body = document.body;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = "hidden";
    if (gap > 0) body.style.paddingRight = `${gap}px`;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { close(); return; }
      if (e.key !== "Tab" || !sheet.current) return;
      const f = Array.from(sheet.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input:not([tabindex="-1"]), textarea, [tabindex="-1"]#pm-title'));
      if (!f.length) return;
      const first = f[0], end = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); end.focus(); }
      else if (!e.shiftKey && document.activeElement === end) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); body.style.overflow = ""; body.style.paddingRight = ""; };
  }, [show, close]);

  useEffect(() => { if (show) head.current?.focus({ preventScroll: true }); }, [show, step]);

  const validate = () => {
    if (step === 0 && !data.types.length) return "Pick at least one option to continue.";
    if (step === 1 && !data.location.trim()) return "Add a location, even a rough one.";
    if (step === 3) {
      if (!data.name.trim()) return "Please tell us your name.";
      if (!/^\S+@\S+\.\S+$/.test(data.email.trim())) return "Enter a valid email address.";
    }
    return "";
  };

  const submit = async () => {
    setSending(true);
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error();
      setDir("fwd"); setStep(4);
    } catch {
      setErr(`Something went wrong. Please try again, or email ${footerContent.email}.`);
    } finally { setSending(false); }
  };

  const next = (e?: FormEvent) => {
    e?.preventDefault();
    const m = validate();
    if (m) { setErr(m); return; }
    if (step < 3) { setDir("fwd"); setStep(step + 1); setErr(""); } else submit();
  };
  const back = () => { setDir("back"); setStep(step - 1); setErr(""); };

  /* Phone: drag the handle down to close */
  const down = (e: PointerEvent<HTMLDivElement>) => {
    drag.current = { y: e.clientY, dy: 0, on: true };
    e.currentTarget.setPointerCapture(e.pointerId);
    if (sheet.current) sheet.current.style.transition = "none";
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current.on || !sheet.current) return;
    drag.current.dy = Math.max(0, e.clientY - drag.current.y);
    sheet.current.style.transform = `translateY(${drag.current.dy}px)`;
  };
  const up = () => {
    const el = sheet.current;
    if (!drag.current.on || !el) return;
    drag.current.on = false;
    el.style.transition = "";
    if (drag.current.dy > 110) { el.style.setProperty("--dy", `${drag.current.dy}px`); el.style.transform = ""; close(); }
    else el.style.transform = "";
  };

  if (!show) return null;
  const canBackdrop = step === 4 || !(data.types.length || data.location || data.name || data.email || data.message);
  const cur = STEPS[Math.min(step, 3)];
  const idx = (i: number) => ({ "--i": i }) as CSSProperties;

  return (
    <div className={`${s.overlay} ${closing ? s.out : ""}`} onMouseDown={(e) => { if (e.target === e.currentTarget && canBackdrop) close(); }}>
      <div ref={sheet} className={s.sheet} role="dialog" aria-modal="true" aria-labelledby="pm-title">
        <aside className={s.side}>
          <p className={s.brand}>Start a project</p>
          <p className={s.sub}>A few quick questions help us understand what you have in mind. It takes about two minutes.</p>
          <ol className={s.steps}>
            {STEPS.map((x, i) => (
              <li key={x.t} className={i === step ? s.cur : i < step ? s.done : ""}>
                <b>{i < step ? "✓" : String(i + 1).padStart(2, "0")}</b>{x.t}
              </li>
            ))}
          </ol>
          <p className={s.mail}>Prefer email?<br /><a href={`mailto:${footerContent.email}`}>{footerContent.email}</a></p>
        </aside>

        <div className={s.main}>
          <div className={s.grab} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}><i /></div>
          <div className={s.top}>
            <span>{step < 4 ? `Step ${step + 1} of 4` : "Enquiry sent"}</span>
            <button type="button" className={s.x} onClick={close} aria-label="Close">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 1l12 12M13 1L1 13" /></svg>
            </button>
          </div>
          <div className={s.bar}><i style={{ width: `${(Math.min(step + 1, 4) / 4) * 100}%` }} /></div>

          <form className={s.form} onSubmit={next} noValidate>
            <div key={step} className={`${s.body} ${s[dir]}`}>
              {step < 4 ? (
                <>
                  <h3 id="pm-title" ref={head} tabIndex={-1} className={s.h}>{cur.h}</h3>
                  <p className={s.p}>{cur.p}</p>

                  {step === 0 && (
                    <div className={s.tiles}>
                      {TYPES.map((t, i) => {
                        const on = data.types.includes(t);
                        return (
                          <button key={t} type="button" aria-pressed={on} className={s.tile} style={idx(i)}
                            onClick={() => set("types", on ? data.types.filter((x) => x !== t) : [...data.types, t])}>
                            <em>{String(i + 1).padStart(2, "0")}</em><span>{t}</span><i aria-hidden="true" />
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {step === 1 && (
                    <>
                      <label className={s.field}><span>Location *</span>
                        <input value={data.location} onChange={(e) => set("location", e.target.value)} placeholder="City, region or address" autoComplete="address-level2" />
                      </label>
                      <Chips label="Approximate size" opts={SIZES} val={data.size} on={(v) => set("size", v)} />
                      <Chips label="Where are you now?" opts={STAGES} val={data.stage} on={(v) => set("stage", v)} />
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <Chips label="Budget" opts={BUDGETS} val={data.budget} on={(v) => set("budget", v)} />
                      <Chips label="When would you like to start?" opts={TIMING} val={data.timing} on={(v) => set("timing", v)} />
                    </>
                  )}

                  {step === 3 && (
                    <>
                      <div className={s.two}>
                        <label className={s.field}><span>Name *</span><input value={data.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" /></label>
                        <label className={s.field}><span>Email *</span><input type="email" value={data.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" /></label>
                      </div>
                      <label className={s.field}><span>Phone (optional)</span><input type="tel" value={data.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" /></label>
                      <label className={s.field}><span>Anything else we should know?</span><textarea rows={3} value={data.message} onChange={(e) => set("message", e.target.value)} /></label>
                      <input className={s.hp} tabIndex={-1} autoComplete="off" aria-hidden="true" name="company" value={data.company} onChange={(e) => set("company", e.target.value)} />
                    </>
                  )}
                  {err && <p className={s.err} role="alert">{err}</p>}
                </>
              ) : (
                <div className={s.done}>
                  <svg viewBox="0 0 52 52" className={s.tick} aria-hidden="true"><circle cx="26" cy="26" r="24" /><path d="M15 27l8 8 14-16" /></svg>
                  <h3 id="pm-title" ref={head} tabIndex={-1} className={s.h}>Thank you, {data.name.split(" ")[0]}.</h3>
                  <p className={s.p}>Your enquiry is with us. We will reply to {data.email} within two working days.</p>
                  <dl className={s.sum}>
                    <div><dt>Project</dt><dd>{data.types.join(", ")}</dd></div>
                    <div><dt>Location</dt><dd>{data.location}</dd></div>
                    {data.budget && <div><dt>Budget</dt><dd>{data.budget}</dd></div>}
                  </dl>
                </div>
              )}
            </div>

            <div className={s.foot}>
              {step === 4 ? (
                <>
                  <a className={s.ghost} href="/projects" onClick={close}>See our projects</a>
                  <button type="button" className={s.next} onClick={close}>Close</button>
                </>
              ) : (
                <>
                  {step > 0 ? <button type="button" className={s.ghost} onClick={back}>← Back</button> : <span />}
                  <button type="submit" className={s.next} disabled={sending}>
                    {sending ? "Sending…" : step === 3 ? "Send enquiry" : "Continue"}<span aria-hidden="true">{step === 3 ? "" : "→"}</span>
                  </button>
                </>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
