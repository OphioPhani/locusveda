import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, Text } from '@react-three/drei';
import * as THREE from 'three';
import { ArrayVisualState, StepFrame } from '../../../types/algorithm';
import { getPalette3D, SemanticRole } from './palette3d';

interface PillarProps {
  index: number;
  value: number;
  height: number;
  targetX: number;
  zArcTarget: number;
  role: SemanticRole;
  theme: 'dark' | 'light';
  label?: string;
  isSelectedFirst: boolean;
  isTestMode: boolean;
  onClick: () => void;
}

function Pillar({
  index,
  value,
  height,
  targetX,
  zArcTarget,
  role,
  theme,
  label,
  isSelectedFirst,
  isTestMode,
  onClick,
}: PillarProps) {
  const groupRef = useRef<THREE.Group>(null);
  const palette = getPalette3D(theme);
  const mat = palette.colors[isSelectedFirst && role === 'default' ? 'active' : role];

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const lerpSpeed = Math.min(1, delta * 12);
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, lerpSpeed);
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, zArcTarget, lerpSpeed);
  });

  return (
    <group
      ref={groupRef}
      position={[targetX, 0, zArcTarget]}
      onClick={(e) => {
        if (!isTestMode) return;
        e.stopPropagation();
        onClick();
      }}
    >
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.78, height, 0.78]} />
        <meshStandardMaterial
          color={mat.color}
          emissive={mat.emissive}
          emissiveIntensity={mat.emissiveIntensity}
          roughness={0.35}
          metalness={0.18}
        />
      </mesh>

      <Billboard position={[0, height + 0.45, 0]}>
        <Text fontSize={0.42} color={palette.ink} anchorX="center" anchorY="middle">
          {String(value)}
        </Text>
      </Billboard>

      {label && (
        <Billboard position={[0, height + 0.92, 0]}>
          <Text fontSize={0.28} color={palette.colors.pivot.color} anchorX="center" anchorY="middle">
            {label}
          </Text>
        </Billboard>
      )}

      <Billboard position={[0, 0.08, 0.72]}>
        <Text
          fontSize={0.24}
          color={palette.ink}
          fillOpacity={0.82}
          anchorX="center"
          anchorY="middle"
          renderOrder={10}
          material-depthTest={false}
          material-depthWrite={false}
        >
          {`[${index}]`}
        </Text>
      </Billboard>
    </group>
  );
}

export function Sorting3DScene({
  frame,
  state,
  theme,
  isTestMode,
  selectedFirstIndex,
  onElementClick,
}: {
  frame: StepFrame;
  state: ArrayVisualState;
  theme: 'dark' | 'light';
  isTestMode: boolean;
  selectedFirstIndex: number | null;
  onElementClick?: (index: number) => void;
}) {
  const { values, labels = {}, swapPair } = state;
  const maxVal = Math.max(...values, 1);
  const spacing = 1.15;
  const startX = -((values.length - 1) * spacing) / 2;

  return (
    <group>
      {values.map((val, idx) => {
        let role: SemanticRole = 'default';
        if (frame.swapOrRejectIndices.includes(idx)) role = 'reject';
        else if (frame.doneIndices.includes(idx)) role = 'done';
        else if (frame.pivotOrTargetIndices.includes(idx)) role = 'pivot';
        else if (frame.activeIndices.includes(idx)) role = 'active';

        let zArc = 0;
        if (swapPair) {
          if (swapPair[0] === idx) zArc = 0.85;
          else if (swapPair[1] === idx) zArc = -0.85;
        }

        const h = Math.max(0.6, (Math.max(val, 1) / maxVal) * 4.8);
        return (
          <Pillar
            key={idx}
            index={idx}
            value={val}
            height={h}
            targetX={startX + idx * spacing}
            zArcTarget={zArc}
            role={role}
            theme={theme}
            label={labels[idx]}
            isSelectedFirst={selectedFirstIndex === idx}
            isTestMode={isTestMode}
            onClick={() => onElementClick?.(idx)}
          />
        );
      })}
    </group>
  );
}
