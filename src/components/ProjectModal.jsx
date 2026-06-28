// src/components/ProjectModal.jsx
import { useState } from 'react';

export default function ProjectModal({ project, onClose }) {
  // Track which image from the gallery is currently shown in large view
  const [activeImage, setActiveImage] = useState(project.images[0]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl">
        
        {/* Modal Header */}
        <div className="sticky top-0 bg-slate-900/50 backdrop-blur-md p-6 border-b border-slate-800 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-white">{project.name}</h2>
            <p className="text-blue-400 font-mono text-sm">{project.mcu}</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-2 text-2xl">✕</button>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Side: Gallery */}
          <div className="space-y-4">
            <div className="aspect-video rounded-xl overflow-hidden bg-slate-800 border border-slate-700">
              <img src={activeImage} alt="Project View" className="w-full h-full object-cover" />
            </div>
            
            {/* Thumbnails */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {project.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-20 h-14 rounded-md overflow-hidden border-2 transition-all flex-shrink-0 ${
                    activeImage === img ? 'border-blue-500 scale-105' : 'border-slate-800'
                  }`}
                >
                  <img src={img} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Side: Info */}
          <div className="flex flex-col h-full">
            <div className="flex-grow">
              <h3 className="text-slate-500 uppercase text-[10px] font-bold tracking-[0.2em] mb-2">Technical Overview</h3>
              <p className="text-slate-300 leading-relaxed mb-6">{project.longDescription}</p>
              
              <div className="bg-slate-950/50 rounded-lg p-4 border border-slate-800 font-mono text-xs">
                <p className="text-green-500 mb-1">// System Specs</p>
                <p className="text-slate-400">Category: {project.category}</p>
                <p className="text-slate-400">Environment: Fedora Linux</p>
              </div>
            </div>

            <a 
              href={project.repo} 
              target="_blank" 
              className="mt-8 block text-center bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl transition-all"
            >
              VIEW ON GITHUB
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}