import React from 'react';
import { useCareer } from '../context/CareerContext';
import { ActiveTab } from '../types';
import { 
  LayoutDashboard, 
  Compass, 
  ClipboardCheck, 
  BarChart3, 
  Map, 
  FolderKanban, 
  Mic2, 
  TrendingUp, 
  UserCog, 
  Home,
  LogOut,
  Sparkles,
  Briefcase,
  Users,
  Network,
  FileText
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenOnboarding: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, onOpenOnboarding }) => {
  const { activeTab, setActiveTab, resetProgress, profile } = useCareer();

  const navItems = [
    { id: 'landing', label: 'Overview', icon: Home },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'graph', label: 'Career Network Graph', icon: Network },
    { id: 'explorer', label: 'Career Explorer', icon: Compass },
    { id: 'assessment', label: 'Skill Assessment', icon: ClipboardCheck },
    { id: 'gaps', label: 'Skill Gap Analysis', icon: BarChart3 },
    { id: 'roadmap', label: 'AI Roadmap', icon: Map },
    { id: 'projects', label: 'Project Hub', icon: FolderKanban },
    { id: 'resume', label: 'Resume Builder & ATS', icon: FileText },
    { id: 'jobs', label: 'Job & Internship Match', icon: Briefcase },
    { id: 'pods', label: 'Peer Study Pods', icon: Users },
    { id: 'analytics-graphs', label: 'Predictive Analytics', icon: TrendingUp },
    { id: 'interview', label: 'Interview Lab', icon: Mic2 },
    { id: 'progress', label: 'Progress & Analytics', icon: BarChart3 },
  ];

  const handleTabClick = (id: string) => {
    setActiveTab(id);
    onClose();
  };

  return (
    <>
      {/* Backdrop for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-72 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Sidebar Header */}
        <div className="p-6 border-b border-slate-800/80 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-white text-lg tracking-wide flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-teal-400" />
              <span>CAREERLY</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">AI Career Intelligence Engine</p>
          </div>
        </div>

        {/* Target Role Card in Sidebar */}
        <div className="mx-4 mt-4 p-3.5 bg-slate-800/60 rounded-xl border border-slate-700/60">
          <div className="text-xs text-slate-400 font-medium">Target Career</div>
          <div className="text-sm font-bold text-white mt-0.5 truncate">{profile.preferredCareer}</div>
          <button 
            onClick={onOpenOnboarding}
            className="mt-2 text-xs text-teal-400 hover:text-teal-300 font-medium flex items-center gap-1 transition"
          >
            <UserCog className="w-3.5 h-3.5" />
            <span>Edit Profile & Target</span>
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                className={`
                  w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition
                  ${isActive 
                    ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/30' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
                `}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-800/80">
          <button
            onClick={() => {
              if (window.confirm('Are you sure you want to reset all progress and start fresh?')) {
                resetProgress();
              }
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800/80 hover:bg-rose-950/40 hover:text-rose-400 text-slate-400 text-xs font-semibold rounded-xl border border-slate-700/60 transition"
          >
            <LogOut className="w-4 h-4" />
            <span>Reset All Progress</span>
          </button>
        </div>
      </aside>
    </>
  );
};
