import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { ResumePage } from "./pages/ResumePage";
import { ResumeFullPage } from "./pages/ResumeFullPage";
import { EvidencePage } from "./pages/EvidencePage";
import { projects } from "./data/projects";

function ScrollToTop() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const project = projects.find((item) => location.pathname === "/projects/" + item.slug);
    const title = project?.title ?? ({ "/": "嵌入式与机器人电控实习", "/projects": "项目经历", "/evidence": "测试与运行记录", "/resume": "一页投递简历", "/resume/full": "完整经历简历" }[location.pathname] ?? "页面未找到");
    document.title = `${title} · 施震`;
  }, [location.pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content" onClick={(event) => { event.preventDefault(); document.getElementById("main-content")?.focus(); }}>跳转到主要内容</a>
      <ScrollToTop />
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/evidence" element={<EvidencePage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="/resume/full" element={<ResumeFullPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
