import { FormEvent, useState } from "react";
import { company, projectTypes } from "../content";

type Status = "idle" | "whatsapp" | "email";

function readBrief(form: HTMLFormElement) {
  const data = new FormData(form);
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const org = String(data.get("company") ?? "").trim();
  const type = String(data.get("type") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();

  const body = [
    "OneOrbit project brief",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${org || "—"}`,
    `Project type: ${type}`,
    "",
    message,
  ].join("\n");

  return { name, email, org, type, message, body };
}

export function InquiryForm() {
  const [status, setStatus] = useState<Status>("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const brief = readBrief(event.currentTarget);
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const channel = submitter?.value === "email" ? "email" : "whatsapp";

    if (channel === "whatsapp") {
      window.open(
        `${company.whatsappHref}?text=${encodeURIComponent(brief.body)}`,
        "_blank",
        "noopener,noreferrer",
      );
      setStatus("whatsapp");
      return;
    }

    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(
      `Project inquiry — ${brief.type || "OneOrbit"}`,
    )}&body=${encodeURIComponent(brief.body)}`;
    setStatus("email");
  }

  if (status !== "idle") {
    return (
      <div className="form-success" role="status">
        <p className="form-success-title">
          {status === "whatsapp" ? "WhatsApp should open next." : "Your mail app should open next."}
        </p>
        <p>
          If it does not, message us on{" "}
          <a href={company.whatsappHref} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          , write to{" "}
          <a href={`mailto:${company.email}`}>{company.email}</a>, or call{" "}
          <a href={company.phoneHref}>{company.phoneDisplay}</a>.
        </p>
      </div>
    );
  }

  return (
    <form className="inquiry-form" onSubmit={onSubmit}>
      <div className="form-row">
        <label>
          Name
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <div className="form-row">
        <label>
          Company
          <input name="company" type="text" autoComplete="organization" />
        </label>
        <label>
          Project type
          <select name="type" required defaultValue="">
            <option value="" disabled>
              Select one
            </option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label>
        What do you need built?
        <textarea name="message" rows={6} required />
      </label>
      <div className="form-actions">
        <button className="btn btn-whatsapp" type="submit" name="channel" value="whatsapp">
          Send on WhatsApp
        </button>
        <button className="btn btn-ghost" type="submit" name="channel" value="email">
          Send by email
        </button>
      </div>
    </form>
  );
}
