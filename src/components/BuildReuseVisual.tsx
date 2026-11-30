import { useState } from "react";

export function BuildReuseVisual({ compact = false }: { compact?: boolean }) {
  const [mode, setMode] = useState<"before" | "after">("after");
  const optimized = compact || mode === "after";

  return <figure className={"project-visual project-visual--build" + (compact ? " is-compact" : "")}>
    <div className="build-visual-heading"><span>CMAKE / OBJECT REUSE</span><span>编译关系示意</span></div>
    {!compact && <div className="build-mode-controls" role="group" aria-label="切换构建关系"><button type="button" aria-pressed={mode === "before"} onClick={() => setMode("before")}>改动前</button><button type="button" aria-pressed={mode === "after"} onClick={() => setMode("after")}>改动后</button></div>}
    <div className={"build-reuse-diagram" + (optimized ? " is-optimized" : "")} aria-live={compact ? undefined : "polite"}>
      <div className="build-source"><span>SYSTEM IMPLEMENTATION</span><strong>系统实现 .cc</strong></div>
      <span className="build-arrow" aria-hidden="true">↓</span>
      {optimized ? <><div className="build-object"><span>POSITION INDEPENDENT CODE</span><strong>PIC 对象库</strong><small>编译 1 次 · 共享对象文件</small></div><div className="build-fork" aria-hidden="true"><span>↙</span><span>↘</span></div><div className="build-targets"><div><strong>系统插件</strong><small>链接已有对象</small></div><div><strong>单元测试</strong><small>复用同一份对象</small></div></div></> : <><div className="build-fork" aria-hidden="true"><span>↙</span><span>↘</span></div><div className="build-targets build-targets--duplicate"><div><span>PLUGIN</span><strong>插件目标</strong><small>编译系统实现 1 次</small></div><div><span>UNIT TEST</span><strong>单测目标</strong><small>再次编译相同实现</small></div></div><div className="build-duplicate-note">同一份系统实现，编译了两次。</div></>}
    </div>
    <figcaption>{optimized ? "开启测试后，8 个受影响系统实现各由 2 次编译减为 1 次。" : "改动前，插件和单测分别编译同一份系统实现。"}</figcaption>
  </figure>;
}
