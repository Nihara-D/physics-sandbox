'use client';

import React from 'react';
import { Box, Circle, RotateCw, Pyramid, Grid, Plus, Trash2 } from 'lucide-react';

interface SandboxToolbarProps {
  toolType: 'box' | 'sphere' | 'cylinder' | 'cone' | 'plane';
  onToolChange: (type: 'box' | 'sphere' | 'cylinder' | 'cone' | 'plane') => void;
  onAddObject: () => void;
  onClear: () => void;
  objectCount: number;
}

const tools = [
  { id: 'box' as const, name: 'Box', icon: Box },
  { id: 'sphere' as const, name: 'Sphere', icon: Circle },
  { id: 'cylinder' as const, name: 'Cylinder', icon: RotateCw },
  { id: 'cone' as const, name: 'Cone', icon: Pyramid },
  { id: 'plane' as const, name: 'Plane', icon: Grid },
];

export default function SandboxToolbar({
  toolType,
  onToolChange,
  onAddObject,
  onClear,
  objectCount,
}: SandboxToolbarProps) {
  return (
    <div className="bg-card border border-border rounded-lg shadow-xl">
      {/* Tool selector */}
      <div className="flex items-center gap-2 p-3 border-b border-border">
        {tools.map((tool) => {
          const Icon = tool.icon;
          const isActive = toolType === tool.id;
          return (
            <button
              key={tool.id}
              onClick={() => onToolChange(tool.id)}
              className={`p-2 rounded-lg transition-colors ${
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-muted text-muted-foreground hover:text-foreground'
              }`}
              title={tool.name}
            >
              <Icon size={20} />
            </button>
          );
        })}
      </div>

      {/* Action buttons */}
      <div className="flex flex-col gap-2 p-3">
        <button
          onClick={onAddObject}
          className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 font-semibold"
        >
          <Plus size={18} />
          Add
        </button>

        {objectCount > 1 && (
          <button
            onClick={onClear}
            className="w-full px-4 py-2 bg-destructive/20 text-destructive rounded-lg hover:bg-destructive/30 transition-colors flex items-center justify-center gap-2 font-semibold"
          >
            <Trash2 size={18} />
            Clear All
          </button>
        )}
      </div>

      {/* Info */}
      <div className="px-3 py-2 border-t border-border text-xs text-muted-foreground">
        <p>Selected tool: <span className="text-accent font-mono">{toolType}</span></p>
      </div>
    </div>
  );
}
