import { useState } from "react";
import { Link } from "react-router";
import { ControlExplorer } from "../components/ControlExplorer";
import { ProjectCard } from "../components/ProjectCard";
import { ProjectVisual } from "../components/ProjectVisual";
import { TrainingCertificate } from "../components/TrainingCertificate";
import { publicAsset, resumeDocumentVersion } from "../data/assets";
import { campusExperience, certifications } from "../data/achievements";
import { gazeboContribution, nanopbContribution } from "../data/open-source";
import { projects } from "../data/projects";
import { profile } from "../data/profile";

const selectedSlugs = ["rm2027-sentinel", "rm2026-infantry", "stm32-freertos-labs", "smart-community-ros"];

export function HomePage() {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const selectedProjects = selectedSlugs.map(slug => projects.find(project => project.slug === slug)!);

  async function copyText(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      window.setTimeout(() => {
        setCopiedField(current => (current === label ? null : current));
      }, 1800);
    } catch {
      // Clipboard API unavailable; fall back silently.
    }
  }

  return (
    <div className="personal-home section-wrap">
      <section className="hero-editorial" aria-labelledby="personal-name">
        <div className="hero-grid">
          <div className="hero-main">
            <div className="hero-eyebrow">
              <span className="status-dot" aria-hidden="true" />
              <span>{profile.availability} · {profile.target}</span>
            </div>
            <h1 id="personal-name">
              施震<span className="name-sub">Shi Zhen</span>
            </h1>
            <p className="hero-slogan">从 STM32 底层固件，到整车实时控制与自主导航。</p>
            <p className="hero-lead">
              豫章师范学院软件工程本科（2029届）。独立完成 <strong>RM2026 步兵 9 路电机整车电控</strong> 与 <strong>RM2027 哨兵实车 3D 激光定位及边转边导航全栈</strong>，获 AIC 智慧社区全国二等奖，编写并验证 <strong>68 讲 STM32 双轨与 OTA 课程</strong>。{profile.location}，{profile.internshipSchedule}。
            </p>
            <div className="personal-actions">
              <a
                className="action-btn action-btn--primary"
                href={publicAsset(`resume.pdf?v=${resumeDocumentVersion}`)}
                download="施震-RoboMaster电控重点简历.pdf"
              >
                下载一页简历 PDF <span aria-hidden="true">↓</span>
              </a>
              <Link className="action-btn" to="/resume">在线简历</Link>
              <a className="action-btn action-btn--ghost" href={profile.github} target="_blank" rel="noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <a className="action-btn action-btn--ghost" href={profile.gitee} target="_blank" rel="noreferrer">
                Gitee <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="personal-contact">
              <span className="contact-item">
                <a href={"mailto:" + profile.emails[1]}>{profile.emails[1]}</a>
                <button type="button" className="copy-chip" onClick={() => copyText("email", profile.emails[1])} aria-label="复制邮箱">
                  {copiedField === "email" ? "已复制 ✓" : "复制"}
                </button>
              </span>
              <span className="contact-divider" aria-hidden="true">·</span>
              <span className="contact-item">
                <a href={"tel:" + profile.phone}>{profile.phone}</a>
                <button type="button" className="copy-chip" onClick={() => copyText("phone", profile.phone)} aria-label="复制手机号">
                  {copiedField === "phone" ? "已复制 ✓" : "复制"}
                </button>
              </span>
            </div>
          </div>

          <aside className="hero-stack-card" aria-label="机器人软硬件架构总览">
            <div className="stack-card-head">
              <span className="stack-card-label">FULL-STACK ROBOTICS</span>
              <span className="stack-card-status">VERIFIED</span>
            </div>
            <ol className="stack-layers">
              <li>
                <span className="layer-tag">L4 · AUTONOMY &amp; SPIN-NAV</span>
                <strong>ROS 2 Humble · Mid-360 · Point-LIO · small_gicp</strong>
                <p>实车 5–6 cm 全局首锁 · 0.08 s 相位超前边转边导航</p>
              </li>
              <li>
                <span className="layer-tag">L3 · BRIDGE</span>
                <strong>UART / DMA · CRC16 · 异步帧留存</strong>
                <p>上下位机高速通信 · 位姿同步 · 离线重放调试</p>
              </li>
              <li>
                <span className="layer-tag">L2 · REAL-TIME CONTROL</span>
                <strong>STM32F407 · FreeRTOS · CAN 1Mbps</strong>
                <p>9 路电机闭环 · 串级 PID · Yaw 前馈 · 旋转优先分配</p>
              </li>
              <li>
                <span className="layer-tag">L1 · FIRMWARE &amp; OTA</span>
                <strong>寄存器 / HAL 双轨 · Bootloader IAP</strong>
                <p>VTOR / MSP 跳转 · UART / CAN / LoRa 三通道 OTA</p>
              </li>
            </ol>
          </aside>
        </div>

        <div className="hero-metrics" aria-label="核心成果指标">
          <div className="metric-item">
            <span className="metric-eyebrow">ROBOMASTER</span>
            <strong>全国 16 强 / 32 强</strong>
            <p>15.9 kg 实车 3D 边转边导航 · 5–6 cm 首锁</p>
          </div>
          <div className="metric-item">
            <span className="metric-eyebrow">OPEN SOURCE</span>
            <strong>Nanopb · Gazebo Sim</strong>
            <p>嵌入式 C 修复与 CMake 构建优化均已合并</p>
          </div>
          <div className="metric-item">
            <span className="metric-eyebrow">SMART COMMUNITY</span>
            <strong>全国二等奖 · 省赛一等</strong>
            <p>仿真 + MO-ASSEMBOTS-X 实车 · 76 项单测</p>
          </div>
          <div className="metric-item">
            <span className="metric-eyebrow">FIRMWARE &amp; OTA</span>
            <strong>68 讲双轨课程</strong>
            <p>独立编写并验证 · Bootloader &amp; 三通道 OTA</p>
          </div>
        </div>
      </section>

      <section className="home-section" aria-labelledby="skills-heading">
        <div className="home-section-head">
          <span className="home-section-kicker">01 / CAPABILITIES</span>
          <h2 id="skills-heading">核心工程能力</h2>
        </div>
        <div className="skill-cards-grid">
          <article className="skill-card">
            <div className="skill-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <rect x="6" y="6" width="12" height="12" rx="2" />
                <path d="M9 1v5M15 1v5M9 18v5M15 18v5M1 9h5M1 15h5M18 9h5M18 15h5" />
              </svg>
            </div>
            <h3>嵌入式底层与固件</h3>
            <p>C / C++、STM32F1/F4（寄存器 &amp; HAL 双轨）、FreeRTOS 任务调度与低功耗；独立实现 Bootloader IAP（VTOR/MSP 跳转）与 UART/CAN/LoRa 三通道 OTA。</p>
          </article>
          <article className="skill-card">
            <div className="skill-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
              </svg>
            </div>
            <h3>整车电控与机器人软件</h3>
            <p>CAN 总线多电机闭环、BMI088 / EKF 姿态解算、串级 PID 与 Yaw 前馈；ROS / ROS2、Point-LIO / small_gicp、Nav2、Gazebo 仿真与 MO-ASSEMBOTS-X 实车调度。</p>
          </article>
          <article className="skill-card">
            <div className="skill-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="4 17 10 11 4 5" />
                <line x1="12" y1="19" x2="20" y2="19" />
              </svg>
            </div>
            <h3>构建、调试与验证体系</h3>
            <p>Linux、Git、CMake / Ninja 对象库优化、PlatformIO、ARM GCC、Docker；DAP-Link、OpenOCD / GDB 排查、VOFA+ 波形调参与主机离线回归测试。</p>
          </article>
        </div>
      </section>

      <section className="home-section" aria-labelledby="projects-heading">
        <div className="home-section-head home-section-head--split">
          <div>
            <span className="home-section-kicker">02 / SELECTED WORK</span>
            <h2 id="projects-heading">代表工程项目</h2>
          </div>
          <div className="section-head-links">
            <Link to="/projects">全部项目档案 →</Link>
            <Link to="/evidence">测试与仿真记录 →</Link>
          </div>
        </div>
        <div className="home-projects-grid">
          {selectedProjects.map(project => (
            <div className="home-project-item" key={project.slug}>
              <Link className="home-project-visual" to={"/projects/" + project.slug} aria-label={"查看 " + project.title}>
                <ProjectVisual project={project} compact />
              </Link>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </section>

      <section className="home-section" aria-labelledby="architecture-heading">
        <div className="home-section-head">
          <span className="home-section-kicker">03 / INTERACTIVE PIPELINE</span>
          <h2 id="architecture-heading">整车实时控制链路</h2>
        </div>
        <div className="home-explorer-wrap">
          <ControlExplorer />
        </div>
      </section>

      <section className="home-section" aria-labelledby="opensource-heading">
        <div className="home-section-head">
          <span className="home-section-kicker">04 / UPSTREAM OPEN SOURCE</span>
          <h2 id="opensource-heading">开源贡献与公开代码</h2>
        </div>
        <div className="opensource-spotlight">
          <article>
            <div className="opensource-card-top">
              <span className="opensource-badge">MERGED · {nanopbContribution.mergedDate}</span>
              <a href={nanopbContribution.url} target="_blank" rel="noreferrer">{nanopbContribution.repository} PR #{nanopbContribution.pr} ↗</a>
            </div>
            <h3><Link to={"/projects/" + nanopbContribution.slug}>Nanopb 嵌套遍历状态修复</Link></h3>
            <p>修复嵌入式 Protobuf 库中 <code>pb_walk()</code> 出错后停在子消息的问题。按入口深度回退栈帧，恢复调用方的字段迭代器。回归测试覆盖回调失败、超出深度限制和复用原状态重试。</p>
          </article>
          <article>
            <div className="opensource-card-top">
              <span className="opensource-badge">MERGED · {gazeboContribution.mergedDate}</span>
              <a href={gazeboContribution.url} target="_blank" rel="noreferrer">{gazeboContribution.repository} PR #{gazeboContribution.pr} ↗</a>
            </div>
            <h3><Link to={"/projects/" + gazeboContribution.slug}>Gazebo Sim CMake 构建系统优化</Link></h3>
            <p>扩展 <code>gz_add_system</code>，让 8 个系统的插件和单测共享目标文件，同一份实现从编译两次减为一次。通过 38 项单测和 43 项集成测试，维护者在自己的机器上测得构建耗时降低 5%–7%。</p>
          </article>
          <p className="opensource-sub">
            公开工程仓库　<a href="https://github.com/czself/rm2027-sentry" target="_blank" rel="noreferrer">rm2027-sentry (实车 3D 边转边导航)</a> · <a href="https://github.com/czself/stm_regis_hal" target="_blank" rel="noreferrer">stm_regis_hal (68讲/OTA)</a> · <a href="https://github.com/czself/smart-community" target="_blank" rel="noreferrer">smart-community (国二实车)</a> · <a href="https://github.com/czself/gimbal" target="_blank" rel="noreferrer">gimbal</a>
          </p>
        </div>
      </section>

      <section className="home-section" aria-labelledby="awards-heading">
        <div className="home-section-head">
          <span className="home-section-kicker">05 / HONORS &amp; CAMPUS</span>
          <h2 id="awards-heading">荣誉、资质与校园实践</h2>
        </div>
        <ul className="personal-awards">
          <li className="award-card">
            <span className="award-badge">NATIONAL TOP 16</span>
            <strong>RoboMaster 1v1 全国16强</strong>
            <span>步兵对抗赛 · 独立整车电控</span>
          </li>
          <li className="award-card">
            <span className="award-badge">NATIONAL TOP 32</span>
            <strong>RoboMaster 3v3 全国32强</strong>
            <span>团队对抗赛 · 整车电控联调</span>
          </li>
          <li className="award-card">
            <span className="award-badge">NATIONAL 2ND · PROV 1ST</span>
            <strong>智慧社区巡检 全国二等奖</strong>
            <span>省赛一等奖 · ROS 仿真与实车视觉</span>
          </li>
          {certifications.map(cert => (
            <li className="award-card award-card--cert" key={cert.title}>
              <span className="award-badge award-badge--cert">CERTIFICATE</span>
              <strong>{cert.title}</strong>
              <span>{cert.detail}</span>
            </li>
          ))}
        </ul>

        <div className="campus-card">
          <div className="campus-card-copy">
            <p><strong>{campusExperience.role}</strong> · {campusExperience.foundingLabel}创立机器人社团，{campusExperience.focus}</p>
            <p>受学校选派，与教师共同参加云深处科技「具身智能机器人开发与应用师资研修班」，完成 32 学时课程并考核合格。</p>
          </div>
          <div className="campus-card-action">
            <TrainingCertificate compact />
          </div>
        </div>
      </section>
    </div>
  );
}
