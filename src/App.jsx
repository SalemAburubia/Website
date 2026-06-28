import { useState } from 'react';
import Terminal from './components/Terminal';
import ProjectCard from './components/ProjectCard';
import { projectTemplates } from './data';
import ProjectModal from './components/ProjectModal';
import Footer from './components/Footer';

function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-blue-500/30">
      {/* 1. Navbar */}
      <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-mono font-bold tracking-tighter text-white">
            Salem Aburubia<span className="text-blue-500">_</span>
          </h1>
          <div className="flex gap-5 items-center">
            {/* Social Links - Replace # with your real URLs later */}
            <a href="#" className="hover:text-blue-400 transition-colors text-sm font-mono">GH</a>
            <a href="#" className="hover:text-blue-400 transition-colors text-sm font-mono">LI</a>
            <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-1.5 rounded-md text-sm font-bold transition-all">
              CONTACT
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-12 space-y-24">
        {/* 2. Hero & Terminal Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-5xl font-extrabold text-white leading-tight">
              Systems & <br/>
              <span className="text-blue-500">Robotics</span> Developer
            </h2>
            <p className="text-slate-400 text-lg max-w-md">
              Specializing in embedded firmware, PCB design, and modular hardware integration. 
              Currently exploring web-based deployment for hardware monitoring.
            </p>
          </div>
          <Terminal />
        </section>

        {/* 3. Projects Section */}
        <section id="projects">
          <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <span className="w-8 h-px bg-blue-500"></span>
            Project Matrix
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* We will map your projects here soon */}
            {projectTemplates.map(proj => (
            <ProjectCard 
              key={proj.id} 
              project={proj} 
              onExpand={(p) => setSelectedProject(p)} 
            />
          ))}
          
          </div>
        </section>
      </main>

      {/* The Modal Layer, this makes the pop up window shows up */}
      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}

      {/* Footer */}
      
      <Footer></Footer>
    </div>
  );
}

export default App;