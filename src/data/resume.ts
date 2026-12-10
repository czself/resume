import { rmTechnicalProjects } from "./rm-project-content";

export const resumeSummary =
  "独立完成 RM2026 步兵 9 路电机整车电控（全国16强/32强）与 RM2027 哨兵实车 3D 激光定位及边转边导航闭环；向 Gazebo Sim 上游合入构建优化 PR #4162；独立编写并验证 68 讲 STM32 双轨与多通道 OTA 课程。";

export const resumeProjectPeriods: Record<string, string> = {
  "rm2027-sentinel": "2026.10 - 至今",
  "rm2026-infantry": "2025.11 - 2026.04",
  "smart-community-ros": "2026.09 - 2026.11",
};

export const resumeProjectOrder = [
  "rm2027-sentinel",
  "rm2026-infantry",
  "smart-community-ros",
] as const;

export const resumeSkills = [
  { label: "嵌入式底层", text: "C/C++、Python；STM32F1/F4（寄存器/HAL）、FreeRTOS；CAN、UART/DMA、SPI、I²C、PWM、Bootloader IAP / 三通道 OTA" },
  { label: "控制与导航", text: "串级 PID、Yaw 前馈、相位超前小陀螺解耦；ROS / ROS 2 Humble、Mid-360、Point-LIO、small_gicp、Nav2、Gazebo" },
  { label: "工程与调试", text: "Linux、Git、CMake / Ninja、PlatformIO、ARM GCC、Docker；DAP-Link、OpenOCD / GDB、VOFA+、离线回归测试" },
] as const;

export const resumeDetails: Record<string, { role: string; bullets: string[] }> = {
  "rm2027-sentinel": {
    role: rmTechnicalProjects["rm2027-sentinel"].role,
    bullets: [...rmTechnicalProjects["rm2027-sentinel"].compactBullets],
  },
  "rm2026-infantry": {
    role: rmTechnicalProjects["rm2026-infantry"].role,
    bullets: [...rmTechnicalProjects["rm2026-infantry"].compactBullets],
  },
  "smart-community-ros": {
    role: rmTechnicalProjects["smart-community-ros"].role,
    bullets: [...rmTechnicalProjects["smart-community-ros"].compactBullets],
  },
};
