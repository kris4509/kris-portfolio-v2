import { useState } from "react";
import { useTheme } from "./hooks/useTheme";
import { PROJECTS } from "./data/portfolioData";
import ScrollProgress from "./components/ui/ScrollProgress";
import ScrollToTop from "./components/ui/ScrollToTop";
import NetworkBackground from "./components/layout/NetworkBackground";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Projects from "./components/sections/Projects";
import Timeline from "./components/sections/Timeline";
import Skills from "./components/sections/Skills";
import Services from "./components/sections/Services";
import Contact from "./components/sections/Contact";
import ProjectDrawer from "./components/modals/ProjectDrawer";

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [projectFilter, setProjectFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const handleJumpToProjects = (category) => {
    setProjectFilter(category || "All");
    const projectsEl = document.getElementById("projects");
    if (projectsEl) {
      projectsEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative min-h-screen text-ink transition-colors duration-200">
      <NetworkBackground theme={theme} />
      <ScrollProgress />

      <div className="relative z-10">
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        <main>
          <Hero />
          <About />
          <Projects
            activeFilter={projectFilter}
            onFilterChange={setProjectFilter}
            onOpenProject={setSelectedProject}
          />
          <Timeline />
          <Skills onJumpToProjects={handleJumpToProjects} />
          <Services />
          <Contact />
        </main>
        <Footer onOpenProject={setSelectedProject} />
      </div>

      <ScrollToTop />

      <ProjectDrawer
        project={selectedProject}
        projects={PROJECTS}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}