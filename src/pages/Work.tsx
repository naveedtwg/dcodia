import { Link } from "react-router-dom";
import { WorkTreCase } from "../components/WorkTreCase";
import { company } from "../content";
import { usePageTitle } from "../usePageTitle";

const capabilities = [
  {
    title: "Operational web platforms",
    text: "Role-based apps for staff, customers, and admins — the kind of software a business logs into every day.",
  },
  {
    title: "Ecommerce systems",
    text: "Storefronts, dealer portals, inventory, and fulfillment. Catalog to cash, including COD and courier flows.",
  },
  {
    title: "SaaS that can be sold",
    text: "Multi-tenant products with onboarding and billing. WorkTre is the proof we will put our own name on a product.",
  },
  {
    title: "Workforce & HR systems",
    text: "Attendance, payroll-adjacent workflows, and desktop companions. Natural work for a house that already ships WorkTre.",
  },
  {
    title: "AI systems & generation",
    text: "Copilots, document intelligence, and generation pipelines wired into products and operations. The model is a component. We ship the system around it.",
  },
  {
    title: "Integrations",
    text: "Connect the new system to what you already pay for — banks, devices, HR files, model APIs, and internal services.",
  },
];

export function Work() {
  usePageTitle("Work — OneOrbit Systems");

  return (
    <article className="page">
      <header className="page-hero">
        <p className="eyebrow">Work</p>
        <h1>The work we put our name on.</h1>
        <p className="lede">
          Public client case studies will land here as they ship. Until then, the honest portfolio is WorkTre — a product we built, maintain, and sell.
        </p>
      </header>

      <section className="note-card">
        <p className="mono">Flagship product</p>
        <h2>WorkTre</h2>
        <p>
          Workforce software for teams that outgrew spreadsheets: attendance, payroll, HR, and a Windows desktop app. Built here. In market now.
        </p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/worktre">
            Read the case
          </Link>
          <a className="btn btn-ghost" href={company.worktreUrl} target="_blank" rel="noreferrer">
            Open the product
          </a>
        </div>
      </section>

      <WorkTreCase />

      <section className="capability-list">
        {capabilities.map((item, index) => (
          <article key={item.title}>
            <span className="mono">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </div>
          </article>
        ))}
      </section>

      <p className="closing">
        If you have a similar problem, <Link to="/contact">send the brief</Link>. If you specifically want WorkTre, go straight to{" "}
        <a href={company.worktreUrl} target="_blank" rel="noreferrer">
          welcome.worktre.com
        </a>
        .
      </p>
    </article>
  );
}
