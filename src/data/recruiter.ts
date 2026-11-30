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
    role: "自瞄与导航集成中",
    summary: "接入海康相机与开源自瞄工程，联调目标到云台控制；集成激光定位与全向导航。",
    result: "Point-LIO / small_gicp、Nav2 + ThetaStar / PB OmniPID；导航仿真联调中。",
    technologies: ["ROS2", "Point-LIO / small_gicp", "Nav2", "STM32F407"],
  },
  "rm2026-infantry": {
    role: "整车电控独立开发",
    summary: "独立完成步兵整车电控应用，覆盖全向底盘、串级云台和发射机构。",
    result: "接入 9 路电机，完成实机联调；包含旋转优先分配、Yaw 前馈与卡弹恢复。",
    technologies: ["STM32F407", "FreeRTOS", "CAN", "PID"],
  },
  "smart-community-ros": {
    role: "省赛仿真 & 国赛实车（MO-ASSEMBOTS-X）",
    summary: "省赛用 ROS Noetic/Gazebo 完成建图与十点巡检；国赛在实车完成站点调度、红外热成像、双视角去重与裁判上报。",
    result: "原图位姿异步留存支持离线重放；通过 19 项仿真测试与 57 项国赛实车源码测试。",
    technologies: ["ROS Noetic", "MO-ASSEMBOTS-X", "C++ / Python", "红外 / 视觉", "离线单测"],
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
    role: "社团培训课程 · 独立编写与实操验证",
    summary: "独立编写并验证 68 讲 STM32F103 寄存器/HAL 双轨课程用于社团培训，覆盖外设、FreeRTOS 与 Bootloader IAP。",
    result: "包含 ADC/DMA 任务化、Tickless 低功耗及 UART/CAN/LoRa 三通道 OTA 分片升级。",
    technologies: ["STM32F103", "FreeRTOS", "Bootloader", "OTA", "CAN"],
  },
};
