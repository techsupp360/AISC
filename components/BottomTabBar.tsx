import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export const BottomTabBar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const p = location.pathname;

  const isJourney = p.startsWith('/journey');
  const isPractice = p.startsWith('/practice');
  const isLibrary = p.startsWith('/library');
  const isMe = p.startsWith('/me');

  return (
    <>
      <style>{`:root { --tabbar-h: 96px; }`}</style>
      <nav 
        style={{ '--tabbar-h': '96px' } as React.CSSProperties}
        className="fixed bottom-0 left-0 w-full bg-white/95 dark:bg-[#101f22]/95 backdrop-blur-xl border-t border-slate-100 dark:border-slate-800 pb-safe pt-2 z-50 transition-colors duration-300"
      >
        <div className="flex justify-around items-end pb-4 pt-2 max-w-md mx-auto">
          <button 
            onClick={() => navigate('/journey/home')}
            className={`flex flex-col items-center gap-1.5 w-16 group transition-colors ${isJourney ? 'text-[#38BDF8] dark:text-[#0dccf2]' : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'}`}
          >
            <div className="relative">
              <span className={`material-symbols-rounded text-[26px] transition-transform group-active:scale-95 ${isJourney ? 'filled' : ''}`}>map</span>
              {isJourney && <div className="absolute inset-0 bg-primary/20 blur-lg rounded-full opacity-50"></div>}
            </div>
            <span className="text-[10px] font-semibold tracking-wide">Journey</span>
          </button>

          <button 
            onClick={() => navigate('/practice/scenario')}
            className={`flex flex-col items-center gap-1.5 w-16 group transition-colors ${isPractice ? 'text-[#38BDF8] dark:text-[#0dccf2]' : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'}`}
          >
             <div className="relative">
              <span className={`material-symbols-rounded text-[26px] transition-transform group-active:scale-95 ${isPractice ? 'filled' : ''}`}>mic</span>
              {isPractice && <div className="absolute inset-0 bg-primary/20 blur-lg rounded-full opacity-50"></div>}
             </div>
            <span className="text-[10px] font-medium tracking-wide">Practice</span>
          </button>

          <button 
            onClick={() => navigate('/library/home')}
            className={`flex flex-col items-center gap-1.5 w-16 group transition-colors ${isLibrary ? 'text-[#38BDF8] dark:text-[#0dccf2]' : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'}`}
          >
            <div className="relative">
              <span className={`material-symbols-rounded text-[26px] transition-transform group-active:scale-95 ${isLibrary ? 'filled' : ''}`}>grid_view</span>
            </div>
            <span className="text-[10px] font-medium tracking-wide">Library</span>
          </button>

          <button 
            onClick={() => navigate('/me/recordings')}
            className={`flex flex-col items-center gap-1.5 w-16 group transition-colors ${isMe ? 'text-[#38BDF8] dark:text-[#0dccf2]' : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'}`}
          >
            <div className="relative">
              <span className={`material-symbols-rounded text-[26px] transition-transform group-active:scale-95 ${isMe ? 'filled' : ''}`}>person</span>
            </div>
            <span className="text-[10px] font-medium tracking-wide">Me</span>
          </button>
        </div>
      </nav>
    </>
  );
};