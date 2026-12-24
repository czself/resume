export interface ResumeProjectItem {
  id: string;
  title: string;
  role: string;
  period: string;
  repoLabel?: string;
  repoUrl?: string;
  stack: string;
  bullets: Array<{ lead: string; body: string }>;
}

export const resumeSummary =
  "具备从 STM32 寄存器/Bootloader 底层固件到多电机整车电控与 ROS 2 实车 3D 导航的独立闭环交付能力。独立开发 RM2026 步兵 9 路电机电控（全国16强/32强）与 RM2027 哨兵实车边转边导航，带队获 AIC 智慧社区全国二等奖，向 Nanopb（嵌入式 C）与 Gazebo Sim（CMake）上游合入 2 项 PR。实习时间与周期可配合公司要求。";

export const resumeEducationMeta =
  "核心实践：C/C++、STM32 底层固件与 FreeRTOS 实时控制、ROS / ROS 2 自主导航、Linux 交叉编译与离线回归";

export const resumeProjectsOnePage: ResumeProjectItem[] = [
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
        lead: "实车 3D 建图与无人工首锁",
        body: "在 15.9 kg 45° X 型全向底盘（云台倒装 Mid-360、100 W 功率上限）部署 Point-LIO → odom_base_bridge → cloud_to_odom → small_gicp 定位链路，去噪先验点云回环 Z 抖动 3.1 cm；编写 auto_init_pose_3d.py（2D 墙体相关初筛 + 3D KD-Tree 校验），实测冷启动首锁中位误差 5–6 cm。",
      },
      {
        lead: "边转边导航相位超前解耦",
        body: "打通 PB OmniPID → 自研 spin_cmd_mixer → velocity_smoother → collision_monitor → /cmd_vel；在 3.4 rad/s 行进小陀螺中引入 0.08 s 相位超前补偿消除旋转平移画弧与末段螺旋，到点后经 /nav_active && /gicp_healthy 门控切至 5.5 rad/s 原地驻守。",
      },
      {
        lead: "下位机控制与高地防护",
        body: "C-Board（STM32F407/FreeRTOS）实现 100 W 功率友好运动解耦与 UART/DMA+CRC16 通信；配置 0.12–1.20 m 实时 /scan 切片（自滤 0.38 m）检出 20 cm RMUL 高地边缘，并落地 0.40/0.43/0.58/0.78/1.25 m 四层防撞与阻尼保护。",
      },
    ],
  },
  {
    id: "rm2026-infantry",
    title: "RM2026 步兵机器人 · 9 路电机整车电控与安全架构",
    role: "整车电控独立开发",
    period: "2025.11 – 2026.04",
    repoLabel: "gitee.com/eternal-laws/rm2026",
    repoUrl: "https://gitee.com/eternal-laws/rm2026/tree/latest_infantry",
    stack: "STM32F407 · FreeRTOS · CAN · BMI088 / EKF · 双 GM6020 串级 PID · Yaw 前馈",
    bullets: [
      {
        lead: "全向底盘与双轴云台闭环",
        body: "实现四轮全向逆运动学与云台/车体系速度变换，小陀螺采用旋转优先轮速分配在轮速约束下保留平移能力；接入 BMI088/EKF 姿态与双 GM6020 角度/角速度串级 PID，结合 IMU 与电机反馈估计基座转速并加入 Yaw 电流前馈及 Pitch 软限位。",
      },
      {
        lead: "发射状态机与实时安全保护",
        body: "设计摩擦轮双阈值就绪门控、单发请求锁存与连发联合判堵（限时反转、有限重试与失败锁止）；基于 FreeRTOS + CAN 调度 9 路电机任务，接入命令租约过期、反馈超时与遥控失联停机保护，实车参赛获 RM 1v1 全国 16 强、3v3 全国 32 强。",
      },
    ],
  },
  {
    id: "stm32-ota-course",
    title: "STM32 Bootloader IAP、三通道 OTA 与 68 讲双轨课程",
    role: "独立开发与实板验证",
    period: "2026.06 – 至今",
    repoLabel: "github.com/czself/stm_regis_hal",
    repoUrl: "https://github.com/czself/stm_regis_hal",
    stack: "C · STM32F103（寄存器 / HAL 双轨）· FreeRTOS · Bootloader IAP · UART / CAN / LoRa",
    bullets: [
      {
        lead: "Bootloader IAP 与多通道 OTA",
        body: "独立实现 Flash 分区规划、VTOR 向量表重映射与 MSP 安全跳转；设计带 CRC16/CRC32 校验与分片重组的升级协议及 Python 上位机，在单套 Bootloader 中打通 UART、CAN、LoRa 三通道固件升级。",
      },
      {
        lead: "寄存器/HAL 对照与 RTOS 机制",
        body: "编写并实板验证 68 讲（00–67）寄存器/HAL 双轨工程用于机器人社团培训，涵盖 DMA 半满/全满中断通知 FreeRTOS 任务处理 ADC、优先级继承互斥量、事件组与 Tickless 低功耗。",
      },
    ],
  },
  {
    id: "smart-community-ros",
    title: "AIC 智慧社区巡检 · 省赛仿真与国赛实车",
    role: "全国二等奖 / 省赛一等奖",
    period: "2026.09 – 2026.11",
    repoLabel: "github.com/czself/smart-community",
    repoUrl: "https://github.com/czself/smart-community",
    stack: "ROS Noetic · Gazebo · C++ / Python · MO-ASSEMBOTS-X · 红外 / 双视角视觉",
    bullets: [
      {
        lead: "仿真导航与跨环境视觉",
        body: "省赛基于 ROS Noetic + Gazebo 集成 GMapping/AMCL/Navfn 与 C++ ForwardPathFollower 完成十点巡检与白线/红绿灯速度门控，解耦 Py3.8 ROS 与 Py3.12 PaddleOCR/YOLO 环境，获省赛一等奖。",
      },
      {
        lead: "国赛实车感知与离线回归",
        body: "国赛在 MO-ASSEMBOTS-X 实车落地站点时序调度、亮灯饱和中心判据、停车区双视角按方位去重、红外逐层热点检测与原图位姿异步留存重放；通过 19 项仿真 + 57 项实车离线单测，获全国二等奖。",
      },
    ],
  },
];

export const resumeSkills = [
  {
    label: "嵌入式底层",
    text: "C / C++、Python；STM32F1/F4（寄存器/HAL 双轨）、FreeRTOS；CAN、UART/DMA、SPI、I²C、PWM；Bootloader IAP（VTOR/MSP）、UART/CAN/LoRa OTA",
  },
  {
    label: "控制与导航",
    text: "全向/麦轮运动学、串级 PID、Yaw 前馈、相位超前小陀螺解耦；ROS / ROS 2 Humble、Livox Mid-360、Point-LIO、small_gicp、Nav2、Gazebo",
  },
  {
    label: "工程与验证",
    text: "Linux、Git、CMake / Ninja、PlatformIO、ARM GCC、Docker；DAP-Link、OpenOCD / GDB、VOFA+、离线仿真与自动化单测回归",
  },
] as const;

export const resumeProjectPeriods: Record<string, string> = {
  "rm2027-sentinel": "2026.10 – 至今",
  "rm2027-heavy": "2026.11 – 至今",
  "rm2026-infantry": "2025.11 – 2026.04",
  "smart-community-ros": "2026.09 – 2026.11",
};
