'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { createRandomCreature, mutateCreature } from '@/lib/genetics';
import { Plus, Zap, Download } from 'lucide-react';

export default function CreatureDesignerMode() {
  const creatures = useAppStore((state) => state.creatures);
  const addCreature = useAppStore((state) => state.addCreature);
  const removeCreature = useAppStore((state) => state.removeCreature);
  const [creatureType, setCreatureType] = useState<'soft-body' | 'rigid-body'>('soft-body');

  const handleCreateCreature = () => {
    const creature = createRandomCreature(creatureType, `${creatureType}_${creatures.length + 1}`);
    addCreature(creature);
  };

  const handleMutate = (id: string) => {
    const creature = creatures.find((c) => c.id === id);
    if (creature) {
      const mutated = mutateCreature(creature);
      addCreature(mutated);
    }
  };

  return (
    <div className="w-full h-full flex">
      {/* Main canvas placeholder */}
      <div className="flex-1 bg-gradient-to-br from-background to-card flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold text-muted-foreground">
            Creature Designer Preview
          </h2>
          <p className="text-muted-foreground">
            Select or create a creature to see a 3D visualization
          </p>
        </div>
      </div>

      {/* Creature list and controls */}
      <div className="w-80 bg-card border-l border-border overflow-y-auto">
        <div className="p-6 space-y-6">
          <div>
            <h2 className="text-lg font-semibold mb-2">Creature Designer</h2>
            <p className="text-sm text-muted-foreground">
              Design and evolve creatures with neural networks
            </p>
          </div>

          {/* Creature type selector */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Creature Type</label>
            <div className="grid grid-cols-2 gap-2">
              {(['soft-body', 'rigid-body'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setCreatureType(type)}
                  className={`px-3 py-2 rounded-lg border transition-colors ${
                    creatureType === type
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border hover:border-muted-foreground'
                  }`}
                >
                  {type === 'soft-body' ? 'Soft' : 'Rigid'}
                </button>
              ))}
            </div>
          </div>

          {/* Create button */}
          <button
            onClick={handleCreateCreature}
            className="w-full px-4 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 font-semibold"
          >
            <Plus size={18} />
            Create Creature
          </button>

          {/* Creature list */}
          {creatures.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-sm font-semibold">Your Creatures ({creatures.length})</h3>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {creatures.map((creature) => (
                  <div
                    key={creature.id}
                    className="p-3 bg-muted/30 border border-border rounded-lg space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">{creature.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {creature.segments.length} segments
                        </p>
                      </div>
                      <span className="text-xs px-2 py-1 bg-accent/20 text-accent rounded">
                        {creature.type === 'soft-body' ? 'Soft' : 'Rigid'}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleMutate(creature.id)}
                        className="flex-1 px-2 py-1 bg-accent/20 text-accent rounded text-xs font-semibold hover:bg-accent/30 transition-colors flex items-center justify-center gap-1"
                      >
                        <Zap size={14} />
                        Mutate
                      </button>
                      <button
                        onClick={() => removeCreature(creature.id)}
                        className="flex-1 px-2 py-1 bg-destructive/20 text-destructive rounded text-xs font-semibold hover:bg-destructive/30 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {creatures.length === 0 && (
            <div className="p-4 bg-muted/20 border border-border rounded-lg text-center">
              <p className="text-sm text-muted-foreground">
                No creatures yet. Create one to get started!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
