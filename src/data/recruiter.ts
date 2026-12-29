export const recruiterSkills = [
  { title: "嵌入式开发", keywords: "C / C++ · STM32 · FreeRTOS", description: "CAN、UART/DMA、SPI、I²C；Bootloader IAP 与三通道 OTA" },
  { title: "机器人电控", keywords: "全向/麦轮 · 八轴重装 · 云台发射", description: "串级 PID、MIT 协议、BMI088/EKF、Yaw 前馈与失联保护" },
  { title: "机器人软件", keywords: "ROS / ROS 2 · Mid-360 · Nav2", description: "Point-LIO / small_gicp、边转边导航、Gazebo 与实车视觉" },
  { title: "工程与验证", keywords: "Linux · CMake / CTest · PlatformIO", description: "Git、ARM GCC、DAP-Link、OpenOCD / GDB、VOFA+ 与离线回归" },
] as const;

export type RecruiterProject = {
  role: string;
  summary: string;
  result: string;
  technologies: string[];
};

export const recruiterProjects: Record<string, RecruiterProject> = {
  "rm2027-sentinel": {
    role: "实车 3D 导航 · 全栈",
    summary: "15.9 kg 倒装 Mid-360 实机部署 Point-LIO + small_gicp（回环 Z 抖动 3.1 cm、全局首锁 5–6 cm）与 C-Board 固件。",
    result: "自研 spin_cmd_mixer（3.4 rad/s + 0.08 s 相位超前解耦；到点 5.5 rad/s 驻守）与四层防撞阻尼。",
    technologies: ["ROS 2 Humble", "Mid-360 / LIO", "small_gicp", "Spin-Nav"],
  },
  "rm2027-heavy": {
    role: "单 C 板 8 轴 · 上阶仿真",
    summary: "单块 STM32F407 经 CAN1 控制四麦轮、双履带与双后腿（MIT），实现四连杆几何与逐轴串级控制。",
    result: "离线 378 项扫描履带角误差 4.88 → 0.066 rad；实车已完成八电机静态联检与四轮短测。",
    technologies: ["STM32F407", "CAN1 8 轴", "MIT 协议", "378 工况回归"],
  },
  "rm2026-infantry": {
    role: "全国 16/32 强 · 独立电控",
    summary: "独立完成步兵 9 路电机整车电控，覆盖四轮全向底盘、BMI088/EKF 双 GM6020 云台和发射状态机。",
    result: "实现旋转优先分配、Yaw 电流前馈、连发堵转重试锁止与全链路失联保护，经国赛实机检验。",
    technologies: ["STM32F407", "FreeRTOS", "CAN", "串级 PID"],
  },
  "smart-community-ros": {
    role: "全国二等奖 · 省赛一等",
    summary: "省赛 ROS Noetic/Gazebo 十点巡检获一等奖；国赛 MO-ASSEMBOTS-X 实车落地红外热点与双视角去重。",
    result: "原图位姿异步留存支持离线复盘；通过 19 项仿真 + 57 项实车源码单测获全国二等奖。",
    technologies: ["ROS Noetic", "MO-ASSEMBOTS-X", "红外 / 视觉", "76 项单测"],
  },
  "cantools-unscaled-integers": {
    role: "PR #939 已合入 master",
    summary: "修复 CAN DBC 代码生成工具 cantools 中未缩放整数信号走浮点编解码导致低位截断的缺陷。",
    result: "全位宽切原生整数并保留位宽饱和与兼容开关，781 项 Python 单测与 40 项 C 测试（x86-64 / QEMU ARM32）通过。",
    technologies: ["CAN / DBC", "C Codegen", "Python", "QEMU ARM32"],
  },
  "nanopb-walk-state": {
    role: "PR #1259 已合入 master",
    summary: "修复嵌入式 Protobuf 库 pb_walk() 嵌套遍历失败后调用方字段迭代器与栈帧未恢复的缺陷。",
    result: "按入口深度退栈且不改公开结构体，预检 max_depth 并补齐可复用状态重试回归测试。",
    technologies: ["嵌入式 C", "Protobuf", "pb_walk()", "Merged"],
  },
  "gazebo-sim-build-optimization": {
    role: "PR #4162 已合入 main",
    summary: "扩展 gz_add_system 以 CMake PIC 对象库复用 8 个系统的插件与单测编译产物，补齐编译选项转发。",
    result: "通过 38 项单测与 43 项集成测试，维护者实测构建 wall / CPU 耗时降低 5%–7%。",
    technologies: ["C++", "CMake", "PIC Object Lib", "提速 5–7%"],
  },
  "stm32f407-gimbal": {
    role: "双轴云台控制与调试",
    summary: "搭建 STM32F407 + BMI088 + 双 GM6020 云台，完成 Mahony 姿态解算、串级 PID 与 CAN 电机闭环。",
    result: "配合 VOFA+ 遥测记录 CAN 反馈 ID、静止漂移与大幅运动振荡调参日志。",
    technologies: ["STM32F407", "BMI088", "GM6020", "VOFA+"],
  },
  "stm32-freertos-labs": {
    role: "68 讲双轨 · 三通道 OTA",
    summary: "独立编写并实板验证 68 讲 STM32F103 寄存器/HAL 双轨课程用于社团培训，覆盖 FreeRTOS 与 Bootloader IAP。",
    result: "含 DMA 双缓冲任务通知、Tickless 低功耗及 UART/CAN/LoRa 三通道 CRC 分片 OTA 升级。",
    technologies: ["STM32F103", "FreeRTOS", "Bootloader", "3 通道 OTA"],
  },
};
