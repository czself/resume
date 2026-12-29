# 施震 · 嵌入式软件与机器人电控作品集

[在线作品集](https://czself.github.io/resume/) · [一页投递版](https://czself.github.io/resume/#/resume) · [两页完整版](https://czself.github.io/resume/#/resume/full) · [测试记录](https://czself.github.io/resume/#/evidence)

我在 RoboMaster 项目中做整车电控与自主导航。这个站点把机器人项目、实车记录、开源贡献和可下载简历放在一起。

- **机器人项目。** 从 [RM2027 哨兵](https://czself.github.io/resume/#/projects/rm2027-sentinel)查看三维定位和边转边导航，从 [RM2026 步兵](https://czself.github.io/resume/#/projects/rm2026-infantry)查看九路电机控制、双轴云台和联调过程。
- **已合并的开源贡献。** [cantools #939](https://github.com/cantools/cantools/pull/939) 修复未缩放 CAN 整数信号生成的 C 编解码走浮点丢精度问题。[Nanopb #1259](https://github.com/nanopb/nanopb/pull/1259) 修复嵌套遍历出错后的状态恢复问题。[Gazebo Sim #4162](https://github.com/gazebosim/gz-sim/pull/4162) 让 8 个系统的插件与单测复用目标文件。
- **简历导出。** 网页共享[项目数据](src/data/projects.ts)和[开源贡献记录](src/data/open-source.ts)，提供一页和两页两种 A4 排版。每版都可打印，另附 PDF 和可编辑 Word 文件。

## 技术栈与内容架构

| 技术 | 对应职责 |
| --- | --- |
| React 19、TypeScript | [类型定义](src/data/types.ts)和[项目数据](src/data/projects.ts)描述项目、证据和展示内容，[页面组件](src/pages/)读取并渲染 |
| React Router、Hash 路由 | [路由入口](src/App.tsx)连接首页、项目索引、项目详情和简历，支持 GitHub Pages 静态部署 |
| Tailwind CSS 4、CSS | [公共组件](src/components/)复用导航、项目卡片及视觉素材；简历页提供打印布局 |
| Vite、GitHub Actions | [Pages 工作流](.github/workflows/pages.yml)构建静态产物并发布 |

添加项目时可从项目数据入手，再在项目列表和详情页检查项目卡片、演示资料和源码链接。

## 本地运行

需要 Node.js 20.19+ 或 22.12+。

1. 安装依赖：npm install
2. 启动开发服务器：npm run dev
3. 类型检查：npm run check
4. 生产构建：npm run build
5. 本地预览：npm run preview

## 页面

| 入口 | 内容 |
| --- | --- |
| [项目索引](https://czself.github.io/resume/#/projects) | 按 RoboMaster、机器人、嵌入式、开源贡献筛选，也可搜索技术名或 PR 编号 |
| [测试记录](https://czself.github.io/resume/#/evidence) | 实车与离线测试的环境、条件和代码入口 |
| [一页简历](https://czself.github.io/resume/#/resume) | [PDF](public/resume.pdf) · [Word](public/resume.docx) |
| [两页简历](https://czself.github.io/resume/#/resume/full) | [PDF](public/resume-full.pdf) · [Word](public/resume-full.docx) |

## 维护项目档案

项目数据包含技术栈、事实数据、证据图、实现要点、验证范围和外部资源。[项目详情组件](src/pages/ProjectDetailPage.tsx)按项目标识读取这些字段。新增档案时可沿着 `#/projects` 列表和 `#/projects/<slug>` 详情核对分类、配图和证据链接。

预览生产构建时，可直接打开详情页地址并刷新，检查静态站点下的路由和资源加载。更新简历时，请核对 `#/resume` 和 `#/resume/full` 的 A4 分页，同步替换 `public/` 下的四份附件，并更新 [下载版本号](src/data/assets.ts)。

## GitHub Pages

仓库已附 GitHub Actions workflow。将此目录内容推送到 GitHub 默认分支，并在仓库 Settings → Pages → Build and deployment → Source 选择 GitHub Actions，后续 push 会自动构建并发布。

VITE_BASE_PATH 会按仓库名自动设置，项目站点与 username.github.io 根站点均可使用。GitHub 当前对自定义 Pages workflow 的标准流程为构建、上传 Pages artifact 和部署 artifact。[GitHub Pages workflow 文档](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## 内容边界

作品集里的仿真统计明确标为 Gazebo 仿真结果；RM2026 标为团队协作并只列出可核实的个人提交；云台 5 ms 是源码目标周期，不是实测性能；STM32 实验页不表示所有课程均重新构建或全部上板通过。非实机项目图使用结构示意，并明确标注。

公开联系方式：施震 · 18379697488。
