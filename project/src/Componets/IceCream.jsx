import React from 'react'

const IceCream = () => {
  return (
    <>
  
  <div class="relative z-10 w-[380px] bg-white rounded-[3rem] shadow-[0_40px_80px_-15px_rgba(200,180,130,0.3)] overflow-hidden flex flex-col font-sans">
    
    <div class="h-[280px] w-full relative">
      <img 
        src="https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=1000" 
        alt="Ice Cream" 
        class="w-full h-full object-cover"
      />
      <div class="absolute bottom-0 w-full h-12 bg-gradient-to-t from-white to-transparent"></div>
    </div>

    <div class="bg-white px-8 pb-10 pt-4 text-center sm:text-left">
      
      <h2 class="text-2xl font-black text-[#3C3C3C] mb-3">Vanilla ice cream</h2>

      <div class="flex flex-wrap gap-4 mb-6 text-[11px] font-medium text-gray-400 uppercase tracking-widest justify-center sm:justify-start">
        <span>Vegan</span>
        <span>Glutan free</span>
        <span>Organic</span>
      </div>

      <p class="text-sm text-gray-500 leading-relaxed mb-6 italic">
        Lorem ipsum dolor sit amet consectetur.
      </p>

      <div class="flex items-center gap-3 mb-8 justify-center sm:justify-start">
        <span class="text-xs font-bold text-gray-400 uppercase">Toppings</span>
        <div class="flex gap-2">
            <span class="px-3 py-1 bg-white border border-gray-100 rounded-full text-[10px] text-gray-500 shadow-sm">Choco chips</span>
            <span class="px-3 py-1 bg-white border border-gray-100 rounded-full text-[10px] text-gray-500 shadow-sm">Nuts</span>
        </div>
      </div>

      <div class="flex items-center justify-between gap-4 mt-2">
        
        <div class="flex flex-col">
          <span class="text-2xl font-black text-[#FFB321] leading-none">$10.00</span>
          <span class="text-[10px] font-bold text-gray-400 mt-1">+$2 delivery</span>
        </div>

        <button class="flex-1 bg-[#FFB321] text-[#3C3C3C] py-4 rounded-2xl font-bold text-sm shadow-[0_10px_20px_-5px_rgba(255,179,33,0.5)] transition-all hover:bg-[#ffa700] hover:scale-[1.02] active:scale-95">
          Add to cart
        </button>

      </div>
    </div>
  </div>

    
    </>
  )
}

export default IceCream
