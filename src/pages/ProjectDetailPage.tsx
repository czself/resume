import { Link, useParams } from "react-router";
import { ControlExplorer } from "../components/ControlExplorer";
import { ProjectVisual } from "../components/ProjectVisual";
import { ProjectCaseStudy } from "../components/ProjectCaseStudy";
import { portfolioProjects } from "../data/projects";
import { recruiterProjects } from "../data/recruiter";
import { NotFoundPage } from "./NotFoundPage";

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = portfolioProjects.find(item => item.slug === slug);
  if (!project) return <NotFoundPage />;
  const brief = recruiterProjects[project.slug];
  const nextProject = portfolioProjects[(portfolioProjects.findIndex(item => item.slug === slug) + 1) % portfolioProjects.length];

  return <article className="project-detail section-wrap recruiter-project-detail">
    <Link className="back-link" to="/projects">← 返回项目经历</Link>
    <div className="detail-heading"><h1>{project.title}</h1><p>{brief?.role ?? project.subtitle}</p></div>
    <section className="project-overview" aria-label="项目概况">
      <p>{brief?.summary ?? project.summary}{brief && " " + brief.result}</p>
      <p className="project-entry-tools">{(brief?.technologies ?? project.technologies).join(" · ")}</p>
    </section>

    <details className="project-technical" open>
      <summary><span>技术实现与测试记录</span><span className="technical-toggle-label" aria-hidden="true" /></summary>
      <div className="project-technical-content">
        <div className="detail-visual"><ProjectVisual project={project} /></div>
        {(project.slug === "rm2027-sentinel" || project.slug === "rm2026-infantry") && (
          <ControlExplorer defaultTab={project.slug === "rm2027-sentinel" ? 3 : 0} />
        )}
        {project.evidenceImages && <div className="evidence-gallery">{project.evidenceImages.map(image => <figure key={image.src}><img src={image.src} alt={image.alt} loading="lazy" /><figcaption>{image.caption}</figcaption></figure>)}</div>}
        {project.facts.length > 0 && <section className="detail-facts" aria-label="技术参数与记录">{project.facts.map(fact => <div className="detail-fact" key={fact.label}><strong>{fact.value}</strong><span>{fact.label}</span></div>)}</section>}
        {project.caseStudy ? <ProjectCaseStudy study={project.caseStudy} boundaries={project.boundaries} /> : <div className="detail-body-grid"><section><h2>{project.implementationHeading ?? "关键实现与个人工作"}</h2><ul className="detail-list">{project.highlights.map(item => <li key={item}>{item}</li>)}</ul></section><section className="boundary-section"><h2>当前进展与测试说明</h2><ul className="detail-list">{project.boundaries.map(item => <li key={item}>{item}</li>)}</ul></section></div>}
      </div>
    </details>

    {project.links.length > 0 && <section className="detail-links"><h2>代码与资料</h2><div className="detail-link-list">{project.links.map(link => <a key={link.href} href={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noreferrer" : undefined}><span>{link.label}</span><span aria-hidden="true">↗</span></a>)}</div></section>}
    <Link className="next-project" to={"/projects/" + nextProject.slug}><span>下一个项目</span><strong>{nextProject.title}</strong><i aria-hidden="true">↗</i></Link>
  </article>;
}
