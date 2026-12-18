import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, Text } from '@react-three/drei';
import * as THREE from 'three';
import { MatrixVisualState } from '../../../types/algorithm';
import { getPalette3D, SemanticRole } from './palette3d';

function QueenPiece({
  position,
  color,
  emissive,
  lift,
}: {
  position: [number, number, number];
  color: string;
  emissive: string;
  lift: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.y = lift ? 0.55 + Math.sin(clock.elapsedTime * 5) * 0.1 : 0.25;
  });

  return (
    <group ref={ref} position={position}>
      <mesh position={[0, 0.32, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.32, 0.62, 16]} />
        <meshStandardMaterial color={color} emissive={emissive} emissiveIntensity={0.4} metalness={0.25} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.78, 0]} castShadow>
        <coneGeometry args={[0.22, 0.38, 12]} />
        <meshStandardMaterial color={color} emissive={emissive} emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0, 1.04, 0]} castShadow>
        <sphereGeometry args={[0.11, 12, 12]} />
        <meshStandardMaterial color="#facc15" emissive="#facc15" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

export function Board3DScene({
  state,
  theme,
  isTestMode,
  onCellClick,
}: {
  state: MatrixVisualState;
  theme: 'dark' | 'light';
  isTestMode: boolean;
  onCellClick?: (cellKey: string) => void;
}) {
  const palette = getPalette3D(theme);
  const { rows, cols, cells, activeCell, rejectCells = [], doneCells = [], mode } = state;
  const spacing = 1.25;
  const startX = -((cols - 1) * spacing) / 2;
  const startZ = -((rows - 1) * spacing) / 2;

  const hasCoord = (list: [number, number][], r: number, c: number) =>
    list.some(([rr, cc]) => rr === r && cc === c);

  return (
    <group>
      {/* Elevated Board Plinth */}
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <boxGeometry args={[cols * spacing + 0.5, 0.16, rows * spacing + 0.5]} />
        <meshStandardMaterial color={palette.floor} roughness={0.7} />
      </mesh>

      {cells.map((row, r) =>
        row.map((val, c) => {
          const isDarkSq = (r + c) % 2 === 1;
          let role: SemanticRole = 'default';
          if (hasCoord(rejectCells, r, c)) role = 'reject';
          else if (activeCell && activeCell[0] === r && activeCell[1] === c) role = 'active';
          else if (hasCoord(doneCells, r, c)) role = 'done';

          const mat = palette.colors[role];
          const tileColor =
            role !== 'default'
              ? mat.color
              : isDarkSq
                ? theme === 'dark'
                  ? '#092415'
                  : '#b9d8c3'
                : theme === 'dark'
                  ? '#124226'
                  : '#ffffff';

          const x = startX + c * spacing;
          const z = startZ + r * spacing;

          return (
            <group
              key={`${r}-${c}`}
              position={[x, 0.16, z]}
              onClick={(e) => {
                if (!isTestMode) return;
                e.stopPropagation();
                onCellClick?.(`${r}-${c}`);
              }}
            >
              <mesh position={[0, 0.08, 0]} receiveShadow>
                <boxGeometry args={[1.15, 0.16, 1.15]} />
                <meshStandardMaterial
                  color={tileColor}
                  emissive={role !== 'default' ? mat.emissive : '#000000'}
                  emissiveIntensity={role !== 'default' ? mat.emissiveIntensity : 0}
                />
              </mesh>

              {val === '♛' && (
                <QueenPiece
                  position={[0, 0.16, 0]}
                  color={role === 'reject' ? palette.colors.reject.color : palette.colors.done.color}
                  emissive={role === 'reject' ? palette.colors.reject.emissive : palette.colors.done.emissive}
                  lift={role === 'active' || role === 'reject'}
                />
              )}

              {mode === 'sudoku' && val !== null && (
                <Billboard position={[0, 0.55, 0]}>
                  <Text fontSize={0.44} color={palette.ink} anchorX="center" anchorY="middle">
                    {String(val)}
                  </Text>
                </Billboard>
              )}
            </group>
          );
        })
      )}
    </group>
  );
}
