import React from 'react';
import { useNavigate } from 'react-router-dom';

export const JourneyHome: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F5FAFF] dark:bg-[#0B1120] text-gray-800 dark:text-gray-100 pb-28">
      <header className="flex justify-between items-center px-6 py-6 sticky top-0 z-10 bg-[#F5FAFF]/80 dark:bg-[#0B1120]/80 backdrop-blur-md">
        <div className="relative">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white dark:border-gray-700 shadow-sm">
            <img alt="User Avatar" className="w-full h-full object-cover" src="https://picsum.photos/100/100" />
          </div>
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-gray-800 rounded-full"></div>
        </div>
        <div className="text-center">
          <p className="text-[10px] font-bold tracking-widest text-[#38BDF8] uppercase mb-0.5">Stage 1</p>
          <h1 className="text-lg font-bold text-gray-900 dark:text-white">Foundations</h1>
        </div>
        <button className="w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-sm text-gray-400 dark:text-gray-400 hover:text-[#38BDF8] transition-colors">
          <span className="material-symbols-rounded text-[22px]">notifications</span>
        </button>
      </header>

      <main className="px-5 space-y-8">
        <div className="bg-white dark:bg-[#1F2937] rounded-3xl shadow-sm overflow-hidden">
          <div className="relative h-48 p-6 flex flex-col justify-between bg-gradient-to-br from-blue-50 via-blue-100/50 to-white dark:from-blue-900/30 dark:via-gray-800 dark:to-gray-800">
            <div className="absolute top-0 right-0 w-full h-full opacity-30 pointer-events-none overflow-hidden">
                <span className="material-symbols-rounded text-[200px] text-blue-200 dark:text-blue-800 absolute -right-10 -top-10 opacity-20">graphic_eq</span>
            </div>
            <div className="relative z-10">
              <span className="inline-block px-3 py-1 bg-white/90 dark:bg-white/10 backdrop-blur-sm rounded-full text-[10px] font-bold text-[#38BDF8] tracking-wide shadow-sm">
                RECOMMENDED
              </span>
            </div>
            <div className="relative z-10 mt-auto">
              <p className="text-xs font-bold text-[#38BDF8] mb-1 tracking-wide">TODAY'S FOCUS</p>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white leading-tight">Mastering the Pause</h2>
            </div>
          </div>
          <div className="p-6 pt-4">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">
              Practice the art of silence between your key thoughts to increase authority and impact.
            </p>
            <button 
              onClick={() => navigate('/journey/baseline/intro')}
              className="w-full py-4 bg-gradient-to-r from-cyan-400 to-[#38BDF8] text-white font-semibold rounded-2xl shadow-lg shadow-cyan-500/30 flex items-center justify-center gap-2 hover:opacity-95 transition-all active:scale-[0.98]"
            >
              <span className="material-symbols-rounded fill-current">play_arrow</span>
              Start Daily Practice
            </button>
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-5 px-1">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Performance</h3>
            <div className="relative">
              <button className="flex items-center gap-1 text-xs font-medium text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 px-3 py-1.5 rounded-full shadow-sm border border-gray-100 dark:border-gray-700">
                WEEKLY
                <span className="material-symbols-rounded text-sm">expand_more</span>
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white dark:bg-[#1F2937] p-5 rounded-3xl shadow-sm flex flex-col h-40 justify-between group hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-2xl bg-[#E0F2FE] dark:bg-blue-900/40 flex items-center justify-center text-[#38BDF8] dark:text-blue-300">
                  <span className="material-symbols-rounded text-xl">speed</span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-red-50 dark:bg-red-900/30 text-red-500 dark:text-red-300 text-[10px] font-bold">+2%</span>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">145</div>
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Pace (WPM)</div>
              </div>
            </div>
            <div className="bg-white dark:bg-[#1F2937] p-5 rounded-3xl shadow-sm flex flex-col h-40 justify-between group hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-2xl bg-[#EDE9FE] dark:bg-purple-900/40 flex items-center justify-center text-purple-500 dark:text-purple-300">
                  <span className="material-symbols-rounded text-xl">graphic_eq</span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-green-50 dark:bg-green-900/30 text-green-500 dark:text-green-300 text-[10px] font-bold">-1</span>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">3</div>
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Filler Words</div>
              </div>
            </div>
            <div className="bg-white dark:bg-[#1F2937] p-5 rounded-3xl shadow-sm flex flex-col h-40 justify-between group hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-2xl bg-[#DCFCE7] dark:bg-green-900/40 flex items-center justify-center text-green-500 dark:text-green-300">
                  <span className="material-symbols-rounded text-xl">hourglass_empty</span>
                </div>
                <span className="text-xs text-gray-400 dark:text-gray-500">Optimum</span>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">1.2s</div>
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Avg Pause</div>
              </div>
            </div>
            <div className="bg-white dark:bg-[#1F2937] p-5 rounded-3xl shadow-sm flex flex-col h-40 justify-between group hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-2xl bg-[#FCE7F3] dark:bg-pink-900/40 flex items-center justify-center text-pink-500 dark:text-pink-300">
                  <span className="material-symbols-rounded text-xl">center_focus_strong</span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-green-50 dark:bg-green-900/30 text-green-500 dark:text-green-300 text-[10px] font-bold">+5%</span>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">85%</div>
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Conciseness</div>
              </div>
            </div>
          </div>
          <div className="mt-4 bg-white dark:bg-[#1F2937] p-5 rounded-3xl shadow-sm flex items-center gap-5">
            <div className="w-12 h-12 rounded-2xl bg-[#FEF9C3] dark:bg-yellow-900/30 flex items-center justify-center flex-shrink-0 text-yellow-600 dark:text-yellow-400">
              <span className="material-symbols-rounded text-2xl">bolt</span>
            </div>
            <div className="flex-grow">
              <div className="flex justify-between items-end mb-2">
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Vocal Energy</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-xl font-bold text-gray-900 dark:text-white whitespace-nowrap">8 / 10</div>
                <div className="h-2 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full w-[80%] bg-gradient-to-r from-orange-400 to-red-400 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};