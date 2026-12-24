export const nanopbContribution = {
  title: "Nanopb · Protobuf 嵌套遍历状态修复（C）",
  repository: "nanopb/nanopb",
  pr: 1259,
  url: "https://github.com/nanopb/nanopb/pull/1259",
  issueUrl: "https://github.com/nanopb/nanopb/issues/1249",
  slug: "nanopb-walk-state",
  mergedDate: "2026.12.21",
  role: "2026.12 · 上游 master 已合入",
  compactLabel: "Nanopb PR #1259（嵌入式 C · 2026.12 已合入）",
  compactText:
    "定位并修复 pb_walk() 嵌套遍历失败后调用方字段迭代器与栈帧未恢复的缺陷：按入口深度复用 PB_WALK_OUT 退栈逻辑且不改公开结构体，分配栈帧前先校验 max_depth；补齐回归测试并通过 GCC/SCons 及禁用动态内存/递归配置全量单测。",
  bullets: [
    "状态退栈修复：记录每次进入 pb_walk() 的初始深度，子消息遍历失败时复用 PB_WALK_OUT 退栈逻辑仅撤销本次压栈帧，恢复调用方栈指针与字段迭代器且不改动公开结构体，错误向上传递时跳过回调。",
    "边界保护与回归验证：在分配新栈帧前先校验 max_depth 避免拒绝入栈时仍占用栈空间；在 common_unittests 构造嵌套回调失败与深度超限用例，验证放宽上限后可复用同一 pb_walk_state_t 重试，并在禁用动态内存与递归配置下全量通过。",
  ],
} as const;

export const gazeboContribution = {
  title: "Gazebo Sim · CMake 对象库构建优化（C++ / CMake）",
  repository: "gazebosim/gz-sim",
  pr: 4162,
  url: "https://github.com/gazebosim/gz-sim/pull/4162",
  reviewUrl: "https://github.com/gazebosim/gz-sim/pull/4162#pullrequestreview-5763803785",
  slug: "gazebo-sim-build-optimization",
  mergedDate: "2026.11.06",
  role: "2026.11 · 上游 main 已合入",
  compactLabel: "Gazebo Sim PR #4162（CMake / C++ · 2026.11 已合入）",
  compactText:
    "扩展 gz_add_system 的 TEST_SOURCES，以 PIC OBJECT library 复用 8 个系统的插件与单测编译产物，并补齐 PRIVATE_COMPILE_OPTIONS 转发；通过 38 项单测与 43 项集成测试，维护者实测构建 wall/CPU 耗时降低 5%–7%。",
  bullets: [
    "编译产物复用：扩展 gz_add_system 的 TEST_SOURCES，通过 CMake PIC OBJECT library 让 8 个系统的插件与单元测试共享编译产物，将同一实现源码由重复编译两次减为一次；按评审意见补齐 PRIVATE_COMPILE_OPTIONS，确保编译选项转发给实际编译源码的目标。",
    "兼容性与性能验证：通过 38 项单元测试与 43 项集成测试，逐项核对关闭测试、静态库构建、构建树/暂存安装插件加载及 CMake 安装导出；维护者在实机测得构建 wall 与 CPU 耗时均降低 5%–7%。",
  ],
} as const;

export const mergedContributions = [nanopbContribution, gazeboContribution] as const;
