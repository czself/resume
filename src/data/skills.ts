export const skillGroups = [
  {
    number: "01",
    title: "Embedded Control",
    description: "STM32 外设、通信与实时任务",
    items: ["C/C++ · STM32F1 / F4", "FreeRTOS 静态任务", "CAN · UART · SPI · I²C", "ADC · DMA · PWM", "GPIO · 定时器"],
  },
  {
    number: "02",
    title: "Robot Control",
    description: "底盘、云台与发射控制",
    items: ["四轮全向运动解算", "角度 / 速度串级 PID", "BMI088 · EKF 姿态估计", "GM6020 · M3508 · M2006", "摩擦轮门控 · 单发 · 卡弹恢复"],
  },
  {
    number: "03",
    title: "Engineering",
    description: "构建、烧录调试与辅助开发",
    items: ["Linux · Git · SSH · Docker", "VS Code · PlatformIO", "CMake · GCC / ARM GCC", "DAP · OpenOCD / GDB 基础", "VOFA+ · 串口调试", "Codex CLI · OpenCode 辅助开发"],
  },
  {
    number: "04",
    title: "机器人软件与联调",
    description: "视觉通信与机器人软件联调",
    items: ["Gazebo Sim · Python", "UART / CRC16 视觉通信", "Linux · SSH 联调", "现有视觉程序调试", "仿真环境配置"],
  },
] as const;
