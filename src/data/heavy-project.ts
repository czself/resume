import type { Project } from "./types";

export const heavyChassisProject: Project = {
  slug: "rm2027-heavy",
  index: "02",
  category: "Robotics",
  year: "2026.11 – 至今",
  title: "RM2027 重装八电机底盘",
  subtitle: "四连杆串级控制与上阶仿真",
  summary:
    "单块 STM32F407 C 板经 CAN1 控制四麦轮（M3508/C620）、双前履带（J4310 MIT）与双后腿（4340 MIT）；实现四连杆几何解算与逐轴串级控制，离线 378 项工况扫描验证 100/150/200 mm 上阶。",
  technologies: [
    "C11",
    "STM32F407",
    "FreeRTOS",
    "CAN1 8 轴",
    "MIT 协议",
    "四连杆几何",
    "CMake / CTest",
  ],
  facts: [
    { value: "8 轴", label: "单 C 板 CAN1 协同" },
    { value: "378", label: "离线工况与故障注入扫描" },
    { value: "0.066 rad", label: "履带仿真角误差峰值（原 4.88）" },
    { value: "0.022°", label: "三档上阶双腿最大角差" },
  ],
  highlights: [
    "单块 STM32F407 C 板通过 CAN1 统一驱动 4 路麦轮（M3508/C620）、2 路前履带（J4310 MIT）与 2 路后腿（4340 MIT），提供 R5 FreeRTOS 调度与 BMI088 航向闭环。",
    "在 yz_geometry.c 实现后腿四连杆几何解算，在 yz_cascade.c 实现逐轴多圈展开、角度外环/速度内环串级控制与 MIT 位置/阻尼码值边界检查。",
    "构建无硬件依赖的离线仿真与精度对照套件（yz_sim、yz_accuracy、378 项含故障注入的 yz_sweep 工况扫描），默认 C 板固件静默监听以保障实车联调安全。",
  ],
  caseStudy: {
    role: "底盘控制独立开发（四连杆几何 / 逐轴串级 / 离线仿真回归）",
    background:
      "重装底盘平地依赖四麦轮全向移动，攀爬 100/150/200 mm 台阶需协同前履带牵引与后腿四连杆支撑。多类型电机混挂同一条 CAN1 总线且上阶伴随打滑与承重切换，需要高确定性的逐轴闭环、显式安全联锁与可复现的离线验证基准。",
    architecture: {
      title: "单 C 板八轴串级控制与离线回归架构",
      summary:
        "控制固件与离线物理模型共享同一套几何和串级控制核心，先在主机端完成 378 项工况扫描与逐轴误差对照，再通过默认静默监听与分档试验包逐步过渡到实车。",
      flowLabel: "HEAVY 8-AXIS CONTROL FLOW",
      flow: [
        {
          label: "01 / INPUT",
          title: "ET08 遥控 / DAP 键鼠",
          description: "支持独立遥控与 DAP 键鼠试阶，ET08 SA 拨杆硬联锁关停，默认静默监听。",
        },
        {
          label: "02 / KINEMATICS",
          title: "麦轮逆解 & 四连杆几何",
          description: "yz_chassis.c 负责平地麦轮速度解算，yz_geometry.c 计算双后腿曲柄与支撑行程。",
        },
        {
          label: "03 / CASCADE",
          title: "逐轴角度外环 + 速度内环",
          description: "yz_cascade.c 多圈展开角度误差，输出 C620 电流与 MIT 位置/阻尼码值并校验边界。",
        },
        {
          label: "04 / VERIFY",
          title: "378 项离线扫描 & 实车短测",
          description: "yz_accuracy / yz_sweep 回归负载与故障注入；实车分步验证八轴静态与四轮短测。",
        },
      ],
    },
    decisions: [
      {
        title: "逐轴角度外环与 MIT 码值边界检查",
        problem:
          "负载扰动下仅靠速度开环或单环 PI 会导致两侧履带与四轮产生显著角漂移（原版履带角误差峰值达 4.88 rad），且 MIT 电机量化码值越界会引发异常力矩。",
        implementation:
          "为四轮与双履带增加按真实采样间隔积分的角度外环纠偏，限幅修正速度目标；后腿外环以慢侧为准同步曲柄角并在组帧后校验 p_wire 与等效平衡点边界。",
        result:
          "离线同负载正反向对照中，履带角误差峰值由 4.88 rad 降至 0.066 rad，四轮角误差峰值由 0.084 rad 降至 0.021 rad，双腿最大角差约 0.022°。",
      },
      {
        title: "默认静默监听与分阶段 200 mm 试阶解锁",
        problem:
          "八台高扭矩电机共用 CAN1 且后腿掉电会解除主动支撑，直接上电整车试阶风险极高。",
        implementation:
          "在标定表 yz_calibration.h 将四轮、上阶与达妙共用反馈号核验开关默认置 0；拆分单轴方向、双腿空载、承重回落与 200 mm 试阶独立目标，导轮承重与后轮登顶需操作手分步确认。",
        result:
          "安全完成实车 CAN1 八电机静态联检、四轮悬空/落地低速短测及双履带/后腿短距测试，零误动作事故。",
      },
    ],
    results: [
      {
        label: "OFFLINE BENCHMARK",
        title: "履带角误差 4.88 → 0.066 rad",
        description: "离线同负载正反向 4.2 s 对照中，四轮角误差同步从 0.084 降至 0.021 rad。",
      },
      {
        label: "SWEEP SUITE",
        title: "378 项工况与故障注入扫描",
        description: "覆盖 100/150/200 mm 三档上阶（10.26 / 11.01 / 11.90 s）与过载/越沿保护边界。",
      },
      {
        label: "REAL VEHICLE",
        title: "八电机静态联检 & 四轮短测通过",
        description: "实车已核对四轮前进/后退/转向、履带正反转与后腿短距上收，新版串级与带载上阶待实车验收。",
      },
    ],
    collaboration:
      "C 板底层工程复用团队 RM2027 基础框架，重装底盘八轴运动学、串级控制、离线仿真回归与精度可视化工具独立设计实现。",
  },
  boundaries: [
    "实车已完成 CAN1 八电机静态联检、四轮速度 PI 悬空/落地低速短测、双履带正反转与后腿短距上收及 SA 联锁撤销验证。",
    "逐轴串级精度对照（4.88 → 0.066 rad）、100/150/200 mm 三档上阶与 378 项工况扫描均为离线仿真回归结果；新版串级控制与带载上阶仍待实车验收。",
  ],
  visual: "heavy-chassis",
  links: [
    { label: "GitHub 仓库（RM2027-Heavy）", href: "https://github.com/czself/RM2027-Heavy", external: true },
    { label: "精度对照报告 precision.md", href: "https://github.com/czself/RM2027-Heavy/blob/main/review/precision.md", external: true },
    { label: "四连杆与串级源码", href: "https://github.com/czself/RM2027-Heavy/blob/main/YZ_Chassis/yz_cascade.c", external: true },
  ],
};
