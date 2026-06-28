function photoFrame({imgs}){
    return(
        <div className="bg-amber-50">
            <div className="flex justify-between items-start mb-4">
        <h2 className="text-xl font-bold text-white">cool</h2>
        {/* Added a Badge for the category we added in App.jsx */}
        <span className="text-[10px] uppercase tracking-widest bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-1 rounded">
          {imgs}
        </span>
      </div>
        </div>

    );
}

export default photoFrame;