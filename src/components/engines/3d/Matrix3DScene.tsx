import { Billboard, Text } from '@react-three/drei';
import { MatrixVisualState } from '../../../types/algorithm';
import { getPalette3D, SemanticRole } from './palette3d';

export function Matrix3DScene({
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
  const { rows, cols, cells, activeCell, highlightCells = [], rejectCells = [], doneCells = [] } = state;

  let maxNum = 1;
  for (const row of cells) {
    for (const v of row) {
      if (typeof v === 'number' && v > maxNum && v < 90) maxNum = v;
    }
  }

  const spacing = 1.1;
  const startX = -((cols - 1) * spacing) / 2;
  const startZ = -((rows - 1) * spacing) / 2;

  const hasCoord = (list: [number, number][], r: number, c: number) =>
    list.some(([rr, cc]) => rr === r && cc === c);

  return (
    <group>
      {cells.map((row, r) =>
        row.map((val, c) => {
          let role: SemanticRole = 'default';
          if (hasCoord(rejectCells, r, c)) role = 'reject';
          else if (activeCell && activeCell[0] === r && activeCell[1] === c) role = 'active';
          else if (hasCoord(doneCells, r, c)) role = 'done';
          else if (hasCoord(highlightCells, r, c)) role = 'pivot';

          const mat = palette.colors[role];
          const numVal = typeof val === 'number' ? Math.min(val, maxNum) : val === 'T' ? 1 : 0;
          const height = Math.max(0.24, (numVal / Math.max(1, maxNum)) * 3.2 + 0.24);
          const x = startX + c * spacing;
          const z = startZ + r * spacing;

          return (
            <group
              key={`${r}-${c}`}
              position={[x, 0, z]}
              onClick={(e) => {
                if (!isTestMode) return;
                e.stopPropagation();
                onCellClick?.(`${r}-${c}`);
              }}
            >
              <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.88, height, 0.88]} />
                <meshStandardMaterial
                  color={mat.color}
                  emissive={mat.emissive}
                  emissiveIntensity={mat.emissiveIntensity}
                  roughness={0.35}
                />
              </mesh>
              <Billboard position={[0, height + 0.3, 0]}>
                <Text fontSize={0.26} color={palette.ink} anchorX="center" anchorY="middle">
                  {val === null ? '' : String(val)}
                </Text>
              </Billboard>
            </group>
          );
        })
      )}
    </group>
  );
}
