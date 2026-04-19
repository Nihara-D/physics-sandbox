import { create } from 'zustand';
import { PhysicsObject, CreatureGenome, SimulationMode, SandboxState, EvolutionState, Vector3 } from './types';
import { createPhysicsObject, vec3 } from './physics-utils';
import { nanoid } from 'nanoid';

interface AppStore {
  // Global state
  mode: SimulationMode;
  setMode: (mode: SimulationMode) => void;

  // Physics simulation state
  paused: boolean;
  setPaused: (paused: boolean) => void;
  
  timeStep: number;
  setTimeStep: (step: number) => void;
  
  gravity: Vector3;
  setGravity: (gravity: Vector3) => void;

  // Sandbox mode
  sandboxState: SandboxState;
  addObject: (obj: PhysicsObject) => void;
  removeObject: (id: string) => void;
  updateObject: (id: string, updates: Partial<PhysicsObject>) => void;
  selectObject: (id: string | null) => void;
  clearSandbox: () => void;

  // Creature management
  creatures: CreatureGenome[];
  addCreature: (creature: CreatureGenome) => void;
  removeCreature: (id: string) => void;
  updateCreature: (id: string, updates: Partial<CreatureGenome>) => void;

  // Evolution state
  evolutionState: EvolutionState;
  initializeEvolution: (populationSize: number) => void;
  updateEvolutionGeneration: (population: CreatureGenome[], generation: number, bestFitness: number) => void;
  setEvolutionRunning: (running: boolean) => void;

  // UI state
  showDebug: boolean;
  setShowDebug: (show: boolean) => void;
  
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;

  // Save/Load
  saveSandbox: (name: string) => void;
  loadSandbox: (name: string) => void;
  getSavedSandboxes: () => string[];
}

export const useAppStore = create<AppStore>((set, get) => ({
  // Global state
  mode: 'sandbox',
  setMode: (mode) => set({ mode }),

  // Physics
  paused: false,
  setPaused: (paused) => set({ paused }),
  
  timeStep: 1 / 60,
  setTimeStep: (step) => set({ timeStep: step }),
  
  gravity: vec3.create(0, -9.81, 0),
  setGravity: (gravity) => set({ gravity }),

  // Sandbox
  sandboxState: {
    objects: [],
    constraints: [],
  },

  addObject: (obj) =>
    set((state) => ({
      sandboxState: {
        ...state.sandboxState,
        objects: [...state.sandboxState.objects, obj],
      },
    })),

  removeObject: (id) =>
    set((state) => ({
      sandboxState: {
        ...state.sandboxState,
        objects: state.sandboxState.objects.filter((o) => o.id !== id),
      },
    })),

  updateObject: (id, updates) =>
    set((state) => ({
      sandboxState: {
        ...state.sandboxState,
        objects: state.sandboxState.objects.map((o) =>
          o.id === id ? { ...o, ...updates } : o
        ),
      },
    })),

  selectObject: (id) =>
    set((state) => ({
      sandboxState: {
        ...state.sandboxState,
        selectedObjectId: id ?? undefined,
      },
    })),

  clearSandbox: () =>
    set({
      sandboxState: {
        objects: [],
        constraints: [],
      },
    }),

  // Creatures
  creatures: [],

  addCreature: (creature) =>
    set((state) => ({
      creatures: [...state.creatures, creature],
    })),

  removeCreature: (id) =>
    set((state) => ({
      creatures: state.creatures.filter((c) => c.id !== id),
    })),

  updateCreature: (id, updates) =>
    set((state) => ({
      creatures: state.creatures.map((c) =>
        c.id === id ? { ...c, ...updates } : c
      ),
    })),

  // Evolution
  evolutionState: {
    creatures: [],
    generation: 0,
    isRunning: false,
    fitnessMetric: 'distance',
    environmentChallenges: ['flat'],
    bestFitness: 0,
    averageFitness: 0,
    fitnessHistory: [],
  },

  initializeEvolution: (populationSize) => {
    // This will be called after genetics module is imported
    set({
      evolutionState: {
        creatures: [],
        generation: 0,
        isRunning: false,
        fitnessMetric: 'distance',
        environmentChallenges: ['flat'],
        bestFitness: 0,
        averageFitness: 0,
        fitnessHistory: [],
      },
    });
  },

  updateEvolutionGeneration: (population, generation, bestFitness) =>
    set((state) => {
      const avgFitness = population.reduce((sum, c) => sum + (c.fitness || 0), 0) / population.length;
      return {
        evolutionState: {
          ...state.evolutionState,
          creatures: population,
          generation,
          bestFitness,
          averageFitness: avgFitness,
          fitnessHistory: [...state.evolutionState.fitnessHistory, bestFitness],
        },
      };
    }),

  setEvolutionRunning: (running) =>
    set((state) => ({
      evolutionState: {
        ...state.evolutionState,
        isRunning: running,
      },
    })),

  // UI
  showDebug: false,
  setShowDebug: (show) => set({ showDebug: show }),

  sidebarOpen: true,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  // Save/Load
  saveSandbox: (name) => {
    const state = get();
    const data = {
      objects: state.sandboxState.objects,
      constraints: state.sandboxState.constraints,
    };
    localStorage.setItem(`sandbox_${name}`, JSON.stringify(data));
  },

  loadSandbox: (name) => {
    const data = localStorage.getItem(`sandbox_${name}`);
    if (data) {
      try {
        const parsed = JSON.parse(data);
        set({
          sandboxState: {
            objects: parsed.objects || [],
            constraints: parsed.constraints || [],
          },
        });
      } catch (e) {
        console.error('Failed to load sandbox:', e);
      }
    }
  },

  getSavedSandboxes: () => {
    const keys = Object.keys(localStorage);
    return keys.filter((k) => k.startsWith('sandbox_')).map((k) => k.replace('sandbox_', ''));
  },
}));
