// src/components/ProjectCard.jsx
export default function ProjectCard({ project, onExpand }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden group hover:border-blue-500/50 transition-all flex flex-col">
      {/* 1. The Preview Image Section */}
      <div className="aspect-video bg-slate-800 overflow-hidden relative">
        {/* We use the first image from the array: project.images[0] */}
        <img 
          src={project.images[0]} 
          alt={project.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Subtle overlay to make text pop */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent z-10" />
      </div>

      <div className="p-5 space-y-3 flex-grow">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold text-white">{project.name}</h3>
          <span className="text-[10px] bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded">
            {project.mcu}
          </span>
        </div>
        
        <p className="text-slate-400 text-sm line-clamp-2">
          {project.description}
        </p>
      </div>

      <div className="p-5 pt-0 mt-auto">
        <button 
          onClick={() => onExpand(project)}
          className="w-full bg-slate-800 hover:bg-blue-600 text-white text-xs font-bold py-2.5 rounded-lg transition-all"
        >
          EXPAND DETAILS
        </button>
      </div>
    </div>
  );
}