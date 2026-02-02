import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export const PersonaSelect: React.FC = () => {
  const navigate = useNavigate();
  const { setPersona, selectedPersona } = useApp();

  const handleSelect = (val: string) => {
    setPersona(val);
  };

  const handleStart = () => {
    if (selectedPersona) {
      navigate('/practice/recording');
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F8F8] dark:bg-[#101f22] text-[#111718] dark:text-white flex flex-col pb-28">
      <header className="px-6 pt-12 pb-4 flex flex-col gap-2 shrink-0 z-10">
        <div onClick={() => navigate(-1)} className="mb-2 cursor-pointer w-fit text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200">
            <span className="material-symbols-rounded text-2xl">arrow_back</span>
        </div>
        <h1 className="text-[#111718] dark:text-white tracking-tight text-[32px] font-bold leading-tight">Choose your Persona</h1>
        <p className="text-[#60838a] dark:text-[#8baab0] text-base font-normal leading-normal">Select a coaching style for today's session.</p>
      </header>

      <main className="flex-1 overflow-y-auto px-6 space-y-5 pt-2">
        <div 
          onClick={() => handleSelect('professional')}
          className={`group relative cursor-pointer ${selectedPersona === 'professional' ? 'z-10' : ''}`}
        >
          {selectedPersona === 'professional' && (
            <div className="absolute -top-3 -right-2 z-20 rounded-full bg-white dark:bg-[#101f22] p-1 shadow-sm">
              <span className="material-symbols-rounded text-[#0dccf2] text-2xl filled">check_circle</span>
            </div>
          )}
          <div className={`relative flex items-stretch justify-between gap-4 rounded-xl bg-white dark:bg-[#1a2c30] p-4 transition-all duration-300 ${selectedPersona === 'professional' ? 'shadow-lg ring-2 ring-[#0dccf2]' : 'shadow-sm hover:shadow-md'}`}>
            <div className="flex flex-col justify-center gap-1 flex-[3_3_0px]">
              <p className="text-[#111718] dark:text-white text-lg font-bold leading-tight">Professional Leader</p>
              <p className="text-[#60838a] dark:text-[#94b1b8] text-sm font-normal leading-relaxed">Clear and structured guidance</p>
            </div>
            <div className="w-20 h-20 bg-center bg-no-repeat bg-cover rounded-lg flex-none shadow-inner bg-gradient-to-br from-teal-700 to-teal-900"></div>
          </div>
        </div>

        <div 
          onClick={() => handleSelect('storyteller')}
          className={`group relative cursor-pointer ${selectedPersona === 'storyteller' ? 'z-10' : ''}`}
        >
          {selectedPersona === 'storyteller' && (
            <div className="absolute -top-3 -right-2 z-20 rounded-full bg-white dark:bg-[#101f22] p-1 shadow-sm">
              <span className="material-symbols-rounded text-[#0dccf2] text-2xl filled">check_circle</span>
            </div>
          )}
          <div className={`relative flex items-stretch justify-between gap-4 rounded-xl bg-white dark:bg-[#1a2c30] p-4 transition-all duration-300 ${selectedPersona === 'storyteller' ? 'shadow-lg ring-2 ring-[#0dccf2]' : 'shadow-sm hover:shadow-md'}`}>
            <div className="flex flex-col justify-center gap-1 flex-[3_3_0px]">
              <p className="text-[#111718] dark:text-white text-lg font-bold leading-tight">Storyteller</p>
              <p className="text-[#60838a] dark:text-[#94b1b8] text-sm font-normal leading-relaxed">Warm and engaging narrative focus</p>
            </div>
            <div className="w-20 h-20 bg-center bg-no-repeat bg-cover rounded-lg flex-none opacity-90 bg-gradient-to-br from-blue-300 to-pink-300"></div>
          </div>
        </div>

        <div 
          onClick={() => handleSelect('debater')}
          className={`group relative cursor-pointer ${selectedPersona === 'debater' ? 'z-10' : ''}`}
        >
          {selectedPersona === 'debater' && (
            <div className="absolute -top-3 -right-2 z-20 rounded-full bg-white dark:bg-[#101f22] p-1 shadow-sm">
              <span className="material-symbols-rounded text-[#0dccf2] text-2xl filled">check_circle</span>
            </div>
          )}
          <div className={`relative flex items-stretch justify-between gap-4 rounded-xl bg-white dark:bg-[#1a2c30] p-4 transition-all duration-300 ${selectedPersona === 'debater' ? 'shadow-lg ring-2 ring-[#0dccf2]' : 'shadow-sm hover:shadow-md'}`}>
            <div className="flex flex-col justify-center gap-1 flex-[3_3_0px]">
              <p className="text-[#111718] dark:text-white text-lg font-bold leading-tight">Debater</p>
              <p className="text-[#60838a] dark:text-[#94b1b8] text-sm font-normal leading-relaxed">Precise and persuasive logic</p>
            </div>
            <div className="w-20 h-20 bg-center bg-no-repeat bg-cover rounded-lg flex-none opacity-90 bg-gradient-to-br from-cyan-700 to-blue-900"></div>
          </div>
        </div>
      </main>

      <div className="fixed bottom-[96px] left-0 right-0 z-30 max-w-md mx-auto">
        <div className="px-6 pt-4 pb-2">
          <button 
            disabled={!selectedPersona}
            onClick={handleStart}
            className={`w-full relative overflow-hidden rounded-full bg-gradient-to-r from-[#0dccf2] to-[#4de1ff] py-4 px-6 text-white shadow-[0_0_15px_rgba(13,204,242,0.3)] transition-all ${!selectedPersona ? 'opacity-50 cursor-not-allowed' : 'active:scale-[0.98]'}`}
          >
            <div className="flex items-center justify-center gap-2">
              <span className="material-symbols-rounded text-[24px]">mic</span>
              <span className="text-lg font-bold tracking-wide">Start Recording</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
