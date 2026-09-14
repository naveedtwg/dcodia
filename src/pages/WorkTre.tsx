import { Link } from "react-router-dom";
import { WorkTreCase } from "../components/WorkTreCase";
import { company } from "../content";
import { usePageTitle } from "../usePageTitle";

export function WorkTre() {
  usePageTitle("WorkTre — OneOrbit Systems");

  return (
    <article className="page">
      <header className="page-hero">
        <p className="eyebrow">Product case</p>
        <h1>WorkTre is the workforce platform we built, sold, and still run.</h1>
        <p className="lede">
          This is the honest portfolio until client case studies ship. If you need attendance, payroll, and HR in one place, start on the WorkTre site. If you need something custom around it, start with us.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={company.worktreUrl} target="_blank" rel="noreferrer">
            Go to WorkTre
          </a>
          <Link className="btn btn-ghost" to="/contact">
            Implement or extend it
          </Link>
        </div>
      </header>

      <WorkTreCase />

      <section className="cta-band">
        <div className="cta-inner">
          <h2>Need WorkTre, or a system WorkTre does not cover?</h2>
          <p>
            Product questions go to WorkTre. Custom software, AI systems, integrations, and new products come to OneOrbit.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={company.worktreUrl} target="_blank" rel="noreferrer">
              Request a WorkTre demo
            </a>
            <Link className="btn btn-ghost-light" to="/contact">
              Brief a custom build
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
