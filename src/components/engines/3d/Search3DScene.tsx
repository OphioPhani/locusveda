import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, Text } from '@react-three/drei';
import * as THREE from 'three';
import { ArrayVisualState, StepFrame } from '../../../types/algorithm';
import { getPalette3D, SemanticRole } from './palette3d';

function TargetBeacon({ x }: { x: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.y = 1.9 + Math.sin(clock.elapsedTime * 3.5) * 0.16;
    ref.current.rotation.y += 0.03;
  });
  return (
    <mesh ref={ref} position={[x, 1.9, 0]} castShadow>
      <octahedronGeometry args={[0.32, 0]} />
      <meshStandardMaterial color="#facc15" emissive="#facc15" emissiveIntensity={0.65} />
    </mesh>
  );
}

export function Search3DScene({
  frame,
  state,
  theme,
  isTestMode,
  onElementClick,
}: {
  frame: StepFrame;
  state: ArrayVisualState;
  theme: 'dark' | 'light';
  isTestMode: boolean;
  onElementClick?: (index: number) => void;
}) {
  const { values, target, eliminated = [], labels = {} } = state;
  const palette = getPalette3D(theme);
  const spacing = 1.2;
  const startX = -((values.length - 1) * spacing) / 2;

  return (
    <group>
      {/* Track Rail */}
      <mesh position={[0, 0.05, 0]} receiveShadow>
        <boxGeometry args={[values.length * spacing + 0.8, 0.1, 1.6]} />
        <meshStandardMaterial color={palette.floor} roughness={0.8} />
      </mesh>

      {target !== undefined && (
        <Billboard position={[0, 3.2, -1.2]}>
          <Text fontSize={0.45} color={palette.colors.pivot.color} anchorX="center" anchorY="middle">
            {`TARGET = ${target}`}
          </Text>
        </Billboard>
      )}

      {values.map((val, idx) => {
        const isElim = eliminated.includes(idx);
        let role: SemanticRole = 'default';
        if (frame.swapOrRejectIndices.includes(idx)) role = 'reject';
        else if (frame.doneIndices.includes(idx)) role = 'done';
        else if (frame.pivotOrTargetIndices.includes(idx)) role = 'pivot';
        else if (frame.activeIndices.includes(idx)) role = 'active';

        const mat = palette.colors[role];
        const x = startX + idx * spacing;
        const y = isElim ? 0.15 : 0.45;
        const showBeacon = frame.pivotOrTargetIndices.includes(idx);

        return (
          <group
            key={idx}
            position={[x, 0, 0]}
            onClick={(e) => {
              if (!isTestMode) return;
              e.stopPropagation();
              onElementClick?.(idx);
            }}
          >
            <mesh position={[0, y, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.92, isElim ? 0.28 : 0.72, 0.92]} />
              <meshStandardMaterial
                color={mat.color}
                emissive={mat.emissive}
                emissiveIntensity={isElim ? 0.04 : mat.emissiveIntensity}
                transparent={isElim}
                opacity={isElim ? 0.35 : 1}
              />
            </mesh>
            {showBeacon && <TargetBeacon x={0} />}
            <Billboard position={[0, y + 0.62, 0]}>
              <Text
                fontSize={0.38}
                color={palette.ink}
                fillOpacity={isElim ? 0.35 : 1}
                anchorX="center"
                anchorY="middle"
              >
                {String(val)}
              </Text>
            </Billboard>
            {labels[idx] && (
              <Billboard position={[0, 1.48, 0]}>
                <Text fontSize={0.26} color={palette.colors.pivot.color} anchorX="center" anchorY="middle">
                  {labels[idx]}
                </Text>
              </Billboard>
            )}
            <Billboard position={[0, 0.14, 0.96]}>
              <Text
                fontSize={0.22}
                color={palette.ink}
                fillOpacity={0.8}
                anchorX="center"
                anchorY="middle"
                renderOrder={10}
                material-depthTest={false}
                material-depthWrite={false}
              >
                {`[${idx}]`}
              </Text>
            </Billboard>
          </group>
        );
      })}
    </group>
  );
}
