import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export const RecordingsList: React.FC = () => {
  const navigate = useNavigate();
  const { recordings, setCurrentSessionData } = useApp();

  const handleRecordingClick = (rec: any) => {
    setCurrentSessionData({ duration: rec.duration, score: rec.score });
    navigate('/practice/report');
  };

  return (
    <div className="min-h-screen bg-[#F5F8F8] dark:bg-[#101f22] font-display text-slate-900 dark:text-white flex flex-col pb-28">
      <div className="h-12 w-full bg-transparent shrink-0"></div>
      <header className="flex flex-col px-6 pb-4 pt-2">
        <div className="flex items-center justify-between mb-4">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center justify-center w-10 h-10 -ml-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            <span className="material-symbols-rounded text-[28px]">chevron_left</span>
          </button>
          <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
            <span className="material-symbols-rounded text-[24px]">search</span>
          </button>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-[#111718] dark:text-white">My Recordings</h1>
      </header>
      
      <div className="w-full overflow-x-auto no-scrollbar pb-2">
        <div className="flex gap-3 px-6 min-w-max">
          <button className="flex h-9 items-center justify-center px-5 rounded-full bg-[#0dccf2] shadow-sm hover:brightness-95 active:scale-95 transition-all">
            <p className="text-white text-sm font-semibold leading-normal">All</p>
          </button>
          <button className="flex h-9 items-center justify-center px-5 rounded-full bg-white dark:bg-[#1C292C] shadow-sm border border-transparent hover:border-slate-200 dark:hover:border-slate-700 active:scale-95 transition-all">
            <p className="text-[#111718] dark:text-slate-300 text-sm font-medium leading-normal">Interview</p>
          </button>
          <button className="flex h-9 items-center justify-center px-5 rounded-full bg-white dark:bg-[#1C292C] shadow-sm border border-transparent hover:border-slate-200 dark:hover:border-slate-700 active:scale-95 transition-all">
            <p className="text-[#111718] dark:text-slate-300 text-sm font-medium leading-normal">Presentation</p>
          </button>
          <button className="flex h-9 items-center justify-center px-5 rounded-full bg-white dark:bg-[#1C292C] shadow-sm border border-transparent hover:border-slate-200 dark:hover:border-slate-700 active:scale-95 transition-all">
            <p className="text-[#111718] dark:text-slate-300 text-sm font-medium leading-normal">Pitch</p>
          </button>
        </div>
      </div>

      <main className="flex-1 flex flex-col gap-4 px-6 py-6 overflow-y-auto">
        {recordings.map((rec) => (
          <div 
            key={rec.id}
            onClick={() => handleRecordingClick(rec)}
            className="group relative flex items-center justify-between gap-4 bg-white dark:bg-[#1C292C] p-5 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all cursor-pointer"
          >
            <div className="flex flex-col justify-center gap-1">
              <p className="text-[#60838a] dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">{rec.date}</p>
              <p className="text-[#111718] dark:text-white text-lg font-bold leading-tight line-clamp-1">{rec.scenario}</p>
              <p className="text-[#60838a]/70 dark:text-slate-500 text-sm font-medium">{rec.duration} • {rec.mode}</p>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <div className={`relative flex items-center justify-center size-11 rounded-full shadow-inner ${rec.score > 0 ? 'bg-gradient-to-br from-teal-400 to-[#0dccf2]' : 'bg-gray-300 dark:bg-gray-700'}`}>
                <span className="text-white text-sm font-bold">{rec.score > 0 ? rec.score : '--'}</span>
              </div>
              <span className="material-symbols-rounded text-gray-300 dark:text-gray-600 group-hover:text-[#0dccf2] transition-colors">chevron_right</span>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
};
