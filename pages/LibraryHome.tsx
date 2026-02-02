import React from 'react';

export const LibraryHome: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F5F7F8] dark:bg-[#101c22] font-display text-[#111618] dark:text-white transition-colors duration-200 pb-28">
      <div className="sticky top-0 z-50 bg-white/80 dark:bg-[#101c22]/80 backdrop-blur-md border-b border-gray-100 dark:border-white/5 transition-all">
        <div className="flex items-center p-4 pb-2 justify-between">
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight flex-1">Library</h1>
          <div className="flex w-12 items-center justify-end">
            <button className="flex items-center justify-center overflow-hidden rounded-full h-10 w-10 bg-gray-100 dark:bg-white/10 text-[#0da6f2] hover:bg-[#0da6f2]/10 transition-colors">
              <span className="material-symbols-rounded text-2xl">account_circle</span>
            </button>
          </div>
        </div>
      </div>
      
      <div className="px-4 py-2 mt-2">
        <div className="flex w-full items-center rounded-xl bg-gray-100 dark:bg-white/5 p-3 transition-colors focus-within:ring-2 focus-within:ring-[#0da6f2]/20">
          <span className="material-symbols-rounded text-gray-400 dark:text-gray-500 mr-2">search</span>
          <input className="w-full bg-transparent border-none p-0 text-base font-medium placeholder-gray-400 dark:placeholder-gray-500 focus:ring-0 text-[#111618] dark:text-white outline-none" placeholder="Search techniques..." />
        </div>
      </div>

      <div className="flex-1 pb-4">
        <div className="mt-6 px-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold tracking-tight">For You</h2>
            <button className="text-[#0da6f2] text-sm font-semibold hover:opacity-80">See All</button>
          </div>
          <div className="relative w-full rounded-3xl overflow-hidden aspect-[4/3] group cursor-pointer shadow-sm hover:shadow-md transition-shadow">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: 'url("https://picsum.photos/400/300?grayscale")' }}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute inset-0 p-6 flex flex-col justify-end">
              <div className="mb-1">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-bold bg-[#0da6f2] text-white mb-2">
                  Recommended
                </span>
              </div>
              <h3 className="text-white text-2xl font-bold leading-tight mb-1">Morning Warmup</h3>
              <div className="flex items-center text-white/80 text-sm font-medium">
                <span className="material-symbols-rounded mr-1 text-base">schedule</span>
                5 min • Daily Routine
              </div>
            </div>
            <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md rounded-full p-2 text-white hover:bg-white/30 transition-colors">
              <span className="material-symbols-rounded block">play_arrow</span>
            </div>
          </div>
        </div>

        <div className="mt-8 px-4">
          <h2 className="text-xl font-bold tracking-tight mb-4">Explore Categories</h2>
          <div className="space-y-4">
            <div className="relative group overflow-hidden rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/5 hover:border-[#0da6f2]/20 transition-all cursor-pointer shadow-sm">
              <div className="absolute top-0 right-0 p-4 opacity-5 dark:opacity-10 pointer-events-none">
                <span className="material-symbols-rounded text-9xl">mic</span>
              </div>
              <div className="flex items-center p-5">
                <div className="flex-1 z-10">
                  <h3 className="text-lg font-bold text-[#111618] dark:text-white mb-1 group-hover:text-[#0da6f2] transition-colors">Public Speaking</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">12 Exercises • Confident delivery</p>
                </div>
                <div className="flex items-center justify-center h-10 w-10 rounded-full bg-gray-50 dark:bg-white/10 shadow-sm text-[#0da6f2] group-hover:bg-[#0da6f2] group-hover:text-white transition-all">
                  <span className="material-symbols-rounded">chevron_right</span>
                </div>
              </div>
            </div>

            <div className="relative group overflow-hidden rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/5 hover:border-[#0da6f2]/20 transition-all cursor-pointer shadow-sm">
              <div className="flex items-center p-5">
                <div className="flex-1 z-10">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-bold text-[#111618] dark:text-white group-hover:text-[#0da6f2] transition-colors">Daily Fluency</h3>
                    <span className="bg-[#feca57] text-yellow-900 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">Premium</span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">8 Exercises • Smooth articulation</p>
                </div>
                <div className="flex items-center justify-center h-10 w-10 rounded-full bg-gray-50 dark:bg-white/10 shadow-sm text-[#0da6f2] group-hover:bg-[#0da6f2] group-hover:text-white transition-all">
                  <span className="material-symbols-rounded">lock</span>
                </div>
              </div>
            </div>

            <div className="relative group overflow-hidden rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/5 hover:border-[#0da6f2]/20 transition-all cursor-pointer shadow-sm">
              <div className="absolute -bottom-4 -right-4 p-4 opacity-5 dark:opacity-10 pointer-events-none transform rotate-12">
                <span className="material-symbols-rounded text-8xl">graphic_eq</span>
              </div>
              <div className="flex items-center p-5">
                <div className="flex-1 z-10">
                  <h3 className="text-lg font-bold text-[#111618] dark:text-white mb-1 group-hover:text-[#0da6f2] transition-colors">Accent Neutralization</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">15 Exercises • Clarity focus</p>
                </div>
                <div className="flex items-center justify-center h-10 w-10 rounded-full bg-gray-50 dark:bg-white/10 shadow-sm text-[#0da6f2] group-hover:bg-[#0da6f2] group-hover:text-white transition-all">
                  <span className="material-symbols-rounded">chevron_right</span>
                </div>
              </div>
            </div>

            <div className="relative group overflow-hidden rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/5 hover:border-[#0da6f2]/20 transition-all cursor-pointer shadow-sm">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#ff6b6b]"></div>
              <div className="flex items-center p-5 pl-7">
                <div className="flex-1 z-10">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-bold text-[#111618] dark:text-white group-hover:text-[#0da6f2] transition-colors">Breath &amp; Pace</h3>
                    <span className="bg-[#ff6b6b] text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">New</span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">6 Exercises • Control rhythm</p>
                </div>
                <div className="flex items-center justify-center h-10 w-10 rounded-full bg-gray-50 dark:bg-white/10 shadow-sm text-[#0da6f2] group-hover:bg-[#0da6f2] group-hover:text-white transition-all">
                  <span className="material-symbols-rounded">chevron_right</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
