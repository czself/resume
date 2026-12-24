import { Link } from "react-router";
import { ResumeNavigation } from "../components/ResumeNavigation";
import { ResumeOpenSource } from "../components/ResumeOpenSource";
import { profile } from "../data/profile";
import { publicAsset, resumeDocumentVersion } from "../data/assets";
import { campusExperience, certifications, competitionHonors, roboticsTraining } from "../data/achievements";
import {
  resumeEducationMeta,
  resumeProjectsOnePage,
  resumeSkills,
  resumeSummary,
} from "../data/resume";

export function ResumePage() {
  return (
    <div className="resume-page section-wrap">
      <ResumeNavigation />
      <div className="resume-toolbar no-print">
        <span className="section-index">
          <span>RESUME</span>
          <i /> ONE PAGE / A4
        </span>
        <div className="resume-actions">
          <Link className="button button-quiet" to="/resume/full">
            完整经历版 <span aria-hidden="true">↗</span>
          </Link>
          <a
            className="button button-primary"
            href={publicAsset(`resume.pdf?v=${resumeDocumentVersion}`)}
            download="施震-嵌入式与机器人电控简历.pdf"
          >
            下载 PDF <span aria-hidden="true">↓</span>
          </a>
          <a
            className="button button-quiet"
            href={publicAsset(`resume.docx?v=${resumeDocumentVersion}`)}
            download="施震-嵌入式与机器人电控简历.docx"
          >
            可编辑 Word <span aria-hidden="true">↓</span>
          </a>
          <button className="button button-quiet" type="button" onClick={() => window.print()}>
            打印 <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>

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
          <p className="resume-summary-text">{resumeSummary}</p>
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
            <span>核心项目经历</span>
            <small>PROJECTS</small>
          </h2>
          <div className="resume-projects">
            {resumeProjectsOnePage.map((project) => (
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
        </section>

        <ResumeOpenSource compact />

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
          <div className="resume-campus-compact">
            <p>
              <strong>{campusExperience.role}</strong>（{campusExperience.foundingLabel}创立）：累计招募 60+ 人，组织 3 次讲座与校内赛，以自编 68 讲 STM32 双轨教材开展日常培训；受学校选派参加
              <strong>{roboticsTraining.organizer}具身智能师资研修</strong>（2026.10，{roboticsTraining.hours} 学时考核结业）。
            </p>
          </div>
        </section>

        <section className="resume-section">
          <h2>
            <span>技术能力</span>
            <small>TECHNICAL SKILLS</small>
          </h2>
          <div className="resume-skills">
            {resumeSkills.map((skill) => (
              <p key={skill.label}>
                <strong>{skill.label}：</strong>
                {skill.text}
              </p>
            ))}
          </div>
        </section>
      </article>

      <p className="resume-note no-print">
        项目源码、实车测试数据与验证范围可在<Link to="/projects">项目档案</Link>中查看。PDF 与 Word 与当前页面内容完全一致。
      </p>
    </div>
  );
}
