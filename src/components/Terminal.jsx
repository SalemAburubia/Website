// src/components/Terminal.jsx
const skillGroups = [
  { label: "Hardware", skills: ["ESP32-S3", "PCB Design", "3D Printing"] },
  { label: "Software", skills: ["C++", "Python", "FreeRTOS", "ROS2"] },
  { label: "Learning", skills: ["JavaScript", "React", "Tailwind"] },
  { label: "Tools", skills: ["KiCad", "OnShape", "Blender", "VSCode", "Fedora", "Obsidian"] }
];

export default function Terminal() {
  return (
    <div className="bg-slate-900 rounded-lg border border-slate-800 shadow-2xl overflow-hidden font-mono text-sm">
      {/* Updated Terminal Header */}
      <div className="bg-slate-800 px-4 py-2 flex justify-between items-center border-b border-slate-700/50">
        {/* Left: Status Dots */}
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
          <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
          <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
        </div>
        
        {/* Right: Window Controls (Cosmetic) */}
        <div className="flex gap-4 text-slate-500 text-xs">
          <span className="hover:text-slate-300 cursor-default">─</span>
          <span className="hover:text-slate-300 cursor-default">▢</span>
          <span className="hover:text-slate-300 cursor-default">✕</span>
        </div>
      </div>
      
      {/* Terminal Content */}
      <div className="p-6 space-y-4">
        <div>
          <span className="text-green-400">salem@fedora</span>:<span className="text-blue-400">~</span>$ list-skills --all
        </div>
        
        {skillGroups.map((group) => (
          <div key={group.label} className="grid grid-cols-[100px_1fr] gap-4">
            <span className="text-slate-500 underline uppercase text-[10px] tracking-widest pt-1">
              {group.label}
            </span>
            <div className="flex flex-wrap gap-2">
              {group.skills.map(skill => (
                <span key={skill} className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700 hover:border-blue-500 transition-colors">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
        
        <div className="flex gap-2">
          <span className="text-green-400">salem@fedora</span>:<span className="text-blue-400">~</span>$ <span className="animate-pulse bg-blue-500 w-2 h-5"></span>
        </div>
      </div>
    </div>
  );
}