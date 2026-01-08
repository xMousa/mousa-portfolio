"use client";

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

export default function FloatingIcon({ color, position }: { color: string, position: [number, number, number] }) {
    const mesh = useRef<THREE.Mesh>(null);

    // Random rotation speed
    const speed = useMemo(() => Math.random() * 0.5 + 0.5, []);

    useFrame((state, delta) => {
        if (mesh.current) {
            mesh.current.rotation.x += delta * speed;
            mesh.current.rotation.y += delta * speed * 0.5;
        }
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
            <mesh ref={mesh} position={position}>
                <icosahedronGeometry args={[0.8, 0]} />
                <meshStandardMaterial
                    color={color}
                    roughness={0.2}
                    metalness={0.8}
                    emissive={color}
                    emissiveIntensity={0.5}
                />
            </mesh>
        </Float>
    );
}
