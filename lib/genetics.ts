import { CreatureGenome, BodySegment, Joint, NeuralNetwork } from './types';
import { nanoid } from 'nanoid';

// Initialize a random neural network
export function createRandomNeuralNetwork(
  inputSize: number,
  hiddenSize: number,
  outputSize: number
): NeuralNetwork {
  return {
    inputSize,
    hiddenSize,
    outputSize,
    weights: {
      inputToHidden: Array(inputSize)
        .fill(0)
        .map(() => 
          Array(hiddenSize)
            .fill(0)
            .map(() => Math.random() * 2 - 1)
        ),
      hiddenToOutput: Array(hiddenSize)
        .fill(0)
        .map(() =>
          Array(outputSize)
            .fill(0)
            .map(() => Math.random() * 2 - 1)
        ),
      hiddenBias: Array(hiddenSize)
        .fill(0)
        .map(() => Math.random() * 2 - 1),
      outputBias: Array(outputSize)
        .fill(0)
        .map(() => Math.random() * 2 - 1),
    },
  };
}

// ReLU activation function
function relu(x: number): number {
  return Math.max(0, x);
}

// Tanh activation for output
function tanh(x: number): number {
  return Math.tanh(x);
}

// Forward pass through neural network
export function evaluateNeuralNetwork(
  network: NeuralNetwork,
  inputs: number[]
): number[] {
  if (inputs.length !== network.inputSize) {
    throw new Error('Input size mismatch');
  }

  // Input to hidden
  const hidden = Array(network.hiddenSize)
    .fill(0)
    .map((_, i) => {
      let sum = network.weights.hiddenBias[i];
      for (let j = 0; j < network.inputSize; j++) {
        sum += inputs[j] * network.weights.inputToHidden[j][i];
      }
      return relu(sum);
    });

  // Hidden to output
  const outputs = Array(network.outputSize)
    .fill(0)
    .map((_, i) => {
      let sum = network.weights.outputBias[i];
      for (let j = 0; j < network.hiddenSize; j++) {
        sum += hidden[j] * network.weights.hiddenToOutput[j][i];
      }
      return tanh(sum); // Output in range [-1, 1]
    });

  return outputs;
}

// Mutate neural network weights
export function mutateNeuralNetwork(
  network: NeuralNetwork,
  mutationRate: number = 0.1,
  mutationStrength: number = 0.5
): NeuralNetwork {
  const mutated = JSON.parse(JSON.stringify(network));

  const mutateMatrix = (matrix: number[][]) => {
    for (let i = 0; i < matrix.length; i++) {
      for (let j = 0; j < matrix[i].length; j++) {
        if (Math.random() < mutationRate) {
          matrix[i][j] += (Math.random() - 0.5) * 2 * mutationStrength;
          matrix[i][j] = Math.max(-5, Math.min(5, matrix[i][j])); // Clamp
        }
      }
    }
  };

  const mutateVector = (vector: number[]) => {
    for (let i = 0; i < vector.length; i++) {
      if (Math.random() < mutationRate) {
        vector[i] += (Math.random() - 0.5) * 2 * mutationStrength;
        vector[i] = Math.max(-5, Math.min(5, vector[i])); // Clamp
      }
    }
  };

  mutateMatrix(mutated.weights.inputToHidden);
  mutateMatrix(mutated.weights.hiddenToOutput);
  mutateVector(mutated.weights.hiddenBias);
  mutateVector(mutated.weights.outputBias);

  return mutated;
}

