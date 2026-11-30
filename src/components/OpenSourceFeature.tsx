import { Link } from "react-router";
import { gazeboContribution as contribution } from "../data/open-source";
import { BuildReuseVisual } from "./BuildReuseVisual";

export function OpenSourceFeature() {
  return <section className="home-section section-wrap open-source-section" aria-labelledby="open-source-heading">
    <div className="home-section-heading"><div><p className="section-label">02 / OPEN SOURCE</p><h2 id="open-source-heading">为 Gazebo Sim，<br /><span>贡献上游改进。</span></h2></div><p>围绕机器人仿真器的构建流程，<br />完成实现、回归与上游评审。</p></div>
    <article className="upstream-feature">
      <div className="upstream-topline"><span>{contribution.repository}</span><span className="merged-badge">✓ PR #{contribution.pr} 已合并 · {contribution.mergedDate}</span></div>
      <div className="upstream-feature-main"><div className="upstream-feature-copy"><p className="upstream-kicker">C++ TOOLCHAIN / BUILD ENGINEERING</p><h3>让插件和单测，<br />共享一次编译。</h3><p>为 8 个系统引入 PIC 对象库，复用插件与单元测试的编译产物；扩展公共 CMake 接口，并根据维护者评审补齐编译选项转发。</p><ul><li><strong>编译复用</strong><span>受影响系统实现从编译两次变为一次。</span></li><li><strong>兼容性核对</strong><span>检查关闭测试构建、插件加载与安装导出。</span></li><li><strong>上游协作</strong><span>提交验证记录，完成评审修改并合入 main。</span></li></ul><div className="upstream-feature-links"><Link className="button button-primary" to={"/projects/" + contribution.slug}>阅读贡献详情 <span aria-hidden="true">↗</span></Link><a className="text-link" href={contribution.url} target="_blank" rel="noreferrer">查看上游 PR <span aria-hidden="true">↗</span></a></div></div><BuildReuseVisual /></div>
      <div className="upstream-metrics"><div><strong>8<span>个系统</span></strong><p>迁移共享编译产物</p></div><div><strong>2 → 1<span>次</span></strong><p>受影响实现的编译次数</p></div><div><strong>38 / 43</strong><p>PR 记录的单测 / 集成用例通过数</p></div><div><strong>5%–7%</strong><p>维护者机器上的 wall/CPU 耗时下降</p></div></div>
      <p className="upstream-source-note">性能变化来自<a href={contribution.reviewUrl} target="_blank" rel="noreferrer">维护者评审测量 ↗</a>；用例结果与构建条件见 PR 验证记录。</p>
    </article>
  </section>;
}
