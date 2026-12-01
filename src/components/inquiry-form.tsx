"use client";

import { CircleAlert, CheckCircle2 } from "lucide-react";
import { useRef, useState } from "react";

export type FormField = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
  options?: readonly string[];
  rows?: number;
};

type Props = {
  formName: "organisations" | "professionals" | "contact";
  fields: readonly FormField[];
  submitLabel: string;
  privacyNote?: string;
  aside?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function fieldId(formName: string, name: string) {
  return `${formName}-${name}`;
}

export function InquiryForm({
  formName,
  fields,
  submitLabel,
  privacyNote,
  aside,
}: Props) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [serverMessage, setServerMessage] = useState("");
  const summaryRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  function validate(): Record<string, string> {
    const nextErrors: Record<string, string> = {};

    for (const field of fields) {
      const value = (values[field.name] ?? "").trim();

      if (field.required && !value) {
        nextErrors[field.name] =
          field.type === "select"
            ? `Select ${field.label.toLowerCase()}`
            : `Enter ${field.label.toLowerCase()}`;
        continue;
      }

      if (field.type === "email" && value && !emailPattern.test(value)) {
        nextErrors[field.name] = "Enter an email address in the format name@example.com";
      }

      if (field.type === "tel" && value && value.replace(/[^\d]/g, "").length < 7) {
        nextErrors[field.name] = "Enter a telephone number with at least 7 digits";
      }

      if (field.type === "textarea" && field.required && value && value.length < 10) {
        nextErrors[field.name] = "Please provide a little more detail";
      }
    }

    return nextErrors;
  }

  function onFieldChange(name: string, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
    if (state === "error") setState("idle");
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setState("idle");
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setErrors({});
    setState("submitting");
    setServerMessage("");

    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          form: formName,
          fields: values,
          website: String(formData.get("website") ?? ""),
        }),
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
            "Sorry, your enquiry could not be sent. Please call or email us instead.",
        );
        requestAnimationFrame(() => statusRef.current?.focus());
        return;
      }

      setState("success");
      setServerMessage(
        payload.message ??
          "Thank you — your enquiry has been received. Our team will be in touch shortly.",
      );
      setValues({});
      requestAnimationFrame(() => statusRef.current?.focus());
    } catch {
      setState("error");
      setServerMessage(
        "Sorry, your enquiry could not be sent. Please check your connection or call us on 0203 697 6800.",
      );
      requestAnimationFrame(() => statusRef.current?.focus());
    }
  }

  const errorEntries = Object.entries(errors);

  return (
    <form className="contact-form" noValidate onSubmit={onSubmit}>
      {errorEntries.length > 0 && (
        <div
          className="form-errors"
          role="alert"
          tabIndex={-1}
          ref={summaryRef}
          aria-labelledby={`${formName}-error-title`}
        >
          <h3 id={`${formName}-error-title`}>
            <CircleAlert aria-hidden="true" size={18} />
            There is a problem
          </h3>
          <ul>
            {errorEntries.map(([name, message]) => (
              <li key={name}>
                <a href={`#${fieldId(formName, name)}`}>{message}</a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {aside && <p className="form-aside">{aside}</p>}

      <div className="hp-field" aria-hidden="true">
        <label htmlFor={`${formName}-website`}>Website</label>
        <input
          id={`${formName}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {fields.map((field) => {
        const id = fieldId(formName, field.name);
        const error = errors[field.name];
        const describedBy = error ? `${id}-error` : undefined;
        const common = {
          id,
          name: field.name,
          required: field.required,
          value: values[field.name] ?? "",
          "aria-invalid": error ? true : undefined,
          "aria-describedby": describedBy,
          onChange: (
            event: React.ChangeEvent<
              HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
            >,
          ) => onFieldChange(field.name, event.target.value),
        };

        return (
          <div className={`field${error ? " field-invalid" : ""}`} key={field.name}>
            <label htmlFor={id}>
              {field.label}
              {field.required ? (
                <span className="req" aria-hidden="true">
                  {" "}
                  *
                </span>
              ) : (
                <span className="optional"> (optional)</span>
              )}
            </label>

            {field.type === "textarea" ? (
              <textarea
                {...common}
                rows={field.rows ?? 5}
                placeholder={field.placeholder}
              />
            ) : field.type === "select" ? (
              <select {...common}>
                <option value="">Select {field.label.toLowerCase()}</option>
                {field.options?.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : (
              <input
                {...common}
                type={field.type ?? "text"}
                autoComplete={field.autoComplete}
                placeholder={field.placeholder}
              />
            )}

            {error && (
              <p className="field-error" id={`${id}-error`}>
                {error}
              </p>
            )}
          </div>
        );
      })}

      <button className="btn btn-red" type="submit" disabled={state === "submitting"}>
        {state === "submitting" ? "Sending…" : submitLabel}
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
        {privacyNote ??
          "Please do not include patient information or sensitive medical data in this form."}
      </p>
    </form>
  );
}