// Create a random creature genome
export function createRandomCreature(
  type: 'soft-body' | 'rigid-body',
  name: string = 'Creature'
): CreatureGenome {
  const numSegments = type === 'soft-body' ? 3 + Math.floor(Math.random() * 3) : 2 + Math.floor(Math.random() * 3);
  const segments: BodySegment[] = [];

  for (let i = 0; i < numSegments; i++) {
    segments.push({
      id: nanoid(),
      type: 'sphere',
      dimensions: {
        x: 0.3 + Math.random() * 0.4,
        y: 0.3 + Math.random() * 0.4,
        z: 0.3 + Math.random() * 0.4,
      },
      mass: 0.5 + Math.random() * 1.5,
      color: `hsl(${Math.random() * 360}, 70%, 60%)`,
      offset: {
        x: (Math.random() - 0.5) * 2,
        y: i * 0.8,
        z: (Math.random() - 0.5) * 2,
      },
    });
  }

  // Create joints between segments
  const joints: Joint[] = [];
  for (let i = 0; i < segments.length - 1; i++) {
    joints.push({
      id: nanoid(),
      type: type === 'soft-body' ? 'fixed' : 'revolute',
      bodyA: segments[i].id,
      bodyB: segments[i + 1].id,
      anchorA: { x: 0, y: 0.5, z: 0 },
      anchorB: { x: 0, y: -0.5, z: 0 },
      minLimit: -Math.PI / 4,
      maxLimit: Math.PI / 4,
      motorEnabled: true,
      motorTarget: 0,
      motorForce: 10,
    });
  }

  const neuralNet = createRandomNeuralNetwork(
    numSegments * 3, // Position sensors for each segment
    16, // Hidden neurons
    joints.length * 2 // Motor controls
  );

  return {
    id: nanoid(),
    name,
    type,
    segments,
    joints,
    sensorInputs: ['position', 'velocity', 'acceleration'],
    motorOutputs: segments.map((_, i) => `motor_${i}`),
    neuralWeights: [], // Flattened network weights
    fitness: 0,
    generation: 0,
    parentIds: [],
  };
}

// Crossover two creatures
export function crossoverCreatures(
  parent1: CreatureGenome,
  parent2: CreatureGenome
): CreatureGenome {
  const child = JSON.parse(JSON.stringify(parent1));
  child.id = nanoid();
  child.parentIds = [parent1.id, parent2.id];

  // Randomly inherit segments from either parent
  if (parent2.segments && parent1.segments.length === parent2.segments.length) {
    for (let i = 0; i < child.segments.length; i++) {
      if (Math.random() > 0.5) {
        child.segments[i] = JSON.parse(JSON.stringify(parent2.segments[i]));
        child.segments[i].id = nanoid();
      }
    }
  }

  return child;
}

// Mutate creature genome
export function mutateCreature(
  creature: CreatureGenome,
  mutationRate: number = 0.1
): CreatureGenome {
  const mutated = JSON.parse(JSON.stringify(creature));
  mutated.id = nanoid();
  mutated.parentIds = [creature.id];

  // Mutate segment properties
  for (const segment of mutated.segments) {
    if (Math.random() < mutationRate) {
      segment.dimensions.x *= 0.8 + Math.random() * 0.4;
      segment.dimensions.y *= 0.8 + Math.random() * 0.4;
      segment.dimensions.z *= 0.8 + Math.random() * 0.4;
    }
    if (Math.random() < mutationRate) {
      segment.mass *= 0.7 + Math.random() * 0.6;
    }
  }

  // Mutate joint properties
  for (const joint of mutated.joints) {
    if (Math.random() < mutationRate) {
      joint.minLimit *= 0.9 + Math.random() * 0.2;
      joint.maxLimit *= 0.9 + Math.random() * 0.2;
    }
    if (Math.random() < mutationRate) {
      joint.motorForce *= 0.8 + Math.random() * 0.4;
    }
  }

  return mutated;
}

// Flatten neural network to array
export function flattenNeuralNetwork(network: NeuralNetwork): number[] {
  const flattened: number[] = [];
  
  for (const row of network.weights.inputToHidden) {
    flattened.push(...row);
  }
  for (const row of network.weights.hiddenToOutput) {
    flattened.push(...row);
  }
  flattened.push(...network.weights.hiddenBias);
  flattened.push(...network.weights.outputBias);
  
  return flattened;
}

// Unflatten array to neural network
export function unflattenNeuralNetwork(
  flat: number[],
  inputSize: number,
  hiddenSize: number,
  outputSize: number
): NeuralNetwork {
  let idx = 0;
  const weights: NeuralNetwork['weights'] = {
    inputToHidden: [],
    hiddenToOutput: [],
    hiddenBias: [],
    outputBias: [],
  };

  // Parse inputToHidden
  for (let i = 0; i < inputSize; i++) {
    weights.inputToHidden[i] = flat.slice(idx, idx + hiddenSize);
    idx += hiddenSize;
  }

  // Parse hiddenToOutput
  for (let i = 0; i < hiddenSize; i++) {
    weights.hiddenToOutput[i] = flat.slice(idx, idx + outputSize);
    idx += outputSize;
  }

  // Parse biases
  weights.hiddenBias = flat.slice(idx, idx + hiddenSize);
  idx += hiddenSize;
  weights.outputBias = flat.slice(idx, idx + outputSize);

  return {
    inputSize,
    hiddenSize,
    outputSize,
    weights,
  };
}
