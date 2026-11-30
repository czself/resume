import type { Project } from "./types";
import { publicAsset } from "./assets";
import { gazeboContribution as contribution } from "./open-source";

export const gazeboProject: Project = {
  slug: contribution.slug,
  index: "07",
  category: "OpenSource",
  year: "2026.10 - 2026.11 · MERGED",
  title: "Gazebo Sim 上游构建优化",
  subtitle: "PR #4162 已合并 · 8 个系统共享插件与单测编译产物",
  summary: "向机器人仿真器 Gazebo Sim 上游提交 CMake 构建改进：开启测试时，以 PIC 对象库复用 8 个系统的插件与单测编译产物，消除系统实现的重复编译。按评审补齐编译选项转发，PR 于 2026.11.06（北京时间）合并至上游 main。",
  technologies: ["CMake", "C++", "OBJECT library", "PIC", "Ninja", "GCC", "PR #4162"],
  facts: [
    { value: "8 个系统", label: "迁移共享编译产物" },
    { value: "2 → 1 次", label: "受影响实现的编译次数" },
    { value: "38 / 43", label: "PR 记录的单测 / 集成用例" },
    { value: "上游已合并", label: "2026.11.06 · main" },
  ],
  highlights: [
    "扩展 gz_add_system 的 TEST_SOURCES，通过 PIC 对象库让插件与单元测试复用编译产物，迁移 8 个系统。",
    "按上游评审增加 PRIVATE_COMPILE_OPTIONS，将编译选项传给实际编译源码的目标，并调整 DVL 调用示例。",
    "验证关闭测试构建、插件加载与安装导出，并在 PR 中报告 38 项单测和 43 项集成用例通过。",
  ],
  boundaries: [
    "5%-7% 的构建 wall/CPU 耗时下降来自维护者在其机器上的评审测量，测试条件见上游讨论。",
    "38 项单测与 43 项集成用例是 PR 验证记录中的通过数量；覆盖受影响系统及相关集成路径。",
    "编译两次变一次针对开启测试后的 8 个受影响系统实现；静态库验证明确覆盖 Breadcrumbs。",
    "PR 验证环境为 Ubuntu 24.04、GCC 13.3、CMake 3.28.3、Ninja Debug，GUI 和 Python bindings 关闭。",
  ],
  caseStudy: {
    role: "开源贡献者 · PR #4162 已合并至上游 main",
    background: "Gazebo Sim 的部分系统将同一份实现分别编译进插件与单元测试，产生重复构建工作。针对上游 issue #4160，改进公共构建函数并迁移相关系统，让测试构建复用已有的对象文件，同时维持插件构建、加载和安装路径。",
    architecture: {
      title: "从系统源码，到可复用对象与验证路径",
      flowLabel: "构建链路",
      summary: "在开启测试且声明 TEST_SOURCES 时创建位置无关的对象库，插件与单测复用其编译结果。编译依赖、包含目录、宏定义和选项统一传递给参与构建的目标；关闭测试时保留原有插件构建路径。",
      flow: [
        { label: "CONFIGURE", title: "声明源码与测试", description: "gz_add_system 接收 SOURCES、TEST_SOURCES 及编译属性，统一建立目标关系。" },
        { label: "COMPILE", title: "编译 PIC 对象库", description: "受影响系统的实现只编译一次，以位置无关对象文件供后续链接复用。" },
        { label: "LINK", title: "链接插件与单测", description: "系统插件使用对象文件，单测链接对象库，合并重复的测试配置。" },
        { label: "TEST", title: "检查构建与回归", description: "核对首次构建、无改动重建与单文件改动；PR 记录 38 项单测、43 项集成用例通过。" },
        { label: "DELIVER", title: "核对加载与安装", description: "验证关闭测试构建、插件加载与安装导出，并检查 Breadcrumbs 静态库路径。" },
      ],
    },
    decisions: [
      {
        title: "复用编译产物，消除实现文件的重复编译",
        problem: "8 个系统通过 target_sources 把实现文件再次加入单测，同一份实现分别为插件与测试编译。",
        implementation: "为 gz_add_system 增加 TEST_SOURCES；开启测试时建立 PIC OBJECT library，插件通过对象文件构建，单测链接该对象库，并统一公共测试配置。",
        result: "受影响实现由编译两次变为一次；迁移 8 个系统，移除各处重复测试设置。维护者在其机器测得构建 wall/CPU 耗时下降约 5%-7%。",
      },
      {
        title: "沿实际编译目标传递属性，响应上游评审",
        problem: "引入对象库后，部分源码转由对象目标编译；仅在插件目标设置编译选项，会使这些选项在测试构建中失效。",
        implementation: "增加 PRIVATE_COMPILE_OPTIONS，将选项与包含目录、宏定义、依赖一并传给实际构建目标；以 DVL 的 GCC 警告选项更新作为项目内调用示例。",
        result: "编译属性覆盖对象库与原插件构建两条路径，评审指出的选项传递问题在合并前完成修正。",
      },
      {
        title: "同时检查测试构建与插件交付路径",
        problem: "共享对象文件会影响构建依赖，需要核对单测、增量编译、关闭测试以及安装后的插件加载。",
        implementation: "验证 38 项单测、43 项集成用例；比较其他 284 个翻译单元的编译参数，检查测试优先构建、无改动重建与实现变更后单次重编译。另核对 8 个插件关闭测试构建、构建树及暂存安装加载，以及 Breadcrumbs 静态库构建。",
        result: "PR 记录上述检查通过；安装导出不包含内部对象目标，改动经上游评审后合并至 main。",
      },
    ],
    results: [
      { label: "上游采纳", title: "PR #4162 已合并", description: "作者 czself，2026.11.06（北京时间）由上游维护者合并至 gazebosim/gz-sim 的 main 分支。" },
      { label: "PR 验证记录", title: "38 项单测 · 43 项集成用例", description: "记录受影响系统及相关集成路径的回归结果，并检查构建开关、增量编译、插件加载和安装导出。" },
      { label: "维护者评审测量", title: "其机器构建耗时降低 5%-7%", description: "维护者报告其机器上的 wall/CPU 时间变化，原始评审中保留了测量反馈与后续接口讨论。" },
    ],
    collaboration: "本人围绕上游 issue 提交构建改动、整理验证记录，并根据维护者评审补充编译选项接口。工作集中在 CMake 目标依赖、编译属性传播与兼容性验证；依托 Gazebo Sim 现有系统与测试代码完成工程改进。",
  },
  visual: "build-reuse",
  links: [
    { label: "上游 PR #4162 · 已合并", href: contribution.url, external: true },
    { label: "维护者性能反馈", href: contribution.reviewUrl, external: true },
    { label: "10 个文件的改动详情", href: contribution.url + "/files", external: true },
    { label: "贡献与验证摘要 JSON", href: publicAsset("evidence/gazebo-pr4162.json") },
  ],
};
