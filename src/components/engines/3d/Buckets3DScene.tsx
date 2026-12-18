import { Billboard, Text } from '@react-three/drei';
import { BucketVisualState, StepFrame } from '../../../types/algorithm';
import { getPalette3D, SemanticRole } from './palette3d';

export function Buckets3DScene({
  frame,
  state,
  theme,
  isTestMode,
  onBucketClick,
}: {
  frame: StepFrame;
  state: BucketVisualState;
  theme: 'dark' | 'light';
  isTestMode: boolean;
  onBucketClick?: (bucketIdx: number) => void;
}) {
  const { buckets, activeBucket, hashFormula } = state;
  const palette = getPalette3D(theme);
  const count = buckets.length;
  const radius = Math.max(4.2, count * 0.52);

  return (
    <group>
      {hashFormula && (
        <Billboard position={[0, 4.3, -1]}>
          <Text fontSize={0.34} color={palette.colors.pivot.color} anchorX="center" anchorY="middle">
            {hashFormula}
          </Text>
        </Billboard>
      )}

      {buckets.map((bucket, idx) => {
        const angle = count === 1 ? 0 : ((idx / (count - 1)) - 0.5) * Math.PI * 0.85;
        const x = Math.sin(angle) * radius;
        const z = -Math.cos(angle) * radius + radius * 0.65;

        const key = `b-${idx}`;
        let role: SemanticRole = 'default';
        if (frame.swapOrRejectIndices.includes(key)) role = 'reject';
        else if (frame.pivotOrTargetIndices.includes(key) || activeBucket === idx) role = 'pivot';
        else if (frame.doneIndices.includes(key)) role = 'done';

        const mat = palette.colors[role];

        return (
          <group
            key={idx}
            position={[x, 0, z]}
            onClick={(e) => {
              if (!isTestMode) return;
              e.stopPropagation();
              onBucketClick?.(idx);
            }}
          >
            {/* Tray base */}
            <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.1, 0.22, 1.1]} />
              <meshStandardMaterial
                color={mat.color}
                emissive={mat.emissive}
                emissiveIntensity={mat.emissiveIntensity}
              />
            </mesh>

            {/* Stacked items inside bucket */}
            {bucket.items.map((item, j) => (
              <group key={j} position={[0, 0.52 + j * 0.58, 0]}>
                <mesh castShadow>
                  <boxGeometry args={[0.74, 0.46, 0.74]} />
                  <meshStandardMaterial
                    color={palette.colors.done.color}
                    emissive={palette.colors.done.emissive}
                    emissiveIntensity={0.28}
                  />
                </mesh>
                <Billboard position={[0, 0, 0.52]}>
                  <Text fontSize={0.28} color={palette.ink} anchorX="center" anchorY="middle">
                    {String(item.value)}
                  </Text>
                </Billboard>
              </group>
            ))}

            <Billboard position={[0, 0.2, 0.88]}>
              <Text fontSize={0.23} color={palette.ink} anchorX="center" anchorY="middle">
                {bucket.label}
              </Text>
            </Billboard>
          </group>
        );
      })}
    </group>
  );
}
