import React from "react";
import { MotionConfig } from "framer-motion";
import AboutPage from "./pages/About";
import ProjectListPage from "./pages/ProjectList";
import PublicationsPage from "./pages/Publications";
import ContactPage from "./pages/Contact";
import WorkPage from "./pages/Work";
import WorkCaseStudy from "./pages/WorkCaseStudy";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import './styles/index.css'
import Home from "./pages/Home";
import NavBar from "./components/Navbar";
import FooterComponent from "./components/Footer";
import Layout from "./components/Layout";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Layout><Home /></Layout>} />
          <Route path="/about" element={<Layout><AboutPage /></Layout>} />
          <Route path="/work" element={<Layout><WorkPage /></Layout>} />
          <Route path="/work/:slug" element={<Layout><WorkCaseStudy /></Layout>} />
          <Route path="/writing" element={<Layout><PublicationsPage /></Layout>} />
          <Route path="/contact" element={<Layout><ContactPage /></Layout>} />
          <Route path="/resume.pdf" element={<Navigate to="/" replace />} />

          <Route path="/tech-stack" element={<Navigate to="/about" replace />} />
          <Route path="/organizations" element={<Navigate to="/about" replace />} />
          <Route path="/projects" element={<Navigate to="/work" replace />} />
          <Route path="/publications" element={<Navigate to="/writing" replace />} />
          <Route path="/achievements-events" element={<Navigate to="/about" replace />} />
        </Routes>
        <FooterComponent />
      </BrowserRouter>
    </MotionConfig>
  )
}

export default App