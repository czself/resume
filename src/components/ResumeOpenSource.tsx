import { gazeboContribution as contribution } from "../data/open-source";

export function ResumeOpenSource({ compact = false }: { compact?: boolean }) {
  return <section className="resume-section resume-open-source">
    <h2>开源贡献</h2>
    {compact ? <p><a href={contribution.url} target="_blank" rel="noreferrer">{contribution.compactLabel}</a>：{contribution.compactText}</p> : <div className="resume-project">
      <div className="resume-project-heading"><strong><a href={contribution.url} target="_blank" rel="noreferrer">{contribution.title} · PR #{contribution.pr}</a></strong><span>{contribution.role}</span></div>
      <ul>{contribution.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
    </div>}
  </section>;
}
