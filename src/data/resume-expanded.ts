import type { ResumeProjectItem } from "./resume";

export const expandedSummary =
  "具备从 STM32 寄存器/Bootloader 底层固件、FreeRTOS 多电机整车电控到 ROS / ROS 2 实车 3D 激光导航的独立闭环交付能力。独立开发 RM2026 步兵 9 路电机电控（1v1 全国16强 / 3v3 全国32强）、RM2027 哨兵实车 3D 边转边导航（5–6 cm 首锁、0.08 s 相位超前解耦）与 RM2027 重装八电机底盘控制系统；带队获 AIC 智慧社区全国二等奖；向 cantools（CAN C 代码生成）、Nanopb（嵌入式 C）与 Gazebo Sim（CMake）上游合入 3 项 PR。实习时间与周期可配合公司要求。";

export const expandedPage1Projects: ResumeProjectItem[] = [
  {
    id: "rm2027-sentinel",
    title: "RM2027 哨兵机器人 · 全栈电控与实车 3D 边转边导航",
    role: "全栈独立开发",
    period: "2026.10 – 至今",
    repoLabel: "github.com/czself/rm2027-sentry",
    repoUrl: "https://github.com/czself/rm2027-sentry",
    stack: "ROS 2 Humble · Livox Mid-360 · Point-LIO · small_gicp · Nav2 · STM32F407 · FreeRTOS",
    bullets: [
      {
        lead: "实车 3D 建图与抗漂移定位",
        body: "在 15.9 kg 45° X 型全向哨兵（云台倒装 Livox Mid-360、100 W 底盘功率上限）部署 Point-LIO → odom_base_bridge → cloud_to_odom → small_gicp_relocalization 链路，实扫去噪先验点云回环 Z 抖动控制在 3.1 cm。",
      },
      {
        lead: "冷启动全局首锁与高地感知",
        body: "编写 auto_init_pose_3d.py，采用 2D 墙体相关初筛 + 3D KD-Tree 校验实现启动无人工重定位，实测首锁中位误差 5–6 cm；实时 /scan 切片高度 0.12–1.20 m（自滤半径 0.38 m），可靠检出 20 cm RMUL 高地边缘。",
      },
      {
        lead: "边转边导航相位超前解耦",
        body: "打通 PB OmniPID → 自研 spin_cmd_mixer → velocity_smoother → collision_monitor → /cmd_vel；行进 3.4 rad/s 小陀螺引入 0.08 s 相位超前解耦补偿消除旋转平移画弧与末段螺旋，到点后经 /nav_active && /gicp_healthy 门控切至 5.5 rad/s 原地驻守。",
      },
      {
        lead: "下位机通信与多场景安全防护",
        body: "配置四层防撞与阻尼参数（0.40/0.43/0.58/0.78/1.25 m）并适配海康相机自瞄通信链路（UART/DMA、CRC16）；同步完成单机器人 Gazebo 0.3/0.5/0.8 m/s 分档与中断/障碍仿真验证。",
      },
    ],
  },
  {
    id: "rm2027-heavy",
    title: "RM2027 重装八电机底盘 · 四连杆串级控制与上阶仿真",
    role: "底盘控制独立开发",
    period: "2026.11 – 至今",
    repoLabel: "github.com/czself/RM2027-Heavy",
    repoUrl: "https://github.com/czself/RM2027-Heavy",
    stack: "C11 · STM32F407 · FreeRTOS · CAN1（4×M3508 + 2×J4310 + 2×4340 MIT）· CMake / CTest",
    bullets: [
      {
        lead: "单 C 板八轴协同与串级架构",
        body: "单块 STM32F407 C 板经 CAN1 控制四麦轮（C620/M3508）、双前履带（J4310 MIT）与双后腿（4340 MIT）；实现四连杆几何解算（yz_geometry.c）与逐轴角度外环/速度内环串级控制（yz_cascade.c），覆盖多圈展开、MIT 位置/阻尼码值边界检查、BMI088 航向闭环与默认静默联锁。",
      },
      {
        lead: "离线回归基准与故障注入验证",
        body: "构建不依赖硬件的离线仿真与精度对照工具（yz_sim、yz_accuracy、378 项含故障注入的 yz_sweep 工况扫描）；在仿真负载对照中，串级控制将履带角误差峰值由 4.88 rad 降至 0.066 rad、四轮角误差峰值由 0.084 rad 降至 0.021 rad，100/150/200 mm 三档上阶双腿最大角差约 0.022°。",
      },
      {
        lead: "实车阶段验收边界",
        body: "实车已完成 CAN1 八电机静态联检、四轮速度 PI 悬空/落地低速短测及双履带/后腿短距测试，新版串级控制与带载上阶保持默认静默锁定，待实车逐项验收。",
      },
    ],
  },
  {
    id: "rm2026-infantry",
    title: "RM2026 步兵机器人 · 9 路电机整车电控",
    role: "独立开发 · RM 1v1 16强 / 3v3 32强",
    period: "2025.11 – 2026.04",
    repoLabel: "gitee.com/eternal-laws/rm2026",
    repoUrl: "https://gitee.com/eternal-laws/rm2026/tree/latest_infantry",
    stack: "STM32F407 · FreeRTOS · CAN · BMI088 / EKF · 双 GM6020 串级 PID · Yaw 前馈",
    bullets: [
      {
        lead: "全向底盘与双轴云台控制",
        body: "集成四轮全向逆运动学及云台/车体系速度转换，Yaw 角差闭环实现底盘跟随，小陀螺采用旋转优先轮速分配保留平移能力；接入 BMI088/EKF 与双 GM6020 角度/角速度串级 PID，估计基座转速并引入 Yaw 电流前馈、模式切换与 Pitch 软限位。",
      },
      {
        lead: "发射状态机与整车实时保护",
        body: "实现摩擦轮双阈值就绪门控、单发请求锁存、连发联合判堵（限时反转、有限重试与失败锁止）；在 FreeRTOS 框架上独立集成 9 路 CAN 电机控制任务，接入命令租约过期、反馈超时与遥控失联停机保护，经高强度赛事验证并复用于 RM2027 哨兵主干。",
      },
    ],
  },
];

