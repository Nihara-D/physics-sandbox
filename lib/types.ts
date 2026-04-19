// Physics Sandbox Types
export type PhysicsObjectType = 'box' | 'sphere' | 'cylinder' | 'cone' | 'plane' | 'compound';
export type ConstraintType = 'fixed' | 'revolute' | 'prismatic' | 'spring' | 'distance';
export type EnvironmentType = 'flat' | 'ramp' | 'water' | 'obstacles';

export interface Vector3 {
  x: number;
  y: number;
  z: number;
}

export interface Quaternion {
  x: number;
  y: number;
  z: number;
  w: number;
}

// Physics Object Definition
export interface PhysicsObject {
  id: string;
  type: PhysicsObjectType;
  position: Vector3;
  rotation: Quaternion;
  scale: Vector3;
  mass: number;
  friction: number;
  restitution: number;
  color: string;
  collisionGroup?: number;
  collisionMask?: number;
}

// Constraint between two objects
export interface PhysicsConstraint {
  id: string;
  type: ConstraintType;
  bodyA: string; // object id
  bodyB: string; // object id
  anchorA?: Vector3;
  anchorB?: Vector3;
  stiffness?: number;
  damping?: number;
  minLimit?: number;
  maxLimit?: number;
  motorTarget?: number;
  motorForce?: number;
}

// Creature Joint (for genetic creatures)
export interface Joint {
  id: string;
  type: 'revolute' | 'prismatic' | 'fixed';
  bodyA: string;
  bodyB: string;
  anchorA: Vector3;
  anchorB: Vector3;
  minLimit: number;
  maxLimit: number;
  motorEnabled: boolean;
  motorTarget: number;
  motorForce: number;
}

// Creature Body Segment
export interface BodySegment {
  id: string;
  type: PhysicsObjectType;
  dimensions: Vector3;
  mass: number;
  color: string;
  offset: Vector3; // relative to parent
}

// Creature Definition (both soft-body and rigid-body)
export interface CreatureGenome {
  id: string;
  name: string;
  type: 'soft-body' | 'rigid-body';
  
  // Structural genes
  segments: BodySegment[];
  joints: Joint[];
  
  // Neural network genes
  sensorInputs: string[]; // types of sensors
  motorOutputs: string[]; // actuator types
  neuralWeights: number[];
  
  // Phenotype data
  fitness?: number;
  generation?: number;
  parentIds?: string[];
}

// Neural Network for creature control
export interface NeuralNetwork {
  inputSize: number;
  hiddenSize: number;
  outputSize: number;
  weights: {
    inputToHidden: number[][];
    hiddenToOutput: number[][];
    hiddenBias: number[];
    outputBias: number[];
  };
}

// Genetic Algorithm Population
export interface Population {
  creatures: CreatureGenome[];
  generation: number;
  bestFitness: number;
  averageFitness: number;
  fitnessHistory: number[];
}

// Simulation State
export interface SimulationState {
  objects: PhysicsObject[];
  constraints: PhysicsConstraint[];
  creatures: CreatureGenome[];
  paused: boolean;
  timeStep: number;
  gravity: Vector3;
  environment: EnvironmentType;
}

// Mode Types
export type SimulationMode = 'sandbox' | 'creature-designer' | 'evolution';

// Sandbox State
export interface SandboxState {
  selectedObjectId?: string;
  objects: PhysicsObject[];
  constraints: PhysicsConstraint[];
}

// Evolution Simulation State
export interface EvolutionState {
  population: Population;
  generation: number;
  isRunning: boolean;
  fitnessMetric: 'speed' | 'height' | 'stability' | 'distance' | 'hybrid';
  environmentChallenges: EnvironmentType[];
}
