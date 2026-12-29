import { Link } from "react-router";
import { cantoolsContribution, gazeboContribution as contribution, nanopbContribution } from "../data/open-source";

export function OpenSourceRecord() {
  return <section className="record-section upstream-record" aria-labelledby="upstream-record-title">
    <div className="record-description">
      <p className="section-label">03 / UPSTREAM VALIDATION</p>
      <h2 id="upstream-record-title" tabIndex={-1}>开源贡献与回归测试</h2>
      <p>cantools PR #939 于 {cantoolsContribution.mergedDate} 合入 master。未缩放 CAN 整数信号（scale=1, offset=0）的 C 编解码与范围检查全面改用原生整数类型并保留位宽饱和与兼容选项，通过 781 项 Python 测试与 40 项 C 测试（x86-64 &amp; QEMU ARM32）。</p>
      <div className="record-links">
        <a className="button button-primary" href={cantoolsContribution.url} target="_blank" rel="noreferrer">cantools PR #939 ↗</a>
        <Link className="text-link" to={"/projects/" + cantoolsContribution.slug}>查看代码生成与验证 ↗</Link>
      </div>
      <p>Nanopb PR #1259 于 {nanopbContribution.mergedDate} 合入 master。回归测试先触发子消息回调失败，再触发嵌套超限，检查栈帧和字段迭代器是否恢复。放宽上限后，使用原状态重试成功。</p>
      <div className="record-links">
        <a className="button button-primary" href={nanopbContribution.url} target="_blank" rel="noreferrer">Nanopb PR #1259 ↗</a>
        <Link className="text-link" to={"/projects/" + nanopbContribution.slug}>查看修复与测试 ↗</Link>
      </div>
      <p>Gazebo Sim PR #4162 于 {contribution.mergedDate} 合入 main。验证覆盖 38 项单测、43 项集成用例，以及测试构建、增量编译、插件加载与安装路径。</p>
      <dl className="record-conditions">
        <div><dt>验证环境</dt><dd>Ubuntu 24.04 · GCC 13.3 · CMake 3.28.3 · Ninja Debug；GUI 与 Python bindings 关闭。</dd></div>
        <div><dt>兼容性检查</dt><dd>8 个插件关闭测试构建、构建树及暂存安装加载；安装导出不包含内部对象目标。静态库验证覆盖 Breadcrumbs。</dd></div>
        <div><dt>性能来源</dt><dd>维护者在其机器测得构建 wall/CPU 耗时降低约 5%-7%，原始反馈见上游评审。</dd></div>
        <div><dt>记录依据</dt><dd>用例与构建结果来自 PR 验证说明；本页展示其条件和记录入口。</dd></div>
      </dl>
      <div className="record-links"><a className="button button-primary" href={contribution.url} target="_blank" rel="noreferrer">Gazebo Sim PR #4162 <span aria-hidden="true">↗</span></a><Link className="text-link" to={"/projects/" + contribution.slug}>查看构建优化 <span aria-hidden="true">↗</span></Link></div>
    </div>
    <div className="record-panel upstream-validation-panel">
      <div className="record-panel-header"><span>GAZEBO SIM / PR #4162</span><span>上游已合并</span></div>
      <div className="upstream-test-counts"><div><strong>38</strong><span>PR 记录的单测通过数</span></div><div><strong>43</strong><span>PR 记录的集成用例通过数</span></div></div>
      <ul className="test-coverage"><li>受影响实现各由两次编译减为一次</li><li>测试优先构建与无改动重建</li><li>实现变更后的单次重编译</li><li>其他 284 个翻译单元编译参数对比</li><li>关闭测试、插件加载与安装导出</li></ul>
      <a className="upstream-review-link" href={contribution.reviewUrl} target="_blank" rel="noreferrer"><span>维护者机器上的 wall/CPU 耗时下降</span><strong>5%–7% <i aria-hidden="true">↗</i></strong><small>查看维护者的原始评审反馈</small></a>
      <a className="record-panel-note upstream-json-link" href={contribution.url + "/files"} target="_blank" rel="noreferrer">查看上游 PR #4162 改动文件 ↗</a>
    </div>
  </section>;
}
