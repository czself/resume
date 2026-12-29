import { useMemo, useState } from "react";
import { Link } from "react-router";
import { ProjectCard } from "../components/ProjectCard";
import { ProjectVisual } from "../components/ProjectVisual";
import { portfolioProjects } from "../data/projects";

const filters = [
  { key: "All", label: "全部项目" },
  { key: "RM", label: "RoboMaster" },
  { key: "Robotics", label: "机器人" },
  { key: "Embedded", label: "嵌入式" },
  { key: "OpenSource", label: "开源贡献" },
] as const;
type Filter = (typeof filters)[number]["key"];
function matchesFilter(slug: string, category: string, filter: Filter) {
  return filter === "All" || (filter === "RM" ? slug.startsWith("rm202") : category === filter);
}

export function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const visibleProjects = useMemo(() => {
    const search = query.trim().toLocaleLowerCase();
    return portfolioProjects.filter(project => matchesFilter(project.slug, project.category, activeFilter) && (!search || [project.title, project.subtitle, project.summary, ...project.technologies].join(" ").toLocaleLowerCase().includes(search)));
  }, [activeFilter, query]);

  return (
    <div className="page-shell section-wrap projects-page">
      <div className="page-heading"><h1>项目经历</h1><p>重点展示 RoboMaster 电控，补充机器人项目与开源贡献。</p></div>
      <div className="archive-intro"><span>共 {portfolioProjects.length} 个项目，按方向或技术关键词筛选</span><Link className="text-link" to="/evidence">技术与测试资料 <span aria-hidden="true">↗</span></Link></div>
      <div className="archive-controls"><div className="project-filter" role="group" aria-label="按项目方向筛选">{filters.map(filter => <button type="button" key={filter.key} className={activeFilter === filter.key ? "filter-button is-active" : "filter-button"} aria-pressed={activeFilter === filter.key} onClick={() => setActiveFilter(filter.key)}>{filter.label}<span>{String(portfolioProjects.filter(project => matchesFilter(project.slug, project.category, filter.key)).length).padStart(2, "0")}</span></button>)}</div><label className="project-search"><span>搜索项目或技术</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="如 STM32、CAN、939、4162" /></label></div>
      <p className="archive-count" role="status">共 {visibleProjects.length} 个项目{query.trim() && ` · 搜索“${query.trim()}”`}</p>
      <div className="project-grid project-grid--archive">
        {visibleProjects.map(project => (
          <div className="home-project-item" key={project.slug}>
            <Link className="home-project-visual" to={"/projects/" + project.slug} aria-label={"查看 " + project.title}>
              <ProjectVisual project={project} compact />
            </Link>
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
      {visibleProjects.length === 0 && <div className="archive-empty"><h2>暂未找到匹配项目</h2><p>可以换一个技术关键词，或重置筛选查看全部项目。</p><button type="button" className="button button-quiet" onClick={() => { setActiveFilter("All"); setQuery(""); }}>重置筛选</button></div>}
      <p className="archive-note">各项目附有代码与测试记录，可查看实现细节和当前进展。</p>
    </div>
  );
}
