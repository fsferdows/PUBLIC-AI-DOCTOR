import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { ConsultationView } from './components/ConsultationView';
import { ResearchHubView } from './components/ResearchHubView';
import { View } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.CONSULTATION);

  const renderView = () => {
    switch (currentView) {
      case View.CONSULTATION:
        return <ConsultationView />;
      case View.RESEARCH_HUB:
        return <ResearchHubView />;
      default:
        return <ConsultationView />;
    }
  };

  return (
    <div className="flex h-screen w-full text-text-primary">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      <main className="flex-1 flex flex-col overflow-y-auto">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
