import { rmTechnicalProjects } from "./rm-project-content";

export const expandedSummary =
  "独立完成 RM2026 步兵 9 路电机整车电控（1v1 全国16强 / 3v3 全国32强）与 RM2027 哨兵实车 3D 激光定位及边转边导航（5–6 cm 首锁、0.08 s 相位超前解耦）。基于 STM32 和 FreeRTOS 实现 CAN 电机控制，开发支持 UART、CAN、LoRa 的 Bootloader。为嵌入式 Protobuf 库 Nanopb 修复嵌套遍历错误，为 Gazebo Sim 优化 CMake 构建，两项 PR 均已合并。";

export const expandedProjects = rmTechnicalProjects;

export const expandedPractices = [
  "智慧社区巡检系统（全国二等奖 / 省赛一等奖 · 仿真 & MO-ASSEMBOTS-X 实车）：省赛基于 ROS Noetic 完成 GMapping/AMCL/Navfn、C++ ForwardPathFollower 与交规门控；国赛在实车接入相机与红外传感器，实现站点时序调度、亮灯饱和中心判据、停车区双视角按方位去重、红外逐层热点检测及原图位姿异步留存重放，通过 19 项仿真单测与 57 项国赛实车源码单测。",
  "Bootloader IAP 与多通道 OTA 升级（STM32F103）：独立实现 Flash 分区规划、VTOR 向量表重映射与 MSP 跳转；设计带 CRC16/CRC32 校验及分片重组的升级协议与 Python 上位机，实现 UART / CAN / LoRa 三通道固件升级。",
  "STM32 寄存器/HAL 双轨课程与云台控制：独立编写并实验验证 68 讲 STM32F103 双轨课程用于机器人社团培训（ADC+DMA、CAN、SPI、FreeRTOS 任务通知/互斥量/Tickless 低功耗）；另搭建 STM32F407 + BMI088 + 双 GM6020 云台，完成 Mahony 姿态解算、串级 PID 与 VOFA+ 遥测调参。",
] as const;

export const expandedSkills = [
  { label: "嵌入式与底层", text: "C/C++、Python；STM32F1/F4（寄存器/HAL 双轨），GPIO、定时器、ADC+DMA、PWM、UART、CAN、SPI、I²C；Bootloader IAP（VTOR/MSP）、三通道 OTA" },
  { label: "实时系统与控制", text: "FreeRTOS（任务调度、队列、优先级继承互斥量、事件组、Tickless 低功耗）；全向底盘解算、串级 PID、Yaw 前馈、相位超前小陀螺解耦及失联保护" },
  { label: "机器人与导航", text: "ROS Noetic / ROS 2 Humble、Gazebo Sim；Livox Mid-360、Point-LIO、small_gicp、全局自动重定位、Nav2（PB OmniPID / CollisionMonitor）与 MO-ASSEMBOTS-X 实车视觉" },
  { label: "工程与调试", text: "Linux、Git、SSH、Docker；CMake、Ninja、PlatformIO、GCC / ARM GCC；DAP-Link、OpenOCD / GDB、VOFA+、主机及离线单测" },
] as const;
