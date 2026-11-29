import React, { useState, useEffect } from 'react';
import { Sparkles, Flame, Bot, Smile, ArrowRight } from 'lucide-react';

interface PageLoaderProps {
  onComplete: () => void;
}

export const PageLoader: React.FC<PageLoaderProps> = ({ onComplete }) => {
  const [count, setCount] = useState(3);
  const [showGreeting, setShowGreeting] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    if (count > 0) {
      const timer = setTimeout(() => setCount(count - 1), 500);
      return () => clearTimeout(timer);
    } else if (!showGreeting) {
      setShowGreeting(true);
      
      // Speak natural phonetic welcome greeting
      if ('speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance("Hi! Welcome to Career-lee AI!");
          utterance.rate = 1.0;
          utterance.pitch = 1.2;
          window.speechSynthesis.speak(utterance);
        } catch (e) {
          console.error(e);
        }
      }

      const timer = setTimeout(() => {
        setFadeOut(true);
        const fadeTimer = setTimeout(() => onComplete(), 400);
        return () => clearTimeout(fadeTimer);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [count, showGreeting, onComplete]);

  const handleDismiss = () => {
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch(e){}
    }
    setFadeOut(true);
    setTimeout(() => onComplete(), 300);
  };

  return (
    <div 
      onClick={handleDismiss}
      className={`fixed inset-0 z-50 bg-slate-950 text-white flex flex-col items-center justify-center cursor-pointer transition-opacity duration-300 ${fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />
      
      {/* Glowing Ambient Orbs */}
      <div className="absolute w-[600px] h-[600px] bg-teal-500/20 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 text-center space-y-6 max-w-md px-4 pointer-events-none">
        
        {!showGreeting ? (
          <>
            <div className="relative inline-block animate-bounce">
              <div className="absolute -inset-2 bg-gradient-to-r from-teal-500 via-cyan-400 to-indigo-500 rounded-3xl blur-xl opacity-80" />
              <div className="relative w-24 h-24 bg-gradient-to-br from-slate-900 to-teal-950 border-2 border-teal-400 rounded-3xl flex items-center justify-center text-teal-300 text-4xl shadow-2xl">
                🧠
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-6xl font-black bg-gradient-to-r from-teal-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                {count}
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight text-white">
                Initializing CAREERLY OS...
              </h2>
            </div>
          </>
        ) : (
          /* Human-like Cute Assistant Avatar with Waving Hand Animation */
          <div className="space-y-6 animate-fadeIn">
            <div className="relative inline-block">
              <div className="absolute -inset-4 bg-gradient-to-r from-teal-400 via-pink-400 to-indigo-500 rounded-full blur-2xl opacity-90" />
              <div className="relative w-32 h-32 bg-gradient-to-tr from-teal-900 via-slate-900 to-indigo-950 border-2 border-teal-400 rounded-full flex flex-col items-center justify-center shadow-2xl overflow-hidden">
                <div className="text-5xl animate-bounce">👩🏻‍💻</div>
                <div className="absolute bottom-2 text-2xl animate-[wave_1s_ease-in-out_infinite]" style={{ transformOrigin: '70% 70%' }}>
                  👋
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border-2 border-teal-400/80 p-6 rounded-3xl shadow-2xl relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-slate-900 border-t-2 border-l-2 border-teal-400/80 rotate-45" />
              <h3 className="text-xl font-black text-teal-300 tracking-wide">
                Hi! Welcome to CAREERLY AI! 👋
              </h3>
              <p className="text-xs text-slate-300 mt-1 font-medium">
                Click anywhere to enter studio.
              </p>
            </div>
          </div>
        )}

        <div className="w-48 bg-slate-950 h-1.5 rounded-full mx-auto overflow-hidden border border-slate-800">
          <div className="bg-gradient-to-r from-teal-500 to-cyan-400 h-full transition-all duration-500" style={{ width: showGreeting ? '100%' : `${(4 - count) * 33.3}%` }} />
        </div>
      </div>
      
      <div className="absolute bottom-6 text-xs text-slate-500 font-medium">
        Click anywhere to skip
      </div>
    </div>
  );
};
