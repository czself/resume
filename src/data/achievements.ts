import { publicAsset } from "./assets";

export const competitionHonors = [
  { event: "RoboMaster 1v1", result: "全国16强", status: "" },
  { event: "RoboMaster 3v3", result: "全国32强", status: "" },
  { event: "2026 AIC 智慧社区巡检赛", result: "省赛一等奖", status: "" },
  { event: "2026 AIC 智慧社区总决赛", result: "全国二等奖", status: "" },
] as const;

export const certifications = [
  { title: "全国计算机等级考试二级", detail: "已通过" },
] as const;

export const campusExperience = {
  role: "机器人社团创始人",
  foundingLabel: "2026年9月",
  focus: "累计招募成员超过60人，组织讲座及分享会3次、开展校内比赛，并独立编写 68 讲 STM32 寄存器/HAL/FreeRTOS/OTA 双轨课程用于社团日常培训。",
  selection: "受学校选派，与教师共同参加机器人二次开发及具身智能研修。",
} as const;

export const roboticsTraining = {
  title: "具身智能机器人开发与应用师资研修班",
  organizer: "云深处科技",
  dates: "2026.10.26 - 2026.10.29",
  hours: 32,
  result: "完成全部课程并考核合格，取得结业证书",
  images: [
    {
      src: publicAsset("certificates/embodied-robotics-completion.jpg"),
      alt: "施震参加具身智能机器人开发与应用师资研修班的结业证书，共32学时",
      caption: "研修结业证书 · 32 学时",
      kind: "completion",
    },
    {
      src: publicAsset("certificates/embodied-robotics-cover.jpg"),
      alt: "具身智能机器人开发与应用师资研修班结业证书封面",
      caption: "结业证书封面",
      kind: "cover",
    },
  ],
} as const;
