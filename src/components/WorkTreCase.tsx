import { company, worktreCase, worktreModules } from "../content";

type WorkTreCaseProps = {
  compact?: boolean;
};

export function WorkTreCase({ compact = false }: WorkTreCaseProps) {
  return (
    <div className={compact ? "case-stage is-compact" : "case-stage"}>
      <div className="case-screen">
        <div className="case-chrome">
          <span />
          <span />
          <span />
          <p>welcome.worktre.com</p>
        </div>
        <div className="case-body">
          <img className="case-logo" src="/worktre/logo.png" alt="WorkTre" />
          <p className="case-app-link">
            Live product at{" "}
            <a href={company.worktreAppUrl} target="_blank" rel="noreferrer">
              worktre.com
            </a>
          </p>
          <div className="case-modules">
            {worktreModules.map((mod) => (
              <article key={mod.title}>
                <h3>{mod.title}</h3>
                <p>{compact ? mod.short : mod.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
      {compact ? null : (
        <dl className="case-facts">
          <div>
            <dt>The problem</dt>
            <dd>{worktreCase.problem}</dd>
          </div>
          <div>
            <dt>What we built</dt>
            <dd>{worktreCase.built}</dd>
          </div>
          <div>
            <dt>In market</dt>
            <dd>
              {worktreCase.market}{" "}
              <a href={company.worktreUrl} target="_blank" rel="noreferrer">
                Open the product site
              </a>
            </dd>
          </div>
        </dl>
      )}
    </div>
  );
}
