import { rmTechnicalProjects } from "./rm-project-content";

export const expandedSummary =
  "独立完成 RM2026 步兵 9 路电机整车电控与实机联调（1v1 全国16强 / 3v3 全国32强），现推进 RM2027 哨兵自瞄与导航集成；向 Gazebo Sim 上游合入 CMake 构建优化 PR #4162。工程能力覆盖 STM32 寄存器/HAL 底层、FreeRTOS、Bootloader/多通道 OTA、CAN 电机控制及 ROS2 仿真联调。";

export const expandedProjects = rmTechnicalProjects;

export const expandedPractices = [
  "智慧社区巡检系统（省赛 Gazebo 仿真 & 国赛 MO-ASSEMBOTS-X 实车）：省赛基于 ROS Noetic 完成 GMapping/AMCL/Navfn、C++ ForwardPathFollower 与速度门控；国赛在实车接入相机与红外传感器，实现站点时序调度与重试、亮灯饱和中心判据、停车区双视角按方位去重、红外逐层热点检测及原图位姿异步留存重放，通过 19 项仿真单测与 57 项国赛实车源码单测；获省赛一等奖、全国二等奖。",
  "Bootloader IAP 与多通道 OTA 升级（STM32F103）：独立实现 Flash 分区规划、VTOR 向量表重映射与 MSP 跳转；设计带 CRC16/CRC32 校验及分片重组的升级协议与 Python 上位机，实现 UART / CAN / LoRa 三通道固件升级。",
  "STM32 寄存器/HAL 双轨课程与云台控制：独立编写并实验验证 68 讲 STM32F103 双轨课程用于机器人社团培训（ADC+DMA、CAN、SPI、FreeRTOS 任务通知/互斥量/Tickless 低功耗）；另搭建 STM32F407 + BMI088 + 双 GM6020 云台，完成 Mahony 姿态解算、串级 PID 与 VOFA+ 遥测调参。",
] as const;

export const expandedSkills = [
  { label: "嵌入式与底层", text: "C/C++、Python；STM32F1/F4（寄存器/HAL 双轨），GPIO、定时器、ADC+DMA、PWM、UART、CAN、SPI、I²C；Bootloader IAP（VTOR/MSP）、多通道 OTA" },
  { label: "实时系统与控制", text: "FreeRTOS（任务调度、队列、优先级继承互斥量、事件组、Tickless 低功耗）；全向底盘解算、串级 PID、Yaw 前馈、BMI088/EKF 及电机失联保护" },
  { label: "机器人与仿真", text: "ROS2、Gazebo Sim；开源自瞄链路与 UART/DMA+CRC16 通信适配、Point-LIO / small_gicp、Nav2（ThetaStar / PB OmniPID / CollisionMonitor）" },
  { label: "工程与调试", text: "Linux、Git、SSH、Docker；CMake、Ninja、PlatformIO、GCC / ARM GCC；DAP-Link、OpenOCD / GDB、VOFA+" },
] as const;
