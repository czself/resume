import { useState } from "react";
import { Link } from "react-router";
import { ControlExplorer } from "../components/ControlExplorer";
import { TrainingCertificate } from "../components/TrainingCertificate";
import { publicAsset, resumeDocumentVersion } from "../data/assets";
import { campusExperience, certifications } from "../data/achievements";
import { cantoolsContribution, gazeboContribution, nanopbContribution } from "../data/open-source";
import { profile } from "../data/profile";
import { portfolioProjects } from "../data/projects";

const proofLedger = [
  { metric: "5–6 cm", title: "RM2027 哨兵实车首锁", note: "15.9 kg 倒装 Mid-360 · 0.08 s 边转边导航" },
  { metric: "8 轴 CAN1", title: "RM2027 重装八电机底盘", note: "四连杆逐轴串级 · 378 项工况回归" },
  { metric: "16强 / 32强", title: "RoboMaster 步兵电控", note: "9 路电机 FreeRTOS 整车独立交付" },
  { metric: "3 PRs", title: "上游开源主干已合入", note: "cantools #939 · Nanopb #1259 · gz-sim #4162" },
  { metric: "全国二等", title: "AIC 智慧社区实车巡检", note: "省赛一等奖 · 76 项离线单测验证" },
] as const;

const secondaryCards = [
  {
    slug: "rm2027-heavy",
    kicker: "02 · 8-AXIS CHASSIS",
    badge: "378 项工况回归",
    title: "RM2027 重装八电机底盘",
    summary:
      "单块 STM32F407 经 CAN1 协同 4 麦轮 + 2 前履带 + 2 后腿（MIT），四连杆几何与逐轴串级将离线履带角误差由 4.88 rad 压至 0.066 rad；实车已完成八轴静态联检与四轮短测。",
    tags: ["STM32F407", "CAN1 8 轴", "MIT 协议", "四连杆"],
    repo: "https://github.com/czself/RM2027-Heavy",
  },
  {
    slug: "rm2026-infantry",
    kicker: "03 · FULL-VEHICLE",
    badge: "全国 16 强 / 32 强",
    title: "RM2026 步兵 9 路整车电控",
    summary:
      "在 FreeRTOS 框架上独立集成四轮全向底盘、BMI088/EKF + 双 GM6020 串级云台与发射状态机；实现旋转优先分配、Yaw 电流前馈、连发堵转重试锁止与全链路失联保护。",
    tags: ["FreeRTOS", "CAN 9 路", "串级 PID", "Yaw 前馈"],
    repo: "https://gitee.com/eternal-laws/rm2026/tree/latest_infantry",
  },
  {
    slug: "stm32-freertos-labs",
    kicker: "04 · FIRMWARE & OTA",
    badge: "68 讲双轨 · 实板验证",
    title: "STM32 Bootloader IAP 与三通道 OTA",
    summary:
      "独立实现 Flash 分区、VTOR/MSP 跳转与带 CRC16/32 分片重组的 UART / CAN / LoRa 三通道固件升级；编写并实板验证 68 讲寄存器/HAL 对照课程用于社团培训。",
    tags: ["STM32F103", "Bootloader", "3 通道 OTA", "REG + HAL"],
    repo: "https://github.com/czself/stm_regis_hal",
  },
] as const;

