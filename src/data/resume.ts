import { rmTechnicalProjects } from "./rm-project-content";

export const resumeSummary =
  "独立完成 RM2026 步兵 9 路电机整车电控与实机联调（全国 16 强），现推进 RM2027 哨兵自瞄与导航集成；向 Gazebo Sim 上游合入 CMake 构建优化 PR #4162。熟悉 STM32 寄存器/HAL、FreeRTOS、Bootloader/OTA、CAN 总线及 ROS2 仿真联调。";

export const resumeProjectPeriods: Record<string, string> = {
  "rm2027-sentinel": "2026.10 - 至今",
  "rm2026-infantry": "2025.11 - 2026.04",
};

export const resumeProjectOrder = [
  "rm2027-sentinel",
  "rm2026-infantry",
] as const;

export const resumeSkills = [
  { label: "嵌入式底层", text: "C/C++、Python；STM32F1/F4（寄存器/HAL）、FreeRTOS；CAN、UART/DMA、SPI、I²C、PWM、Bootloader IAP / 多通道 OTA" },
  { label: "控制与感知", text: "串级 PID、Yaw 前馈、BMI088 / EKF；ROS2、Point-LIO / small_gicp、Nav2、Gazebo Sim" },
  { label: "工程工具", text: "Linux、Git、CMake、Ninja、PlatformIO、GCC / ARM GCC、SSH、Docker" },
  { label: "调试手段", text: "DAP-Link、VOFA+ 波形调参、OpenOCD / GDB 断点与内存排查" },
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
};
