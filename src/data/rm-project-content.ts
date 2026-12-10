// Approved project copy; shared by the resume and project pages.
export const rmTechnicalProjects = {
  "rm2027-sentinel": {
    "role": "全栈电控与实车 3D 导航 · 独立开发",
    "technologies": [
      "ROS 2 Humble",
      "Mid-360 / Point-LIO",
      "small_gicp",
      "Nav2 / Spin-Nav",
      "STM32F407",
      "FreeRTOS"
    ],
    "compactBullets": [
      "实车 3D 定位：15.9 kg 倒装 Mid-360 实机部署 Point-LIO + small_gicp，实扫去噪先验点云回环 Z 抖动 3.1 cm；自研 auto_init_pose_3d 全局自动初始化，实测首锁中位误差 5–6 cm。",
      "边转边导航：自研 spin_cmd_mixer 接入 PB OmniPID 与 collision_monitor，行进 3.4 rad/s 小陀螺加入 0.08 s 相位超前解耦消除画弧/螺旋；到点在健康门控下切换 5.5 rad/s 原地驻守。",
      "电控与防护：C-Board（STM32F407/FreeRTOS）实现 100 W 功率友好运动解耦与 UART/DMA+CRC16 通信；实时 /scan 切片（0.12–1.20 m）检出 20 cm 高地边缘并配置四层防撞阻尼。"
    ],
    "bullets": [
      "实车 3D 建图与抗漂移重定位：在 15.9 kg 45° X 型全向哨兵（云台倒装 Livox Mid-360、100 W 功率上限）上部署 ROS 2 Humble 定位链路（Mid-360 → Point-LIO → odom_base_bridge → cloud_to_odom → small_gicp_relocalization），实扫去噪先验点云回环 Z 抖动 3.1 cm。",
      "全局自动初始化与地形感知：编写 auto_init_pose_3d.py，采用 2D 墙体相关初筛 + 3D KD-Tree 校验实现启动无人工重定位，实测首锁中位误差 ~5–6 cm；实时 /scan 切片高度 0.12–1.20 m（自滤半径 0.38 m），可靠检出 20 cm RMUL 高地边缘。",
      "边转边导航与相位超前解耦：打通 PB OmniPID → spin_cmd_mixer → velocity_smoother → collision_monitor → /cmd_vel；行进间叠加 3.4 rad/s 小陀螺并引入 0.08 s 相位超前解耦补偿，消除旋转平移画弧与末段螺旋；到点后在 /nav_active && /gicp_healthy 门控下切换 5.5 rad/s 高速原地驻守。",
      "整车防护与多场景验证：配置四层防撞与阻尼参数（0.40/0.43/0.58/0.78/1.25 m）并适配海康相机自瞄通信链路（UART/DMA、CRC16）；同步完成单机器人 Gazebo 0.3/0.5/0.8 m/s 分档与中断/障碍仿真验证。"
    ]
  },
  "rm2026-infantry": {
    "role": "整车电控应用 · 独立开发",
    "technologies": [
      "STM32F407",
      "FreeRTOS",
      "CAN",
      "BMI088 / EKF",
      "串级 PID",
      "Yaw 前馈"
    ],
    "compactBullets": [
      "底盘与云台：四轮全向逆解与旋转优先轮速分配；BMI088 / EKF + 双 GM6020 串级 PID，估计基座转速并加入 Yaw 电流前馈与 Pitch 软限位。",
      "发射与系统：摩擦轮双阈值门控、单发请求锁存、连发联合判堵与有限重试锁止；基于 FreeRTOS + CAN 控制 9 路电机，接入命令过期、反馈超时与失联保护并完成实机联调。"
    ],
    "bullets": [
      "全向底盘控制：集成四轮全向底盘逆运动学及云台系／车体系速度转换，通过 Yaw 角差闭环实现底盘跟随；小陀螺模式采用旋转优先轮速分配，在轮速约束下保留平移能力。",
      "云台姿态与串级控制：接入 BMI088／EKF 姿态反馈与双 GM6020 角度／角速度串级 PID，结合 IMU 角速度和电机反馈估计基座转速并加入 Yaw 电流前馈；实现速度、制动、角度保持切换及 Pitch 软限位。",
      "发射机构控制：采用摩擦轮速度闭环、单发位置闭环及连发速度闭环，设计就绪门控、单发请求锁存与待发管理；基于指令、转速及控制输出联合判堵，执行限时反转、有限重试与失败锁止。",
      "整车软件集成：在团队共用 FreeRTOS 框架上独立集成底盘、云台和发射应用，通过 CAN 控制 9 路电机；组织姿态、电机与应用控制任务，接入命令过期、反馈超时及失联保护，完成整车实机联调。"
    ]
  },
  "smart-community-ros": {
    "role": "全国二等奖 / 省赛一等奖 · 仿真与实车全栈",
    "technologies": [
      "ROS Noetic",
      "MO-ASSEMBOTS-X",
      "Gazebo",
      "C++ / Python",
      "红外 / 视觉",
      "离线重放"
    ],
    "compactBullets": [
      "省赛仿真（省赛一等奖）：ROS Noetic + Gazebo 集成 GMapping/AMCL/Navfn 与 C++ ForwardPathFollower 完成十点巡检与交规门控；隔离 Py3.8 ROS 与 Py3.12 PaddleOCR/YOLO 跨环境视觉接口。",
      "国赛实车（全国二等奖 · MO-ASSEMBOTS-X）：实现站点时序调度、亮灯饱和中心判据、停车区双视角按方位去重、红外逐层热点检测与原图位姿异步留存重放；通过 19 项仿真 + 57 项实车离线单测。"
    ],
    "bullets": [
      "省赛 Gazebo 仿真导航（省赛一等奖）：基于 ROS Noetic 集成 GMapping 建图、AMCL 与轮式里程计定位、Navfn 全局规划与 C++ ForwardPathFollower 路径跟踪，完成十点巡检、白线禁行与红绿灯速度门控；解耦 Python 3.8 ROS 容器与 Python 3.12 PaddleOCR/YOLO 环境。",
      "国赛实车任务与多模态视觉（全国二等奖 · MO-ASSEMBOTS-X）：对接车载移动与裁判上报接口，按站点管理用时预算与异常重试；实现亮灯饱和中心判据（light_white）、停车区双视角按方位去重（bikes）与红外图像逐层热点检测（thermal）。",
      "可观测性与离线回归体系：设计原图与位姿异步留存及重放索引（raw_frames）支撑练习模式离线复盘；公开仓库通过 19 项省赛仿真测试与 57 项国赛实车源码测试。"
    ]
  }
} as const;
