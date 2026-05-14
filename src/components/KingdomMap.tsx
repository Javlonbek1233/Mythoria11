import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Float, Text, MeshDistortMaterial, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { KINGDOMS } from '../constants';
import { Kingdom } from '../types';

function Island({ kingdom, onSelect }: { kingdom: Kingdom; onSelect: (k: Kingdom) => void }) {
  const mesh = useRef<THREE.Mesh>(null);
  const [hovered, setHover] = useState(false);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y += 0.005;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group position={kingdom.coordinates}>
        <mesh
          ref={mesh}
          onPointerOver={() => setHover(true)}
          onPointerOut={() => setHover(false)}
          onClick={() => onSelect(kingdom)}
        >
          <icosahedronGeometry args={[1, 2]} />
          <MeshDistortMaterial
            color={hovered ? "#D4AF37" : (kingdom.id === 'obsidus' ? '#440000' : (kingdom.id === 'celestia' ? '#ffffff' : '#004444'))}
            distort={0.3}
            speed={2}
            roughness={0.2}
            metalness={0.8}
            emissive={hovered ? "#D4AF37" : "#000000"}
            emissiveIntensity={hovered ? 0.5 : 0}
          />
        </mesh>
        
        <Text
          position={[0, 1.5, 0]}
          fontSize={0.4}
          color="white"
          font="https://fonts.gstatic.com/s/cinzel/v11/uw09G967X-2vX2g.woff" // Simplified - ideally local or reliable CDN
          anchorX="center"
          anchorY="middle"
        >
          {kingdom.name}
        </Text>

        {/* Glow effect */}
        <pointLight intensity={hovered ? 2 : 0.5} color={kingdom.id === 'celestia' ? '#ffffff' : '#ff4e00'} />
      </group>
    </Float>
  );
}

export function KingdomMap({ onKingdomSelect }: { onKingdomSelect: (k: Kingdom) => void }) {
  return (
    <div className="w-full h-full min-h-[500px] bg-black relative">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 10, 20]} fov={50} />
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        {KINGDOMS.map(kingdom => (
          <Island key={kingdom.id} kingdom={kingdom} onSelect={onKingdomSelect} />
        ))}
        
        <OrbitControls 
          enablePan={false} 
          minDistance={10} 
          maxDistance={40} 
          autoRotate 
          autoRotateSpeed={0.5}
        />
        
        {/* Fog for depth */}
        <fog attach="fog" args={['#0A0B0E', 10, 50]} />
      </Canvas>
      
      <div className="absolute bottom-4 left-4 text-fantasy-gold/50 font-serif text-sm pointer-events-none">
        DRAG TO EXPLORE • CLICK TO ENTER
      </div>
    </div>
  );
}
