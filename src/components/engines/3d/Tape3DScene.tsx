import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, Text } from '@react-three/drei';
import * as THREE from 'three';
import { StepFrame, TapeVisualState } from '../../../types/algorithm';
import { getPalette3D, SemanticRole } from './palette3d';

interface Tape3DSceneProps {
  frame: StepFrame;
  state: TapeVisualState;
  theme: 'dark' | 'light';
}

export function Tape3DScene({ frame, state, theme }: Tape3DSceneProps) {
  const { text, pattern, offset, compareIndex, matches, auxTable } = state;
  const palette = getPalette3D(theme);
  const patternRailRef = useRef<THREE.Group>(null);

  const spacing = text.length > 14 ? 0.72 : 0.92;
  const tileW = spacing * 0.84;
  const startX = -((Math.max(text.length, 1) - 1) * spacing) / 2;
  const targetOffsetX = startX + offset * spacing;

  useFrame((_, delta) => {
    if (!patternRailRef.current) return;
    const lerpSpeed = Math.min(1, delta * 11);
    patternRailRef.current.position.x = THREE.MathUtils.lerp(
      patternRailRef.current.position.x,
      targetOffsetX,
      lerpSpeed
    );
  });

  const isInMatch = (idx: number) =>
    matches.some((m) => idx >= m && idx < m + pattern.length);

  const activeTextIdx = compareIndex !== undefined ? offset + compareIndex : -1;
  const activeBeamX = activeTextIdx >= 0 ? startX + activeTextIdx * spacing : null;
  const activeIsReject = frame.swapOrRejectIndices.includes(activeTextIdx);
  const activeIsPivot = frame.pivotOrTargetIndices.includes(activeTextIdx);

  const beamColor = activeIsReject
    ? palette.colors.reject.color
    : activeIsPivot
      ? palette.colors.pivot.color
      : palette.colors.active.color;

  const auxSpacing = auxTable && auxTable.headers.length > 10 ? 0.72 : 0.92;
  const auxStartX = auxTable
    ? -((Math.max(auxTable.headers.length, 1) - 1) * auxSpacing) / 2
    : 0;

  return (
    <group>
      {/* Back/Upper Text Rail */}
      <group position={[0, 1.75, -0.95]}>
        <Billboard position={[startX - tileW * 0.95, 0, 0]}>
          <Text
            fontSize={0.22}
            color={palette.colors.pivot.color}
            anchorX="right"
            anchorY="middle"
            renderOrder={10}
            material-depthTest={false}
            material-depthWrite={false}
          >
            TEXT
          </Text>
        </Billboard>

        {/* Subtle track backing */}
        <mesh position={[0, -0.44, 0]} receiveShadow>
          <boxGeometry args={[Math.max(text.length, 1) * spacing + 0.5, 0.08, 0.92]} />
          <meshStandardMaterial color={palette.grid} transparent opacity={0.35} />
        </mesh>

        {text.split('').map((ch, idx) => {
          let role: SemanticRole = 'default';
          if (frame.swapOrRejectIndices.includes(idx)) role = 'reject';
          else if (frame.doneIndices.includes(idx) || isInMatch(idx)) role = 'done';
          else if (frame.pivotOrTargetIndices.includes(idx)) role = 'pivot';
          else if (frame.activeIndices.includes(idx)) role = 'active';

          const mat = palette.colors[role];
          const x = startX + idx * spacing;

          return (
            <group key={`t-${idx}`} position={[x, 0, 0]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[tileW, 0.74, 0.62]} />
                <meshStandardMaterial
                  color={mat.color}
                  emissive={mat.emissive}
                  emissiveIntensity={mat.emissiveIntensity}
                  roughness={0.32}
                  metalness={0.18}
                />
              </mesh>
              <Billboard position={[0, 0.02, 0.44]}>
                <Text
                  fontSize={spacing < 0.8 ? 0.28 : 0.34}
                  color={palette.ink}
                  anchorX="center"
                  anchorY="middle"
                  renderOrder={10}
                  material-depthTest={false}
                  material-depthWrite={false}
                >
                  {ch}
                </Text>
              </Billboard>
              <Billboard position={[0, 0.58, 0]}>
                <Text
                  fontSize={0.18}
                  color={palette.ink}
                  fillOpacity={0.68}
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

      {/* Active Comparison Connector Beam */}
      {activeBeamX !== null && (
        <mesh position={[activeBeamX, 1.22, -0.08]} rotation={[Math.atan2(1.7, 1.05), 0, 0]}>
          <cylinderGeometry args={[0.045, 0.045, 1.98, 10]} />
          <meshStandardMaterial color={beamColor} emissive={beamColor} emissiveIntensity={0.65} />
        </mesh>
      )}

      {/* Front Sliding Pattern Rail */}
      <group ref={patternRailRef} position={[targetOffsetX, 0.68, 0.75]}>
        <Billboard position={[-tileW * 0.95, 0, 0]}>
          <Text
            fontSize={0.22}
            color={palette.colors.active.color}
            anchorX="right"
            anchorY="middle"
            renderOrder={10}
            material-depthTest={false}
            material-depthWrite={false}
          >
            {`PAT (s=${offset})`}
          </Text>
        </Billboard>

        {/* Glowing Yellow alignment window bar */}
        <mesh position={[((Math.max(pattern.length, 1) - 1) * spacing) / 2, -0.42, 0]}>
          <boxGeometry args={[Math.max(pattern.length, 1) * spacing + 0.12, 0.09, 0.78]} />
          <meshStandardMaterial
            color={palette.colors.pivot.color}
            emissive={palette.colors.pivot.emissive}
            emissiveIntensity={0.45}
          />
        </mesh>

        {pattern.split('').map((ch, j) => {
          const tIdx = offset + j;
          let role: SemanticRole = 'default';
          if (frame.swapOrRejectIndices.includes(tIdx)) role = 'reject';
          else if (frame.doneIndices.includes(tIdx)) role = 'done';
          else if (j === compareIndex) role = 'active';
          else if (frame.pivotOrTargetIndices.includes(tIdx)) role = 'pivot';

          const mat = palette.colors[role];
          const x = j * spacing;

          return (
            <group key={`p-${j}`} position={[x, 0, 0]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[tileW, 0.66, 0.56]} />
                <meshStandardMaterial
                  color={mat.color}
                  emissive={mat.emissive}
                  emissiveIntensity={mat.emissiveIntensity}
                  roughness={0.3}
                  metalness={0.2}
                />
              </mesh>
              <Billboard position={[0, 0.02, 0.4]}>
                <Text
                  fontSize={spacing < 0.8 ? 0.26 : 0.32}
                  color={palette.ink}
                  anchorX="center"
                  anchorY="middle"
                  renderOrder={10}
                  material-depthTest={false}
                  material-depthWrite={false}
                >
                  {ch}
                </Text>
              </Billboard>
            </group>
          );
        })}
      </group>

      {/* Auxiliary Table Strip (LPS / Rolling Hash / Bad-Char Shift) */}
      {auxTable && auxTable.headers.length > 0 && (
        <group position={[0, 0.25, 2.3]}>
          <Billboard position={[0, 0.58, -0.25]}>
            <Text
              fontSize={0.22}
              color={palette.colors.pivot.color}
              anchorX="center"
              anchorY="middle"
              renderOrder={10}
              material-depthTest={false}
              material-depthWrite={false}
            >
              {auxTable.title}
            </Text>
          </Billboard>
          {auxTable.headers.map((hdr, idx) => {
            const x = auxStartX + idx * auxSpacing;
            const val = auxTable.values[idx] ?? '';
            return (
              <group key={`aux-${idx}`} position={[x, 0, 0]}>
                <mesh receiveShadow>
                  <boxGeometry args={[auxSpacing * 0.86, 0.3, 0.54]} />
                  <meshStandardMaterial
                    color={palette.colors.pivot.color}
                    emissive={palette.colors.pivot.emissive}
                    emissiveIntensity={0.22}
                    roughness={0.45}
                  />
                </mesh>
                <Billboard position={[0, 0.28, 0.05]}>
                  <Text
                    fontSize={0.16}
                    color={palette.ink}
                    fillOpacity={0.78}
                    anchorX="center"
                    anchorY="middle"
                    renderOrder={10}
                    material-depthTest={false}
                    material-depthWrite={false}
                  >
                    {hdr}
                  </Text>
                </Billboard>
                <Billboard position={[0, 0.02, 0.36]}>
                  <Text
                    fontSize={0.22}
                    color={palette.ink}
                    anchorX="center"
                    anchorY="middle"
                    renderOrder={10}
                    material-depthTest={false}
                    material-depthWrite={false}
                  >
                    {String(val)}
                  </Text>
                </Billboard>
              </group>
            );
          })}
        </group>
      )}
    </group>
  );
}
