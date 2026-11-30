import { Link } from "react-router";
import type { Project } from "../data/types";
import { recruiterProjects } from "../data/recruiter";

export function ProjectCard({ project, compact = false }: { project: Project; compact?: boolean }) {
  const brief = recruiterProjects[project.slug];
  const tools = brief?.technologies ?? project.technologies.slice(0, 5);
  return (
    <article className={"project-card recruiter-project-card" + (compact ? " project-card--compact" : "")}>
      <div className="project-card-body">
        <div className="project-entry-heading">
          <h3><Link to={"/projects/" + project.slug}>{project.title}</Link></h3>
          <span>{brief?.role ?? project.subtitle}</span>
        </div>
        <p className="project-card-summary">{brief?.summary ?? project.summary}{brief && " " + brief.result}</p>
        <div className="project-card-footer">
          <ul className="project-entry-pills" aria-label="核心技术栈">
            {tools.map(tech => <li key={tech}>{tech}</li>)}
          </ul>
          <Link className="project-entry-cta" to={"/projects/" + project.slug}>
            详情 <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
