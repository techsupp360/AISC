import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export const RecordingScreen: React.FC = () => {
  const navigate = useNavigate();
  const { saveRecording } = useApp();
  
  const [isRecording, setIsRecording] = useState(true);
  const [seconds, setSeconds] = useState(0);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    let interval: any = null;
    if (isRecording) {
      interval = setInterval(() => {
        setSeconds(s => s + 1);
      }, 1000);
      
      // Simulate tooltip showing up occasionally
      if (seconds === 3) setShowTooltip(true);
      if (seconds === 8) setShowTooltip(false);

    } else if (!isRecording && interval) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isRecording, seconds]);

  const toggleRecording = () => setIsRecording(!isRecording);

  const stopRecording = () => {
    setIsRecording(false);
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    saveRecording(`${mins}m ${secs}s`);
    navigate('/practice/report');
  };

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
    const secs = (totalSeconds % 60).toString().padStart(2, '0');
    return { mins, secs };
  };

  const { mins, secs } = formatTime(seconds);

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#121212] text-gray-800 dark:text-gray-100 flex flex-col relative overflow-hidden pb-28">
      {/* Background blobs */}
      <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-blue-100/40 dark:bg-blue-900/10 rounded-full blur-[100px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-100/40 dark:bg-purple-900/10 rounded-full blur-[100px] pointer-events-none z-0"></div>

      <header className="relative z-10 flex items-center justify-between px-6 pt-12 pb-4 shrink-0">
        <button 
          onClick={() => navigate('/practice/persona')}
          className="w-12 h-12 rounded-full bg-white dark:bg-[#1E1E1E] shadow-sm hover:shadow-md active:scale-95 transition-all flex items-center justify-center text-gray-600 dark:text-gray-300"
        >
          <span className="material-symbols-rounded text-2xl">close</span>
        </button>
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-2 mb-1">
            <div className={`w-2 h-2 rounded-full bg-[#2AB7F3] ${isRecording ? 'animate-pulse' : ''}`}></div>
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#2AB7F3] uppercase">Recording</span>
          </div>
          <h1 className="text-sm font-semibold text-gray-900 dark:text-white tracking-wide">Public Speaking Flow</h1>
        </div>
        <button className="w-12 h-12 rounded-full bg-white dark:bg-[#1E1E1E] shadow-sm hover:shadow-md active:scale-95 transition-all flex items-center justify-center text-gray-600 dark:text-gray-300">
          <span className="material-symbols-rounded text-xl">settings</span>
        </button>
      </header>

      <main className="relative z-10 flex-1 flex flex-col w-full px-6 overflow-y-auto">
        <div className="flex-1 flex flex-col items-center justify-center min-h-[360px]">
          
          <div className={`mb-8 text-center transition-opacity duration-500 ${showTooltip ? 'opacity-100' : 'opacity-0'}`}>
            <p className="text-gray-400 dark:text-gray-500 text-sm font-medium tracking-wide">
              Focus on your breathing
            </p>
          </div>

          <div className="flex flex-col items-center mb-8">
            <div className="flex items-baseline justify-center font-bold text-[#2AB7F3] tabular-nums leading-none">
              <span className="text-[6rem] sm:text-[7rem] tracking-tighter">{mins}</span>
              <div className={`flex flex-col justify-center gap-3 mx-2 h-[5rem] transition-opacity ${isRecording ? 'opacity-100' : 'opacity-50'}`}>
                <div className="w-2 h-2 rounded-full bg-blue-200 dark:bg-blue-800"></div>
                <div className="w-2 h-2 rounded-full bg-blue-200 dark:bg-blue-800"></div>
              </div>
              <span className="text-[6rem] sm:text-[7rem] tracking-tighter">{secs}</span>
            </div>
            <div className="flex w-full justify-between px-6 mt-2">
              <span className="text-[10px] font-bold text-blue-300 dark:text-blue-700 tracking-[0.25em] uppercase pl-4">Minutes</span>
              <span className="text-[10px] font-bold text-blue-300 dark:text-blue-700 tracking-[0.25em] uppercase pr-4">Seconds</span>
            </div>
          </div>

          <div aria-label="Audio waveform visualization" className="h-24 flex items-center justify-center gap-[6px] w-full mb-6">
            {[300, 200, 100, 500, 0, 100, 300, 200, 400, 100, 500, 200].map((delay, i) => (
               <div 
                 key={i}
                 className={`w-1.5 bg-[#2AB7F3] rounded-full transition-all duration-300 ${isRecording ? 'animate-wave' : 'h-1.5 opacity-30'}`}
                 style={{ animationDelay: `${delay}ms`, height: isRecording ? undefined : '6px' }}
               ></div>
            ))}
          </div>

          <div className="w-full bg-white dark:bg-[#1E1E1E] rounded-3xl p-6 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] border border-white/50 dark:border-white/5 mx-4 transition-colors">
            <p className="text-center text-lg italic text-gray-700 dark:text-gray-300 leading-relaxed">
              "Speak with the clarity of your intentions, not the weight of your fears."
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-8 py-8 shrink-0 w-full mb-20">
          <button 
             onClick={stopRecording}
             className="w-16 h-16 rounded-full bg-white dark:bg-[#1E1E1E] shadow-sm hover:shadow-lg active:scale-95 transition-all flex items-center justify-center group border border-gray-50 dark:border-gray-800"
          >
            <span className="material-symbols-rounded text-2xl text-red-400 group-hover:text-red-500 transition-colors">stop</span>
          </button>
          
          <button 
            onClick={toggleRecording}
            className="relative w-20 h-20 rounded-full bg-gradient-to-b from-[#4FC3F7] to-[#2AB7F3] shadow-[0_0_20px_rgba(42,183,243,0.3)] hover:shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center group"
          >
            <div className="absolute inset-[3px] rounded-full border border-white/20"></div>
            <span className="material-symbols-rounded text-4xl text-white">
              {isRecording ? 'pause' : 'play_arrow'}
            </span>
          </button>
          
          <button className="w-16 h-16 rounded-full bg-white dark:bg-[#1E1E1E] shadow-sm hover:shadow-lg active:scale-95 transition-all flex items-center justify-center group border border-gray-50 dark:border-gray-800">
            <span className="material-symbols-rounded text-2xl text-gray-400 group-hover:text-[#2AB7F3] transition-colors">insert_chart_outlined</span>
          </button>
        </div>
      </main>
      
      <style>{`
        @keyframes wave {
          0%, 100% { height: 10px; opacity: 0.5; }
          50% { height: 60px; opacity: 1; }
        }
        .animate-wave {
          animation: wave 1s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};
