import React from 'react'

const ShoeProductCard = ({ data }) => {
  return (
    <div className="w-80 bg-white rounded-3xl overflow-hidden shadow-xl p-6 border border-gray-100 flex flex-col font-sans">

      <div className="relative aspect-square rounded-2xl overflow-hidden mb-6">

        <img 
          src={data.photo} 
          alt={data.asset_name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

     
        <div className="absolute top-4 left-4 bg-gray-900/40 backdrop-blur-sm px-3.5 py-1 rounded-full">
          <span className="text-xs font-medium text-white tracking-tight">
            {data.price_change}
          </span>
        </div>

        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg" 
          alt="Nike Logo" 
          className="absolute top-4 right-4 w-10 h-10 object-contain p-1.5 bg-white rounded-full shadow-md"
        />

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 items-center">

            <div className="w-2 h-2 rounded-full bg-white opacity-100" />
            <div className="w-2 h-2 rounded-full bg-white opacity-50" />
            <div className="w-2 h-2 rounded-full bg-white opacity-50" />
            <div className="w-2 h-2 rounded-full bg-white opacity-50" />
        </div>

      </div>

      <div className="flex-1 mb-6 pr-4">
        <h3 className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest mb-1">
          {data.sector}
        </h3>
        
        <h2 className="text-2xl font-black text-black leading-tight tracking-tighter mb-1.5">
          {data.juice_name || data.asset_name} 
        </h2>

        <div className="text-xs text-gray-700 leading-relaxed font-normal flex flex-col gap-0.5">
          {data.ingredients && data.ingredients.length > 0 ? (
            data.ingredients.join(', ')
          ) : (
            <>
              Step back into classic hoops style with a durable leather.
            </>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
    
        <div className="flex items-center gap-1.5 bg-gray-100 px-4 py-3 rounded-full border border-gray-200 shadow-inner">
          <span className="text-[10px] text-gray-600 uppercase font-medium tracking-tighter">MSRP</span>
          <span className="text-xl font-bold text-gray-950 tracking-tight">${data.price}</span>
        </div>

        <button className="h-14 w-14 bg-black rounded-full flex items-center justify-center gap-2 group transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg shadow-gray-900/20 px-6 py-4">
            <span className="text-xs font-semibold text-white uppercase tracking-wider whitespace-nowrap">Buy Now</span>
            
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 20 20" 
              fill="white" 
              className="w-4 h-4 transition-transform group-hover:translate-x-1"
            >
                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
        </button>
      </div>

    </div>
  )
}

export default ShoeProductCard;