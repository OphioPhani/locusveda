import { useMemo } from 'react';
import { Billboard, Text } from '@react-three/drei';
import * as THREE from 'three';
import { GraphVisualState, StepFrame } from '../../../types/algorithm';
import { getPalette3D, SemanticRole } from './palette3d';
import { computeTrimmedEdge3D } from '../../../utils/graphGeometry';

const BNB_NODE_RADIUS = 0.42;

export function BnBTree3DScene({
  frame,
  tree,
  theme,
}: {
  frame: StepFrame;
  tree: GraphVisualState;
  theme: 'dark' | 'light';
}) {
  const palette = getPalette3D(theme);

  const edgeLabels = useMemo(() => {
    const map: Record<string, string> = {};
    for (const item of tree.frontier ?? []) {
      const idx = item.indexOf(':');
      if (idx > 0) map[item.slice(0, idx)] = item.slice(idx + 1);
    }
    return map;
  }, [tree.frontier]);

  const nodePositions = useMemo(() => {
    const map: Record<string, THREE.Vector3> = {};
    for (const n of tree.nodes) {
      const x = ((n.x - 50) / 100) * 14;
      const y = ((100 - n.y) / 100) * 5.8 + 0.55;
      const z = n.z ?? 0;
      map[n.id] = new THREE.Vector3(x, y, z);
    }
    return map;
  }, [tree.nodes]);

  return (
    <group>
      {/* Perimeter-trimmed Decision Tree Edges */}
      {tree.edges.map((e) => {
        const start = nodePositions[e.from];
        const end = nodePositions[e.to];
        if (!start || !end) return null;

        const geo = computeTrimmedEdge3D(start, end, {
          sphereRadius: BNB_NODE_RADIUS,
          directed: true,
          coneLen: 0.24,
        });
        if (!geo) return null;

        let edgeColor = palette.grid;
        let radius = 0.04;
        if (e.state === 'path') {
          edgeColor = palette.colors.done.color;
          radius = 0.075;
        } else if (e.state === 'reject') {
          edgeColor = palette.colors.reject.color;
          radius = 0.045;
        } else if (e.state === 'active') {
          edgeColor = palette.colors.pivot.color;
          radius = 0.055;
        }

        const badge = edgeLabels[e.id];

        return (
          <group key={e.id}>
            <mesh position={geo.cylMid} quaternion={geo.quat}>
              <cylinderGeometry args={[radius, radius, geo.cylLen, 8]} />
              <meshStandardMaterial color={edgeColor} emissive={edgeColor} emissiveIntensity={0.35} />
            </mesh>
            {geo.conePos && (
              <mesh position={geo.conePos} quaternion={geo.quat}>
                <coneGeometry args={[radius * 2.5, geo.coneLen, 10]} />
                <meshStandardMaterial color={edgeColor} emissive={edgeColor} emissiveIntensity={0.45} />
              </mesh>
            )}
            {badge && (
              <Billboard position={[geo.labelPos.x, geo.labelPos.y + 0.18, geo.labelPos.z]}>
                <Text
                  fontSize={0.18}
                  color={edgeColor}
                  anchorX="center"
                  anchorY="middle"
                  renderOrder={10}
                  material-depthTest={false}
                  material-depthWrite={false}
                >
                  {badge}
                </Text>
              </Billboard>
            )}
          </group>
        );
      })}

      {/* Decision Tree Nodes */}
      {tree.nodes.map((n) => {
        const pos = nodePositions[n.id];
        if (!pos) return null;

        let role: SemanticRole = 'default';
        if (frame.swapOrRejectIndices.includes(n.id)) role = 'reject';
        else if (frame.doneIndices.includes(n.id)) role = 'done';
        else if (frame.activeIndices.includes(n.id)) role = 'active';
        else if (frame.pivotOrTargetIndices.includes(n.id)) role = 'pivot';

        const mat = palette.colors[role];
        const isPruned = role === 'reject';

        return (
          <group key={n.id} position={[pos.x, pos.y, pos.z]}>
            <mesh castShadow>
              {isPruned ? (
                <octahedronGeometry args={[BNB_NODE_RADIUS, 0]} />
              ) : (
                <sphereGeometry args={[BNB_NODE_RADIUS, 18, 18]} />
              )}
              <meshStandardMaterial
                color={mat.color}
                emissive={mat.emissive}
                emissiveIntensity={mat.emissiveIntensity}
                roughness={0.28}
                metalness={0.2}
                transparent={isPruned}
                opacity={isPruned ? 0.78 : 1}
              />
            </mesh>
            <Billboard position={[0, 0.54, 0]}>
              <Text
                fontSize={0.22}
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
            {n.dist && (
              <Billboard position={[0, -0.56, 0]}>
                <Text
                  fontSize={0.16}
                  color={isPruned ? palette.colors.reject.color : role === 'done' ? palette.colors.done.color : palette.colors.pivot.color}
                  anchorX="center"
                  anchorY="middle"
                  renderOrder={10}
                  material-depthTest={false}
                  material-depthWrite={false}
                >
                  {n.dist}
                </Text>
              </Billboard>
            )}
          </group>
        );
      })}
    </group>
  );
}
