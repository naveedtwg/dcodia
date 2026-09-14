export function OrbitField() {
  return (
    <div className="orbit-field" aria-hidden="true">
      <span className="orbit-glow" />
      <svg className="orbit-svg" viewBox="0 0 640 640">
        <ellipse className="ring ring-a" cx="320" cy="320" rx="280" ry="108" />
        <ellipse className="ring ring-b" cx="320" cy="320" rx="280" ry="108" />
        <circle className="ring ring-c" cx="320" cy="320" r="196" />
        <circle className="ring ring-d" cx="320" cy="320" r="86" />
        <g className="sat sat-a">
          <circle cx="600" cy="320" r="6" />
        </g>
        <g className="sat sat-b">
          <circle cx="124" cy="320" r="4" />
        </g>
      </svg>
    </div>
  );
}
