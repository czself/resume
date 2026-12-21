import { mergedContributions } from "../data/open-source";

export function ResumeOpenSource({ compact = false }: { compact?: boolean }) {
  return <section className="resume-section resume-open-source">
    <h2>开源贡献</h2>
    {compact ? mergedContributions.map(item => (
      <p key={item.slug}><a href={item.url} target="_blank" rel="noreferrer">{item.compactLabel}</a> {item.compactText}</p>
    )) : (
      <div className="resume-projects">
        {mergedContributions.map(item => (
          <div className="resume-project" key={item.slug}>
            <div className="resume-project-heading">
              <strong><a href={item.url} target="_blank" rel="noreferrer">{item.title} · PR #{item.pr}</a></strong>
              <span>{item.role}</span>
            </div>
            <ul>{item.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
          </div>
        ))}
      </div>
    )}
  </section>;
}
