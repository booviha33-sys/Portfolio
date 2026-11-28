import { useState } from "react";
import { Send } from "lucide-react";
import { profile } from "../data/profile";

const empty = { name: "", email: "", subject: "", message: "" };

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email.trim())) e.email = "Enter a valid email address.";
  if (!v.subject.trim()) e.subject = "Please add a subject.";
  if (v.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
  return e;
}

export default function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const set = (k) => (e) => setValues({ ...values, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) return setStatus({ ok: false, text: "Please fix the highlighted fields." });
    // No backend yet: open the visitor's email app with the message prefilled.
    const body = `${values.message}\n\n— ${values.name} (${values.email})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
    setStatus({ ok: true, text: "Opening your email app. Press send there to deliver the message." });
    setValues(empty);
  };

  const field = (id, label, extra = {}) => (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {id === "message"
        ? <textarea id={id} rows={5} value={values[id]} onChange={set(id)} aria-invalid={!!errors[id]} aria-describedby={`${id}-e`} />
        : <input id={id} value={values[id]} onChange={set(id)} aria-invalid={!!errors[id]} aria-describedby={`${id}-e`} {...extra} />}
      <span id={`${id}-e`} className="err">{errors[id]}</span>
    </div>
  );

  return (
<form id="contact-form" onSubmit={submit} noValidate className="card form">      {field("name", "Name", { autoComplete: "name" })}
      {field("email", "Email", { type: "email", autoComplete: "email" })}
      {field("subject", "Subject")}
      {field("message", "Message")}
      <button className="btn primary" type="submit"><Send size={16} /> Send via email app</button>
      <div role="status" className={status?.ok ? "ok" : "err"}>{status?.text}</div>
      <p className="mu small">No email service is connected yet, so sending uses your email app.</p>
    </form>
  );
}
