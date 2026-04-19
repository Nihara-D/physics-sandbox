import { Vector3, Quaternion, PhysicsObject, Joint } from './types';

// Vector utilities
export const vec3 = {
  create: (x: number = 0, y: number = 0, z: number = 0): Vector3 => ({ x, y, z }),
  add: (a: Vector3, b: Vector3): Vector3 => ({
    x: a.x + b.x,
    y: a.y + b.y,
    z: a.z + b.z,
  }),
  subtract: (a: Vector3, b: Vector3): Vector3 => ({
    x: a.x - b.x,
    y: a.y - b.y,
    z: a.z - b.z,
  }),
  multiply: (v: Vector3, scalar: number): Vector3 => ({
    x: v.x * scalar,
    y: v.y * scalar,
    z: v.z * scalar,
  }),
  length: (v: Vector3): number => Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z),
  distance: (a: Vector3, b: Vector3): number => {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    const dz = a.z - b.z;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  },
  normalize: (v: Vector3): Vector3 => {
    const len = vec3.length(v);
    return len > 0 ? { x: v.x / len, y: v.y / len, z: v.z / len } : v;
  },
  clone: (v: Vector3): Vector3 => ({ ...v }),
};

// Quaternion utilities
export const quat = {
  create: (x: number = 0, y: number = 0, z: number = 0, w: number = 1): Quaternion => ({
    x,
    y,
    z,
    w,
  }),
  identity: (): Quaternion => ({ x: 0, y: 0, z: 0, w: 1 }),
  fromEuler: (euler: Vector3): Quaternion => {
    const c1 = Math.cos(euler.x / 2);
    const s1 = Math.sin(euler.x / 2);
    const c2 = Math.cos(euler.y / 2);
    const s2 = Math.sin(euler.y / 2);
    const c3 = Math.cos(euler.z / 2);
    const s3 = Math.sin(euler.z / 2);

    return {
      x: s1 * c2 * c3 + c1 * s2 * s3,
      y: c1 * s2 * c3 - s1 * c2 * s3,
      z: c1 * c2 * s3 - s1 * s2 * c3,
      w: c1 * c2 * c3 + s1 * s2 * s3,
    };
  },
  clone: (q: Quaternion): Quaternion => ({ ...q }),
};

// Default physics object
export function createPhysicsObject(
  type: 'box' | 'sphere' | 'cylinder' | 'cone' | 'plane',
  position: Vector3 = vec3.create(0, 0, 0),
  scale: Vector3 = vec3.create(1, 1, 1),
  mass: number = 1
): PhysicsObject {
  const id = `obj_${Date.now()}_${Math.random()}`;
  return {
    id,
    type,
    position: vec3.clone(position),
    rotation: quat.identity(),
    scale: vec3.clone(scale),
    mass,
    friction: 0.4,
    restitution: 0.3,
    color: `hsl(${Math.random() * 360}, 70%, 60%)`,
  };
}

// Create a compound object (multi-part creature)
export function createCompoundObject(
  parts: PhysicsObject[],
  basePosition: Vector3 = vec3.create(0, 5, 0)
): PhysicsObject {
  const id = `compound_${Date.now()}_${Math.random()}`;

  // Calculate center of mass
  let totalMass = 0;
  const com = vec3.create(0, 0, 0);

  for (const part of parts) {
    com.x += part.position.x * part.mass;
    com.y += part.position.y * part.mass;
    com.z += part.position.z * part.mass;
    totalMass += part.mass;
  }

  com.x /= totalMass;
  com.y /= totalMass;
  com.z /= totalMass;

  return {
    id,
    type: 'compound',
    position: basePosition,
    rotation: quat.identity(),
    scale: vec3.create(1, 1, 1),
    mass: totalMass,
    friction: 0.4,
    restitution: 0.3,
    color: '#888888',
  };
}

// Physics simulation parameters
export const PHYSICS_DEFAULTS = {
  GRAVITY: vec3.create(0, -9.81, 0),
  TIME_STEP: 1 / 60, // 60 FPS
  DAMPING_LINEAR: 0.01,
  DAMPING_ANGULAR: 0.01,
  MAX_VELOCITY: 100,
  MAX_ANGULAR_VELOCITY: 50,
  COLLISION_GROUP_DEFAULT: 1,
  COLLISION_GROUP_STATIC: 2,
  COLLISION_GROUP_CREATURE: 4,
};

// Sphere collider
export function collideSpheres(
  pos1: Vector3,
  radius1: number,
  pos2: Vector3,
  radius2: number
): boolean {
  return vec3.distance(pos1, pos2) < radius1 + radius2;
}

// AABB (Axis-Aligned Bounding Box) collision
export function collideAABB(
  pos1: Vector3,
  scale1: Vector3,
  pos2: Vector3,
  scale2: Vector3
): boolean {
  const dx = Math.abs(pos1.x - pos2.x);
  const dy = Math.abs(pos1.y - pos2.y);
  const dz = Math.abs(pos1.z - pos2.z);

  return (
    dx < (scale1.x + scale2.x) / 2 &&
    dy < (scale1.y + scale2.y) / 2 &&
    dz < (scale1.z + scale2.z) / 2
  );
}

// Calculate distance to ground plane at y=0
export function distanceToGround(position: Vector3): number {
  return position.y;
}

// Check if object is grounded
export function isGrounded(position: Vector3, scale: Vector3, threshold: number = 0.1): boolean {
  return position.y - scale.y / 2 < threshold;
}

// Lerp for smooth interpolation
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * Math.clamp(t, 0, 1);
}

// Clamp number
declare global {
  interface Math {
    clamp(value: number, min: number, max: number): number;
  }
}

Math.clamp = (value: number, min: number, max: number) => {
  return Math.max(min, Math.min(max, value));
};

// Serialize physics state
export function serializePhysicsState(objects: PhysicsObject[]): string {
  return JSON.stringify(objects);
}

// Deserialize physics state
export function deserializePhysicsState(data: string): PhysicsObject[] {
  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
}
