import { useEffect, useState } from "react";
import { Link } from "react-router";

const controlPaths = [
  {
    id: "chassis", label: "底盘", code: "CHASSIS", title: "旋转与平移，分别分配轮速",
    steps: [
      ["01 / INPUT", "遥控移动意图", "平移速度 · 旋转速度"],
      ["02 / TRANSFORM", "云台系 → 车体系", "姿态转换 · 四轮全向逆解"],
      ["03 / ALLOCATION", "旋转优先分配", "按剩余轮速裕量缩放平移"],
      ["04 / OUTPUT", "轮速闭环 → CAN", "M3508 × 4 · 反馈与输出保护"],
    ],
    note: "小陀螺与平移共同占用轮速时，先保留可行的旋转分量；退出旋转后，以最近等价角恢复跟随。",
    slug: "rm2026-infantry", link: "查看步兵底盘实现",
  },
  {
    id: "gimbal", label: "云台", code: "GIMBAL", title: "从速度控制，交接到角度保持",
    steps: [
      ["01 / FEEDBACK", "BMI088 → 姿态估计", "角度与角速度反馈"],
      ["02 / STATE", "速度 → 制动 → 保持", "Yaw 切态对齐参考 · 按需复位 PID"],
      ["03 / REFERENCE", "Pitch 按时间推进目标", "松杆保持 · 同坐标系软限位"],
      ["04 / OUTPUT", "角度 / 速度串级 PID", "GM6020 × 2 · CAN 电流指令"],
    ],
    note: "Yaw 保留多圈累计角的连续性；Pitch 以控制周期推进角度参考，分别处理两轴的操作和机械约束。",
    slug: "rm2026-infantry", link: "查看云台控制与切态",
  },
  {
    id: "shoot", label: "发射", code: "SHOOTING", title: "用状态与驻留条件管理发射",
    steps: [
      ["01 / SPIN-UP", "摩擦轮就绪门控", "双阈值 · 驻留时间 · 掉速退出"],
      ["02 / REQUEST", "单发请求去重", "消费状态 · 忙时保留 1 条待发"],
      ["03 / POSITION", "拨弹到位与保持", "角差 + 速度 + 驻留 · 超时清队"],
      ["04 / RECOVERY", "连发堵转恢复", "限时反转 · 最多 2 次重试后锁止"],
    ],
    note: "把摩擦轮掉速、重复触发、拨弹未到位和连发堵转分开处理，让每种状态都有明确的执行路径。",
    slug: "rm2026-infantry", link: "查看发射状态管理",
  },
  {
    id: "vision", label: "哨兵实车 3D 导航", code: "SENTRY / REAL ROBOT", title: "倒装 3D 激光定位与 0.08 s 相位超前边转边导航",
    steps: [
      ["01 / 3D LOC", "Mid-360 → Point-LIO", "small_gicp 先验配准 · 回环 Z 抖动 3.1 cm"],
      ["02 / AUTO INIT", "无人工全局首锁", "2D 墙体相关 + 3D KD-Tree · 首锁 5–6 cm"],
      ["03 / SPIN MIXER", "3.4 rad/s 边转边走", "0.08 s 相位超前解耦 · 消除画弧与螺旋"],
      ["04 / GUARD", "5.5 rad/s 门控驻守", "四层防撞阻尼 · 0.12–1.20 m 高地切片"],
    ],
    note: "已在 15.9 kg、100 W 功率约束哨兵实机与实扫 3D 地图跑通，全栈源码公开于 czself/rm2027-sentry。",
    slug: "rm2027-sentinel", link: "查看哨兵实车全栈方案",
  },
] as const;

export function ControlExplorer({ defaultTab = 0 }: { defaultTab?: number }) {
  const [selected, setSelected] = useState(defaultTab);
  useEffect(() => { setSelected(defaultTab); }, [defaultTab]);
  const path = controlPaths[selected];

  return (
    <aside className="control-explorer" aria-label="RoboMaster 控制链路示意">
      <div className="explorer-heading"><span className="explorer-mark" aria-hidden="true">↳</span><strong>RM CONTROL PATH</strong><span>控制链路示意</span></div>
      <div className="explorer-controls" role="group" aria-label="选择控制模块">
        {controlPaths.map((item, index) => <button type="button" key={item.id} aria-pressed={selected === index} aria-controls="control-path-content" onClick={() => setSelected(index)}>{item.label}</button>)}
      </div>
      <div className="explorer-content" id="control-path-content" aria-live="polite" aria-atomic="true">
        <div className="explorer-path-title"><span>{path.code}</span><h2>{path.title}</h2></div>
        <ol className="explorer-pipeline">
          {path.steps.map(([label, title, detail]) => <li key={label}><span className="pipeline-node" aria-hidden="true" /><div><span className="pipeline-label">{label}</span><h3>{title}</h3><p>{detail}</p></div></li>)}
        </ol>
        <div className="explorer-note"><p>{path.note}</p><Link className="text-link" to={"/projects/" + path.slug}>{path.link}<span aria-hidden="true">↗</span></Link></div>
      </div>
      <div className="explorer-foot"><span>STM32 · FreeRTOS · CAN</span><span>架构展示 / 非实时数据</span></div>
    </aside>
  );
}
