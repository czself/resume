export const recruiterSkills = [
  { title: "嵌入式开发", keywords: "C / C++ · STM32 · FreeRTOS", description: "CAN、UART、SPI、I²C；DMA / PWM" },
  { title: "机器人电控", keywords: "底盘 · 云台 · 发射机构", description: "串级 PID、IMU、电机调参与整车联调" },
  { title: "机器人软件", keywords: "ROS2 · 自瞄 · 导航集成", description: "Point-LIO / small_gicp、Nav2；Gazebo 联调" },
  { title: "开发与调试", keywords: "Linux · Git · CMake · PlatformIO", description: "VS Code、DAP、VOFA+、GCC、SSH / Docker" },
] as const;

export type RecruiterProject = {
  role: string;
  summary: string;
  result: string;
  technologies: string[];
};

export const recruiterProjects: Record<string, RecruiterProject> = {
  "rm2027-sentinel": {
    role: "实车 3D 定位与边转边导航 · 全栈",
    summary: "15.9 kg 倒装 Mid-360 实机部署 Point-LIO + small_gicp（回环 Z 抖动 3.1 cm、全局首锁 5–6 cm）与 C-Board 固件。",
    result: "自研 spin_cmd_mixer（3.4 rad/s + 0.08 s 相位超前解耦；到点 5.5 rad/s 驻守）与四层防撞阻尼。",
    technologies: ["ROS 2 Humble", "Mid-360 / LIO", "small_gicp", "Spin-Nav"],
  },
  "rm2026-infantry": {
    role: "整车电控独立开发",
    summary: "独立完成步兵整车电控应用，覆盖全向底盘、串级云台和发射机构。",
    result: "接入 9 路电机，完成实机联调；包含旋转优先分配、Yaw 前馈与卡弹恢复。",
    technologies: ["STM32F407", "FreeRTOS", "CAN", "PID"],
  },
  "smart-community-ros": {
    role: "全国二等奖 · 仿真 & 实车",
    summary: "省赛一等奖用 ROS Noetic/Gazebo 完成十点巡检；国赛二等奖在 MO-ASSEMBOTS-X 实车完成站点调度、红外与双视角去重。",
    result: "原图位姿异步留存支持离线重放；通过 19 项仿真测试与 57 项国赛实车源码测试。",
    technologies: ["ROS Noetic", "MO-ASSEMBOTS-X", "红外 / 视觉", "全国二等奖"],
  },
  "gazebo-sim-build-optimization": {
    role: "PR #4162 已合并",
    summary: "给 Gazebo Sim 提交了一项构建优化，让插件和单元测试复用编译结果，减少重复编译。",
    result: "改动涉及 8 个系统，已合并到上游 main。",
    technologies: ["C++", "CMake", "Ninja", "单元测试"],
  },
  "stm32f407-gimbal": {
    role: "双轴云台控制与调试",
    summary: "搭建双 GM6020 云台，接入 IMU、串级 PID 和 CAN 电机控制。",
    result: "用 VOFA+ 观察角度与电机反馈，调试漂移和振荡问题。",
    technologies: ["STM32F407", "BMI088", "CAN", "PID"],
  },
  "stm32-freertos-labs": {
    role: "社团课程 · 独立编写验证",
    summary: "独立编写并验证 68 讲 STM32F103 寄存器/HAL 双轨课程用于社团培训，覆盖外设、FreeRTOS 与 Bootloader IAP。",
    result: "包含 ADC/DMA 任务化、Tickless 低功耗及 UART/CAN/LoRa 三通道 OTA 分片升级。",
    technologies: ["STM32F103", "FreeRTOS", "Bootloader", "3 通道 OTA"],
  },
};
