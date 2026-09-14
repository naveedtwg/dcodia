import { Link } from "react-router-dom";
import { company, nav } from "../content";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Logo variant="stacked" />
          <p className="footer-lede">
            A software house in {company.location}. We take on custom builds, ecommerce, and AI systems, and market our own products, starting with WorkTre.
          </p>
        </div>
        <div>
          <p className="footer-label">Studio</p>
          <ul>
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-label">Product</p>
          <ul>
            <li>
              <a href={company.worktreUrl} target="_blank" rel="noreferrer">
                WorkTre
              </a>
            </li>
            <li>
              <a href={company.worktreUrl} target="_blank" rel="noreferrer">
                Request a WorkTre demo
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="footer-label">Contact</p>
          <ul>
            <li>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </li>
            <li>
              <a href={company.whatsappHref} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            </li>
            <li>
              <a href={company.phoneHref}>{company.phoneDisplay}</a>
            </li>
            <li>{company.location}</li>
          </ul>
        </div>
      </div>
      <div className="footer-base">
        <span>© {new Date().getFullYear()} {company.name}</span>
        <span>WorkTre is a product of OneOrbit Systems</span>
      </div>
    </footer>
  );
}
