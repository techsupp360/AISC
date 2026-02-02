import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export const ScenarioSelect: React.FC = () => {
  const navigate = useNavigate();
  const { setScenario, selectedScenario } = useApp();

  const handleSelect = (val: string) => {
    setScenario(val);
  };

  const handleContinue = () => {
    if (selectedScenario) {
      navigate('/practice/persona');
    }
  };

  return (
    <div 
      style={{ paddingBottom: 'var(--tabbar-h)' }}
      className="relative min-h-screen bg-[#F5F8F8] dark:bg-[#101f22] text-slate-900 dark:text-white flex flex-col"
    >
      <header className="flex items-center justify-between px-6 pt-14 pb-2 bg-transparent z-10">
        <button onClick={() => navigate('/journey/baseline/result')} className="group flex items-center justify-center w-10 h-10 -ml-2 rounded-full text-slate-800 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
          <span className="material-symbols-rounded group-hover:-translate-x-0.5 transition-transform text-[22px]">arrow_back_ios_new</span>
        </button>
      </header>
      
      <div className="px-6 pb-6">
        <h1 className="text-[32px] font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.1]">Choose a<br/>scenario</h1>
      </div>

      <main className="flex-1 overflow-y-auto px-6 py-2 space-y-5">
        <div 
          onClick={() => handleSelect('interview')}
          className={`group relative flex items-center p-5 min-h-[100px] rounded-3xl bg-white dark:bg-slate-800 border-[1.5px] cursor-pointer transition-all duration-300 shadow-sm active:scale-[0.99] ${selectedScenario === 'interview' ? 'border-[#0dccf2] bg-[#0dccf2]/5 dark:bg-[#0dccf2]/10' : 'border-transparent hover:border-[#0dccf2]/20'}`}
        >
          <div className="relative flex items-center gap-5 z-10 w-full">
            <div className="flex items-center justify-center shrink-0 w-16 h-16 rounded-2xl bg-sky-50 dark:bg-slate-700/50 text-sky-500 dark:text-sky-400">
              <span className="material-symbols-rounded text-[32px]">forum</span>
            </div>
            <div className="flex flex-col flex-1 pr-2">
              <span className="text-xl font-bold text-slate-900 dark:text-white leading-tight mb-1">Interview</span>
              <span className="text-[15px] font-medium text-slate-500 dark:text-slate-400 leading-snug">Refine your professional narrative</span>
            </div>
            {selectedScenario === 'interview' && (
              <div className="shrink-0 text-[#0dccf2]">
                <span className="material-symbols-rounded filled text-2xl">check_circle</span>
              </div>
            )}
          </div>
        </div>

        <div 
          onClick={() => handleSelect('presentation')}
          className={`group relative flex items-center p-5 min-h-[100px] rounded-3xl bg-white dark:bg-slate-800 border-[1.5px] cursor-pointer transition-all duration-300 shadow-sm active:scale-[0.99] ${selectedScenario === 'presentation' ? 'border-[#0dccf2] bg-[#0dccf2]/5 dark:bg-[#0dccf2]/10' : 'border-transparent hover:border-[#0dccf2]/20'}`}
        >
          <div className="relative flex items-center gap-5 z-10 w-full">
            <div className="flex items-center justify-center shrink-0 w-16 h-16 rounded-2xl bg-purple-50 dark:bg-slate-700/50 text-purple-500 dark:text-purple-400">
              <span className="material-symbols-rounded text-[32px]">co_present</span>
            </div>
            <div className="flex flex-col flex-1 pr-2">
              <span className="text-xl font-bold text-slate-900 dark:text-white leading-tight mb-1">Presentation</span>
              <span className="text-[15px] font-medium text-slate-500 dark:text-slate-400 leading-snug">Command the room with clarity</span>
            </div>
             {selectedScenario === 'presentation' && (
              <div className="shrink-0 text-[#0dccf2]">
                <span className="material-symbols-rounded filled text-2xl">check_circle</span>
              </div>
            )}
          </div>
        </div>

        <div 
          onClick={() => handleSelect('pitch')}
          className={`group relative flex items-center p-5 min-h-[100px] rounded-3xl bg-white dark:bg-slate-800 border-[1.5px] cursor-pointer transition-all duration-300 shadow-sm active:scale-[0.99] ${selectedScenario === 'pitch' ? 'border-[#0dccf2] bg-[#0dccf2]/5 dark:bg-[#0dccf2]/10' : 'border-transparent hover:border-[#0dccf2]/20'}`}
        >
          <div className="relative flex items-center gap-5 z-10 w-full">
            <div className="flex items-center justify-center shrink-0 w-16 h-16 rounded-2xl bg-amber-50 dark:bg-slate-700/50 text-amber-500 dark:text-amber-400">
              <span className="material-symbols-rounded text-[32px]">tips_and_updates</span>
            </div>
            <div className="flex flex-col flex-1 pr-2">
              <span className="text-xl font-bold text-slate-900 dark:text-white leading-tight mb-1">Pitch</span>
              <span className="text-[15px] font-medium text-slate-500 dark:text-slate-400 leading-snug">Deliver impact with persuasion</span>
            </div>
             {selectedScenario === 'pitch' && (
              <div className="shrink-0 text-[#0dccf2]">
                <span className="material-symbols-rounded filled text-2xl">check_circle</span>
              </div>
            )}
          </div>
        </div>

        <div className="relative flex items-center p-5 min-h-[100px] rounded-3xl bg-white/60 dark:bg-slate-800/40 border-[1.5px] border-dashed border-gray-200 dark:border-slate-700 shadow-none opacity-80 cursor-not-allowed">
          <div className="absolute top-4 right-4 z-20">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] uppercase tracking-wide font-bold bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-500">
              Coming Soon
            </span>
          </div>
          <div className="flex items-center gap-5 w-full opacity-50 grayscale">
            <div className="flex items-center justify-center shrink-0 w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-700 text-slate-500">
              <span className="material-symbols-rounded text-[32px]">gavel</span>
            </div>
            <div className="flex flex-col flex-1 pr-16">
              <span className="text-xl font-bold text-slate-900 dark:text-white leading-tight mb-1">Debate</span>
              <span className="text-[15px] font-medium text-slate-500 dark:text-slate-400 leading-snug">Master the art of argumentation</span>
            </div>
          </div>
        </div>
      </main>

      <div 
        style={{ bottom: 'var(--tabbar-h)' }}
        className="absolute left-0 right-0 px-6 z-20 pointer-events-none"
      >
        <div className="pointer-events-auto">
          <button 
            disabled={!selectedScenario}
            onClick={handleContinue}
            className={`w-full h-[56px] rounded-full bg-gradient-to-r from-teal-400 to-[#0dccf2] text-white font-bold text-[17px] shadow-lg shadow-[#0dccf2]/30 flex items-center justify-center gap-2 transition-all ${!selectedScenario ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-[#0dccf2]/50 active:scale-[0.98]'}`}
          >
            Continue
            <span className="material-symbols-rounded text-[20px] font-bold">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};