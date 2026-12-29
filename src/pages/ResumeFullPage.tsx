import { Link } from "react-router";
import { ResumeNavigation } from "../components/ResumeNavigation";
import { ResumeOpenSource } from "../components/ResumeOpenSource";
import { profile } from "../data/profile";
import { publicAsset, resumeDocumentVersion } from "../data/assets";
import { campusExperience, certifications, competitionHonors, roboticsTraining } from "../data/achievements";
import { resumeEducationMeta, type ResumeProjectItem } from "../data/resume";
import {
  expandedPage1Projects,
  expandedPage2Projects,
  expandedSkills,
  expandedSummary,
} from "../data/resume-expanded";

function ProjectBlock({ items }: { items: ResumeProjectItem[] }) {
  return (
    <div className="resume-projects">
      {items.map((project) => (
        <div className="resume-project" key={project.id}>
          <div className="resume-project-heading">
            <div className="resume-project-title">
              <strong>{project.title}</strong>
              <span className="resume-project-role">{project.role}</span>
              {project.repoUrl && project.repoLabel && (
                <a
                  className="resume-project-repo"
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {project.repoLabel}
                </a>
              )}
            </div>
            <span className="resume-project-period">{project.period}</span>
          </div>
          <p className="resume-project-stack">{project.stack}</p>
          <ul>
            {project.bullets.map((b) => (
              <li key={b.lead}>
                <strong>{b.lead}：</strong>
                {b.body}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function ResumeFullPage() {
  return (
    <div className="resume-page section-wrap resume-page--full">
      <ResumeNavigation />
      <div className="resume-toolbar no-print">
        <span className="section-index">
          <span>完整经历版</span>
          <i /> A4 / 2 PAGES
        </span>
        <div className="resume-actions">
          <a
            className="button button-primary"
            href={publicAsset(`resume-full.pdf?v=${resumeDocumentVersion}`)}
            download="施震-嵌入式与机器人电控完整简历.pdf"
          >
            下载完整版 PDF <span aria-hidden="true">↓</span>
          </a>
          <a
            className="button button-quiet"
            href={publicAsset(`resume-full.docx?v=${resumeDocumentVersion}`)}
            download="施震-嵌入式与机器人电控完整简历.docx"
          >
            完整版 Word <span aria-hidden="true">↓</span>
          </a>
          <Link className="button button-quiet" to="/resume">
            一页投递版 <span aria-hidden="true">↗</span>
          </Link>
          <button className="button button-quiet" type="button" onClick={() => window.print()}>
            打印 <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>

      <div className="resume-full-sheets">
        <article className="resume-sheet">
          <header className="resume-header">
            <div className="resume-identity">
              <h1>{profile.name}</h1>
              <p className="resume-tagline">
                {profile.target}
                <span>·</span>
                {profile.classYear}
                <span>·</span>
                {profile.availability}
                <span>·</span>
                {profile.location}
              </p>
            </div>
            <div className="resume-contact-inline">
              <a href={"tel:" + profile.phone}>{profile.phone}</a>
              <span aria-hidden="true">·</span>
              <a href={"mailto:" + profile.emails[0]}>{profile.emails[0]}</a>
              <span aria-hidden="true">·</span>
              <a href={profile.github} target="_blank" rel="noreferrer">
                github.com/czself
              </a>
              <span aria-hidden="true">·</span>
              <a href="https://czself.github.io/resume/" target="_blank" rel="noreferrer">
                czself.github.io/resume
              </a>
            </div>
          </header>

          <section className="resume-section resume-summary-section">
            <p className="resume-summary-text">{expandedSummary}</p>
          </section>

          <section className="resume-section resume-education-section">
            <h2>
              <span>教育经历</span>
              <small>EDUCATION</small>
            </h2>
            <div className="resume-education">
              <strong>{profile.education}</strong>
              <span className="resume-project-period">2025.09 – 2029.06</span>
            </div>
            <p className="resume-edu-meta">{resumeEducationMeta}</p>
          </section>

          <section className="resume-section">
            <h2>
              <span>RoboMaster 多平台整车电控与实车导航</span>
              <small>ROBOTICS &amp; CONTROL</small>
            </h2>
            <ProjectBlock items={expandedPage1Projects} />
          </section>
        </article>

        <article className="resume-sheet resume-sheet--page2">
          <ResumeOpenSource />

          <section className="resume-section">
            <h2>
              <span>实车巡检系统与底层固件工程</span>
              <small>INSPECTION &amp; FIRMWARE</small>
            </h2>
            <ProjectBlock items={expandedPage2Projects} />
          </section>

          <section className="resume-section">
            <h2>
              <span>竞赛荣誉与校园实践</span>
              <small>HONORS &amp; CAMPUS</small>
            </h2>
            <div className="resume-awards-grid">
              {competitionHonors.map((honor) => (
                <div className="resume-award-cell" key={honor.event}>
                  <strong>{honor.result}</strong>
                  <span>
                    {honor.event}
                    {honor.status && `（${honor.status}）`}
                  </span>
                </div>
              ))}
              {certifications.map((cert) => (
                <div className="resume-award-cell" key={cert.title}>
                  <strong>{cert.detail}</strong>
                  <span>{cert.title}</span>
                </div>
              ))}
            </div>
            <div className="resume-campus-compact resume-campus-list">
              <p>
                <strong>{campusExperience.role}</strong>（{campusExperience.foundingLabel}创立）：{campusExperience.focus}
              </p>
              <p>
                <strong>{roboticsTraining.organizer}具身智能师资研修</strong>（{roboticsTraining.dates}）：{campusExperience.selection}完成「{roboticsTraining.title}」{roboticsTraining.hours} 学时课程，考核合格结业。
              </p>
            </div>
          </section>

          <section className="resume-section">
            <h2>
              <span>技术能力矩阵</span>
              <small>TECHNICAL SKILLS</small>
            </h2>
            <div className="resume-skills">
              {expandedSkills.map((skill) => (
                <p key={skill.label}>
                  <strong>{skill.label}：</strong>
                  {skill.text}
                </p>
              ))}
            </div>
          </section>
        </article>
      </div>

      <p className="resume-note no-print">
        完整经历版展开重装八电机底盘、三项上游开源 PR 与实车验证细节。<Link to="/resume">一页投递版</Link>与
        <Link to="/projects">项目档案</Link>也可分别查看。
      </p>
    </div>
  );
}
