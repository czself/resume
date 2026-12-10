import { NavLink } from "react-router";

export function ResumeNavigation() {
  return <div className="resume-introduction no-print">
    <div><p className="section-label">RESUME / SHI ZHEN</p><h2>嵌入式与机器人电控简历</h2><p>选择一页快速了解，或阅读两页完整项目经历；两个版本均提供 PDF 和可编辑 Word。</p></div>
    <nav aria-label="选择简历版本"><NavLink end to="/resume" className={({ isActive }) => isActive ? "resume-version is-active" : "resume-version"}><span>01 / 一页投递版</span><strong>RoboMaster 与核心能力</strong></NavLink><NavLink to="/resume/full" className={({ isActive }) => isActive ? "resume-version is-active" : "resume-version"}><span>02 / 两页完整经历版</span><strong>完整项目、底层固件与校园实践</strong></NavLink></nav>
  </div>;
}
