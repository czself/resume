import type { Project } from "./types";
import { cantoolsProject } from "./cantools-project";
import { gazeboProject } from "./gazebo-project";
import { heavyChassisProject } from "./heavy-project";
import { nanopbProject } from "./nanopb-project";

export const projects: Project[] = [
  {
    "slug": "rm2027-sentinel",
    "index": "01",
    "category": "Robotics",
    "year": "RM2027 · REAL ROBOT FULL-STACK",
    "title": "RM2027 哨兵机器人",
    "subtitle": "15.9 kg 实车倒装 Mid-360 · 3D 定位与边转边导航全栈",
    "summary": "开源全栈工程（c-board STM32F407/FreeRTOS 固件 + nav2027_real ROS 2 Humble 实车导航）：在 15.9 kg 45° X 型全向底盘与 100 W 功率上限下，跑通倒装 Livox Mid-360 Point-LIO + small_gicp 抗漂移 3D 重定位（回环 Z 抖动 3.1 cm、全局自动首锁 5–6 cm）以及带 0.08 s 相位超前解耦补偿的边转边导航（3.4 / 5.5 rad/s）。",
    "technologies": [
      "ROS 2 Humble",
      "Livox Mid-360",
      "Point-LIO",
      "small_gicp",
      "Nav2 / Spin-Nav",
      "STM32F407 / FreeRTOS"
    ],
    "facts": [
      {
        "value": "5–6 cm",
        "label": "全局自动初始化首锁中位误差"
      },
      {
        "value": "3.1 cm",
        "label": "实扫 3D 先验地图回环 Z 抖动"
      },
      {
        "value": "3.4 / 5.5",
        "label": "行进/驻守小陀螺 rad/s（0.08 s 解耦）"
      },
      {
        "value": "15.9 kg · 100 W",
        "label": "实车全向底盘与四层防撞保护"
      }
    ],
    "highlights": [
      "实车 3D 建图与抗漂移重定位：在 15.9 kg 倒装 Mid-360 哨兵上部署 Livox Mid-360 → Point-LIO → odom_base_bridge → cloud_to_odom → small_gicp_relocalization 链路，实扫去噪 3D 先验点云（map_3d_clean.pcd）回环 Z 抖动 3.1 cm。",
      "启动全局自动初始化与地形切片：自研 auto_init_pose_3d.py（2D 墙体相关初筛 + 3D KD-Tree 校验），实测首锁中位误差 ~5–6 cm；实时 /scan 切片高度 0.12–1.20 m（自滤半径 0.38 m），可靠检出 20 cm RMUL 2027 高地边缘。",
      "边转边导航与相位超前解耦：自研 spin_cmd_mixer.py 接入 PB OmniPID → velocity_smoother → collision_monitor → /cmd_vel；行进叠加 3.4 rad/s 小陀螺并引入 0.08 s 相位超前解耦补偿消除画弧/末段螺旋，到点在 /nav_active && /gicp_healthy 门控下切入 5.5 rad/s 原地驻守。",
      "整车功率友好与四层防撞：C-Board（STM32F407/FreeRTOS）实现 100 W 功率友好云台系解耦、视觉串口协议与裁判系统解析；配置四层防撞阻尼（robot_radius 0.40 m、PolygonStop 0.43 m、PolygonSlowdown 0.58 m、inflation 0.78 m、approach 1.25 m）。"
    ],
    "boundaries": [
      "3D 定位（3.1 cm 回环 Z 抖动、5–6 cm 自动首锁）与边转边导航（3.4 / 5.5 rad/s、0.08 s 相位超前解耦）均已在 15.9 kg 哨兵实机与实扫场地地图验证并开源于 czself/rm2027-sentry；视觉自动开火许可继续按赛场策略迭代。"
    ],
    "caseStudy": {
      "role": "全栈电控与实车 3D 导航 · 独立开发",
      "background": "针对 RMUL 2027 3v3 哨兵在 100 W 底盘功率约束下的高机动抗打击与自主导航需求，构建 C-Board 下位机固件与 ROS 2 Humble 实车 3D 定位/边转边导航全栈仓库，解决倒装雷达重定位初始化、高速旋转平移画弧及高地边缘防撞等实车工程难题。",
      "architecture": {
        "title": "从倒装 Mid-360 3D 感知，到相位超前解耦边转边导航",
        "flowLabel": "实车链路",
        "summary": "上位机通过 Point-LIO 与 small_gicp 融合输出抗漂移全局位姿，经 PB OmniPID 路径跟踪与 spin_cmd_mixer 叠加小陀螺和相位超前解耦，再经平滑与四层防撞保护下发给 C-Board 执行 9 路电机闭环。",
        "flow": [
          {
            "label": "3D LOC",
            "title": "倒装雷达与 3D 重定位",
            "description": "Livox Mid-360 → Point-LIO → small_gicp 先验地图配准，实扫点云回环 Z 抖动 3.1 cm。"
          },
          {
            "label": "AUTO INIT",
            "title": "无人工全局首锁",
            "description": "auto_init_pose_3d.py 以 2D 墙体相关初筛 + 3D KD-Tree 校验，实测首锁中位误差 5–6 cm。"
          },
          {
            "label": "SPIN MIXER",
            "title": "边转边导航与相位解耦",
            "description": "PB OmniPID 后接入 spin_cmd_mixer，3.4 rad/s 行进小陀螺叠加 0.08 s 相位超前补偿消除画弧。"
          },
          {
            "label": "GUARD",
            "title": "健康门控与四层防撞",
            "description": "/scan 0.12–1.20 m 切片检出 20 cm 高地边缘；到点门控切换 5.5 rad/s 原地驻守，配置四层防撞阻尼。"
          },
          {
            "label": "C-BOARD",
            "title": "STM32F407 实时执行",
            "description": "FreeRTOS 100 W 功率友好全向轮逆解、双轴串级云台与 UART/DMA+CRC16 通信。"
          }
        ]
      },
      "decisions": [
        {
          "title": "启动全局自动初始化（auto_init_pose_3d）替代人工标点",
          "problem": "赛场启动时间紧张，人工在 RViz 点选初始位姿容易受倒装雷达偏航误差影响导致 small_gicp 陷入局部最优。",
          "implementation": "编写 auto_init_pose_3d.py，先对 2D 墙体占据结构做全局相关初筛快速锁定候选位姿，再用 3D KD-Tree 几何校验精选最优初值并喂给 small_gicp_relocalization。",
          "result": "实车上电自动完成全局重定位，实测首锁中位误差约 5–6 cm，大幅缩短赛前准备与重启恢复时间。"
        },
        {
          "title": "0.08 s 相位超前解耦消除“边转边走”画弧与末段螺旋",
          "problem": "15.9 kg 全向底盘在 3.4 rad/s 旋转同时平移时，由于上下位机通信与执行器存在约几十毫秒延迟，车体系速度方向滞后会引发轨迹画弧和终点螺旋。",
          "implementation": "在 PB OmniPID 与 velocity_smoother 之间设计 spin_cmd_mixer.py，按当前角速度对速度指令施加 0.08 s 相位超前旋转补偿，并将到点高速驻守（5.5 rad/s）严格绑定到 /nav_active && /gicp_healthy 状态门控。",
          "result": "在 100 W 底盘功率约束下实现直线度稳定的行进小陀螺导航与到点高速驻守切换。"
        },
        {
          "title": "面向 RMUL 20 cm 高地的 3D 切片与四层防撞阻尼",
          "problem": "普通平面激光或单一膨胀层容易漏检 20 cm 高地边缘，或在 15.9 kg 惯性下高速贴墙碰撞。",
          "implementation": "将实时 /scan 切片窗口标定为 0.12–1.20 m、自滤半径 0.38 m，配合 robot_radius=0.40 m、PolygonStop=0.43 m、PolygonSlowdown=0.58 m、inflation=0.78 m 与 approach=1.25 m 四层保护。",
          "result": "可靠检出 RMUL 2027 20 cm 高地边缘与通道障碍，兼顾 3.00 m 中央战斗区通行效率与实车安全。"
        }
      ],
      "results": [
        {
          "label": "实车 3D 定位",
          "title": "5–6 cm 首锁 · 3.1 cm 回环 Z 抖动",
          "description": "完成实扫去噪 3D 先验地图与无人工全局自动初始化，稳定支撑倒装 Mid-360 实机定位。"
        },
        {
          "label": "边转边导航",
          "title": "3.4 / 5.5 rad/s + 0.08 s 相位超前解耦",
          "description": "在 15.9 kg、100 W 功率约束下跑通行进小陀螺与健康门控原地高速驻守。"
        },
        {
          "label": "全栈开源",
          "title": "c-board + nav2027_real 同仓交付",
          "description": "完整公开 STM32F407 电控固件、ROS 2 Humble 导航配置、工具脚本与 3D/2D 场地地图。"
        }
      ],
      "collaboration": "独立完成 RM2027 哨兵整车下位机电控固件（c-board）与上位机 ROS 2 Humble 3D 定位、全局自动初始化、相位超前边转边导航及场地建图全栈工程，开源托管于 czself/rm2027-sentry。"
    },
    "visual": "robot-system",
    "links": [
      {
        "label": "GitHub 全栈仓库（rm2027-sentry）",
        "href": "https://github.com/czself/rm2027-sentry",
        "external": true
      },
      {
        "label": "实车 3D 导航栈（nav2027_real/）",
        "href": "https://github.com/czself/rm2027-sentry/tree/main/nav2027_real",
        "external": true
      },
      {
        "label": "C-Board 电控固件（c-board/）",
        "href": "https://github.com/czself/rm2027-sentry/tree/main/c-board",
        "external": true
      }
    ]
  },
  heavyChassisProject,
  {
    "slug": "rm2026-infantry",
    "index": "02",
    "category": "Robotics",
    "year": "RM2026 · INDEPENDENT DEVELOPMENT",
    "title": "RM2026 步兵机器人",
    "subtitle": "全向底盘、串级云台与发射机构控制",
    "summary": "基于 STM32F407 和战队共用 FreeRTOS 框架，独立完成步兵整车电控应用与实机联调，覆盖全向底盘、双轴云台及发射机构，接入 9 路电机。",
    "technologies": [
      "STM32F407",
      "FreeRTOS",
      "CAN",
      "BMI088 / EKF",
      "串级 PID",
      "Yaw 前馈"
    ],
    "facts": [
      {
        "value": "独立开发",
        "label": "整车电控应用"
      },
      {
        "value": "9 路电机",
        "label": "4 底盘 / 2 云台 / 3 发射"
      },
      {
        "value": "串级 PID",
        "label": "角度 / 角速度闭环"
      },
      {
        "value": "Yaw 前馈",
        "label": "基座旋转速度补偿"
      }
    ],
    "highlights": [
      "全向底盘控制：集成四轮全向底盘逆运动学及云台系／车体系速度转换，通过 Yaw 角差闭环实现底盘跟随；小陀螺模式采用旋转优先轮速分配，在轮速约束下保留平移能力。",
      "云台姿态与串级控制：接入 BMI088／EKF 姿态反馈与双 GM6020 角度／角速度串级 PID，结合 IMU 角速度和电机反馈估计基座转速并加入 Yaw 电流前馈；实现速度、制动、角度保持切换及 Pitch 软限位。",
      "发射机构控制：采用摩擦轮速度闭环、单发位置闭环及连发速度闭环，设计就绪门控、单发请求锁存与待发管理；基于指令、转速及控制输出联合判堵，执行限时反转、有限重试与失败锁止。",
      "整车软件集成：在团队共用 FreeRTOS 框架上独立集成底盘、云台和发射应用，通过 CAN 控制 9 路电机；组织姿态、电机与应用控制任务，接入命令过期、反馈超时及失联保护，完成整车实机联调。"
    ],
    "boundaries": [
      "独立开发范围为整车电控应用与实机联调；共享框架、设备驱动和第三方算法按原来源使用。",
      "任务周期来自源码配置，当前项目页同时包含比赛后的代码迭代。",
      "现有通用主机测试覆盖软件纯逻辑；控制精度和实车时序按实际硬件测试记录。"
    ],
    "caseStudy": {
      "role": "步兵整车电控应用 · 独立开发",
      "background": "独立集成底盘、云台和发射电控应用，通过 CAN 管理 9 路电机，在已有 FreeRTOS 框架上完成姿态反馈、控制状态与异常保护的整车联调。",
      "architecture": {
        "title": "从输入、姿态反馈到整车闭环控制",
        "summary": "应用层组织底盘运动学、云台串级控制和发射状态机，通过反馈及命令快照对接电机执行层。",
        "flow": [
          {
            "label": "INPUT",
            "title": "遥控与设备反馈",
            "description": "遥控输入、CAN 电机反馈和 BMI088 惯导数据进入 STM32F407 控制板。"
          },
          {
            "label": "STATE",
            "title": "姿态估计与状态快照",
            "description": "接入 BMI088 / EKF；姿态任务配置 1 ms 周期，应用层读取一致状态。"
          },
          {
            "label": "CONTROL",
            "title": "底盘、云台与发射应用",
            "description": "应用任务配置 20 ms 周期，计算底盘轮速、云台角度参考与发射状态。"
          },
          {
            "label": "MOTOR",
            "title": "串级闭环与 CAN 输出",
            "description": "电机任务配置 5 ms 周期，执行轮速与串级 PID，控制 4 + 2 + 3 路电机。"
          },
          {
            "label": "SAFETY",
            "title": "命令与反馈保护",
            "description": "命令过期、反馈超时、遥控失联和急停接入停机路径。"
          }
        ]
      },
      "decisions": [
        {
          "title": "旋转与平移分别分配轮速",
          "problem": "全向底盘的平移和小陀螺旋转共同占用轮速，统一缩放会改变旋转指令。",
          "implementation": "先完成云台系到车体系转换，分别求平移与旋转轮速，在各轮速度约束内优先保留旋转分量，再求平移缩放系数。",
          "result": "小陀螺模式在轮速约束内保留平移能力；退出旋转后通过最近等效角恢复底盘跟随。"
        },
        {
          "title": "串级闭环配合基座转速前馈",
          "problem": "云台需要兼顾角度跟随、底盘旋转扰动和操作模式切换。",
          "implementation": "双 GM6020 使用角度 / 角速度串级 PID，以 IMU 角速度与电机相对转速估计基座旋转速度，低通后生成 Yaw 电流前馈；切换速度、制动和保持状态时同步参考并按需复位 PID。",
          "result": "构成姿态反馈、串级控制、Yaw 前馈和 Pitch 软限位的控制路径，结合 VOFA+ 开展实机调参。"
        },
        {
          "title": "分开发射准入、单发和堵转恢复",
          "problem": "摩擦轮未就绪、重复触发、拨弹未到位与连发堵转需要不同执行逻辑。",
          "implementation": "摩擦轮使用双阈值与驻留门控，单发位置闭环采用请求锁存及待发管理，连发采用速度闭环；联合指令、转速和控制输出判堵，执行限时反转与有限重试。",
          "result": "单发具备到位保持和超时处理；连发恢复失败后锁止，整车应用接入失联、反馈超时与命令过期保护。"
        }
      ],
      "results": [
        {
          "label": "整车开发",
          "title": "9 路电机与三类机构集成",
          "description": "独立完成底盘、双轴云台、发射机构的应用开发、调参与实机联调。"
        },
        {
          "label": "主机逻辑核对",
          "title": "16/16 现有通用测试通过",
          "description": "已有回归覆盖运动学、云台状态、单发触发、协议与保护；测试记录与实车指标分别管理。"
        },
        {
          "label": "后续复用",
          "title": "步兵控制主干延续到哨兵研发",
          "description": "后续赛季沿用电机、姿态和安全基础，开展哨兵自瞄与导航集成。"
        }
      ],
      "collaboration": "本人独立负责步兵整车电控应用开发与实机联调。战队共享框架及 YueLu 基础组件提供部分板级、设备与通用控制基础，FreeRTOS、ST HAL 和姿态算法按原来源使用；个人工作集中在底盘、云台、发射应用控制与整车集成。"
    },
    "visual": "robot-system",
    "links": [
      {
        "label": "战队共享仓库（GitHub）",
        "href": "https://github.com/totrytakeoff/RM2026/tree/basic_framework",
        "external": true
      },
      {
        "label": "步兵代码分支（Gitee）",
        "href": "https://gitee.com/eternal-laws/rm2026/tree/latest_infantry",
        "external": true
      },
      {
        "label": "主机逻辑测试源码（GitHub）",
        "href": "https://github.com/totrytakeoff/RM2026/tree/refactor/infantry-freertos/tests/host",
        "external": true
      }
    ]
  },
  {
    slug: "smart-community-ros",
    index: "03",
    category: "Robotics",
    year: "ROS1 · NATIONAL 2ND · MO-ASSEMBOTS-X",
    title: "智慧社区巡检机器人（省赛仿真 & 国赛实车）",
    subtitle: "全国二等奖 / 省赛一等奖 · Gazebo 仿真与 MO-ASSEMBOTS-X 实车识别系统",
    summary:
      "获 AIC 智慧社区全国二等奖、省赛一等奖，包含省赛 Gazebo 仿真与国赛 MO-ASSEMBOTS-X 实车两套完整实现：省赛基于 ROS Noetic 集成 GMapping、AMCL、Navfn、C++ ForwardPathFollower 与速度门控；国赛在实车接入相机与红外热成像传感器，完成站点调度、多视角/红外识别、原图异步留存与裁判系统上报。",
    technologies: ["ROS Noetic", "MO-ASSEMBOTS-X", "C++ / Python", "Gazebo", "红外热成像 / 视觉", "离线重放与单测"],
    facts: [
      { value: "全国二等奖", label: "国赛实车获奖 · 省赛一等奖" },
      { value: "19 + 57 项", label: "省赛仿真 / 国赛实车单测通过" },
      { value: "红外 / 双视角", label: "热异常 · 停车区去重 · 亮灯判据" },
      { value: "原图异步留存", label: "位姿索引 · 离线重放调试" },
    ],
    highlights: [
      "省赛 Gazebo 仿真链路（省赛一等奖）：集成 GMapping 建图、AMCL 与轮编码器里程计、Navfn 全局规划与 C++ ForwardPathFollower 路径跟踪，完成十点巡检与速度门控（白线禁行、红绿灯授权），打通 Py3.8 ROS 与 Py3.12 PaddleOCR/YOLO 跨环境接口。",
      "国赛实车任务与视觉系统（全国二等奖 · MO-ASSEMBOTS-X）：负责导航与识别时序、用时预算、重试与裁判系统上报；实现亮灯饱和中心判据（light_white）、停车区双视角按方位去重（bikes）及红外图像逐层热点检测（thermal）。",
      "可观测性与测试体系：设计原图与位姿异步留存及重放索引（raw_frames），支持练习模式离线重放调试；仓库离线验证通过 19 项省赛仿真相关测试与 57 项国赛实车源码测试。",
    ],
    boundaries: [
      "获全国二等奖、省赛一等奖；公开仓库包含省赛仿真、国赛实车任务调度、视觉/红外识别逻辑及 76 项离线单测（原始模型权重与现场标定环境除外）。",
    ],
    caseStudy: {
      role: "全国二等奖 / 省赛一等奖 · 仿真导航与国赛实车任务/视觉系统",
      background: "围绕智慧社区巡检赛题，分别在 Gazebo Classic 仿真环境与 MO-ASSEMBOTS-X 实体机器人上完成全流程巡检、避障、多模态识别与裁判上报，并构建完善的离线重放与单元测试体系。",
      architecture: {
        title: "从省赛仿真导航，到国赛实车视觉与重放闭环",
        flowLabel: "系统链路",
        summary: "省赛阶段以 ROS Noetic 导航栈驱动十点自主巡检与跨环境 OCR；国赛实车阶段将任务时序预算、可见光/红外识别与原图异步留存解耦，保证比赛现场可复盘、可回归。",
        flow: [
          { label: "SLAM & LOC", title: "建图与定位", description: "省赛采用 GMapping 建图、AMCL 与轮式里程计定位；国赛对接车载移动与位姿接口。" },
          { label: "NAVIGATION", title: "规划与速度门控", description: "Navfn 全局规划配合 C++ ForwardPathFollower，接入白线禁行与红绿灯授权门控。" },
          { label: "PERCEPTION", title: "多模态视觉识别", description: "省赛联调 YOLO/PaddleOCR；国赛实现亮灯饱和中心、停车区双视角去重与红外热点检测。" },
          { label: "DISPATCH", title: "站点调度与上报", description: "按站点配置管理到点、取图、用时预算、异常重试与裁判系统结构化上报。" },
          { label: "REPLAY", title: "留存与离线单测", description: "原图与位姿异步留存支持离线重放；通过 19 项仿真测试与 57 项国赛实车源码测试。" },
        ],
      },
      decisions: [
        {
          title: "隔离 Python 3.8 ROS 容器与 Python 3.12 OCR 环境",
          problem: "ROS Noetic 容器依赖 Python 3.8，而高清 PaddleOCR 3.7 需要 Python 3.12 环境，直接混装存在依赖冲突。",
          implementation: "将车牌识别拆分为独立主机侧 OCR 工作进程，通过结构化接口与 ROS 视觉节点解耦通信，结合 ROI 裁剪与多帧核对输出最终车牌结果。",
          result: "消除跨版本环境冲突，保持 ROS 仿真容器轻量稳定，并支持独立复测 20 轮 OCR 识别案例。",
        },
        {
          title: "国赛实车双视角去重与红外逐层热点检测",
          problem: "实车停车区单视角存在遮挡与重复计数，红外画面受环境背景温度干扰，亮灯判定易受反光影响。",
          implementation: "针对停车区按双视角方位角关联去重（bikes.py）；针对热异常实现红外图像逐层热点检测（thermal.py）；亮灯采用饱和中心判据（light_white.py）。",
          result: "三类核心视觉判据均与任务调度解耦并沉淀为可离线回归算法，覆盖 57 项实车源码测试。",
        },
        {
          title: "原图与位姿异步留存，建立离线重放调试机制",
          problem: "实车练习机时宝贵，现场调参难以反复复现特定站点与光照条件下的误检或漏检。",
          implementation: "设计 raw_frames 异步落盘与重放索引机制，在练习模式按拍摄顺序记录源帧与位姿，使比赛与练习共用同一套识别逻辑。",
          result: "大幅降低现场试错成本，所有视觉改动均可先在离线样本集上通过回归验证再上车。",
        },
      ],
      results: [
        { label: "赛事成绩", title: "全国二等奖 · 省赛一等奖", description: "从省赛十点自主仿真巡检一路打通国赛 MO-ASSEMBOTS-X 实车站点识别与裁判上报。" },
        { label: "离线测试覆盖", title: "19 项仿真 + 57 项实车单测", description: "覆盖路线执行、速度门控、多视角去重、红外热点检测与原图重放索引。" },
        { label: "工程交付", title: "仿真与实车双架构沉淀", description: "公开 sim/ 与 car/ 源码目录及核心代码索引，支持一键复现与离线回归。" },
      ],
      collaboration: "围绕智慧社区省赛仿真与国赛实车开展系统搭建、导航控制插件调优、任务调度、跨环境视觉接口及离线测试开发；YOLO 与 OCR 基础权重沿用团队训练与开源模型。",
    },
    visual: "community",
    links: [
      { label: "GitHub 仓库（smart-community）", href: "https://github.com/czself/smart-community", external: true },
      { label: "国赛实车源码（car/）", href: "https://github.com/czself/smart-community/tree/main/car", external: true },
      { label: "省赛仿真源码（sim/）", href: "https://github.com/czself/smart-community/tree/main/sim", external: true },
    ],
  },
  {
    slug: "stm32f407-gimbal",
    index: "05",
    category: "Embedded",
    year: "STM32F407 · CONTROL",
    title: "STM32F407 双轴云台",
    subtitle: "IMU 姿态解算与串级控制",
    summary:
      "搭建双 GM6020 云台，围绕 BMI088 / IMU、Mahony 姿态解算、角度/速度串级 PID 与 CAN 电机通信开展控制调试，配套 VOFA+ 遥测与参数入口。",
    technologies: ["STM32F407", "C", "BMI088", "CAN", "PID", "VOFA+"],
    facts: [
      { value: "2 axis", label: "Yaw / Pitch" },
      { value: "1 Mbps", label: "CAN 配置" },
      { value: "5 ms", label: "源码目标控制周期" },
      { value: "BMI088", label: "SPI 传感器" },
    ],
    highlights: [
      "从 BMI088 SPI 采样到 Mahony 姿态估计，再进入角度环 / 速度环控制与 CAN 电流指令链路。",
      "解析 GM6020 电机反馈并提供 VOFA+ 遥测、串口命令和参数调试代码。",
      "工程使用 STM32F407IGH6，GNU Arm 工具链构建，并包含 OpenOCD 下载配置。",
    ],
    boundaries: [
      "当前聚焦 STM32F407 + BMI088 + GM6020 的底层 CAN 通信、姿态解算与串级 PID 调参闭环，配套完整调试日志（DEBUG_LOG.md）。",
    ],
    visual: "gimbal",
    links: [
      { label: "GitHub 仓库", href: "https://github.com/czself/gimbal", external: true },
      {
        label: "控制主循环",
        href: "https://github.com/czself/gimbal/blob/main/Core/Src/main.c",
        external: true,
      },
      {
        label: "调试记录",
        href: "https://github.com/czself/gimbal/blob/main/DEBUG_LOG.md",
        external: true,
      },
    ],
  },
  {
    slug: "stm32-freertos-labs",
    index: "06",
    category: "Embedded",
    year: "STM32F103 · FREERTOS · OTA",
    title: "STM32 外设、FreeRTOS 与 Bootloader/OTA",
    subtitle: "寄存器 / HAL 双轨课程与实操工程（00–67）",
    summary:
      "面向机器人社团技术培训独立编写并实操验证的 STM32F103 系统课程（00–67 讲），采用寄存器与 HAL 双轨对照，覆盖外设驱动、ADC/DMA、FreeRTOS、Bootloader IAP 及 UART/CAN/LoRa 三通道 OTA。",
    technologies: ["STM32F103", "C", "FreeRTOS", "Bootloader / IAP", "OTA", "PlatformIO", "CAN"],
    facts: [
      { value: "68 讲", label: "00–67 双轨课程体系" },
      { value: "REG + HAL", label: "寄存器 / HAL 双轨实操" },
      { value: "Bootloader", label: "VTOR / MSP / 跳转与 IAP" },
      { value: "3 通道 OTA", label: "UART / CAN / LoRa 分片升级" },
    ],
    highlights: [
      "独立编写并上板验证寄存器与 HAL 双轨驱动工程，覆盖 GPIO、定时器/PWM、UART、I²C、SPI、CAN、ADC+DMA 与 FSMC，配套详尽中文讲义用于社团日常授课。",
      "FreeRTOS 专题涵盖队列、二值/计数信号量、互斥量（优先级继承）、事件组、任务通知、软件定时器、heap_1~heap_5 内存管理、Tickless 低功耗及 UART/ADC+DMA 任务化。",
      "63–67 讲深入 Bootloader 与多通道 OTA：实现 Flash 分区、VTOR 重映射与 MSP 跳转、CRC16/CRC32 校验、Python 上位机及 UART/CAN/LoRa 统一分片升级。",
    ],
    boundaries: [
      "课程全部技术栈均已完成实验验证，并作为机器人社团内部硬件/嵌入式培训教材持续迭代。",
    ],
    caseStudy: {
      role: "独立作者与主讲人 · 机器人社团嵌入式培训体系",
      background: "针对高校机器人社团新人只会调用 HAL 黑盒、难以排查总线与实时系统故障的痛点，独立编写并上板验证 00–67 共 68 讲 STM32F103 双轨课程，从裸机寄存器一路贯通到 FreeRTOS、Bootloader IAP 与三通道 OTA。",
      architecture: {
        title: "从寄存器原理，到 RTOS 与多通道 OTA 的进阶路径",
        flowLabel: "课程架构",
        summary: "每讲均配套独立可编译的 reg/ 与 hal/ 双轨 PlatformIO 工程及中文讲义，通过底层寄存器操作与标准库工程写法对照，消除 MCU 开发黑盒。",
        flow: [
          { label: "00—19", title: "内核与基础外设", description: "时钟树、存储器映射、GPIO/BSRR、外部中断、定时器与 PWM 双轨实操。" },
          { label: "20—43", title: "通信总线与 DMA", description: "UART、SPI、I²C、CAN、ADC+DMA 与 FSMC，覆盖 SWD/OpenOCD/GDB 调试链。" },
          { label: "44—60", title: "FreeRTOS 实时内核", description: "任务调度、队列、优先级继承互斥量、事件组、任务通知、heap 管理与 Tickless 低功耗。" },
          { label: "63—64", title: "Bootloader 与串口 OTA", description: "Flash 分区规划、VTOR 向量表重映射、MSP 指针跳转与 CRC16/CRC32 上位机升级。" },
          { label: "65—67", title: "多通道统一 OTA", description: "整合 CAN 高级通信与 LoRa SX1278，实现 UART/CAN/LoRa 三通道分片重组固件升级。" },
        ],
      },
      decisions: [
        {
          title: "寄存器与 HAL 双轨对照，消除外设配置黑盒",
          problem: "初学者仅依赖 CubeMX/HAL 生成代码，遇到时钟错配、标志位未清零或 DMA 卡死时无从下手。",
          implementation: "每讲同步提供寄存器级裸机实现（reg/）与 HAL 工程实现（hal/），并在讲义中逐位解析 RCC、GPIO、DMA、NVIC 等核心寄存器与自测思考题。",
          result: "帮助社团成员在理解硬件本质的同时掌握工程标准写法，显著降低后续 RM 电控开发上手门槛。",
        },
        {
          title: "FreeRTOS 深度结合 DMA 与低功耗实战",
          problem: "单讲 API 难以支撑真实机器人项目中的高速采样与并发同步需求。",
          implementation: "在完成队列、互斥量优先级继承、事件组与任务通知专题后，将 FreeRTOS 与 UART、ADC+DMA 中断通知以及 Tickless 空闲低功耗结合形成完整综合工程。",
          result: "覆盖嵌入式实习面试高频 RTOS 考点，所有实验工程均支持 PlatformIO 一键编译烧录。",
        },
        {
          title: "设计三通道统一分片 OTA 升级链路",
          problem: "现场机器人或无线节点不方便拆机接 ST-Link，单一串口升级难以适应 CAN 车内总线与 LoRa 远距场景。",
          implementation: "在 63 讲 Bootloader（Flash 分区、VTOR 重映射、MSP 校验与安全跳转）基础上，抽象统一帧格式与 CRC16/CRC32 校验，向上适配 UART、CAN 与 LoRa 三通道分片重组与 Python 上位机。",
          result: "形成贴近量产嵌入式设备的固件升级闭环，成为课程体系的核心进阶亮点。",
        },
      ],
      results: [
        { label: "体系规模", title: "68 讲双轨工程与中文讲义", description: "编号 00–67 完整覆盖外设、FreeRTOS、Bootloader 与多通道 OTA。" },
        { label: "社团落地", title: "服务 60+ 名社团成员培训", description: "作为机器人社团内部硬件与嵌入式核心教材，配套讲座与日常实践。" },
        { label: "工程沉淀", title: "全部技术栈实验验证", description: "开源托管于 GitHub（czself/stm_regis_hal），支持 PlatformIO 直接复现。" },
      ],
      collaboration: "由本人独立规划大纲、编写双轨代码、完成实验验证并撰写配套中文文档；部分参考资料来源按仓库标注保留。",
    },
    visual: "firmware",
    links: [
      {
        label: "GitHub 仓库",
        href: "https://github.com/czself/stm_regis_hal",
        external: true,
      },
      {
        label: "三通道 OTA（67课）",
        href: "https://github.com/czself/stm_regis_hal/tree/main/stm32_full/67_multichannel_ota",
        external: true,
      },
      {
        label: "Bootloader 基础（63课）",
        href: "https://github.com/czself/stm_regis_hal/tree/main/stm32_full/63_bootloader_iap",
        external: true,
      },
      {
        label: "ADC / DMA 实验（60课）",
        href: "https://github.com/czself/stm_regis_hal/tree/main/stm32_full/60_freertos_adc_dma",
        external: true,
      },
    ],
  },
  {
    slug: "rm-chat-summary",
    index: "08",
    category: "Tools",
    year: "RM · PERSONAL TOOL",
    title: "RM 技术群聊总结工具",
    subtitle: "面向哨兵研发的技术资料整理",
    summary:
      "针对多个 RM 技术群消息难以逐条阅读的问题，编写群聊总结工具，辅助整理哨兵研发相关资料；持续完善技术内容筛选、解决方案归纳和未解决问题的连续追踪规则。",
    technologies: ["AI 辅助总结", "提示词约束", "技术资料整理"],
    facts: [],
    highlights: [
      "编写 RM 技术群消息总结工具，将日常信息整理与当前哨兵研发任务结合。",
      "设计以哨兵为优先、兼顾重装及其他 RM 技术的内容筛选规则，保留有复用价值的故障分析与解决步骤。",
      "完善跨次总结约束：对照上次未解决问题提取新进展，过滤闲聊与重复内容；自动化追踪属于后续迭代方向。",
    ],
    boundaries: [
      "个人辅助工具，当前作品集展示已有总结用途及持续完善的规则设计。",
      "消息采集、定时任务、MCP 与跨次自动追踪未列为已验收功能；未给出处理规模或节省时间指标。",
    ],
    implementationHeading: "工具用途与规则设计",
    visual: "knowledge",
    links: [],
  },
  {
    slug: "tinyvim-ide",
    index: "09",
    category: "Tools",
    year: "RUST · DEVELOPER TOOLING",
    title: "TinyVim 终端 IDE",
    subtitle: "Rust 编写的轻量开发工具",
    summary:
      "一个面向 C/C++ 与 Python 开发流程的终端编辑器项目，提供编辑预览、编译运行入口和多平台发布版本。",
    technologies: ["Rust", "Cargo", "C / C++", "Python", "GitHub Actions"],
    facts: [
      { value: "4", label: "平台发布目标" },
      { value: "Rust", label: "核心实现语言" },
      { value: "CI", label: "自动化构建记录" },
      { value: "CLI", label: "终端交互界面" },
    ],
    highlights: [
      "提供面向终端的代码编辑与预览体验，并将 C/C++、Python 的常见编译运行入口集成到工具内。",
      "仓库发布页提供四个平台的可执行文件与 Windows 启动脚本。",
      "以独立工具项目补充嵌入式与机器人系统之外的软件工程实践。",
    ],
    boundaries: [
      "这是开发工具项目，不属于机器人控制系统；发布与构建状态以仓库 Releases 和 Actions 为准。",
    ],
    visual: "terminal",
    links: [
      { label: "GitHub 仓库", href: "https://github.com/czself/TinyVim-IDE", external: true },
      {
        label: "Releases",
        href: "https://github.com/czself/TinyVim-IDE/releases",
        external: true,
      },
      {
        label: "CI 构建记录",
        href: "https://github.com/czself/TinyVim-IDE/actions",
        external: true,
      },
    ],
  },
  cantoolsProject,
  nanopbProject,
  gazeboProject,
];

export const featuredProjects = projects.slice(0, 4);
export const portfolioProjects = projects.filter((project) => project.category !== "Tools");
