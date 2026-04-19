'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  Physics,
  RigidBody,
  Collider,
  BallCollider,
  CapsuleCollider,
  ConeCollider,
  CylinderCollider,
  CuboidCollider,
} from '@react-three/rapier';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { PhysicsObject, CreatureGenome } from '@/lib/types';
import { vec3 } from '@/lib/physics-utils';

interface PhysicsSceneProps {
  objects: PhysicsObject[];
  creatures: CreatureGenome[];
  paused: boolean;
  gravity?: { x: number; y: number; z: number };
  onObjectsUpdate?: (objects: PhysicsObject[]) => void;
  debugMode?: boolean;
}

// Individual physics object renderer
function PhysicsObjectRenderer({
  obj,
  isSelected,
  onSelect,
}: {
  obj: PhysicsObject;
  isSelected: boolean;
  onSelect?: () => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const bodyRef = useRef<any>(null);
  const [geometry, setGeometry] = useState<THREE.BufferGeometry | null>(null);
  const materialRef = useRef<THREE.MeshPhongMaterial | null>(null);

  // Create material once
  if (!materialRef.current) {
    materialRef.current = new THREE.MeshPhongMaterial({
      color: obj.color,
      side: THREE.DoubleSide,
    });
  }

  useEffect(() => {
    let geo: THREE.BufferGeometry;
    switch (obj.type) {
      case 'sphere':
        geo = new THREE.SphereGeometry(Math.max(0.1, obj.scale.x / 2), 16, 16);
        break;
      case 'box':
        geo = new THREE.BoxGeometry(
          Math.max(0.1, obj.scale.x),
          Math.max(0.1, obj.scale.y),
          Math.max(0.1, obj.scale.z)
        );
        break;
      case 'cylinder':
        geo = new THREE.CylinderGeometry(
          Math.max(0.1, obj.scale.x / 2),
          Math.max(0.1, obj.scale.x / 2),
          Math.max(0.1, obj.scale.y),
          16
        );
        break;
      case 'cone':
        geo = new THREE.ConeGeometry(
          Math.max(0.1, obj.scale.x / 2),
          Math.max(0.1, obj.scale.y),
          16
        );
        break;
      case 'plane':
        geo = new THREE.PlaneGeometry(Math.max(1, obj.scale.x), Math.max(1, obj.scale.z));
        break;
      default:
        geo = new THREE.BoxGeometry(1, 1, 1);
    }
    setGeometry(geo);

    return () => geo.dispose();
  }, [obj.type, obj.scale]);

  useFrame(() => {
    if (meshRef.current && bodyRef.current) {
      const pos = bodyRef.current.translation();
      const rot = bodyRef.current.rotation();
      meshRef.current.position.set(pos.x, pos.y, pos.z);
      meshRef.current.quaternion.set(rot.x, rot.y, rot.z, rot.w);
    }
  });

  // Update material color and emissive when object changes
  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.color.set(obj.color);
      materialRef.current.emissive.setHex(isSelected ? 0x444444 : 0x000000);
    }
  }, [obj.color, isSelected]);

  const colliderElement = (() => {
    switch (obj.type) {
      case 'sphere':
        return <BallCollider args={[Math.max(0.1, obj.scale.x / 2)]} />;
      case 'box':
        return (
          <CuboidCollider
            args={[
              Math.max(0.05, obj.scale.x / 2),
              Math.max(0.05, obj.scale.y / 2),
              Math.max(0.05, obj.scale.z / 2),
            ]}
          />
        );
      case 'cylinder':
        return <CylinderCollider args={[Math.max(0.1, obj.scale.y / 2), Math.max(0.1, obj.scale.x / 2)]} />;
      case 'cone':
        return <ConeCollider args={[Math.max(0.1, obj.scale.y / 2), Math.max(0.1, obj.scale.x / 2)]} />;
      case 'plane':
        return <CuboidCollider args={[Math.max(1, obj.scale.x / 2), 0.1, Math.max(1, obj.scale.z / 2)]} />;
      default:
        return <CuboidCollider args={[0.5, 0.5, 0.5]} />;
    }
  })();

  return (
    <RigidBody
      ref={bodyRef}
      position={[obj.position.x, obj.position.y, obj.position.z]}
      mass={obj.type === 'plane' ? 0 : obj.mass}
      friction={obj.friction}
      restitution={obj.restitution}
      linearDamping={0.01}
      angularDamping={0.01}
      onClick={onSelect}
    >
      {geometry && materialRef.current && (
        <mesh ref={meshRef} geometry={geometry} material={materialRef.current} castShadow receiveShadow />
      )}
      {colliderElement}
      {isSelected && (
        <mesh position={[0, 0, 0]}>
          <boxGeometry
            args={[
              obj.scale.x + 0.1,
              obj.scale.y + 0.1,
              obj.scale.z + 0.1,
            ]}
          />
          <meshBasicMaterial
            color={0x00ff00}
            wireframe
            transparent
            opacity={0.5}
          />
        </mesh>
      )}
    </RigidBody>
  );
}

// Creature renderer (simplified)
function CreatureRenderer({ creature }: { creature: CreatureGenome }) {
  const groupRef = useRef<THREE.Group>(null);

  return (
    <group ref={groupRef} position={[0, 5, 0]}>
      {creature.segments.map((segment) => (
        <mesh key={segment.id} position={[segment.offset.x, segment.offset.y, segment.offset.z]}>
          <sphereGeometry args={[segment.dimensions.x / 2, 16, 16]} />
          <meshPhongMaterial color={segment.color} />
        </mesh>
      ))}
    </group>
  );
}

// Main scene component
function SceneContent({
  objects,
  creatures,
  paused,
  gravity,
  debugMode,
}: Omit<PhysicsSceneProps, 'onObjectsUpdate'>) {
  const { scene } = useThree();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    // Setup lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.6);
    directionalLight.position.set(10, 20, 10);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;

    scene.add(ambientLight);
    scene.add(directionalLight);

    // Background
    scene.background = new THREE.Color(0x1a1a2e);
    scene.fog = new THREE.Fog(0x1a1a2e, 100, 500);

    return () => {
      scene.remove(ambientLight);
      scene.remove(directionalLight);
    };
  }, [scene]);

  return (
    <>
      <PerspectiveCamera makeDefault position={[15, 15, 15]} />
      <OrbitControls />
      
      <Physics gravity={[gravity?.x ?? 0, gravity?.y ?? -9.81, gravity?.z ?? 0]} paused={paused}>
        {objects.map((obj) => (
          <PhysicsObjectRenderer
            key={obj.id}
            obj={obj}
            isSelected={selectedId === obj.id}
            onSelect={() => setSelectedId(obj.id)}
          />
        ))}

        {creatures.map((creature) => (
          <CreatureRenderer key={creature.id} creature={creature} />
        ))}
      </Physics>

      {debugMode && (
        <gridHelper args={[100, 100]} position={[0, -0.1, 0]} />
      )}
    </>
  );
}

export function PhysicsScene({
  objects,
  creatures,
  paused,
  gravity,
  onObjectsUpdate,
  debugMode,
}: PhysicsSceneProps) {
  return (
    <Canvas
      shadows
      camera={{ position: [15, 15, 15], fov: 50 }}
      style={{ width: '100%', height: '100%' }}
    >
      <SceneContent
        objects={objects}
        creatures={creatures}
        paused={paused}
        gravity={gravity}
        debugMode={debugMode}
      />
    </Canvas>
  );
}
