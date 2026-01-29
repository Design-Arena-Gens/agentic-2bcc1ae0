'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Text3D, Center, Environment } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'

function Elephant({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null)

  return (
    <group ref={meshRef} position={position}>
      {/* Body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.5, 1.2, 2]} />
        <meshStandardMaterial color="#a0a0a0" />
      </mesh>
      {/* Head */}
      <mesh position={[0, 0.5, 1.2]}>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshStandardMaterial color="#a8a8a8" />
      </mesh>
      {/* Trunk */}
      <mesh position={[0, 0, 1.8]} rotation={[0.5, 0, 0]}>
        <cylinderGeometry args={[0.15, 0.2, 1, 16]} />
        <meshStandardMaterial color="#989898" />
      </mesh>
      {/* Ears */}
      <mesh position={[-0.6, 0.7, 1.2]}>
        <boxGeometry args={[0.1, 0.8, 0.8]} />
        <meshStandardMaterial color="#909090" />
      </mesh>
      <mesh position={[0.6, 0.7, 1.2]}>
        <boxGeometry args={[0.1, 0.8, 0.8]} />
        <meshStandardMaterial color="#909090" />
      </mesh>
      {/* Eyes */}
      <mesh position={[-0.25, 0.7, 1.6]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="#000000" emissive="#ffffff" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0.25, 0.7, 1.6]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="#000000" emissive="#ffffff" emissiveIntensity={0.5} />
      </mesh>
      {/* Legs */}
      <mesh position={[-0.5, -0.8, 0.6]}>
        <cylinderGeometry args={[0.2, 0.2, 0.8, 16]} />
        <meshStandardMaterial color="#808080" />
      </mesh>
      <mesh position={[0.5, -0.8, 0.6]}>
        <cylinderGeometry args={[0.2, 0.2, 0.8, 16]} />
        <meshStandardMaterial color="#808080" />
      </mesh>
      <mesh position={[-0.5, -0.8, -0.6]}>
        <cylinderGeometry args={[0.2, 0.2, 0.8, 16]} />
        <meshStandardMaterial color="#808080" />
      </mesh>
      <mesh position={[0.5, -0.8, -0.6]}>
        <cylinderGeometry args={[0.2, 0.2, 0.8, 16]} />
        <meshStandardMaterial color="#808080" />
      </mesh>
    </group>
  )
}

function Bear({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null)

  return (
    <group ref={meshRef} position={position}>
      {/* Body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.2, 1.5, 1.5]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      {/* Head */}
      <mesh position={[0, 1, 0]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#A0522D" />
      </mesh>
      {/* Ears */}
      <mesh position={[-0.35, 1.4, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      <mesh position={[0.35, 1.4, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      {/* Snout */}
      <mesh position={[0, 0.8, 0.4]}>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshStandardMaterial color="#D2691E" />
      </mesh>
      {/* Eyes */}
      <mesh position={[-0.15, 1.1, 0.4]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#000000" emissive="#ffffff" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0.15, 1.1, 0.4]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#000000" emissive="#ffffff" emissiveIntensity={0.5} />
      </mesh>
      {/* Legs */}
      <mesh position={[-0.4, -0.9, 0.4]}>
        <cylinderGeometry args={[0.18, 0.18, 0.8, 16]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      <mesh position={[0.4, -0.9, 0.4]}>
        <cylinderGeometry args={[0.18, 0.18, 0.8, 16]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      <mesh position={[-0.4, -0.9, -0.4]}>
        <cylinderGeometry args={[0.18, 0.18, 0.8, 16]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      <mesh position={[0.4, -0.9, -0.4]}>
        <cylinderGeometry args={[0.18, 0.18, 0.8, 16]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
    </group>
  )
}

function Dog({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null)

  return (
    <group ref={meshRef} position={position}>
      {/* Body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.8, 0.6, 1.2]} />
        <meshStandardMaterial color="#D2691E" />
      </mesh>
      {/* Head */}
      <mesh position={[0, 0.3, 0.8]}>
        <boxGeometry args={[0.5, 0.5, 0.6]} />
        <meshStandardMaterial color="#CD853F" />
      </mesh>
      {/* Snout */}
      <mesh position={[0, 0.1, 1.2]}>
        <boxGeometry args={[0.3, 0.25, 0.4]} />
        <meshStandardMaterial color="#F4A460" />
      </mesh>
      {/* Nose */}
      <mesh position={[0, 0.1, 1.42]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      {/* Ears */}
      <mesh position={[-0.25, 0.6, 0.7]} rotation={[0, 0, -0.3]}>
        <boxGeometry args={[0.15, 0.4, 0.1]} />
        <meshStandardMaterial color="#A0522D" />
      </mesh>
      <mesh position={[0.25, 0.6, 0.7]} rotation={[0, 0, 0.3]}>
        <boxGeometry args={[0.15, 0.4, 0.1]} />
        <meshStandardMaterial color="#A0522D" />
      </mesh>
      {/* Eyes */}
      <mesh position={[-0.15, 0.4, 1.05]}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshStandardMaterial color="#000000" emissive="#ffffff" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0.15, 0.4, 1.05]}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshStandardMaterial color="#000000" emissive="#ffffff" emissiveIntensity={0.5} />
      </mesh>
      {/* Legs */}
      <mesh position={[-0.3, -0.5, 0.4]}>
        <cylinderGeometry args={[0.1, 0.1, 0.6, 16]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      <mesh position={[0.3, -0.5, 0.4]}>
        <cylinderGeometry args={[0.1, 0.1, 0.6, 16]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      <mesh position={[-0.3, -0.5, -0.4]}>
        <cylinderGeometry args={[0.1, 0.1, 0.6, 16]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      <mesh position={[0.3, -0.5, -0.4]}>
        <cylinderGeometry args={[0.1, 0.1, 0.6, 16]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      {/* Tail */}
      <mesh position={[0, 0.2, -0.7]} rotation={[0.5, 0, 0]}>
        <cylinderGeometry args={[0.08, 0.05, 0.5, 16]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
    </group>
  )
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [8, 5, 8], fov: 50 }}
      style={{ background: 'linear-gradient(to bottom, #87CEEB, #98D8E8)' }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
      <pointLight position={[-10, -10, -5]} intensity={0.5} />

      <Elephant position={[-3, -1, 0]} />
      <Bear position={[0, -1, 0]} />
      <Dog position={[3, -1.2, 0]} />

      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#90EE90" />
      </mesh>

      {/* Trees */}
      <mesh position={[-6, -1, -3]}>
        <cylinderGeometry args={[0.3, 0.3, 2, 16]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      <mesh position={[-6, 0.5, -3]}>
        <coneGeometry args={[1.5, 2, 16]} />
        <meshStandardMaterial color="#228B22" />
      </mesh>

      <mesh position={[6, -1, -3]}>
        <cylinderGeometry args={[0.3, 0.3, 2, 16]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      <mesh position={[6, 0.5, -3]}>
        <coneGeometry args={[1.5, 2, 16]} />
        <meshStandardMaterial color="#228B22" />
      </mesh>

      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minDistance={5}
        maxDistance={20}
      />
    </Canvas>
  )
}
