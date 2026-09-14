import { Link } from "react-router-dom";
import { OrbitField } from "../components/OrbitField";
import { SystemsGrid } from "../components/SystemsGrid";
import { WorkTreCase } from "../components/WorkTreCase";
import { aiBriefs, company, process, services } from "../content";
import { usePageTitle } from "../usePageTitle";

export function Home() {
  usePageTitle("OneOrbit Systems — Software and AI systems");

  return (
    <>
      <section className="hero">
        <OrbitField />
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Software house · AI systems</p>
            <h1>
              Software and AI
              <br />
              <em>you can run.</em>
            </h1>
            <p className="lede">
              Web apps, ecommerce, SaaS, and internal tools for teams that still run operations in spreadsheets and chat. AI when it belongs inside the product — copilots, document intake, exception drafts — not a slide deck.
            </p>
            <p className="hero-tag">{company.tagline}</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/contact">
                Start a project
              </Link>
              <Link className="btn btn-ghost-light" to="/services">
                See services
              </Link>
            </div>
          </div>
          <div className="hero-offer">
            <p className="eyebrow">Hire the studio for</p>
            <ul>
              {services.map((service) => (
                <li key={service.id}>
                  <Link to={`/services#${service.id}`}>{service.title}</Link>
                </li>
              ))}
            </ul>
            <p className="hero-product-note">
              Need workforce software?{" "}
              <Link to="/worktre">WorkTre is already in market</Link> — that is a product door, not this one.
            </p>
          </div>
        </div>
        <ul className="hero-meta">
          <li>
            <span className="mono">Studio</span>
            {company.location}
          </li>
          <li>
            <span className="mono">Build</span>
            Web, ecommerce, AI
          </li>
          <li>
            <span className="mono">Product</span>
            WorkTre, in market
          </li>
        </ul>
      </section>

      <section className="band">
        <div className="section-head">
          <p className="eyebrow">What we take on</p>
          <h2>Five lines of work. Software, commerce, products, and AI.</h2>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <Link
              key={service.id}
              className={
                service.id === "ai"
                  ? "service-card is-ai"
                  : service.id === "ecommerce"
                    ? "service-card is-commerce"
                    : "service-card"
              }
              to={`/services#${service.id}`}
            >
              <span className="mono">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
              <span className="card-more">See the offer</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="section-head">
          <p className="eyebrow">Systems we build</p>
          <h2>Concrete products. Not a catalogue of everything.</h2>
        </div>
        <SystemsGrid />
      </section>

      <section className="ai-band">
        <OrbitField />
        <div className="ai-band-inner">
          <div className="section-head">
            <p className="eyebrow">AI systems</p>
            <h2>Three briefs we can start from.</h2>
            <p className="lede">
              The model is a part. The system is the deliverable — retrieval, tools, and a person in the loop where it matters.
            </p>
          </div>
          <blockquote className="ai-statement">
            System generation is how we start. AI drafts modules, APIs, and interfaces. We harden them into production software — tests, access control, handover. You get a system you can run, not a pile of prompts.
          </blockquote>
          <div className="ai-grid brief-grid">
            {aiBriefs.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>
                  <span className="brief-label">Need</span>
                  {item.need}
                </p>
                <p>
                  <span className="brief-label">System</span>
                  {item.system}
                </p>
              </article>
            ))}
          </div>
          <Link className="text-link on-dark" to="/services#ai">
            AI systems & generation →
          </Link>
        </div>
      </section>

      <section className="worktre-band">
        <div className="worktre-copy">
          <p className="eyebrow light">A OneOrbit product</p>
          <h2>WorkTre — workforce software we ship ourselves.</h2>
          <p>
            Attendance, payroll, HR, and a desktop companion. Use the product as-is. Hire us only if you need it implemented, extended, or wrapped in a custom system.
          </p>
          <div className="hero-actions">
            <a className="btn btn-on-dark" href={company.worktreUrl} target="_blank" rel="noreferrer">
              Visit WorkTre
            </a>
            <Link className="btn btn-ghost-light" to="/worktre">
              See the case
            </Link>
          </div>
        </div>
        <WorkTreCase compact />
      </section>

      <section className="band">
        <div className="section-head">
          <p className="eyebrow">How a project runs</p>
          <h2>Clear scope. Weekly proof. No mystery months.</h2>
        </div>
        <ol className="process-list">
          {process.map((item) => (
            <li key={item.step}>
              <span className="mono">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="cta-band">
        <div className="cta-inner">
          <p className="eyebrow light">Next step</p>
          <h2>Have a build in mind?</h2>
          <p>Send a short brief on WhatsApp or email. We reply with whether we are the right house for it, and a path to a statement of work.</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/contact">
              Talk to OneOrbit
            </Link>
            <a className="btn btn-whatsapp" href={company.whatsappHref} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
