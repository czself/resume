import type { Project } from "../data/types";
import { BuildReuseVisual } from "./BuildReuseVisual";

type Props = {
  project: Project;
  compact?: boolean;
};

const visualLabels: Record<Project["visual"], string> = {
  "robot-system": "CONTROL ARCHITECTURE / ROBOMASTER",
  "heavy-chassis": "8-AXIS CHASSIS / CAN1 + MIT",
  community: "SIM & REAL CAR / ROS NOETIC",
  gimbal: "CONTROL LOOP / SOURCE CONFIGURATION",
  firmware: "FIRMWARE COURSE / 00—67 · OTA",
  terminal: "TOOLING / TERMINAL INTERFACE",
  knowledge: "KNOWLEDGE TOOL / RULE DESIGN",
  "build-reuse": "UPSTREAM CONTRIBUTION / PR #4162",
  "walk-state": "NANOPB / PR #1259",
  "cantools-integers": "CANTOOLS / PR #939",
};

export function ProjectVisual({ project, compact = false }: Props) {
  if (project.visual === "build-reuse") return <BuildReuseVisual compact={compact} />;
  if (project.image) {
    return (
      <figure className={"project-visual project-visual--image" + (compact ? " is-compact" : "")}>
        <div className="visual-topline">
          <span className="visual-dot" aria-hidden="true" />
          <span>{visualLabels[project.visual]}</span>
          <span className="visual-side-note">EVIDENCE</span>
        </div>
        <img src={project.image.src} alt={project.image.alt} loading="lazy" />
        {!compact && <figcaption>{project.image.caption}</figcaption>}
      </figure>
    );
  }

  return (
    <div
      className={"project-visual project-visual--diagram visual-" + project.visual + (compact ? " is-compact" : "")}
      role="img"
      aria-label={project.title + " " + visualLabels[project.visual] + " 结构示意图"}
    >
      <div className="visual-topline">
        <span className="visual-dot" aria-hidden="true" />
        <span>{visualLabels[project.visual]}</span>
        <span className="visual-side-note">SCHEMATIC</span>
      </div>
      {project.visual === "robot-system" && (
        <div className="system-map">
          <span className="map-line map-line--horizontal" />
          <span className="map-line map-line--vertical" />
          <div className="map-node map-node--chassis">{project.slug === "rm2027-sentinel" ? "NAV2 / LIO" : "CHASSIS"}</div>
          <div className="map-node map-node--gimbal">GIMBAL</div>
          <div className="map-node map-node--launcher">{project.slug === "rm2027-sentinel" ? "AUTO AIM" : "LAUNCHER"}</div>
          <div className="map-core">
            <span>{project.slug === "rm2027-sentinel" ? "SENTRY" : "INFANTRY"}</span>
            <strong>{project.slug === "rm2027-sentinel" ? <>ROS2<br />STM32</> : <>STM32<br />FreeRTOS</>}</strong>
          </div>
          <div className="map-caption">
            {project.slug === "rm2027-sentinel"
              ? "Mid-360 · Point-LIO · small_gicp · 0.08 s Spin-Nav"
              : "CAN 1Mbps · BMI088 · 串级 PID · Yaw 前馈"}
          </div>
        </div>
      )}
      {project.visual === "heavy-chassis" && (
        <div className="community-map">
          <div className="community-col">
            <span>ID 1–4 · C620</span>
            <strong>4× 麦轮</strong>
            <small>角度外环 · 速度 PI</small>
          </div>
          <div className="community-arrow" aria-hidden="true">⇄</div>
          <div className="community-col community-col--core">
            <span>STM32F407 · CAN1</span>
            <strong>8 轴串级</strong>
            <small>四连杆几何 · 默认静默</small>
          </div>
          <div className="community-arrow" aria-hidden="true">⇄</div>
          <div className="community-col">
            <span>ID 5–8 · MIT</span>
            <strong>2 履带 + 2 后腿</strong>
            <small>J4310 · 4340 边界校验</small>
          </div>
          <div className="map-caption">378 SCENARIO SWEEP · TRACK ERR 4.88 → 0.066 RAD</div>
        </div>
      )}
      {project.visual === "community" && (
        <div className="community-map">
          <div className="community-col">
            <span>GAZEBO SIM</span>
            <strong>省赛一等奖</strong>
            <small>GMapping · AMCL · Navfn</small>
          </div>
          <div className="community-arrow" aria-hidden="true">⇄</div>
          <div className="community-col community-col--core">
            <span>ROS NOETIC</span>
            <strong>巡检与视觉</strong>
            <small>YOLO · OCR · 红外 · 去重</small>
          </div>
          <div className="community-arrow" aria-hidden="true">⇄</div>
          <div className="community-col">
            <span>MO-ASSEMBOTS-X</span>
            <strong>国赛二等奖实车</strong>
            <small>原图留存 · 离线重放</small>
          </div>
          <div className="map-caption">NATIONAL 2ND · PROVINCIAL 1ST · 19 + 57 TESTS</div>
        </div>
      )}
      {project.visual === "gimbal" && (
        <div className="gimbal-map">
          <div className="gimbal-axis gimbal-axis--yaw"><span>YAW</span></div>
          <div className="gimbal-axis gimbal-axis--pitch"><span>PITCH</span></div>
          <div className="gimbal-platform">
            <div className="gimbal-camera"><i /><i /><i /></div>
            <span>GM6020 × 2</span>
          </div>
          <div className="gimbal-flow">
            <span>BMI088</span><b>→</b><span>AHRS</span><b>→</b><span>PID</span><b>→</b><span>CAN</span>
          </div>
        </div>
      )}
      {project.visual === "firmware" && (
        <div className="firmware-map">
          <div className="firmware-chip"><span>STM32</span><strong>F103</strong><small>REG + HAL</small></div>
          <div className="firmware-bus" aria-hidden="true" />
          <div className="firmware-modules">
            <span>ADC + DMA</span><span>CAN / UART</span><span>FreeRTOS</span><span>Tickless</span><span>Bootloader</span><span>3-CH OTA</span>
          </div>
          <div className="firmware-foot">REGISTERS <b>↔</b> HAL <i>·</i> 68 LESSONS · IAP &amp; MULTICHANNEL OTA</div>
        </div>
      )}
      {project.visual === "cantools-integers" && (
        <div className="knowledge-map">
          <span>c_source · scale=1, offset=0 原生整数代码生成</span>
          <div className="knowledge-stages">
            <div>原生整数类型<small>消除浮点截断</small></div>
            <div>位宽饱和钳位<small>纯整数比较</small></div>
            <div>跨架构回归<small>781 Py · 40 C</small></div>
          </div>
          <p>x86-64 与 QEMU ARM32 双架构通过 · 保留 --no-exact-integers 兼容</p>
        </div>
      )}
      {project.visual === "walk-state" && (
        <div className="knowledge-map">
          <span>pb_walk() · 同一状态下的回归测试</span>
          <div className="knowledge-stages">
            <div>回调失败<small>恢复迭代器</small></div>
            <div>嵌套超限<small>保留父栈帧</small></div>
            <div>调整上限<small>重试成功</small></div>
          </div>
          <p>三次调用复用同一个 pb_walk_state_t</p>
        </div>
      )}
      {project.visual === "knowledge" && (
        <div className="knowledge-map">
          <span>RM TECHNICAL NOTES</span>
          <div className="knowledge-stages">
            <div>技术主题<small>SENTRY / CONTROL</small></div>
            <div>方案归纳<small>CAUSE / SOLUTION</small></div>
            <div>问题进展<small>FOLLOW-UP RULES</small></div>
          </div>
          <p>哨兵优先 · 过滤闲聊 · 连续追踪规则迭代中</p>
        </div>
      )}
      {project.visual === "terminal" && (
        <div className="terminal-visual">
          <div className="terminal-bar"><i /><i /><i /><span>tinyvim — workspace</span></div>
          <pre><span className="term-muted">01</span>  <span className="term-blue">fn</span> main() {"{"}{"\n"}<span className="term-muted">02</span>      <span className="term-blue">println!</span>(<span className="term-green">"Hello, embedded world"</span>);{"\n"}<span className="term-muted">03</span>  {"}"}<span className="term-cursor">▍</span></pre>
          <div className="terminal-status"><span>RUST</span><span>UTF-8</span><span>LINE 03 : COL 01</span></div>
        </div>
      )}
      {!compact && (
        <div className="schematic-caption">
          {project.visual === "walk-state"
            ? "common_unittests · 回归测试流程"
            : project.visual === "cantools-integers"
              ? "cantools c_source · 整数代码生成与回归验证"
              : "结构示意图，非实机照片"}
        </div>
      )}
    </div>
  );
}
