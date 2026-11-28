import React from "react";
import AboutPage from "./pages/About";
import ProjectListPage from "./pages/ProjectList";
import TechStackPage from "./pages/TechStack";
import OrganizationsPage from "./pages/Organizations";
import PublicationsPage from "./pages/Publications";
import AchievementsEventsPage from "./pages/AchievementsEvents";
import { HashRouter, Routes, Route } from "react-router-dom";
import './styles/App.scss'
import Home from "./pages/Home";
import NavBar from "./components/Navbar";
import Cursor from "./components/cursor";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import FooterComponent from "./components/Footer";
import Layout from "./components/Layout";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true,
      offset: 100,
    });
    AOS.refresh();
  }, []);

  return (
    <>
      <HashRouter>
        <NavBar />
        <Cursor />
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
      </HashRouter>
    </>
  )
}

export default App
