import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const BeltSegment = React.forwardRef(({ position }, ref) => {
  return (
    <mesh ref={ref} position={position} castShadow receiveShadow>
      <boxGeometry args={[1.6, 0.12, 0.8]} />
      <meshStandardMaterial
        color="#1d2540"
        metalness={0.6}
        roughness={0.2}
        emissive="#0b1230"
      />
    </mesh>
  );
});

BeltSegment.displayName = "BeltSegment";

const ConveyorScene = () => {
  const beltRef = useRef([]);
  const rollersRef = useRef([]);
  const { segments, rollers } = useMemo(() => {
    const segmentsCount = 10;
    const rollerCount = 8;
    return {
      segments: Array.from({ length: segmentsCount }).map((_, index) => ({
        id: `segment-${index}`,
        position: new THREE.Vector3(0, 0, index * -0.9)
      })),
      rollers: Array.from({ length: rollerCount }).map((_, index) => ({
        id: `roller-${index}`,
        position: new THREE.Vector3(0, -0.1, index * -1.2)
      }))
    };
  }, []);

  useFrame(({ clock, camera }) => {
    const time = clock.getElapsedTime();
    const speed = 0.02;

    beltRef.current.forEach((segment) => {
      if (!segment) return;
      segment.position.z += speed;
      if (segment.position.z > 1) {
        segment.position.z = -7.5;
      }
    });

    rollersRef.current.forEach((roller) => {
      if (!roller) return;
      roller.rotation.x += 0.08;
    });

    camera.position.x = Math.sin(time * 0.2) * 0.8;
    camera.position.y = 2.4 + Math.sin(time * 0.15) * 0.15;
    camera.lookAt(0, 0, -3);
  });

  return (
    <group position={[0, -0.6, 0]}>
      <mesh position={[0, -0.25, -3]} receiveShadow>
        <boxGeometry args={[3.2, 0.4, 9]} />
        <meshStandardMaterial color="#0c1128" metalness={0.7} roughness={0.3} />
      </mesh>
      {segments.map((segment, index) => (
        <BeltSegment
          key={segment.id}
          position={segment.position}
          ref={(el) => {
            beltRef.current[index] = el;
          }}
        />
      ))}
      {rollers.map((roller, index) => (
        <mesh
          key={roller.id}
          position={roller.position}
          rotation={[Math.PI / 2, 0, 0]}
          ref={(el) => {
            rollersRef.current[index] = el;
          }}
        >
          <cylinderGeometry args={[0.22, 0.22, 1.7, 32]} />
          <meshStandardMaterial
            color="#243059"
            metalness={0.8}
            roughness={0.2}
            emissive="#101a3f"
          />
        </mesh>
      ))}
      <mesh position={[0, 0.6, -5]}>
        <boxGeometry args={[2.4, 0.6, 1.2]} />
        <meshStandardMaterial color="#1b2b57" metalness={0.7} roughness={0.2} />
      </mesh>
      <mesh position={[0.8, 1.2, -5]}>
        <boxGeometry args={[0.6, 0.4, 0.4]} />
        <meshStandardMaterial color="#ff8f3f" emissive="#ff6a00" emissiveIntensity={0.7} />
      </mesh>
    </group>
  );
};

export default ConveyorScene;
