import { Link } from "react-router-dom";
import { company } from "../content";
import { usePageTitle } from "../usePageTitle";

export function About() {
  usePageTitle("About — OneOrbit Systems");

  return (
    <article className="page">
      <header className="page-hero about-hero">
        <div>
          <p className="eyebrow">About</p>
          <h1>One company. Builds, products, and AI systems that stay in orbit.</h1>
          <p className="lede">
            OneOrbit Systems is a software house in {company.location}. We take on custom software, ecommerce systems, and web applications, generate AI-powered systems for real operations, and market our own products — starting with WorkTre.
          </p>
        </div>
        <figure className="brand-plate">
          <img src="/brand/logo.png" alt="OneOrbit Systems logo" />
        </figure>
      </header>

      <section className="split-panel">
        <div>
          <h2>Why the name</h2>
          <p>
            An orbit is a path you can hold. Client work funds the studio. Products compound the brand. Neither is a side project. We keep both moving instead of stalling one to chase the other.
          </p>
        </div>
        <div>
          <h2>How we work</h2>
          <p>
            Small team, written scope, weekly demos. AI speeds generation; it does not replace a statement of work. We would rather decline a project than disappear into a six-month fog.
          </p>
        </div>
      </section>

      <section className="note-card">
        <h2>Based in Lahore, available for remote delivery</h2>
        <p>
          Local companies can sit with us. International teams get the same cadence over a staging URL and a standing call. English-language delivery, Pakistani engineering base.
        </p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/contact">
            Start a conversation
          </Link>
          <a className="btn btn-ghost" href={company.worktreUrl} target="_blank" rel="noreferrer">
            WorkTre product site
          </a>
        </div>
      </section>
    </article>
  );
}
