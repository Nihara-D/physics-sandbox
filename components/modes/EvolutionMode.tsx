'use client';

import React, { useEffect, useState } from 'react';
import { useAppStore } from '@/lib/store';
import { createRandomCreature } from '@/lib/genetics';
import { Play, Pause, RotateCcw, TrendingUp } from 'lucide-react';

export default function EvolutionMode() {
  const evolutionState = useAppStore((state) => state.evolutionState);
  const updateEvolutionGeneration = useAppStore((state) => state.updateEvolutionGeneration);
  const setEvolutionRunning = useAppStore((state) => state.setEvolutionRunning);
  const [populationSize, setPopulationSize] = useState(20);

  useEffect(() => {
    if (evolutionState.creatures.length === 0) {
      const population = Array.from({ length: populationSize }, (_, i) =>
        createRandomCreature(i % 2 === 0 ? 'soft-body' : 'rigid-body', `Creature_${i}`)
      );
      updateEvolutionGeneration(population, 0, 0);
    }
  }, []);

  const handleStart = () => {
    if (evolutionState.creatures.length === 0) {
      const population = Array.from({ length: populationSize }, (_, i) =>
        createRandomCreature(i % 2 === 0 ? 'soft-body' : 'rigid-body', `Creature_${i}`)
      );
      updateEvolutionGeneration(population, 0, 0);
    }
    setEvolutionRunning(true);
  };

  const handlePause = () => {
    setEvolutionRunning(false);
  };

  const handleReset = () => {
    const population = Array.from({ length: populationSize }, (_, i) =>
      createRandomCreature(i % 2 === 0 ? 'soft-body' : 'rigid-body', `Creature_${i}`)
    );
    updateEvolutionGeneration(population, 0, 0);
    setEvolutionRunning(false);
  };

  const bestFitness = evolutionState.bestFitness;
  const avgFitness = evolutionState.averageFitness;
  const generation = evolutionState.generation;

  return (
    <div className="w-full h-full flex">
      {/* Evolution visualization */}
      <div className="flex-1 bg-gradient-to-br from-background to-card flex flex-col items-center justify-center p-8">
        <div className="text-center space-y-6 max-w-md">
          <div>
            <h2 className="text-3xl font-bold text-primary mb-2">Evolution Simulator</h2>
            <p className="text-muted-foreground">
              Watch creatures evolve and adapt through genetic algorithms
            </p>
          </div>

          {/* Fitness chart placeholder */}
          <div className="bg-card border border-border rounded-lg p-6 space-y-4">
            <div className="flex items-center gap-2">
              <TrendingUp size={20} className="text-accent" />
              <h3 className="font-semibold">Fitness Progression</h3>
            </div>
            <div className="h-40 bg-muted/30 rounded-lg flex items-center justify-center">
              <p className="text-muted-foreground">
                {evolutionState.isRunning ? 'Simulation running...' : 'Start simulation to see progress'}
              </p>
            </div>
          </div>

          {/* Generation info */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-muted/30 border border-border rounded-lg p-3 text-center">
              <p className="text-xs text-muted-foreground">Generation</p>
              <p className="text-2xl font-bold text-primary">{generation}</p>
            </div>
            <div className="bg-muted/30 border border-border rounded-lg p-3 text-center">
              <p className="text-xs text-muted-foreground">Best Fitness</p>
              <p className="text-2xl font-bold text-accent">{bestFitness.toFixed(1)}</p>
            </div>
            <div className="bg-muted/30 border border-border rounded-lg p-3 text-center">
              <p className="text-xs text-muted-foreground">Avg Fitness</p>
              <p className="text-2xl font-bold text-secondary">{avgFitness.toFixed(1)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Controls panel */}
      <div className="w-80 bg-card border-l border-border overflow-y-auto">
        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-2">Evolution Controls</h3>
            <p className="text-sm text-muted-foreground">
              Configure and run genetic algorithm simulation
            </p>
          </div>

          {/* Population size control */}
          {evolutionState.creatures.length === 0 && (
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Population Size: <span className="text-accent">{populationSize}</span>
              </label>
              <input
                type="range"
                min="5"
                max="50"
                step="5"
                value={populationSize}
                onChange={(e) => setPopulationSize(parseInt(e.target.value))}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
              />
              <p className="text-xs text-muted-foreground">
                Larger populations allow for more genetic diversity
              </p>
            </div>
          )}

          {/* Fitness metric selector */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Fitness Metric</label>
            <select className="w-full px-3 py-2 bg-muted border border-border rounded-lg text-sm">
              <option>Speed (movement distance)</option>
              <option>Height (vertical movement)</option>
              <option>Stability (minimal oscillation)</option>
              <option>Hybrid (balanced)</option>
            </select>
          </div>

          {/* Environment challenges */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Environment</label>
            <select className="w-full px-3 py-2 bg-muted border border-border rounded-lg text-sm">
              <option>Flat Ground</option>
              <option>Slope</option>
              <option>Water (Swimming)</option>
              <option>Obstacles</option>
            </select>
          </div>

          {/* Control buttons */}
          <div className="space-y-2 pt-4 border-t border-border">
            {!evolutionState.isRunning ? (
              <button
                onClick={handleStart}
                className="w-full px-4 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 font-semibold"
              >
                <Play size={18} />
                Start Evolution
              </button>
            ) : (
              <button
                onClick={handlePause}
                className="w-full px-4 py-3 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 font-semibold"
              >
                <Pause size={18} />
                Pause
              </button>
            )}

            <button
              onClick={handleReset}
              className="w-full px-4 py-3 bg-muted hover:bg-muted/80 rounded-lg transition-colors flex items-center justify-center gap-2 font-semibold"
            >
              <RotateCcw size={18} />
              Reset
            </button>
          </div>

          {/* Stats */}
          <div className="space-y-2 p-3 bg-muted/30 border border-border rounded-lg text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Population:</span>
              <span className="text-accent font-mono">{evolutionState.creatures.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Generation:</span>
              <span className="text-accent font-mono">{generation}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status:</span>
              <span className={`${evolutionState.isRunning ? 'text-accent' : 'text-muted-foreground'}`}>
                {evolutionState.isRunning ? 'Running' : 'Paused'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
