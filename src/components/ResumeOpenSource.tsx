import { mergedContributions } from "../data/open-source";

function splitLead(text: string) {
  const idx = text.indexOf("：");
  if (idx > 0 && idx <= 18) {
    return { lead: text.slice(0, idx + 1), rest: text.slice(idx + 1) };
  }
  return { lead: "", rest: text };
}

export function ResumeOpenSource({ compact = false }: { compact?: boolean }) {
  return (
    <section className="resume-section resume-open-source">
      <h2>
        <span>上游开源贡献</span>
        <small>OPEN SOURCE · MERGED</small>
      </h2>
      {compact ? (
        <ul className="resume-oss-compact">
          {mergedContributions.map((item) => (
            <li key={item.slug}>
              <a href={item.url} target="_blank" rel="noreferrer">
                {item.compactLabel}
              </a>
              ：{item.compactText}
            </li>
          ))}
        </ul>
      ) : (
        <div className="resume-projects">
          {mergedContributions.map((item) => (
            <div className="resume-project" key={item.slug}>
              <div className="resume-project-heading">
                <div className="resume-project-title">
                  <strong>
                    <a href={item.url} target="_blank" rel="noreferrer">
                      {item.title} · PR #{item.pr}
                    </a>
                  </strong>
                  <span className="resume-project-repo">{item.repository}</span>
                </div>
                <span className="resume-project-period">{item.role}</span>
              </div>
              <ul>
                {item.bullets.map((bullet) => {
                  const { lead, rest } = splitLead(bullet);
                  return (
                    <li key={bullet}>
                      {lead && <strong>{lead}</strong>}
                      {rest}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
