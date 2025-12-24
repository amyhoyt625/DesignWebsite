import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Home.jsx';
import WebMobileDesigns from './WebMobileDesigns.jsx';
import ProjectDetail from "./ProjectDetail";
import CameraEditing from './CameraEditing.jsx';
import GraphicDesign from './GraphicDesign.jsx';
import Qualifications from './Qualifications.jsx';
import Contact from './Contact.jsx';



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/web-mobile-designs" element={<WebMobileDesigns />} />
        <Route path="/web-mobile-designs/:id" element={<ProjectDetail />} />
        <Route path="/camera-editing" element={<CameraEditing />} />
        <Route path="/graphic-design" element={<GraphicDesign />} />
        <Route path="/qualifications" element={<Qualifications />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);


