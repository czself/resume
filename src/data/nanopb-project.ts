import type { Project } from "./types";
import { nanopbContribution as contribution } from "./open-source";

export const nanopbProject: Project = {
  slug: contribution.slug,
  index: "04",
  category: "OpenSource",
  year: "2026.12 · MERGED",
  title: "Nanopb 嵌套遍历状态修复",
  subtitle: "PR #1259 已合并",
  summary: "修复嵌入式 Protobuf 库中 pb_walk() 失败后字段迭代器停在子消息的问题。回归测试验证调用方可复用原状态重试。",
  technologies: ["C", "Protobuf", "pb_walk()", "回归测试"],
  visual: "walk-state",
  facts: [],
  implementationHeading: "如何恢复调用方的遍历状态",
  highlights: [
    "记录每次进入 pb_walk() 时的深度。发生错误时，复用 PB_WALK_OUT 的退栈逻辑，只撤销本次调用压入的栈帧。",
    "恢复栈指针和字段迭代器，错误向上传递时跳过回调。沿用现有栈帧中的数据，无需修改公开结构体。",
    "在分配栈帧前检查 max_depth，避免拒绝进入下一层时仍占用栈空间。",
  ],
  boundaries: [
    "在 common_unittests 中构造嵌套回调失败，检查调用方的深度、栈指针、剩余空间和字段迭代器。原实现无法通过这些断言。",
    "限制嵌套深度触发第二次失败，再放宽上限，使用同一个 pb_walk_state_t 成功重试。",
    "通过 GCC 下已启用的 SCons 测试，另在禁用动态内存和递归等配置下通过公共、编码与解码单元测试。",
  ],
  links: [
    { label: "Nanopb PR #1259 · 已合并", href: contribution.url, external: true },
    { label: "C 源码与回归测试", href: contribution.url + "/files", external: true },
    { label: "原始问题 #1249", href: contribution.issueUrl, external: true },
  ],
};
