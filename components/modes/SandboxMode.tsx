'use client';

import React, { useEffect, useState } from 'react';
import { useAppStore } from '@/lib/store';
import { PhysicsScene } from '@/components/PhysicsScene';
import SandboxToolbar from '@/components/sandbox/SandboxToolbar';
import SandboxProperties from '@/components/sandbox/SandboxProperties';
import StatsDisplay from '@/components/StatsDisplay';
import { createPhysicsObject, vec3 } from '@/lib/physics-utils';

export default function SandboxMode() {
  const objects = useAppStore((state) => state.sandboxState.objects);
  const addObject = useAppStore((state) => state.addObject);
  const removeObject = useAppStore((state) => state.removeObject);
  const updateObject = useAppStore((state) => state.updateObject);
  const selectObject = useAppStore((state) => state.selectObject);
  const selectedObjectId = useAppStore((state) => state.sandboxState.selectedObjectId);
  const paused = useAppStore((state) => state.paused);
  const gravity = useAppStore((state) => state.gravity);
  const showDebug = useAppStore((state) => state.showDebug);
  const clearSandbox = useAppStore((state) => state.clearSandbox);

  const [toolType, setToolType] = useState<'box' | 'sphere' | 'cylinder' | 'cone' | 'plane'>('box');

  // Add ground plane on mount
  useEffect(() => {
    if (objects.length === 0) {
      const ground = createPhysicsObject('plane', vec3.create(0, -2, 0), vec3.create(100, 1, 100), 0);
      ground.color = '#444444';
      addObject(ground);
    }
  }, []);

  const handleAddObject = () => {
    const newObj = createPhysicsObject(
      toolType,
      vec3.create(0, 5 + Math.random() * 3, 0),
      vec3.create(1, 1, 1),
      1
    );
    addObject(newObj);
  };

  const handleRemoveSelected = () => {
    if (selectedObjectId) {
      removeObject(selectedObjectId);
      selectObject(null);
    }
  };

  const selectedObject = objects.find((o) => o.id === selectedObjectId);

  return (
    <div className="w-full h-full flex">
      {/* Main canvas */}
      <div className="flex-1 bg-background relative">
        <PhysicsScene
          objects={objects}
          creatures={[]}
          paused={paused}
          gravity={gravity}
          debugMode={showDebug}
        />

        {/* Floating toolbar */}
        <div className="absolute bottom-6 left-6 z-10">
          <SandboxToolbar
            toolType={toolType}
            onToolChange={setToolType}
            onAddObject={handleAddObject}
            onClear={clearSandbox}
            objectCount={objects.length}
          />
        </div>

        {/* Stats display */}
        <StatsDisplay
          objectCount={objects.length}
          simulationTime={0}
          enabled={showDebug}
        />
      </div>

      {/* Properties panel */}
      {selectedObject && (
        <div className="w-80 bg-card border-l border-border overflow-y-auto">
          <SandboxProperties
            object={selectedObject}
            onUpdate={(updates) => updateObject(selectedObjectId!, updates)}
            onRemove={handleRemoveSelected}
            onDeselect={() => selectObject(null)}
          />
        </div>
      )}
    </div>
  );
}
