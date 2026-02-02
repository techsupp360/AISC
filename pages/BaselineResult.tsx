import React from 'react';
import { useNavigate } from 'react-router-dom';

export const BaselineResult: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#F8F9FA] dark:bg-[#101c22] font-display text-[#111618] dark:text-[#E0E0E0] h-screen flex flex-col overflow-hidden pb-24">
      <header className="flex items-center px-4 py-3 bg-[#F8F9FA] dark:bg-[#101c22] z-10 sticky top-0">
        <button onClick={() => navigate(-1)} className="flex items-center justify-center p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
          <span className="material-symbols-rounded text-2xl">arrow_back</span>
        </button>
        <h1 className="flex-1 text-center text-lg font-bold leading-tight mr-10">Your Baseline Snapshot</h1>
      </header>
      
      <main className="flex-1 overflow-y-auto px-5 pb-32">
        <div className="flex flex-col items-center justify-center py-8">
          <div className="relative flex items-center justify-center w-48 h-48">
            <svg className="transform -rotate-90 w-48 h-48" viewBox="0 0 100 100">
              <circle className="text-gray-200 dark:text-gray-700" cx="50" cy="50" fill="none" r="45" stroke="currentColor" strokeWidth="6"></circle>
              <circle cx="50" cy="50" fill="none" r="45" stroke="url(#score-gradient)" strokeDasharray="283" strokeDashoffset="70" strokeLinecap="round" strokeWidth="6"></circle>
              <defs>
                <linearGradient id="score-gradient" x1="0%" x2="100%" y1="0%" y2="0%">
                  <stop offset="0%" stopColor="#0df2c9"></stop>
                  <stop offset="100%" stopColor="#0da6f2"></stop>
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">74</span>
              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-1 uppercase tracking-wide">Overall</span>
            </div>
          </div>
          <p className="mt-4 text-center text-lg font-medium text-gray-700 dark:text-gray-300">
            A strong, natural start.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-8">
          <div className="flex flex-col gap-3 rounded-xl bg-white dark:bg-[#1E2A32] p-4 shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-[#0da6f2]">
                <span className="material-symbols-rounded">speed</span>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900 dark:text-white">Pace</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">140 wpm</p>
            </div>
          </div>
          
          <div className="flex flex-col gap-3 rounded-xl bg-white dark:bg-[#1E2A32] p-4 shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-full bg-purple-50 dark:bg-purple-900/30 flex items-center justify-center text-purple-500">
                <span className="material-symbols-rounded">chat_bubble</span>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900 dark:text-white">Fillers</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">2 detected</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-xl bg-white dark:bg-[#1E2A32] p-4 shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-full bg-teal-50 dark:bg-teal-900/30 flex items-center justify-center text-teal-500">
                <span className="material-symbols-rounded">pause_circle</span>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900 dark:text-white">Pauses</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Good usage</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-xl bg-white dark:bg-[#1E2A32] p-4 shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-full bg-green-50 dark:bg-green-900/30 flex items-center justify-center text-green-500">
                <span className="material-symbols-rounded">center_focus_strong</span>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900 dark:text-white">Conciseness</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">High</p>
            </div>
          </div>
          
          <div className="col-span-2 flex flex-row items-center gap-4 rounded-xl bg-white dark:bg-[#1E2A32] p-4 shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="w-10 h-10 rounded-full bg-orange-50 dark:bg-orange-900/30 flex items-center justify-center text-orange-500 shrink-0">
              <span className="material-symbols-rounded">bolt</span>
            </div>
            <div className="flex flex-col">
              <h3 className="text-sm font-bold text-gray-900 dark:text-white">Energy</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Moderate levels maintained</p>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-base font-bold mb-3 px-1 text-gray-900 dark:text-white">Recommended Next Step</h2>
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-blue-50 to-white dark:from-slate-800 dark:to-slate-900 p-5 shadow-sm border border-blue-100 dark:border-slate-700 group cursor-pointer hover:shadow-md transition-all">
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-[#0da6f2]/10 rounded-full blur-2xl"></div>
            <div className="relative z-10 flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-white dark:bg-slate-700 shadow-sm flex items-center justify-center shrink-0 text-[#0da6f2]">
                <span className="material-symbols-rounded">graphic_eq</span>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 group-hover:text-[#0da6f2] transition-colors">Mastering the Pause</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  Learn how silence can add weight to your words and give your audience time to process.
                </p>
              </div>
              <div className="self-center">
                <span className="material-symbols-rounded text-gray-400 group-hover:text-[#0da6f2] transition-colors">chevron_right</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <div className="absolute bottom-[88px] left-0 right-0 p-5 bg-gradient-to-t from-[#F8F9FA] via-[#F8F9FA] to-transparent dark:from-[#101c22] dark:via-[#101c22] pointer-events-none flex justify-center z-20">
        <button 
          onClick={() => navigate('/practice/scenario')}
          className="pointer-events-auto w-full max-w-md h-12 bg-gradient-to-r from-[#0da6f2] to-[#0077c8] hover:from-[#0b93d6] hover:to-[#006bb3] text-white rounded-xl font-bold text-base shadow-lg shadow-blue-500/30 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          <span>Go to Practice</span>
          <span className="material-symbols-rounded text-lg">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};
