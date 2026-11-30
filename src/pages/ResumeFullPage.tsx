import { Link } from "react-router";
import { ResumeNavigation } from "../components/ResumeNavigation";
import { ResumeOpenSource } from "../components/ResumeOpenSource";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { publicAsset, resumeDocumentVersion } from "../data/assets";
import { campusExperience, certifications, competitionHonors, roboticsTraining } from "../data/achievements";
import { expandedPractices, expandedProjects, expandedSkills, expandedSummary } from "../data/resume-expanded";
import { resumeProjectPeriods } from "../data/resume";

function FullProjects({ slugs }: { slugs: (keyof typeof expandedProjects)[] }) {
  return <div className="resume-projects">{slugs.map((slug) => {
    const project = projects.find((item) => item.slug === slug)!;
    const detail = expandedProjects[slug];
    return <div className="resume-project" key={slug}>
      <div className="resume-project-heading"><strong>{project.title}</strong><span>{detail.role}{resumeProjectPeriods[slug] && ` · ${resumeProjectPeriods[slug]}`}</span></div>
      <ul>{detail.bullets.map((item) => <li key={item}>{item}</li>)}</ul>
    </div>;
  })}</div>;
}

export function ResumeFullPage() {
  return (
    <div className="resume-page section-wrap resume-page--full">
      <ResumeNavigation />
      <div className="resume-toolbar no-print">
        <span className="section-index"><span>完整经历版</span><i /> A4 / 2 PAGES</span>
        <div className="resume-actions">
          <a className="button button-primary" href={publicAsset(`resume-full.pdf?v=${resumeDocumentVersion}`)} download="施震-嵌入式与机器人电控完整简历.pdf">下载完整版 PDF <span aria-hidden="true">↓</span></a>
          <a className="button button-quiet" href={publicAsset(`resume-full.docx?v=${resumeDocumentVersion}`)} download="施震-嵌入式与机器人电控完整简历.docx">完整版 Word <span aria-hidden="true">↓</span></a>
          <Link className="button button-quiet" to="/resume">一页投递版 <span aria-hidden="true">↗</span></Link>
          <button className="button button-quiet" type="button" onClick={() => window.print()}>打印 <span aria-hidden="true">↗</span></button>
        </div>
      </div>
      <div className="resume-full-sheets">
        <article className="resume-sheet">
          <header className="resume-header"><h1>{profile.name}</h1><p>{profile.target} <span>·</span> {profile.classYear} <span>·</span> {profile.availability} <span>·</span> {profile.location}</p></header>
          <div className="resume-contact">
            <div className="resume-contact-row"><a href={"tel:" + profile.phone}>{profile.phone}</a>{profile.emails.map((email) => <a key={email} href={"mailto:" + email}>{email}</a>)}</div>
            <div className="resume-contact-row"><a href={profile.github}>github.com/czself</a><a href={profile.gitee}>gitee.com/sz___sz</a></div>
          </div>
          <section className="resume-section resume-education-section"><h2>教育经历</h2><div className="resume-education"><strong>{profile.education}</strong><span>{profile.graduation}</span></div></section>
          <section className="resume-section"><h2>个人简介</h2><p>{profile.internshipSchedule}。{expandedSummary}</p></section>
          <section className="resume-section"><h2>RoboMaster 项目经历</h2><FullProjects slugs={["rm2027-sentinel", "rm2026-infantry"]} /></section>
          <section className="resume-section"><h2>竞赛荣誉与资质</h2><div className="resume-awards">{competitionHonors.map((honor) => <div className="resume-award" key={honor.event}><strong>{honor.result}</strong><span>{honor.event}{honor.status && `（${honor.status}）`}</span></div>)}{certifications.map((cert) => <div className="resume-award" key={cert.title}><strong>{cert.detail}</strong><span>{cert.title}</span></div>)}</div></section>
        </article>
        <article className="resume-sheet">
          <ResumeOpenSource />
          <section className="resume-section"><h2>底层固件与系统工程</h2>{expandedPractices.map((item) => <p key={item}>{item}</p>)}</section>
          <section className="resume-section"><h2>校园经历</h2><p><strong>{campusExperience.role}</strong> · {campusExperience.foundingLabel}创立，{campusExperience.focus}</p><p>{campusExperience.selection}完成{roboticsTraining.organizer}「{roboticsTraining.title}」{roboticsTraining.hours} 学时课程，考核合格结业。</p><p className="resume-training-date">研修时间：{roboticsTraining.dates}</p></section>
          <section className="resume-section"><h2>技术能力</h2><div className="resume-skills">{expandedSkills.map((skill) => <p key={skill.label}><strong>{skill.label}：</strong>{skill.text}</p>)}</div></section>
        </article>
      </div>
      <p className="resume-note no-print">完整经历版展开控制、联调和验证细节。<Link to="/resume">一页投递版</Link>与<Link to="/projects">项目档案</Link>也可分别查看。</p>
    </div>
  );
}
