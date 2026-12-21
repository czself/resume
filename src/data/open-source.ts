export const nanopbContribution = {
  title: "Nanopb · Protobuf 遍历修复（C）",
  repository: "nanopb/nanopb",
  pr: 1259,
  url: "https://github.com/nanopb/nanopb/pull/1259",
  issueUrl: "https://github.com/nanopb/nanopb/issues/1249",
  slug: "nanopb-walk-state",
  mergedDate: "2026.12.21",
  role: "2026.12 · 已合入 master",
  compactLabel: "Nanopb PR #1259 · 2026.12 已合并",
  compactText: "修复 pb_walk() 嵌套遍历失败后未恢复调用方状态的问题，验证可复用原状态重试。",
  bullets: [
    "按 pb_walk() 入口深度退栈，修复子消息遍历失败后调用方字段迭代器未恢复的问题。",
    "分配栈帧前检查深度上限。回归测试验证回调失败、嵌套超限后可复用同一状态重试。",
  ],
} as const;

export const gazeboContribution = {
  title: "Gazebo Sim · CMake 构建优化",
  repository: "gazebosim/gz-sim",
  pr: 4162,
  url: "https://github.com/gazebosim/gz-sim/pull/4162",
  reviewUrl: "https://github.com/gazebosim/gz-sim/pull/4162#pullrequestreview-5763803785",
  slug: "gazebo-sim-build-optimization",
  mergedDate: "2026.11.06",
  role: "2026.11 · 已合入 main",
  compactLabel: "Gazebo Sim PR #4162 · 2026.11 已合并",
  compactText: "8 个系统的插件与单测共享目标文件，维护者实测构建耗时降低 5% 至 7%。",
  bullets: [
    "扩展 gz_add_system，通过 CMake 对象库让 8 个系统的插件与单测复用目标文件。按评审意见将编译选项转发给实际编译源码的目标。",
    "通过 38 项单元测试和 43 项集成测试，验证关闭测试、静态库构建、插件加载与安装导出。维护者在自己的机器上测得构建耗时和 CPU 用时均降低约 5% 至 7%。",
  ],
} as const;

export const mergedContributions = [nanopbContribution, gazeboContribution] as const;
