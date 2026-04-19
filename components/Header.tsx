'use client';

import React from 'react';
import { useAppStore } from '@/lib/store';
import { Menu, Play, Pause, Settings } from 'lucide-react';

export default function Header() {
  const paused = useAppStore((state) => state.paused);
  const setPaused = useAppStore((state) => state.setPaused);
  const sidebarOpen = useAppStore((state) => state.sidebarOpen);
  const setSidebarOpen = useAppStore((state) => state.setSidebarOpen);
  const showDebug = useAppStore((state) => state.showDebug);
  const setShowDebug = useAppStore((state) => state.setShowDebug);

  return (
    <header className="bg-card border-b border-border px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 hover:bg-muted rounded-lg transition-colors"
          title="Toggle sidebar"
        >
          <Menu size={20} />
        </button>

        <div>
          <h1 className="text-2xl font-bold text-primary">Physics Sandbox</h1>
          <p className="text-sm text-muted-foreground">
            Nihara Dayarathne &bull; shniharard@gmail.com
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => setPaused(!paused)}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2"
          title={paused ? 'Resume' : 'Pause'}
        >
          {paused ? <Play size={18} /> : <Pause size={18} />}
          {paused ? 'Resume' : 'Pause'}
        </button>

        <button
          onClick={() => setShowDebug(!showDebug)}
          className={`p-2 rounded-lg transition-colors ${
            showDebug ? 'bg-accent text-accent-foreground' : 'hover:bg-muted'
          }`}
          title="Debug mode"
        >
          <Settings size={20} />
        </button>
      </div>
    </header>
  );
}
