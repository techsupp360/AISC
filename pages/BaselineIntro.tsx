import React from 'react';
import { useNavigate } from 'react-router-dom';

export const BaselineIntro: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white dark:bg-[#121212] flex flex-col relative overflow-hidden pb-24">
      <header className="px-6 py-4 flex justify-between items-center z-10">
        <button 
          onClick={() => navigate(-1)} 
          className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-slate-500 dark:text-slate-400"
        >
          <span className="material-symbols-rounded text-2xl">close</span>
        </button>
        <button className="p-2 -mr-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-slate-500 dark:text-slate-400 opacity-70">
          <span className="material-symbols-rounded text-xl">info</span>
        </button>
      </header>

      <div className="flex-1 overflow-y-auto px-6 pb-24">
        <div className="w-full aspect-[4/3] rounded-3xl mb-8 flex items-center justify-center shadow-lg relative group overflow-hidden bg-gradient-to-br from-[#29B6F6] to-[#4DD0E1]">
          <div className="w-24 h-24 rounded-full border-2 border-white/30 flex items-center justify-center bg-white/10 backdrop-blur-sm shadow-inner z-10">
            <span className="material-symbols-rounded text-white text-4xl drop-shadow-md">graphic_eq</span>
          </div>
          <div className="absolute -bottom-12 -left-1/4 -right-1/4 h-36 bg-white/10 blur-xl rounded-full"></div>
        </div>

        <div className="inline-flex items-center bg-slate-50 dark:bg-slate-800 px-3 py-1.5 rounded-full mb-4 border border-blue-100 dark:border-gray-700">
          <span className="material-symbols-rounded text-[#29B6F6] text-sm mr-1.5">schedule</span>
          <span className="text-xs font-bold text-[#29B6F6] tracking-wide uppercase">3-4 Minutes</span>
        </div>

        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4 leading-tight tracking-tight">
          Let's find your <br/>
          <span className="text-[#29B6F6]">voice.</span>
        </h1>

        <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed mb-10">
          This quick baseline assessment helps us understand your natural speaking rhythm and provides the foundation for your personalized coaching journey.
        </p>

        <div className="space-y-6">
          <div className="flex items-start">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center mr-4">
              <span className="material-symbols-rounded text-[#29B6F6] text-xl">mic</span>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-1">Natural Analysis</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                Speak naturally; we'll analyze tone and clarity to build your profile.
              </p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center mr-4">
              <span className="material-symbols-rounded text-emerald-500 text-xl">auto_awesome</span>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-1">AI Personalization</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                Unlock insights tailored specifically to you and your unique goals.
              </p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center mr-4">
              <span className="material-symbols-rounded text-indigo-500 text-xl">record_voice_over</span>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-1">Voice Clarity</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                Get immediate feedback on your pronunciation and speaking pace.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-[88px] left-0 w-full px-6 pb-6 pt-12 bg-gradient-to-t from-white via-white to-transparent dark:from-[#121212] dark:via-[#121212] z-20 pointer-events-none flex justify-center">
        <button 
          onClick={() => navigate('/journey/baseline/result')}
          className="pointer-events-auto w-full max-w-md bg-[#29B6F6] hover:bg-[#0288D1] text-white font-semibold text-lg py-4 rounded-2xl shadow-lg shadow-blue-400/30 flex items-center justify-center transition-all transform active:scale-[0.98]"
        >
          Start Assessment
          <span className="material-symbols-rounded ml-2">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};
