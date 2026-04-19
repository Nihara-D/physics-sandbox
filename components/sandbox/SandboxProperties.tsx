'use client';

import React, { useState } from 'react';
import { PhysicsObject } from '@/lib/types';
import { X, Trash2 } from 'lucide-react';

interface SandboxPropertiesProps {
  object: PhysicsObject;
  onUpdate: (updates: Partial<PhysicsObject>) => void;
  onRemove: () => void;
  onDeselect: () => void;
}

export default function SandboxProperties({
  object,
  onUpdate,
  onRemove,
  onDeselect,
}: SandboxPropertiesProps) {
  const [colorInput, setColorInput] = useState(object.color);

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const color = e.target.value;
    setColorInput(color);
    onUpdate({ color });
  };

  const handleMassChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate({ mass: Math.max(0.1, parseFloat(e.target.value)) });
  };

  const handleFrictionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate({ friction: Math.max(0, Math.min(1, parseFloat(e.target.value))) });
  };

  const handleRestitutionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate({ restitution: Math.max(0, Math.min(1, parseFloat(e.target.value))) });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Properties</h2>
        <button
          onClick={onDeselect}
          className="p-1 hover:bg-muted rounded-lg transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      {/* Object info */}
      <div className="space-y-2 p-3 bg-muted/30 rounded-lg border border-border">
        <p className="text-sm text-muted-foreground">Type</p>
        <p className="font-mono text-accent">{object.type}</p>
        <p className="text-xs text-muted-foreground mt-3">ID</p>
        <p className="font-mono text-xs text-muted-foreground break-all">{object.id}</p>
      </div>

      {/* Color */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Color</label>
        <div className="flex gap-2 items-center">
          <input
            type="color"
            value={colorInput}
            onChange={handleColorChange}
            className="w-12 h-10 rounded-lg cursor-pointer border border-border"
          />
          <input
            type="text"
            value={colorInput}
            onChange={(e) => {
              setColorInput(e.target.value);
              onUpdate({ color: e.target.value });
            }}
            className="flex-1 px-3 py-2 bg-muted border border-border rounded-lg text-sm font-mono"
            placeholder="#000000"
          />
        </div>
      </div>

      {/* Physics properties */}
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium block mb-2">
            Mass: <span className="text-accent">{object.mass.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="0.1"
            max="10"
            step="0.1"
            value={object.mass}
            onChange={handleMassChange}
            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
          />
        </div>

        <div>
          <label className="text-sm font-medium block mb-2">
            Friction: <span className="text-accent">{object.friction.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={object.friction}
            onChange={handleFrictionChange}
            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
          />
        </div>

        <div>
          <label className="text-sm font-medium block mb-2">
            Bounciness: <span className="text-accent">{object.restitution.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={object.restitution}
            onChange={handleRestitutionChange}
            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
          />
        </div>
      </div>

      {/* Position info */}
      <div className="space-y-2 p-3 bg-muted/30 rounded-lg border border-border">
        <p className="text-sm text-muted-foreground">Position</p>
        <div className="text-xs font-mono text-muted-foreground space-y-1">
          <p>x: <span className="text-accent">{object.position.x.toFixed(2)}</span></p>
          <p>y: <span className="text-accent">{object.position.y.toFixed(2)}</span></p>
          <p>z: <span className="text-accent">{object.position.z.toFixed(2)}</span></p>
        </div>
      </div>

      {/* Delete button */}
      <button
        onClick={onRemove}
        className="w-full px-4 py-2 bg-destructive/20 text-destructive rounded-lg hover:bg-destructive/30 transition-colors flex items-center justify-center gap-2 font-semibold"
      >
        <Trash2 size={18} />
        Delete Object
      </button>
    </div>
  );
}
