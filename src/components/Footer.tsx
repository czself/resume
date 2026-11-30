import { Link } from "react-router";
import { profile } from "../data/profile";

export function Footer() {
  return <footer className="site-footer personal-footer">
    <div className="footer-grid">
      <div>
        <strong className="footer-brand">施震 · Shi Zhen</strong>
        <p className="footer-tagline">嵌入式软件 · 机器人电控 · ROS2 / 导航系统</p>
      </div>
      <div className="personal-footer-links">
        <Link to="/projects">全部项目</Link>
        <Link to="/evidence">测试记录</Link>
        <Link to="/resume">一页简历</Link>
        <Link to="/resume/full">完整简历</Link>
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        <a href={profile.gitee} target="_blank" rel="noreferrer">Gitee ↗</a>
      </div>
    </div>
    <div className="footer-meta">
      <p>{profile.emails.map(email => <a key={email} href={"mailto:" + email}>{email}</a>)}<a href={"tel:" + profile.phone}>{profile.phone}</a></p>
      <small>豫章师范学院 · 软件工程（2029届）· 城市不限</small>
    </div>
  </footer>;
}
