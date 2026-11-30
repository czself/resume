import { Link } from "react-router";
import { ResumeNavigation } from "../components/ResumeNavigation";
import { ResumeOpenSource } from "../components/ResumeOpenSource";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { publicAsset, resumeDocumentVersion } from "../data/assets";
import { campusExperience, certifications, competitionHonors, roboticsTraining } from "../data/achievements";
import { resumeDetails, resumeProjectOrder, resumeProjectPeriods, resumeSkills, resumeSummary } from "../data/resume";

const resumeProjects = resumeProjectOrder.map((slug) => projects.find((project) => project.slug === slug)!);

export function ResumePage() {
  return (
    <div className="resume-page section-wrap">
      <ResumeNavigation />
      <div className="resume-toolbar no-print">
        <span className="section-index"><span>RESUME</span><i /> ONE PAGE / A4</span>
        <div className="resume-actions">
          <Link className="button button-quiet" to="/resume/full">完整经历版 <span aria-hidden="true">↗</span></Link>
          <a className="button button-primary" href={publicAsset(`resume.pdf?v=${resumeDocumentVersion}`)} download="施震-RoboMaster电控重点简历.pdf">
            下载 PDF <span aria-hidden="true">↓</span>
          </a>
          <a className="button button-quiet" href={publicAsset(`resume.docx?v=${resumeDocumentVersion}`)} download="施震-RoboMaster电控重点简历.docx">
            可编辑 Word <span aria-hidden="true">↓</span>
          </a>
          <button className="button button-quiet" type="button" onClick={() => window.print()}>
            打印 <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
      <article className="resume-sheet">
        <header className="resume-header">
          <h1>{profile.name}</h1>
          <p>{profile.target} <span>·</span> {profile.classYear} <span>·</span> {profile.availability} <span>·</span> {profile.location}</p>
        </header>
        <div className="resume-contact">
          <div className="resume-contact-row">
            <a href={"tel:" + profile.phone}>{profile.phone}</a>
            {profile.emails.map((email) => <a key={email} href={"mailto:" + email}>{email}</a>)}
          </div>
          <div className="resume-contact-row">
            <a href={profile.github}>github.com/czself</a>
            <a href={profile.gitee}>gitee.com/sz___sz</a>
          </div>
        </div>
        <section className="resume-section resume-education-section">
          <h2>教育经历</h2>
          <div className="resume-education"><strong>{profile.education}</strong><span>{profile.graduation}</span></div>
        </section>
        <section className="resume-section">
          <h2>个人简介</h2>
          <p>{profile.internshipSchedule}。{resumeSummary}</p>
        </section>
        <section className="resume-section">
          <h2>项目经历</h2>
          <div className="resume-projects">
            {resumeProjects.map((project) => (
              <div className="resume-project" key={project.slug}>
                <div className="resume-project-heading"><strong>{project.title}</strong><span>{resumeDetails[project.slug].role}{resumeProjectPeriods[project.slug] && ` · ${resumeProjectPeriods[project.slug]}`}</span></div>
                <ul>{resumeDetails[project.slug].bullets.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>
        <ResumeOpenSource compact />
        <section className="resume-section">
          <h2>竞赛荣誉与资质</h2>
          <div className="resume-awards">
            {competitionHonors.map((honor) => (
              <div className="resume-award" key={honor.event}><strong>{honor.result}</strong><span>{honor.event}{honor.status && `（${honor.status}）`}</span></div>
            ))}
            {certifications.map((cert) => (
              <div className="resume-award" key={cert.title}><strong>{cert.detail}</strong><span>{cert.title}</span></div>
            ))}
          </div>
        </section>
        <section className="resume-section">
          <h2>校园经历</h2>
          <p><strong>{campusExperience.role}</strong> · {campusExperience.foundingLabel}创立，{campusExperience.focus}</p>
          <p>受学校选派，与教师共同参加{roboticsTraining.organizer}机器人二次开发及具身智能研修（2026.10.26-29），完成 {roboticsTraining.hours} 学时课程并考核合格。</p>
        </section>
        <section className="resume-section">
          <h2>技术能力</h2>
          <div className="resume-skills">
            {resumeSkills.map((skill) => <p key={skill.label}><strong>{skill.label}：</strong>{skill.text}</p>)}
          </div>
        </section>
      </article>
      <p className="resume-note no-print">项目源码、仿真报告和验证范围可在<Link to="/projects">项目档案</Link>中查看。PDF 与 Word 提供相同的简历内容。</p>
    </div>
  );
}
