import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export const ReportScreen: React.FC = () => {
  const navigate = useNavigate();
  const { currentSession } = useApp();
  
  // Use session data or defaults if viewed directly
  const score = currentSession?.score || 82;

  return (
    <div className="bg-[#F0F9FF] dark:bg-[#0F172A] font-sans text-slate-900 dark:text-white antialiased transition-colors duration-200 pb-28">
      <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-[#E0F2FE] to-[#FFFFFF] dark:from-[#0f172a] dark:to-[#1e293b] pb-32">
        <header className="flex items-center justify-between px-6 py-6 sticky top-0 z-10 bg-inherit/90 backdrop-blur-sm">
          <button onClick={() => navigate('/practice/recording')} className="p-2 -ml-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition">
            <span className="material-symbols-rounded text-slate-600 dark:text-slate-300">arrow_back_ios_new</span>
          </button>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Daily Progress</h1>
          <button className="p-2 -mr-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition">
            <span className="material-symbols-rounded text-[#2EB5FA]">share</span>
          </button>
        </header>

        <main className="px-6 flex flex-col items-center">
          <div className="relative w-64 h-64 mt-2 mb-6 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle className="text-slate-200 dark:text-slate-700" cx="50" cy="50" fill="none" r="42" stroke="currentColor" strokeLinecap="round" strokeWidth="8"></circle>
              <defs>
                <linearGradient id="gradient" x1="0%" x2="100%" y1="0%" y2="0%">
                  <stop offset="0%" stopColor="#38bdf8"></stop>
                  <stop offset="100%" stopColor="#2dd4bf"></stop>
                </linearGradient>
              </defs>
              <circle cx="50" cy="50" fill="none" r="42" stroke="url(#gradient)" strokeDasharray="264" strokeDashoffset="47" strokeLinecap="round" strokeWidth="8"></circle>
              <circle className="text-slate-900 dark:text-white opacity-10" cx="50" cy="50" fill="none" r="32" stroke="currentColor" strokeDasharray="200" strokeDashoffset="100" strokeLinecap="round" strokeWidth="2"></circle>
              <circle className="text-slate-900 dark:text-white" cx="50" cy="50" fill="none" r="32" stroke="currentColor" strokeDasharray="200" strokeDashoffset="140" strokeLinecap="round" strokeWidth="2" transform="rotate(120 50 50)"></circle>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-6xl font-extrabold tracking-tighter text-slate-900 dark:text-white">{score}</span>
              <span className="text-[10px] font-bold tracking-[0.2em] text-cyan-500 uppercase mt-1">Milestone</span>
            </div>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3 tracking-tight">Radiant &amp; Ready</h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs mx-auto text-sm font-medium">
              You've unlocked a new level of presence today. Your energy is truly infectious!
            </p>
          </div>

          <div className="w-full mb-10">
            <div className="flex justify-between items-end mb-4 px-1">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Vitals</h3>
              <span className="text-rose-500 text-sm font-bold">Live Insights</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-5 rounded-3xl flex flex-col items-start gap-2 transition hover:scale-[1.02]">
                <div className="w-9 h-9 rounded-full bg-blue-100 dark:bg-blue-800 flex items-center justify-center text-blue-500 dark:text-blue-300">
                  <span className="material-symbols-rounded text-lg">speed</span>
                </div>
                <span className="text-blue-400 dark:text-blue-300 text-[10px] font-bold tracking-widest uppercase mt-2">Pace</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-slate-900 dark:text-white">140</span>
                  <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">wpm</span>
                </div>
              </div>
              <div className="bg-teal-50 dark:bg-teal-900/20 p-5 rounded-3xl flex flex-col items-start gap-2 transition hover:scale-[1.02]">
                <div className="w-9 h-9 rounded-full bg-teal-100 dark:bg-teal-800 flex items-center justify-center text-teal-500 dark:text-teal-300">
                  <span className="material-symbols-rounded text-lg">auto_awesome</span>
                </div>
                <span className="text-teal-400 dark:text-teal-300 text-[10px] font-bold tracking-widest uppercase mt-2">Flow</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-slate-900 dark:text-white">98%</span>
                  <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">smooth</span>
                </div>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 p-5 rounded-3xl flex flex-col items-start gap-2 transition hover:scale-[1.02]">
                <div className="w-9 h-9 rounded-full bg-purple-100 dark:bg-purple-800 flex items-center justify-center text-purple-500 dark:text-purple-300">
                  <span className="material-symbols-rounded text-lg">graphic_eq</span>
                </div>
                <span className="text-purple-400 dark:text-purple-300 text-[10px] font-bold tracking-widest uppercase mt-2">Energy</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-slate-900 dark:text-white">High</span>
                </div>
              </div>
              <div className="bg-orange-50 dark:bg-orange-900/20 p-5 rounded-3xl flex flex-col items-start gap-2 transition hover:scale-[1.02]">
                <div className="w-9 h-9 rounded-full bg-orange-100 dark:bg-orange-800 flex items-center justify-center text-orange-500 dark:text-orange-300">
                  <span className="material-symbols-rounded text-lg">timer</span>
                </div>
                <span className="text-orange-400 dark:text-orange-300 text-[10px] font-bold tracking-widest uppercase mt-2">Pauses</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-slate-900 dark:text-white">Perfect</span>
                </div>
              </div>
            </div>
          </div>

          <button 
            onClick={() => navigate('/practice/scenario')}
            className="w-full bg-[#2EB5FA] text-white py-4 px-6 rounded-2xl font-bold text-lg shadow-lg shadow-blue-200/50 dark:shadow-none flex items-center justify-center gap-2 mb-10 transform active:scale-95 transition hover:shadow-xl"
          >
            Practice Next Session
            <span className="material-symbols-rounded">arrow_forward</span>
          </button>
        </main>

        <div className="bg-white dark:bg-[#1E293B] rounded-t-[40px] px-6 pt-10 pb-10 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.05)] dark:shadow-none -mt-6 relative z-0">
          <div className="space-y-8 mb-10">
            <div className="flex gap-5">
              <div className="flex-shrink-0 mt-1">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#4CD6D1] to-[#3AB0EA] shadow-sm"></div>
              </div>
              <div>
                <h4 className="font-bold text-lg text-slate-900 dark:text-white mb-1">Magnetic Eye Contact</h4>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed font-medium">
                  The way you simulated direct engagement makes your audience feel personally invited into the conversation.
                </p>
              </div>
            </div>
            <div className="flex gap-5">
              <div className="flex-shrink-0 mt-1">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#7AA6F9] to-[#608AF4] shadow-sm"></div>
              </div>
              <div>
                <h4 className="font-bold text-lg text-slate-900 dark:text-white mb-1">Vibrant Vocal Range</h4>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed font-medium">
                  Your pitch variation was like music—it kept every key point feeling fresh and memorable.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#F8FAFC] dark:bg-[#334155] rounded-[32px] p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-sky-100 dark:bg-sky-900 flex items-center justify-center">
                <span className="material-symbols-rounded text-[#2EB5FA] text-xl">rocket_launch</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Next-level shifts</h3>
            </div>
            <div className="space-y-4">
              <div className="bg-white dark:bg-[#1E293B] p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700/50">
                <div className="flex gap-3 mb-2">
                  <span className="material-symbols-rounded text-[#2EB5FA] text-lg mt-0.5">chat_bubble_outline</span>
                  <h4 className="font-bold text-slate-900 dark:text-white">Embrace the Silence</h4>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed pl-8 font-medium">
                  Swap those tiny transition fillers like "um" for a 1-second power pause. It adds instant authority to your message.
                </p>
              </div>
              <div className="bg-white dark:bg-[#1E293B] p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700/50">
                <div className="flex gap-3 mb-2">
                  <span className="material-symbols-rounded text-[#2EB5FA] text-lg mt-0.5">play_circle_outline</span>
                  <h4 className="font-bold text-slate-900 dark:text-white">Grand Finale Pace</h4>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed pl-8 font-medium">
                  When you reach your closing thoughts, slow down just 10%. Let your brilliant ideas land softly with your listeners.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
