import { NavLink } from "react-router";

export function ResumeNavigation() {
  return (
    <div className="resume-introduction no-print">
      <div>
        <p className="section-label">RESUME / SHI ZHEN</p>
        <h2>嵌入式与机器人电控简历</h2>
        <p>一页精排投递版与两页完整经历版均已同步最新项目，提供 PDF 与可编辑 Word 下载。</p>
      </div>
      <nav aria-label="选择简历版本">
        <NavLink end to="/resume" className={({ isActive }) => (isActive ? "resume-version is-active" : "resume-version")}>
          <span>01 / 一页投递版</span>
          <strong>RM 全栈 · Bootloader/OTA · 三项上游 PR</strong>
        </NavLink>
        <NavLink to="/resume/full" className={({ isActive }) => (isActive ? "resume-version is-active" : "resume-version")}>
          <span>02 / 两页完整经历版</span>
          <strong>含 RM2027 重装八电机底盘与完整验证</strong>
        </NavLink>
      </nav>
    </div>
  );
}
