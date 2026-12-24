import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router";
import App from "./App";
import "./index.css";
import "./presentation-foundation.css";
import "./project-case-study.css";
import "./resume.css";
import "./resume-full.css";
import "./portfolio-pages.css";
import "./open-source.css";
import "./homepage.css";
import "./editorial-light.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>,
);
