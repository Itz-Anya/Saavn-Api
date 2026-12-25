import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Playground from "./pages/Playground";
import Docs from "./pages/Docs";
import NotFound from "./pages/NotFound";
import { Motion } from "./components/Motion";
import "./styles/base.css";
import "./styles/motion.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Motion>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/playground" element={<Playground />} />
        <Route path="/docs" element={<Docs />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </Motion>
    </BrowserRouter>
  </React.StrictMode>
);
