"use client";

import { useState, type FormEvent } from "react";
import { Arrow } from "./Icons";

type Labels = {
  name: string;
  company: string;
  email: string;
  message: string;
  optional: string;
  send: string;
  sending: string;
  success: string;
  error: string;
  privacy: string;
  errors: { name: string; email: string; message: string };
};

type Field = "name" | "email" | "message";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function ContactForm({ labels, lang, email }: { labels: Labels; lang: string; email: string }) {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  const validate = (data: FormData) => {
    const e: Partial<Record<Field, string>> = {};
    if (!String(data.get("name") ?? "").trim()) e.name = labels.errors.name;
    if (!EMAIL.test(String(data.get("email") ?? "").trim())) e.email = labels.errors.email;
    if (String(data.get("message") ?? "").trim().length < 20) e.message = labels.errors.message;
    return e;
  };

  const submit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = new FormData(form);
    const e = validate(data);
    setErrors(e);
    const first = (Object.keys(e) as Field[])[0];
    if (first) {
      form.querySelector<HTMLElement>(`#cf-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(data), lang }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; fields?: Field[] };
      if (res.ok && json.ok) {
        setStatus("ok");
        form.reset();
        return;
      }
      if (json.fields?.length) {
        setErrors(Object.fromEntries(json.fields.map((f) => [f, labels.errors[f]])));
        setStatus("idle");
        return;
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  };

  const err = (f: Field) =>
    errors[f] ? (
      <span className="field-error" id={`cf-${f}-err`}>
        {errors[f]}
      </span>
    ) : null;
  const aria = (f: Field) => ({
    "aria-invalid": Boolean(errors[f]),
    "aria-describedby": errors[f] ? `cf-${f}-err` : undefined,
  });

  return (
    <form className="form" onSubmit={submit} noValidate data-reveal>
      <div className="form-row">
        <div className="field" data-invalid={Boolean(errors.name)}>
          <label htmlFor="cf-name">{labels.name}</label>
          <input id="cf-name" name="name" autoComplete="name" required {...aria("name")} />
          {err("name")}
        </div>
        <div className="field">
          <label htmlFor="cf-company">
            {labels.company} <small>({labels.optional})</small>
          </label>
          <input id="cf-company" name="company" autoComplete="organization" />
        </div>
      </div>
      <div className="field" data-invalid={Boolean(errors.email)}>
        <label htmlFor="cf-email">{labels.email}</label>
        <input id="cf-email" name="email" type="email" autoComplete="email" inputMode="email" required {...aria("email")} />
        {err("email")}
      </div>
      <div className="field" data-invalid={Boolean(errors.message)}>
        <label htmlFor="cf-message">{labels.message}</label>
        <textarea id="cf-message" name="message" required minLength={20} {...aria("message")} />
        {err("message")}
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div aria-live="polite">
        {status === "ok" && (
          <p className="status" data-kind="ok">
            {labels.success}
          </p>
        )}
        {status === "error" && (
          <p className="status" data-kind="error">
            {labels.error} <a href={`mailto:${email}`}>{email}</a>.
          </p>
        )}
      </div>
      <div className="form-foot">
        <p>{labels.privacy}</p>
        <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
          {status === "sending" ? labels.sending : labels.send}
          <Arrow />
        </button>
      </div>
    </form>
  );
}
