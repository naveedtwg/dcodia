import { Link } from "react-router-dom";
import { SystemsGrid } from "../components/SystemsGrid";
import { aiBriefs, services } from "../content";
import { usePageTitle } from "../usePageTitle";

export function Services() {
  usePageTitle("Services — OneOrbit Systems");

  return (
    <article className="page">
      <header className="page-hero">
        <p className="eyebrow">Services</p>
        <h1>We build the software — and the AI systems — your operation actually runs on.</h1>
        <p className="lede">
          Hire OneOrbit for a defined product: a web app, an ecommerce system, a SaaS, an internal tool, or an AI system we generate and harden for production. If it is a vague “AI transformation,” we will say so.
        </p>
      </header>

      <aside className="generation-statement">
        <p className="eyebrow">System generation</p>
        <p>
          AI drafts and assembles application modules, APIs, and interfaces. We then harden that output into software with tests, access control, and handover. The model is a component. The system is the deliverable.
        </p>
      </aside>

      <div className="detail-stack">
        {services.map((service) => (
          <section key={service.id} className="detail-block" id={service.id}>
            <span className="mono">{service.number}</span>
            <h2>{service.title}</h2>
            <p className="lede">{service.summary}</p>
            <ul className="check-list">
              {service.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {service.id === "ai" ? (
              <div className="brief-grid on-paper">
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
            ) : null}
          </section>
        ))}
      </div>

      <section className="systems-block">
        <div className="section-head">
          <p className="eyebrow">Systems we build</p>
          <h2>Ecommerce, ops, and the software around a sale.</h2>
        </div>
        <SystemsGrid />
      </section>

      <section className="note-card">
        <h2>Engagements we take</h2>
        <p>
          Fixed-scope builds with a written statement of work. Paid discovery when the problem is still fuzzy. Retainers after launch for teams that want us in the loop. We do not start unpaid trial projects.
        </p>
        <Link className="btn btn-primary" to="/contact">
          Request a proposal
        </Link>
      </section>
    </article>
  );
}
