import React from "react";
import { MotionConfig } from "framer-motion";
import AboutPage from "./pages/About";
import ProjectListPage from "./pages/ProjectList";
import TechStackPage from "./pages/TechStack";
import OrganizationsPage from "./pages/Organizations";
import PublicationsPage from "./pages/Publications";
import AchievementsEventsPage from "./pages/AchievementsEvents";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './styles/index.css'
import Home from "./pages/Home";
import NavBar from "./components/Navbar";
import FooterComponent from "./components/Footer";
import Layout from "./components/Layout";

function App() {
  return (
    <MotionConfig reducedMotion="never">
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Layout><Home /></Layout>} />
          <Route path="/about" element={<Layout><AboutPage /></Layout>} />
          <Route path="/projects" element={<Layout><ProjectListPage /></Layout>} />
          <Route path="/tech-stack" element={<Layout><TechStackPage /></Layout>} />
          <Route path="/organizations" element={<Layout><OrganizationsPage /></Layout>} />
          <Route path="/publications" element={<Layout><PublicationsPage /></Layout>} />
          <Route path="/achievements-events" element={<Layout><AchievementsEventsPage /></Layout>} />
        </Routes>
        <FooterComponent />
      </BrowserRouter>
    </MotionConfig>
  )
}

export default App
