import React from 'react';
import { View } from '../types';
import { DnaIcon, StethoscopeIcon } from '../constants';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

const NavItem: React.FC<{
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon: Icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center w-full px-4 py-3 text-left transition-all duration-300 rounded-lg transform hover:scale-105 ${
      isActive
        ? 'bg-[rgba(0,246,255,0.1)] text-white shadow-lg border border-[var(--glow-cyan)]'
        : 'text-text-secondary hover:bg-[rgba(255,255,255,0.05)]'
    }`}
  >
    <Icon className={`w-6 h-6 mr-4 transition-all duration-300 ${isActive ? 'text-glow-cyan drop-shadow-[0_0_5px_var(--glow-cyan)]' : ''}`} />
    <span className={`font-medium ${isActive ? 'text-glow-cyan' : ''}`}>{label}</span>
  </button>
);

export const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView }) => {
  return (
    <aside className="w-64 glass-panel m-4 rounded-2xl flex flex-col p-4 futuristic-frame">
      <div className="flex items-center mb-10 px-2">
        <h1 className="text-2xl font-bold font-orbitron text-glow-cyan">
          AI Health-Hub
        </h1>
      </div>
      <nav className="space-y-3">
        <NavItem
          icon={StethoscopeIcon}
          label="AI Consultation"
          isActive={currentView === View.CONSULTATION}
          onClick={() => setCurrentView(View.CONSULTATION)}
        />
        <NavItem
          icon={DnaIcon}
          label="Research Hub"
          isActive={currentView === View.RESEARCH_HUB}
          onClick={() => setCurrentView(View.RESEARCH_HUB)}
        />
      </nav>
      <div className="mt-auto p-3 rounded-lg bg-[rgba(0,0,0,0.2)] text-xs text-text-secondary border border-[var(--glass-border)]">
          <p className="font-bold text-sky-300">Disclaimer:</p>
          <p>This is a demonstration app and not a real medical service. AI-generated content may be inaccurate. Always consult a qualified healthcare professional for medical advice.</p>
      </div>
    </aside>
  );
};