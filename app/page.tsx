'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import SandboxMode from '@/components/modes/SandboxMode';
import CreatureDesignerMode from '@/components/modes/CreatureDesignerMode';
import EvolutionMode from '@/components/modes/EvolutionMode';
import Header from '@/components/Header';
import ModeSelector from '@/components/ModeSelector';

export default function Home() {
  const mode = useAppStore((state) => state.mode);
  const setMode = useAppStore((state) => state.setMode);
  const sidebarOpen = useAppStore((state) => state.sidebarOpen);

  const renderMode = () => {
    switch (mode) {
      case 'sandbox':
        return <SandboxMode />;
      case 'creature-designer':
        return <CreatureDesignerMode />;
      case 'evolution':
        return <EvolutionMode />;
      default:
        return <SandboxMode />;
    }
  };

  return (
    <div className="w-full h-screen flex flex-col bg-background text-foreground">
      {/* Header */}
      <Header />

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Mode selector sidebar */}
        {sidebarOpen && (
          <div className="w-64 bg-sidebar border-r border-sidebar-border overflow-y-auto">
            <ModeSelector currentMode={mode} onModeChange={setMode} />
          </div>
        )}

        {/* Main canvas/content area */}
        <div className="flex-1 bg-background">
          {renderMode()}
        </div>
      </div>
    </div>
  );
}
