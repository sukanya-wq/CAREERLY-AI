import React, { useState } from 'react';
import { useCareer } from '../context/CareerContext';
import { Sparkles, User, Database, Menu, MessageSquare } from 'lucide-react';

interface NavbarProps {
  onToggleSidebar: () => void;
  onOpenChat: () => void;
  onOpenOnboarding: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar, onOpenChat, onOpenOnboarding }) => {
  const { profile, isLocalMode } = useCareer();

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 px-4 lg:px-8 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button 
          onClick={onToggleSidebar}
          className="lg:hidden p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.reload()}>
          <div className="w-9 h-9 bg-gradient-to-tr from-teal-600 to-emerald-500 rounded-xl flex items-center justify-center text-white shadow-md shadow-teal-500/20 font-bold text-lg">
            C
          </div>
          <div>
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
              CAREERLY
            </span>
            <span className="hidden sm:inline-block ml-2 text-xs px-2 py-0.5 bg-teal-50 text-teal-700 font-semibold rounded-full border border-teal-200">
              AI Intelligence
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Local mode indicator */}
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded-full border border-slate-200" title="Data is safely persisted locally in browser storage">
          <Database className="w-3.5 h-3.5 text-teal-600" />
          <span>Local Storage Mode</span>
        </div>

        {/* AI Mentor Chat Button */}
        <button
          onClick={onOpenChat}
          className="flex items-center gap-2 px-3.5 py-2 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white text-sm font-semibold rounded-xl shadow-md shadow-teal-600/20 transition transform active:scale-95"
        >
          <Sparkles className="w-4 h-4 animate-pulse" />
          <span className="hidden sm:inline">AI Mentor</span>
        </button>

        {/* Profile Button */}
        <button
          onClick={onOpenOnboarding}
          className="flex items-center gap-2 pl-2 pr-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-xl border border-slate-200 transition text-slate-800 text-sm font-medium"
        >
          <div className="w-7 h-7 bg-slate-800 text-white rounded-lg flex items-center justify-center font-bold text-xs">
            {profile.name ? profile.name.charAt(0) : 'U'}
          </div>
          <span className="hidden md:inline max-w-[120px] truncate">{profile.name || 'Student'}</span>
        </button>
      </div>
    </header>
  );
};
