import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./theme.css";
import Layout from "./Layout.jsx";
import Home from "./Home.jsx";
import Work from "./Work.jsx";
import ProjectDetail from "./ProjectDetail.jsx";
import CameraEditing from "./CameraEditing.jsx";
import About from "./About.jsx";
import NotFound from "./NotFound.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="work" element={<Work />} />
          <Route path="work/photo-video" element={<CameraEditing />} />
          <Route path="work/:id" element={<ProjectDetail />} />
          <Route path="about" element={<About />} />

          {/* Old URLs → new pages */}
          <Route path="web-mobile-designs/*" element={<Navigate to="/work" replace />} />
          <Route path="camera-editing" element={<Navigate to="/work/photo-video" replace />} />
          <Route path="graphic-design" element={<Navigate to="/work?filter=design" replace />} />
          <Route path="qualifications" element={<Navigate to="/about" replace />} />
          <Route path="contact" element={<Navigate to="/" replace />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
