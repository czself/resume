import type { Project } from "./types";
import { cantoolsContribution as contribution } from "./open-source";

export const cantoolsProject: Project = {
  slug: contribution.slug,
  index: "04",
  category: "OpenSource",
  year: "2026.12 · MERGED",
  title: "cantools CAN C 源码生成整数零截断修复",
  subtitle: "PR #939 已合并",
  summary:
    "修复 CAN DBC 代码生成工具 cantools 中未缩放整数信号（scale=1, offset=0）经浮点编解码导致低位丢精度的问题，并保留位宽饱和与兼容开关。",
  technologies: ["C", "Python", "CAN / DBC", "Codegen", "QEMU ARM32"],
  visual: "cantools-integers",
  facts: [
    { value: "781", label: "Python 回归单测通过" },
    { value: "40 × 2", label: "C 测试通过（x86-64 & QEMU ARM32）" },
    { value: "scale=1", label: "未缩放整数全位宽零浮点截断" },
    { value: "PR #939", label: "2026.12.27 合入上游 master" },
  ],
  implementationHeading: "如何消除 CAN 整数信号浮点截断并保持兼容",
  highlights: [
    "对所有 scale == 1 且 offset == 0 的整数信号，将生成的 encode、decode 与 is_in_phys_range C 函数切换为对应有符号/无符号原生整数类型，彻底避免 54/64 位计数器经 IEEE-754 double 转换时丢失低位。",
    "当 C 参数类型宽于信号实际位宽时，编码器改用纯整数比较完成饱和限幅（例如 7 位有符号信号经 int8_t 传入时仍精确钳位至 [-64, 63]），带缩放系数、非零偏移及浮点信号维持原有转换逻辑。",
    "提供 --no-exact-integers 命令行选项与 exact_integers=False Python 参数保留旧浮点 API；关闭该模式时，生成的源码与头文件除生成元信息外与上游 427d5e4f 逐字节一致。",
  ],
  boundaries: [
    "补齐窄信号、24/25 位与 53/54 位边界、有符号/无符号 64 位极值、饱和限幅、缩放/偏移信号及双退回模式回归测试，并更新对应 C/H 参考夹具。",
    "在 Python 3.12（Agg 后端）通过全部 781 项测试；全部 40 项 C 单测在 x86-64 与 QEMU ARM32 架构下双重通过；Ruff 与 mypy（Python 3.11–3.15 目标）全部通过。",
  ],
  links: [
    { label: "cantools PR #939 · 已合并", href: contribution.url, external: true },
    { label: "代码生成器与 40 项 C 测试改动", href: contribution.url + "/files", external: true },
    { label: "原始问题 #203", href: contribution.issueUrl, external: true },
  ],
};
