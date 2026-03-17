import React from 'react'

const ProductCard = ({data}) => {
  return (

 <>
  <div className="group relative w-80 bg-[#0f1115] rounded-3xl overflow-hidden border border-white/5 shadow-2xl transition-all duration-500 hover:border-amber-500/30">
    
    <div className="relative h-44 overflow-hidden">
      <img 
        src={data.photo}
        alt={data.asset_name}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:rotate-1"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f1115] to-transparent" />
      
      {/* <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
        <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse" />
        <span className="text-[10px] font-mono text-white/80 uppercase tracking-widest">Live Terminal</span>
      </div> */}
    </div>

    <div className="p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-[10px] font-bold text-amber-500 uppercase tracking-[0.2em] mb-1">{data.sector}</h3>
          <h2 className="text-2xl font-black text-white tracking-tight">{data.asset_name}</h2>
        </div>
        <div className="bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">
          <span className="text-[10px] font-bold text-emerald-400">+2.4%</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="border-l-2 border-white/10 pl-3">
          <p className="text-[10px] text-white/40 uppercase font-medium">Daily Output</p>
          <p className="text-sm font-bold text-white tracking-wide">{data.output}</p>
        </div>
        <div className="border-l-2 border-white/10 pl-3">
          <p className="text-[10px] text-white/40 uppercase font-medium">Pressure</p>
          <p className="text-sm font-bold text-white tracking-wide">{data.pressure}</p>
        </div>
      </div>

      <button className="w-full group/btn relative flex items-center justify-center gap-3 bg-white py-4 rounded-xl font-black text-black text-xs uppercase tracking-widest transition-all hover:bg-amber-400 active:scale-95">
        View Analytics
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover/btn:translate-x-1">
          <line x1="5" y1="12" x2="19" y2="12"></line>
          <polyline points="12 5 19 12 12 19"></polyline>
        </svg>
      </button>
    </div>
    

    <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl group-hover:bg-amber-500/10 transition-colors" />
  </div>
</>

  )
}

export default ProductCard
