"use client";

import { useState } from 'react';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import DynamicProcessCanvas from '@/components/DynamicProcessCanvas';
import ProgrammingPanel from '@/components/ProgrammingPanel';
import DiagnosticsPanel from '@/components/DiagnosticsPanel';
import AIAssistant from '@/components/AIAssistant';
import AssetGraph from '@/components/AssetGraph';

type ViewMode = 'canvas' | 'programming' | 'diagnostics' | 'asset-graph';

export default function Home() {
  const [activeView, setActiveView] = useState<ViewMode>('canvas');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen bg-axiom-dark overflow-hidden">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        activeView={activeView}
        onViewChange={setActiveView}
      />

      <div className="flex-1 flex flex-col">
        <Header />

        <main className="flex-1 relative overflow-hidden">
          {activeView === 'canvas' && <DynamicProcessCanvas />}
          {activeView === 'programming' && <ProgrammingPanel />}
          {activeView === 'diagnostics' && <DiagnosticsPanel />}
          {activeView === 'asset-graph' && <AssetGraph />}
        </main>
      </div>

      <AIAssistant />
    </div>
  );
}
