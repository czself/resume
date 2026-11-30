export const skillGroups = [
  {
    number: "01",
    title: "Embedded & Firmware",
    description: "STM32 外设、RTOS 与 Bootloader/OTA",
    items: ["C/C++ · STM32F1 / F4（寄存器 & HAL）", "FreeRTOS 任务调度与低功耗", "CAN · UART/DMA · SPI · I²C", "Bootloader IAP（VTOR / MSP）", "UART / CAN / LoRa 三通道 OTA"],
  },
  {
    number: "02",
    title: "Robot Control",
    description: "底盘、云台与发射控制",
    items: ["四轮全向运动解算与旋转优先分配", "角度 / 速度串级 PID 与 Yaw 前馈", "BMI088 · EKF 姿态估计", "GM6020 · M3508 · M2006", "摩擦轮门控 · 单发 · 堵转自恢复"],
  },
  {
    number: "03",
    title: "Engineering",
    description: "构建优化、调试与回归测试",
    items: ["Linux · Git · SSH · Docker", "CMake / Ninja 对象库优化", "PlatformIO · GCC / ARM GCC", "DAP-Link · OpenOCD / GDB", "VOFA+ 波形调参 · 主机单元测试"],
  },
  {
    number: "04",
    title: "Robotics Software",
    description: "ROS / ROS2、定位导航与仿真",
    items: ["ROS Noetic · ROS2 · Gazebo Sim", "Point-LIO · small_gicp · Nav2", "UART/DMA + CRC16 上下位机通信", "红外热成像 · 双视角去重 · 离线重放", "MO-ASSEMBOTS-X 实车任务调度"],
  },
] as const;
