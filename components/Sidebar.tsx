
import React from 'react';
import { OnboardingStage } from '../types';

interface SidebarProps {
  currentStage: OnboardingStage;
  setStage: (stage: OnboardingStage) => void;
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentStage, setStage, isOpen, onClose }) => {
  const stages: { id: OnboardingStage; label: string; icon: string; desc: string }[] = [
    { id: 'day1', label: 'Day 1', icon: 'fa-calendar-day', desc: 'Welcome aboard!' },
    { id: 'week1', label: 'Week 1', icon: 'fa-seedling', desc: 'Planting the seeds.' },
    { id: 'month1', label: 'Month 1+', icon: 'fa-rocket', desc: 'Ready for takeoff.' },
  ];

  return (
    <div className={`fixed inset-y-0 left-0 z-40 w-72 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0`}>
      <div className="flex flex-col h-full">
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <i className="fas fa-robot text-xl"></i>
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">Buddy</h1>
              <p className="text-xs text-slate-400">aXet.flows AI Buddy</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <p className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Journey Stage</p>
          {stages.map((stage) => (
            <button
              key={stage.id}
              onClick={() => {
                setStage(stage.id);
                if (window.innerWidth < 1024) onClose();
              }}
              className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all duration-200 group ${
                currentStage === stage.id 
                  ? 'bg-blue-600 shadow-lg shadow-blue-900/20' 
                  : 'hover:bg-slate-800'
              }`}
            >
              <i className={`fas ${stage.icon} text-lg ${currentStage === stage.id ? 'text-white' : 'text-slate-400 group-hover:text-white'}`}></i>
              <div className="text-left">
                <p className="font-semibold text-sm">{stage.label}</p>
                <p className={`text-[10px] ${currentStage === stage.id ? 'text-blue-100' : 'text-slate-500'}`}>{stage.desc}</p>
              </div>
            </button>
          ))}
        </nav>

        <div className="p-6 mt-auto border-t border-slate-800 bg-slate-950/50">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-slate-700 overflow-hidden">
               <img src="https://picsum.photos/100" alt="Avatar" />
            </div>
            <div>
              <p className="text-sm font-medium">New Joiner</p>
              <p className="text-[10px] text-slate-500">Data & AI Practice</p>
            </div>
          </div>
          <div className="space-y-3">
             <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 transition-all duration-500" style={{ width: currentStage === 'day1' ? '10%' : currentStage === 'week1' ? '40%' : '85%' }}></div>
             </div>
             <p className="text-[10px] text-center text-slate-500 font-medium italic">"Designing with aXet nodes..."</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
