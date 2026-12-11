"use client";

import { CircleAlert, CheckCircle2 } from "lucide-react";
import { useRef, useState } from "react";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_CV_BYTES = 8 * 1024 * 1024;

type Props = {
  jobId: number;
  jobTitle: string;
};

export function ApplicationForm({ jobId, jobTitle }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState({ name: "", email: "", phone: "", message: "" });
  const [cvName, setCvName] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [serverMessage, setServerMessage] = useState("");

  function setValue(name: string, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
    if (state === "error") setState("idle");
  }

  function validate(file: File | null): Record<string, string> {
    const nextErrors: Record<string, string> = {};
    if (!values.name.trim()) nextErrors.name = "Enter your full name";
    if (!values.email.trim()) nextErrors.email = "Enter your email address";
    if (values.email.trim() && !emailPattern.test(values.email.trim())) {
      nextErrors.email = "Enter an email address in the format name@example.com";
    }
    if (!values.phone.trim()) nextErrors.phone = "Enter your telephone number";
    if (!file || file.size === 0) nextErrors.cv = "Attach your CV";
    if (file && file.size > MAX_CV_BYTES) {
      nextErrors.cv = "The CV must be 8 MB or smaller";
    }
    return nextErrors;
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const file = formData.get("cv");

    const nextErrors = validate(file instanceof File ? file : null);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setState("idle");
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setErrors({});
    setState("submitting");
    setServerMessage("");

    try {
      formData.set("jobId", String(jobId));
      formData.set("website", String(formData.get("website") ?? ""));

      const response = await fetch("/api/applications", {
        method: "POST",
        body: formData,
      });
      const payload = (await response.json().catch(() => ({}))) as {
        message?: string;
        errors?: Record<string, string>;
      };

      if (!response.ok) {
        if (payload.errors) setErrors(payload.errors);
        setState("error");
        setServerMessage(
          payload.message ??
            "Sorry, your application could not be sent. Please call or email us instead.",
        );
        requestAnimationFrame(() => statusRef.current?.focus());
        return;
      }

      setState("success");
      setServerMessage(
        payload.message ??
          "Thank you — your application has been received. Our team will be in touch.",
      );
      form.reset();
      setValues({ name: "", email: "", phone: "", message: "" });
      setCvName("");
      requestAnimationFrame(() => statusRef.current?.focus());
    } catch {
      setState("error");
      setServerMessage(
        "Sorry, your application could not be sent. Please check your connection or call us on 0203 697 6800.",
      );
      requestAnimationFrame(() => statusRef.current?.focus());
    }
  }

  const errorEntries = Object.entries(errors);

  return (
    <form className="contact-form" noValidate onSubmit={onSubmit} ref={formRef}>
      {errorEntries.length > 0 && (
        <div
          className="form-errors"
          role="alert"
          tabIndex={-1}
          ref={summaryRef}
          aria-labelledby="application-error-title"
        >
          <h3 id="application-error-title">
            <CircleAlert aria-hidden="true" size={18} />
            There is a problem
          </h3>
          <ul>
            {errorEntries.map(([name, message]) => (
              <li key={name}>
                <a href={`#application-${name}`}>{message}</a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="form-aside">
        Applying for <strong>{jobTitle}</strong>
      </p>

      <div className="hp-field" aria-hidden="true">
        <label htmlFor="application-website">Website</label>
        <input
          id="application-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className={`field${errors.name ? " field-invalid" : ""}`}>
        <label htmlFor="application-name">
          Full name <span className="req" aria-hidden="true"> *</span>
        </label>
        <input
          id="application-name"
          name="name"
          autoComplete="name"
          value={values.name}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "application-name-error" : undefined}
          onChange={(event) => setValue("name", event.target.value)}
        />
        {errors.name && (
          <p className="field-error" id="application-name-error">
            {errors.name}
          </p>
        )}
      </div>

      <div className={`field${errors.email ? " field-invalid" : ""}`}>
        <label htmlFor="application-email">
          Email address <span className="req" aria-hidden="true"> *</span>
        </label>
        <input
          id="application-email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "application-email-error" : undefined}
          onChange={(event) => setValue("email", event.target.value)}
        />
        {errors.email && (
          <p className="field-error" id="application-email-error">
            {errors.email}
          </p>
        )}
      </div>

      <div className={`field${errors.phone ? " field-invalid" : ""}`}>
        <label htmlFor="application-phone">
          Telephone number <span className="req" aria-hidden="true"> *</span>
        </label>
        <input
          id="application-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          value={values.phone}
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? "application-phone-error" : undefined}
          onChange={(event) => setValue("phone", event.target.value)}
        />
        {errors.phone && (
          <p className="field-error" id="application-phone-error">
            {errors.phone}
          </p>
        )}
      </div>

      <div className={`field${errors.cv ? " field-invalid" : ""}`}>
        <label htmlFor="application-cv">
          CV <span className="req" aria-hidden="true"> *</span>{" "}
          <span className="optional">(PDF, DOC or DOCX, max 8 MB)</span>
        </label>
        <input
          id="application-cv"
          name="cv"
          type="file"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          className="file-input"
          aria-invalid={errors.cv ? true : undefined}
          aria-describedby={errors.cv ? "application-cv-error" : undefined}
          onChange={(event) => {
            setCvName(event.target.files?.[0]?.name ?? "");
            setErrors((current) => {
              if (!current.cv) return current;
              const next = { ...current };
              delete next.cv;
              return next;
            });
          }}
        />
        {cvName && <p className="muted-small">Selected: {cvName}</p>}
        {errors.cv && (
          <p className="field-error" id="application-cv-error">
            {errors.cv}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="application-message">
          Anything else you would like us to know?{" "}
          <span className="optional">(optional)</span>
        </label>
        <textarea
          id="application-message"
          name="message"
          rows={4}
          value={values.message}
          onChange={(event) => setValue("message", event.target.value)}
        />
      </div>

      <button className="btn btn-red" type="submit" disabled={state === "submitting"}>
        {state === "submitting" ? "Sending…" : "Submit Application"}
      </button>

      <div
        className={`form-status form-status-${state}`}
        role="status"
        aria-live="polite"
        tabIndex={-1}
        ref={statusRef}
      >
        {state === "success" && <CheckCircle2 aria-hidden="true" size={18} />}
        {state === "error" && <CircleAlert aria-hidden="true" size={18} />}
        <span>{serverMessage}</span>
      </div>

      <p className="form-privacy">
        Your CV is stored securely and is only accessed by the Locum GNC team.
        Please do not include patient information or sensitive medical data in
        this form.
      </p>
    </form>
  );
}
