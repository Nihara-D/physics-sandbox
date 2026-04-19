'use client';

import React, { useState, useEffect } from 'react';

interface StatsDisplayProps {
  fps?: number;
  objectCount?: number;
  simulationTime?: number;
  enabled?: boolean;
}

export default function StatsDisplay({
  fps = 0,
  objectCount = 0,
  simulationTime = 0,
  enabled = true,
}: StatsDisplayProps) {
  const [displayFps, setDisplayFps] = useState(0);
  const [frameCount, setFrameCount] = useState(0);

  useEffect(() => {
    let lastTime = performance.now();
    let frames = 0;

    const countFrame = () => {
      frames++;
      const now = performance.now();
      const delta = now - lastTime;

      if (delta >= 1000) {
        setDisplayFps(Math.round((frames * 1000) / delta));
        frames = 0;
        lastTime = now;
      }

      requestAnimationFrame(countFrame);
    };

    if (enabled) {
      countFrame();
    }

    return () => {};
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="absolute top-6 right-6 z-10 bg-card/80 backdrop-blur border border-border rounded-lg p-3 space-y-2 min-w-fit">
      <div className="text-xs font-mono space-y-1">
        <div className="flex justify-between gap-4">
          <span className="text-muted-foreground">FPS:</span>
          <span className={`font-bold ${displayFps > 50 ? 'text-accent' : displayFps > 30 ? 'text-yellow-500' : 'text-destructive'}`}>
            {displayFps}
          </span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-muted-foreground">Objects:</span>
          <span className="text-accent font-bold">{objectCount}</span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-muted-foreground">Time:</span>
          <span className="text-accent font-bold">{(simulationTime / 1000).toFixed(1)}s</span>
        </div>
      </div>
    </div>
  );
}
