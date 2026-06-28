export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-slate-900 bg-slate-950 py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* 1. Brand & Copyright */}
        <div className="text-center md:text-left">
          <p className="text-white font-mono font-bold tracking-tighter">
            SALEM<span className="text-blue-500">_</span>
          </p>
          <p className="text-slate-500 text-[10px] uppercase tracking-widest mt-1">
            © {currentYear} All Rights Reserved
          </p>
        </div>

        {/* 2. System Status (The "Engineer" Touch) */}
        <div className="flex items-center gap-3 bg-slate-900/50 border border-slate-800 px-4 py-2 rounded-full">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-slate-400 font-mono text-[10px] uppercase tracking-[0.2em]">
            System Status: <span className="text-green-500">Online</span>
          </span>
        </div>

        {/* 3. Social Links */}
        <div className="flex gap-6">
          {/* We'll use simple text links for now, you can add icons later */}
          <a href="https://github.com/SlayHall" target="_blank" className="text-slate-500 hover:text-white transition-colors text-xs font-mono">GITHUB</a>
          <a href="https://www.linkedin.com/in/salem-aburubia-763bb1384/" target="_blank" className="text-slate-500 hover:text-white transition-colors text-xs font-mono">LINKEDIN</a>
          <a href="mailto:salemaburubia@gmail.com" className="text-slate-500 hover:text-white transition-colors text-xs font-mono">GMAIL</a>
        </div>

      </div>
      
      {/* 4. Bottom Technical Metadata */}
      <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-slate-900/50 flex flex-wrap justify-center gap-x-8 gap-y-2">
        <span className="text-slate-700 text-[9px] font-mono">LOC: TRIPOLI_LY</span>
        <span className="text-slate-700 text-[9px] font-mono">ENV: FEDORA_KDE_WORKSTATION</span>
        <span className="text-slate-700 text-[9px] font-mono">STACK: REACT_TAILWIND_VITE</span>
        <span className="text-slate-700 text-[9px] font-mono">Tell me what do you think of my website ?</span>
      </div>
    </footer>
  );
}