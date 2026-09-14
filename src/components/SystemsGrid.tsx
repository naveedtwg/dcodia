import { buildSystems } from "../content";

export function SystemsGrid() {
  return (
    <div className="system-grid">
      {buildSystems.map((item, index) => (
        <article key={item.id} className="system-card">
          <span className="mono">{String(index + 1).padStart(2, "0")}</span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>
      ))}
    </div>
  );
}
