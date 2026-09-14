import { Link } from "react-router-dom";
import { usePageTitle } from "../usePageTitle";

export function NotFound() {
  usePageTitle("Page not found — OneOrbit Systems");

  return (
    <article className="page page-hero">
      <p className="eyebrow">404</p>
      <h1>This page is out of orbit.</h1>
      <p className="lede">The URL does not match a studio page.</p>
      <Link className="btn btn-primary" to="/">
        Back to OneOrbit
      </Link>
    </article>
  );
}
