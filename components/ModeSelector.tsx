'use client';

import React, { useState } from 'react';
import { SimulationMode } from '@/lib/types';
import { Box, Users, Dna } from 'lucide-react';

interface ModeSelectorProps {
  currentMode: SimulationMode;
  onModeChange: (mode: SimulationMode) => void;
}

const modes = [
  {
    id: 'sandbox' as SimulationMode,
    name: 'Sandbox Builder',
    description: 'Manually create structures and watch them interact with physics',
    icon: Box,
  },
  {
    id: 'creature-designer' as SimulationMode,
    name: 'Creature Designer',
    description: 'Design soft-body and rigid-body creatures with neural controls',
    icon: Users,
  },
  {
    id: 'evolution' as SimulationMode,
    name: 'Evolution Simulator',
    description: 'Run genetic algorithms to evolve creatures that learn to move',
    icon: Dna,
  },
];

export default function ModeSelector({
  currentMode,
  onModeChange,
}: ModeSelectorProps) {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-lg font-semibold mb-2">Simulation Modes</h2>
        <p className="text-sm text-muted-foreground">
          Choose how you want to interact with the physics engine
        </p>
      </div>

      <div className="space-y-3">
        {modes.map((mode) => {
          const Icon = mode.icon;
          const isActive = currentMode === mode.id;

          return (
            <button
              key={mode.id}
              onClick={() => onModeChange(mode.id)}
              className={`w-full p-4 rounded-lg border-2 transition-all text-left group ${
                isActive
                  ? 'border-primary bg-primary/10'
                  : 'border-border hover:border-muted-foreground'
              }`}
            >
              <div className="flex items-start gap-3">
                <Icon
                  size={24}
                  className={`mt-0.5 flex-shrink-0 ${
                    isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'
                  }`}
                />
                <div>
                  <h3
                    className={`font-semibold ${
                      isActive ? 'text-primary' : 'group-hover:text-foreground'
                    }`}
                  >
                    {mode.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {mode.description}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="border-t border-border pt-6">
        <h3 className="text-sm font-semibold mb-3">Quick Stats</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Physics Engine</span>
            <span className="text-accent font-mono">Rapier3D</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Rendering</span>
            <span className="text-accent font-mono">Three.js</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">FPS Target</span>
            <span className="text-accent font-mono">60</span>
          </div>
        </div>
      </div>
    </div>
  );
}