export const expandedPage2Projects: ResumeProjectItem[] = [
  {
    id: "smart-community-ros",
    title: "AIC 智慧社区巡检 · 省赛仿真与国赛实车",
    role: "全国二等奖 / 省赛一等奖",
    period: "2026.09 – 2026.11",
    repoLabel: "github.com/czself/smart-community",
    repoUrl: "https://github.com/czself/smart-community",
    stack: "ROS Noetic · Gazebo · C++ / Python · MO-ASSEMBOTS-X · PaddleOCR / YOLO · 红外传感",
    bullets: [
      {
        lead: "省赛 Gazebo 仿真导航（省赛一等奖）",
        body: "基于 ROS Noetic 集成 GMapping 建图、AMCL 定位、Navfn 全局规划与 C++ ForwardPathFollower 路径跟踪，完成十点巡检与白线禁行/红绿灯速度门控；通过跨进程接口隔离 Python 3.8 ROS 容器与 Python 3.12 PaddleOCR/YOLO 环境。",
      },
      {
        lead: "国赛实车感知与离线回归体系（全国二等奖）",
        body: "在 MO-ASSEMBOTS-X 实车实现站点时序调度、用时预算与裁判上报；落地亮灯饱和中心判据（light_white.py）、停车区双视角按方位去重（bikes.py）、红外逐层热点检测（thermal.py）及原图位姿异步留存重放（raw_frames.py），通过 19 项仿真 + 57 项实车离线单测。",
      },
    ],
  },
  {
    id: "stm32-firmware-suite",
    title: "STM32 Bootloader / 三通道 OTA 与 68 讲双轨课程",
    role: "独立开发与硬件验证",
    period: "2026.06 – 至今",
    repoLabel: "github.com/czself/stm_regis_hal",
    repoUrl: "https://github.com/czself/stm_regis_hal",
    stack: "C / Rust · STM32F103 / F407 · FreeRTOS · Bootloader IAP · UART / CAN / LoRa · URDF",
    bullets: [
      {
        lead: "Bootloader IAP 与三通道 OTA（STM32F103）",
        body: "独立设计 Flash 分区、VTOR 向量表重映射与 MSP 安全跳转；实现带 CRC16/CRC32 校验和分片重组的升级协议与 Python 上位机，在单套 Bootloader 中打通 UART、CAN、LoRa 三通道固件升级。",
      },
      {
        lead: "68 讲双轨课程、独立云台与辅助工具",
        body: "独立编写并实板验证 68 讲（00–67）STM32F103 寄存器/HAL 双轨课程（含 DMA 双缓冲通知 FreeRTOS 任务、优先级继承互斥量与 Tickless 低功耗）用于社团授课；另搭建 STM32F407 + BMI088 + 双 GM6020 云台（Mahony 解算 + VOFA+ 调试日志），并开发 Linux 下 STEP 孔位测量导 URDF 工具 Forma+F3D。",
      },
    ],
  },
];

export const expandedSkills = [
  {
    label: "嵌入式与底层",
    text: "C / C++、Python、Rust 基础；STM32F1/F4（寄存器/HAL 双轨），GPIO、定时器、ADC+DMA、PWM、UART、CAN、SPI、I²C；Bootloader IAP（VTOR/MSP）、UART/CAN/LoRa OTA",
  },
  {
    label: "实时系统与控制",
    text: "FreeRTOS（任务调度、队列、优先级继承互斥量、事件组、任务通知、Tickless 低功耗）；全向/麦轮与四连杆运动学、串级 PID、MIT 协议控制、Yaw 前馈、相位超前小陀螺解耦与失联保护",
  },
  {
    label: "机器人与导航",
    text: "ROS Noetic / ROS 2 Humble、Gazebo Sim；Livox Mid-360、Point-LIO、small_gicp、全局自动重定位、Nav2（PB OmniPID / CollisionMonitor）与 MO-ASSEMBOTS-X 实车视觉/红外感知",
  },
  {
    label: "构建、调试与验证",
    text: "Linux、Git、SSH、Docker；CMake / CTest、Ninja、PlatformIO、ARM GCC；DAP-Link、OpenOCD / GDB、VOFA+、离线仿真与自动化单测回归",
  },
] as const;