export function HomePage() {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  async function copyText(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      window.setTimeout(() => {
        setCopiedField((current) => (current === label ? null : current));
      }, 1800);
    } catch {
      // Clipboard API unavailable.
    }
  }

  return (
    <div className="ed-home section-wrap">
      {/* ── Editorial Hero: Asymmetric 7:5 Split, Zero Nested Boxes ── */}
      <section className="ed-hero" aria-labelledby="personal-name">
        <div className="ed-hero-grid">
          <div className="ed-hero-copy">
            <div className="ed-status-pill">
              <span className="ed-status-dot" aria-hidden="true" />
              <span>{profile.availability} · {profile.target}</span>
            </div>
            <h1 id="personal-name" className="ed-display">
              施震<span className="ed-display-sub">Shi Zhen</span>
            </h1>
            <p className="ed-slogan">从 STM32 底层固件，到整车实时控制与实车 3D 导航。</p>
            <p className="ed-lead">
              豫章师范学院软件工程本科（2029届）。独立交付 <strong>RM2026 步兵 9 路整车电控</strong>、
              <strong>RM2027 哨兵实车 3D 边转边导航</strong> 与 <strong>RM2027 重装八电机底盘</strong>，
              向 <strong>cantools</strong>、<strong>Nanopb</strong> 与 <strong>Gazebo Sim</strong> 上游合入 3 项 PR，独立编写并验证 68 讲 STM32 双轨与 OTA 课程。
              {profile.location}，{profile.internshipSchedule}。
            </p>
            <div className="ed-actions">
              <a
                className="ed-btn ed-btn--primary"
                href={publicAsset(`resume.pdf?v=${resumeDocumentVersion}`)}
                download="施震-嵌入式与机器人电控简历.pdf"
              >
                下载一页简历 PDF <span aria-hidden="true">↓</span>
              </a>
              <Link className="ed-btn ed-btn--outline" to="/resume">
                在线简历
              </Link>
              <Link className="ed-btn ed-btn--ghost" to="/projects">
                全部 {portfolioProjects.length} 个项目 <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="ed-contact-strip">
              <span className="ed-contact-item">
                <a href={"mailto:" + profile.emails[0]}>{profile.emails[0]}</a>
                <button
                  type="button"
                  className="ed-copy-btn"
                  onClick={() => copyText("email", profile.emails[0])}
                  aria-label="复制邮箱"
                >
                  {copiedField === "email" ? "已复制" : "复制"}
                </button>
              </span>
              <span className="ed-dot" aria-hidden="true">·</span>
              <span className="ed-contact-item">
                <a href={"tel:" + profile.phone}>{profile.phone}</a>
                <button
                  type="button"
                  className="ed-copy-btn"
                  onClick={() => copyText("phone", profile.phone)}
                  aria-label="复制手机号"
                >
                  {copiedField === "phone" ? "已复制" : "复制"}
                </button>
              </span>
              <span className="ed-dot" aria-hidden="true">·</span>
              <a className="ed-ext-link" href={profile.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a className="ed-ext-link" href={profile.gitee} target="_blank" rel="noreferrer">
                Gitee ↗
              </a>
            </div>
          </div>

          <aside className="ed-ledger" aria-label="核心工程证明">
            <div className="ed-ledger-head">
              <span>VERIFIED ENGINEERING PROOF</span>
              <span>2025 – 2026</span>
            </div>
            <ul className="ed-ledger-list">
              {proofLedger.map((row) => (
                <li key={row.title}>
                  <strong className="ed-ledger-num">{row.metric}</strong>
                  <div className="ed-ledger-desc">
                    <span>{row.title}</span>
                    <small>{row.note}</small>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* ── 01 / Flagship + Asymmetric Selected Work ── */}
      <section className="ed-section" aria-labelledby="projects-heading">
        <div className="ed-section-head">
          <div>
            <span className="ed-kicker">01 / SELECTED ENGINEERING</span>
            <h2 id="projects-heading">代表工程作品</h2>
          </div>
          <div className="ed-section-links">
            <Link to="/projects">全部 {portfolioProjects.length} 个项目档案 →</Link>
            <Link to="/evidence">测试与回归记录 →</Link>
          </div>
        </div>

        {/* Full-Width Flagship Hero Card */}
        <article className="ed-flagship">
          <div className="ed-flagship-body">
            <div className="ed-flagship-meta">
              <span className="ed-tag ed-tag--accent">FLAGSHIP · 实车全栈闭环</span>
              <span className="ed-mono-date">2026.10 – 至今</span>
            </div>
            <h3>
              <Link to="/projects/rm2027-sentinel">RM2027 哨兵机器人 · 3D 激光定位与边转边导航</Link>
            </h3>
            <p className="ed-flagship-lead">
              在 15.9 kg 45° X 型全向哨兵（云台倒装 Livox Mid-360、100 W 功率上限）上打通从 ROS 2 Humble 定位规划到 STM32F407 C 板下位机控制的完整闭环。
            </p>
            <ul className="ed-flagship-points">
              <li>
                <strong>无人工冷启动首锁：</strong>实扫去噪先验点云回环 Z 抖动 3.1 cm；自研 <code>auto_init_pose_3d.py</code>（2D 墙体相关 + 3D KD-Tree），实测首锁中位误差 5–6 cm。
              </li>
              <li>
                <strong>相位超前小陀螺解耦：</strong>自研 <code>spin_cmd_mixer</code> 在 3.4 rad/s 行进自旋中引入 0.08 s 相位超前补偿消除画弧/螺旋，到点健康门控切入 5.5 rad/s 原地驻守。
              </li>
              <li>
                <strong>高地感知与四层防撞：</strong>实时 <code>/scan</code> 切片（0.12–1.20 m）检出 20 cm RMUL 高地边缘，配置四层防撞阻尼与 100 W 功率友好解耦。
              </li>
            </ul>
            <div className="ed-flagship-actions">
              <Link className="ed-btn ed-btn--primary ed-btn--sm" to="/projects/rm2027-sentinel">
                阅读完整架构复盘 →
              </Link>
              <a
                className="ed-btn ed-btn--outline ed-btn--sm"
                href="https://github.com/czself/rm2027-sentry"
                target="_blank"
                rel="noreferrer"
              >
                github.com/czself/rm2027-sentry ↗
              </a>
            </div>
          </div>

          <div className="ed-flagship-telemetry" aria-label="RM2027 哨兵实车关键指标与链路">
            <div className="ed-tele-head">
              <span>REAL-ROBOT TELEMETRY</span>
              <span>ROS 2 HUMBLE + F407</span>
            </div>
            <div className="ed-tele-grid">
              <div className="ed-tele-cell">
                <small>整车质量 / 功率限</small>
                <strong>15.9 kg · 100 W</strong>
              </div>
              <div className="ed-tele-cell">
                <small>全局自动首锁中位误差</small>
                <strong>5–6 cm</strong>
              </div>
              <div className="ed-tele-cell">
                <small>行进自旋 / 驻守自旋</small>
                <strong>3.4 / 5.5 rad/s</strong>
              </div>
              <div className="ed-tele-cell">
                <small>解耦补偿 / 回环 Z 抖动</small>
                <strong>0.08 s · 3.1 cm</strong>
              </div>
            </div>
            <div className="ed-tele-pipeline">
              <span>Mid-360</span>
              <i>→</i>
              <span>Point-LIO</span>
              <i>→</i>
              <span>small_gicp</span>
              <i>→</i>
              <span>spin_cmd_mixer</span>
              <i>→</i>
              <span>C-Board</span>
            </div>
          </div>
        </article>

        {/* 3-Column Balanced Grid */}
        <div className="ed-tri-grid">
          {secondaryCards.map((card) => (
            <article className="ed-card" key={card.slug}>
              <div className="ed-card-top">
                <span className="ed-card-kicker">{card.kicker}</span>
                <span className="ed-card-badge">{card.badge}</span>
              </div>
              <h3>
                <Link to={"/projects/" + card.slug}>{card.title}</Link>
              </h3>
              <p>{card.summary}</p>
              <div className="ed-card-foot">
                <ul className="ed-pills">
                  {card.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <Link className="ed-card-link" to={"/projects/" + card.slug}>
                  详情 ↗
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Compact Full-Width Highlight Strip for Smart Community National 2nd */}
        <article className="ed-strip-card">
          <div className="ed-strip-main">
            <div className="ed-strip-head">
              <span className="ed-tag ed-tag--emerald">全国二等奖 · 省赛一等奖</span>
              <h3>
                <Link to="/projects/smart-community-ros">AIC 智慧社区巡检机器人（省赛仿真 &amp; 国赛 MO-ASSEMBOTS-X 实车）</Link>
              </h3>
            </div>
            <p>
              省赛基于 ROS Noetic + Gazebo 完成十点巡检与交规门控（隔离 Py3.8 ROS 与 Py3.12 PaddleOCR/YOLO）；国赛实车落地站点调度、亮灯饱和中心判据、停车区双视角去重、红外逐层热点检测与原图位姿异步留存重放，通过 <strong>19 + 57 项</strong>离线回归单测。
            </p>
          </div>
          <div className="ed-strip-side">
            <Link className="ed-btn ed-btn--outline ed-btn--sm" to="/projects/smart-community-ros">
              查看实车方案 →
            </Link>
            <a
              className="ed-ext-link"
              href="https://github.com/czself/smart-community"
              target="_blank"
              rel="noreferrer"
            >
              源码仓库 ↗
            </a>
          </div>
        </article>
      </section>

      {/* ── 02 / Upstream Open Source ── */}
      <section className="ed-section" aria-labelledby="opensource-heading">
        <div className="ed-section-head">
          <div>
            <span className="ed-kicker">02 / UPSTREAM OPEN SOURCE</span>
            <h2 id="opensource-heading">已合入上游主干的开源贡献</h2>
          </div>
          <div className="ed-section-links">
            <Link to="/evidence">查看回归验证条件 →</Link>
          </div>
        </div>

        <div className="ed-oss-grid">
          <article className="ed-oss-card">
            <div className="ed-oss-top">
              <span className="ed-tag ed-tag--emerald">MERGED · {cantoolsContribution.mergedDate}</span>
              <a href={cantoolsContribution.url} target="_blank" rel="noreferrer">
                {cantoolsContribution.repository} PR #{cantoolsContribution.pr} ↗
              </a>
            </div>
            <h3>
              <Link to={"/projects/" + cantoolsContribution.slug}>cantools · CAN C 整数零截断</Link>
            </h3>
            <p>
              针对 <code>scale=1, offset=0</code> 的未缩放 CAN 整数信号，将生成的 <code>encode</code>/<code>decode</code> 与范围检查改用原生整数类型替代浮点并保留位宽饱和与 <code>--no-exact-integers</code> 兼容开关；通过 <strong>781 项 Python</strong> 与 <strong>40 项 C</strong> 单测（x86-64 &amp; QEMU ARM32）。
            </p>
          </article>

          <article className="ed-oss-card">
            <div className="ed-oss-top">
              <span className="ed-tag ed-tag--emerald">MERGED · {nanopbContribution.mergedDate}</span>
              <a href={nanopbContribution.url} target="_blank" rel="noreferrer">
                {nanopbContribution.repository} PR #{nanopbContribution.pr} ↗
              </a>
            </div>
            <h3>
              <Link to={"/projects/" + nanopbContribution.slug}>Nanopb · C 嵌套遍历状态修复</Link>
            </h3>
            <p>
              定位并修复 <code>pb_walk()</code> 嵌套遍历失败后调用方字段迭代器与栈帧未恢复问题：按入口深度复用 <code>PB_WALK_OUT</code> 退栈逻辑且不改公开结构体，分配栈帧前先校验 <code>max_depth</code>；回归测试验证同状态重试并在禁用动态内存/递归配置下全量通过。
            </p>
          </article>

          <article className="ed-oss-card">
            <div className="ed-oss-top">
              <span className="ed-tag ed-tag--emerald">MERGED · {gazeboContribution.mergedDate}</span>
              <a href={gazeboContribution.url} target="_blank" rel="noreferrer">
                {gazeboContribution.repository} PR #{gazeboContribution.pr} ↗
              </a>
            </div>
            <h3>
              <Link to={"/projects/" + gazeboContribution.slug}>Gazebo Sim · CMake 对象库优化</Link>
            </h3>
            <p>
              扩展 <code>gz_add_system</code> 的 <code>TEST_SOURCES</code>，以 PIC OBJECT library 让 8 个系统的插件与单元测试复用编译产物，并补齐 <code>PRIVATE_COMPILE_OPTIONS</code> 转发；通过 38 项单测与 43 项集成测试，维护者实测构建 wall/CPU 耗时降低 <strong>5%–7%</strong>。
            </p>
          </article>
        </div>

        <div className="ed-repo-bar">
          <span>更多公开仓库</span>
          <a href="https://github.com/czself/rm2027-sentry" target="_blank" rel="noreferrer">rm2027-sentry</a>
          <a href="https://github.com/czself/RM2027-Heavy" target="_blank" rel="noreferrer">RM2027-Heavy</a>
          <a href="https://github.com/czself/stm_regis_hal" target="_blank" rel="noreferrer">stm_regis_hal</a>
          <a href="https://github.com/czself/smart-community" target="_blank" rel="noreferrer">smart-community</a>
          <a href="https://github.com/czself/gimbal" target="_blank" rel="noreferrer">gimbal</a>
          <a href="https://github.com/czself/forma-f3d" target="_blank" rel="noreferrer">forma-f3d</a>
          <a href="https://github.com/czself/TinyVim-IDE" target="_blank" rel="noreferrer">TinyVim-IDE</a>
        </div>
      </section>

      {/* ── 03 / Interactive Control Pipeline ── */}
      <section className="ed-section" aria-labelledby="architecture-heading">
        <div className="ed-section-head">
          <div>
            <span className="ed-kicker">03 / INTERACTIVE ARCHITECTURE</span>
            <h2 id="architecture-heading">整车实时控制与导航链路</h2>
          </div>
        </div>
        <div className="ed-explorer-wrap">
          <ControlExplorer />
        </div>
      </section>

      {/* ── 04 / Honors, Campus & Capabilities Closing Band ── */}
      <section className="ed-section ed-section--closing" aria-labelledby="awards-heading">
        <div className="ed-closing-grid">
          <div className="ed-closing-col">
            <span className="ed-kicker">04 / HONORS &amp; CAMPUS</span>
            <h2 id="awards-heading">荣誉资质与校园实践</h2>
            <ul className="ed-honor-list">
              <li>
                <strong>全国 16 强</strong>
                <span>RoboMaster 1v1 步兵对抗赛 · 独立整车电控</span>
              </li>
              <li>
                <strong>全国 32 强</strong>
                <span>RoboMaster 3v3 团队对抗赛 · 整车电控联调</span>
              </li>
              <li>
                <strong>全国二等奖</strong>
                <span>AIC 智慧社区巡检赛（省赛一等奖 · 实车与仿真全栈）</span>
              </li>
              {certifications.map((cert) => (
                <li key={cert.title}>
                  <strong>{cert.detail}</strong>
                  <span>{cert.title}</span>
                </li>
              ))}
            </ul>
            <div className="ed-campus-block">
              <p>
                <strong>{campusExperience.role}</strong>（{campusExperience.foundingLabel}创立）：{campusExperience.focus}
              </p>
              <div className="ed-campus-training">
                <p>受学校选派参加云深处科技「具身智能机器人开发与应用师资研修班」，完成 32 学时课程考核结业。</p>
                <TrainingCertificate compact />
              </div>
            </div>
          </div>

          <div className="ed-closing-col">
            <span className="ed-kicker">05 / CAPABILITIES</span>
            <h2>核心工程能力栈</h2>
            <dl className="ed-cap-list">
              <div>
                <dt>嵌入式底层与固件</dt>
                <dd>
                  C / C++、Python；STM32F1/F4（寄存器 &amp; HAL 双轨）、FreeRTOS 任务调度与 Tickless 低功耗；独立实现 Bootloader IAP（VTOR/MSP 跳转）与 UART / CAN / LoRa 三通道分片 OTA。
                </dd>
              </div>
              <div>
                <dt>整车电控与自主导航</dt>
                <dd>
                  CAN 1Mbps 多电机闭环（9 路步兵 / 8 轴重装 MIT）、四连杆运动学、BMI088/EKF 串级 PID 与 Yaw 前馈；ROS / ROS 2 Humble、Mid-360、Point-LIO、small_gicp、Nav2 边转边导航与实车多模态视觉。
                </dd>
              </div>
              <div>
                <dt>构建、调试与回归体系</dt>
                <dd>
                  Linux、Git、CMake / CTest / Ninja 对象库优化、PlatformIO、ARM GCC、Docker；DAP-Link、OpenOCD / GDB 底层排查、VOFA+ 遥测调参与无硬件离线仿真回归测试。
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
