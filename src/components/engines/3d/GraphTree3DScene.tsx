import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, Text } from '@react-three/drei';
import * as THREE from 'three';
import { GraphVisualState, StepFrame } from '../../../types/algorithm';
import { getPalette3D, SemanticRole } from './palette3d';
import { computeTrimmedEdge3D, NODE_RADIUS_3D } from '../../../utils/graphGeometry';

function ActiveEdgeSpark({ from, to }: { from: THREE.Vector3; to: THREE.Vector3 }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = (clock.elapsedTime * 0.9) % 1;
    ref.current.position.lerpVectors(from, to, t);
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.13, 12, 12]} />
      <meshStandardMaterial color="#facc15" emissive="#facc15" emissiveIntensity={0.9} />
    </mesh>
  );
}

function PulseRing({ pos, color }: { pos: [number, number, number]; color: string }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const s = 1 + Math.sin(clock.elapsedTime * 4) * 0.14;
    ref.current.scale.set(s, s, s);
  });
  return (
    <mesh ref={ref} position={pos} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0.58, 0.72, 24]} />
      <meshBasicMaterial color={color} side={THREE.DoubleSide} />
    </mesh>
  );
}

export function GraphTree3DScene({
  frame,
  state,
  theme,
  isTestMode,
  onNodeClick,
}: {
  frame: StepFrame;
  state: GraphVisualState;
  theme: 'dark' | 'light';
  isTestMode: boolean;
  onNodeClick?: (nodeId: string) => void;
}) {
  const palette = getPalette3D(theme);

  const nodePositions = useMemo(() => {
    const map: Record<string, THREE.Vector3> = {};
    for (const n of state.nodes) {
      const x = ((n.x - 50) / 100) * 11;
      const y = ((100 - n.y) / 100) * 5.5 + 0.6;
      const isFocus =
        frame.activeIndices.includes(n.id) || frame.pivotOrTargetIndices.includes(n.id);
      const z = (n.z ?? 0) + (isFocus ? 0.45 : 0);
      map[n.id] = new THREE.Vector3(x, y, z);
    }
    return map;
  }, [state.nodes, frame.activeIndices, frame.pivotOrTargetIndices]);

  return (
    <group>
      {/* Perimeter-trimmed 3D Edges & Directional Cones */}
      {state.edges.map((e) => {
        const start = nodePositions[e.from];
        const end = nodePositions[e.to];
        if (!start || !end) return null;

        const geo = computeTrimmedEdge3D(start, end, {
          sphereRadius: NODE_RADIUS_3D,
          directed: e.directed,
          coneLen: 0.28,
        });
        if (!geo) return null;

        let edgeColor = palette.grid;
        let radius = 0.045;
        if (e.state === 'active') {
          edgeColor = palette.colors.active.color;
          radius = 0.085;
        } else if (e.state === 'mst' || e.state === 'path') {
          edgeColor = palette.colors.done.color;
          radius = 0.095;
        } else if (e.state === 'reject') {
          edgeColor = palette.colors.reject.color;
          radius = 0.06;
        }

        const label =
          e.capacity !== undefined ? `${e.flow ?? 0}/${e.capacity}` : e.weight !== undefined ? String(e.weight) : null;

        return (
          <group key={e.id}>
            <mesh position={geo.cylMid} quaternion={geo.quat}>
              <cylinderGeometry args={[radius, radius, geo.cylLen, 8]} />
              <meshStandardMaterial color={edgeColor} emissive={edgeColor} emissiveIntensity={e.state ? 0.35 : 0.05} />
            </mesh>
            {geo.conePos && (
              <mesh position={geo.conePos} quaternion={geo.quat}>
                <coneGeometry args={[radius * 2.6, geo.coneLen, 12]} />
                <meshStandardMaterial color={edgeColor} emissive={edgeColor} emissiveIntensity={e.state ? 0.45 : 0.15} />
              </mesh>
            )}
            {e.state === 'active' && <ActiveEdgeSpark from={geo.trimmedStart} to={geo.trimmedEnd} />}
            {label && (
              <Billboard position={[geo.labelPos.x, geo.labelPos.y + 0.26, geo.labelPos.z]}>
                <Text
                  fontSize={0.26}
                  color={palette.ink}
                  anchorX="center"
                  anchorY="middle"
                  renderOrder={10}
                  material-depthTest={false}
                  material-depthWrite={false}
                >
                  {label}
                </Text>
              </Billboard>
            )}
          </group>
        );
      })}

      {/* Nodes as 3D Spheres */}
      {state.nodes.map((n) => {
        const pos = nodePositions[n.id];
        if (!pos) return null;
        let role: SemanticRole = 'default';
        if (frame.swapOrRejectIndices.includes(n.id)) role = 'reject';
        else if (frame.activeIndices.includes(n.id)) role = 'active';
        else if (frame.pivotOrTargetIndices.includes(n.id)) role = 'pivot';
        else if (frame.doneIndices.includes(n.id)) role = 'done';

        const mat = palette.colors[role];
        const showRing = role === 'active' || role === 'pivot';

        return (
          <group
            key={n.id}
            position={[pos.x, pos.y, pos.z]}
            onClick={(e) => {
              if (!isTestMode) return;
              e.stopPropagation();
              onNodeClick?.(n.id);
            }}
          >
            <mesh castShadow>
              <sphereGeometry args={[NODE_RADIUS_3D, 20, 20]} />
              <meshStandardMaterial
                color={mat.color}
                emissive={mat.emissive}
                emissiveIntensity={mat.emissiveIntensity}
                roughness={0.28}
                metalness={0.2}
              />
            </mesh>
            {showRing && <PulseRing pos={[0, 0, 0]} color={mat.color} />}
            <Billboard position={[0, 0.65, 0]}>
              <Text
                fontSize={0.34}
                color={palette.ink}
                anchorX="center"
                anchorY="middle"
                renderOrder={10}
                material-depthTest={false}
                material-depthWrite={false}
              >
                {n.label}
              </Text>
            </Billboard>
            {n.dist !== undefined && (
              <Billboard position={[0, -0.62, 0]}>
                <Text
                  fontSize={0.24}
                  color={palette.colors.pivot.color}
                  anchorX="center"
                  anchorY="middle"
                  renderOrder={10}
                  material-depthTest={false}
                  material-depthWrite={false}
                >
                  {String(n.dist)}
                </Text>
              </Billboard>
            )}
          </group>
        );
      })}
    </group>
  );
}
