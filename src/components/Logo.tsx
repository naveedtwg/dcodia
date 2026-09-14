import { Link } from "react-router-dom";

type LogoProps = {
  variant?: "header" | "stacked";
};

export function Logo({ variant = "header" }: LogoProps) {
  const stacked = variant === "stacked";

  return (
    <Link
      to="/"
      className={stacked ? "logo logo-stacked" : "logo"}
      aria-label="OneOrbit Systems home"
    >
      <img
        src={stacked ? "/brand/logo.png" : "/brand/logo-h.png"}
        alt="OneOrbit Systems"
      />
    </Link>
  );
}
