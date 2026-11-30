import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { ProjectCaseStudy as CaseStudy } from "../data/types";

const sections = [
  ["context", "背景与职责"], ["architecture", "控制链路"], ["contributions", "方案与贡献"], ["results", "结果与记录"], ["foundation", "进展与基础"],
] as const;

export function ProjectCaseStudy({ study, boundaries }: { study: CaseStudy; boundaries: string[] }) {
  const [activeSection, setActiveSection] = useState<string>("case-context");
  useEffect(() => {
    setActiveSection("case-context");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActiveSection(entry.target.id);
    }, { rootMargin: "-110px 0px -55% 0px", threshold: 0 });
    document.querySelectorAll("[data-case-section]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [study]);

  function jumpTo(id: string) {
    const section = document.getElementById(id);
    setActiveSection(id);
    section?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    section?.focus({ preventScroll: true });
  }

  return (
    <div className="case-layout">
      <nav className="case-navigation" aria-label="项目章节导航"><span>项目内容</span>{sections.map(([id, label], index) => <button type="button" key={id} aria-current={activeSection === "case-" + id ? "location" : undefined} onClick={() => jumpTo("case-" + id)}><span>0{index + 1}</span>{id === "architecture" ? (study.architecture.flowLabel ?? label) : label}</button>)}<Link to="/evidence">测试记录 <span aria-hidden="true">↗</span></Link></nav>
      <div className="project-case-study">
      <section className="case-section case-context" id="case-context" data-case-section tabIndex={-1}>
        <div className="section-index"><span>01</span><i /> CONTEXT</div>
        <h2>项目背景与目标</h2>
        <p className="case-role">{study.role}</p>
        <p>{study.background}</p>
      </section>
      <section className="case-section case-architecture" id="case-architecture" data-case-section tabIndex={-1}>
        <div className="section-index"><span>02</span><i /> ARCHITECTURE</div>
        <h2>{study.architecture.title}</h2>
        <p>{study.architecture.summary}</p>
        <ol className="case-flow" aria-label={study.architecture.flowLabel ?? "控制链路"}>
          {study.architecture.flow.map((step, index) => (
            <li key={step.label}>
              <span className="case-flow-label">{String(index + 1).padStart(2, "0")} / {step.label}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="case-section case-contributions" id="case-contributions" data-case-section tabIndex={-1}>
        <div className="section-index"><span>03</span><i /> CONTRIBUTIONS</div>
        <h2>方案与个人贡献</h2>
        <div className="case-decisions">
          {study.decisions.map((decision, index) => (
            <article className="case-decision" key={decision.title}>
              <span className="case-decision-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{decision.title}</h3>
              <dl>
                <dt>问题</dt><dd>{decision.problem}</dd>
                <dt>实现</dt><dd>{decision.implementation}</dd>
                <dt>结果</dt><dd>{decision.result}</dd>
              </dl>
            </article>
          ))}
        </div>
      </section>
      <section className="case-section case-evidence" id="case-results" data-case-section tabIndex={-1}>
        <div className="section-index"><span>04</span><i /> RESULTS & EVIDENCE</div>
        <h2>结果与证据</h2>
        <div className="case-results">
          {study.results.map((result) => (
            <article key={result.title}>
              <span className="eyebrow">{result.label}</span>
              <h3>{result.title}</h3>
              <p>{result.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="case-section case-collaboration" id="case-foundation" data-case-section tabIndex={-1}>
        <div className="section-index"><span>05</span><i /> ROLE & FOUNDATION</div>
        <h2>个人职责与技术基础</h2>
        <p>{study.collaboration}</p>
        <div className="case-progress">
          <h3>当前进展与验证范围</h3>
          <ul className="detail-list">{boundaries.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>
      </div>
    </div>
  );
}
