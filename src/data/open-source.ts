export const gazeboContribution = {
  title: "Gazebo Sim · CMake 构建优化",
  repository: "gazebosim/gz-sim",
  pr: 4162,
  url: "https://github.com/gazebosim/gz-sim/pull/4162",
  reviewUrl: "https://github.com/gazebosim/gz-sim/pull/4162#pullrequestreview-5763803785",
  slug: "gazebo-sim-build-optimization",
  mergedDate: "2026.11.06",
  role: "2026.11 · 上游 main 已合并",
  compactLabel: "Gazebo Sim PR #4162（2026.11 已合并）",
  compactText: "8 个系统通过 CMake 对象库复用插件与单测编译产物；维护者在其机器测得构建 wall/CPU 耗时降低 5%-7%。",
  bullets: [
    "扩展 gz_add_system 的 TEST_SOURCES，以 PIC 对象库复用插件与单测编译产物，迁移 8 个系统；按评审补齐 PRIVATE_COMPILE_OPTIONS，将编译选项转发给实际编译源码的目标。",
    "完成 38 项单测、43 项集成用例验证，并检查关闭测试、静态库、插件加载与安装导出；维护者在其机器测得构建 wall/CPU 耗时降低 5%-7%。",
  ],
} as const;
