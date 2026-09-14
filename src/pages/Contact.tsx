import { InquiryForm } from "../components/InquiryForm";
import { company } from "../content";
import { usePageTitle } from "../usePageTitle";

export function Contact() {
  usePageTitle("Contact — OneOrbit Systems");

  return (
    <article className="page">
      <header className="page-hero">
        <p className="eyebrow">Contact</p>
        <h1>Tell us what you need built.</h1>
        <p className="lede">
          Custom software, ecommerce, AI systems, and new products: WhatsApp or the form. WorkTre demos and pricing: use the product site — we will not make you fill this in twice.
        </p>
      </header>

      <div className="contact-layout">
        <InquiryForm />
        <aside className="contact-aside">
          <div>
            <p className="footer-label">Fastest</p>
            <a className="btn btn-whatsapp" href={company.whatsappHref} target="_blank" rel="noreferrer">
              WhatsApp {company.phoneDisplay}
            </a>
          </div>
          <div>
            <p className="footer-label">Studio</p>
            <p>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </p>
            <p>
              <a href={company.phoneHref}>{company.phoneDisplay}</a>
            </p>
            <p>{company.location}</p>
          </div>
          <div>
            <p className="footer-label">WorkTre</p>
            <p>
              <a href={company.worktreUrl} target="_blank" rel="noreferrer">
                welcome.worktre.com
              </a>
            </p>
            <p>
              <a href={`mailto:${company.worktreEmail}`}>{company.worktreEmail}</a>
            </p>
          </div>
        </aside>
      </div>
    </article>
  );
}
