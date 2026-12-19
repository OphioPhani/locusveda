import { useMemo } from 'react';
import { Billboard, Text } from '@react-three/drei';
import * as THREE from 'three';
import { getPalette3D } from './palette3d';

interface Complexity3DSceneProps {
  theme: 'dark' | 'light';
  masterA: number;
  masterB: number;
  masterK: number;
}

const N_STEPS = 10;

export function Complexity3DScene({ theme, masterA, masterB, masterK }: Complexity3DSceneProps) {
  const palette = getPalette3D(theme);

  const curves = useMemo(() => {
    const raw = [
      { label: 'O(1)', color: palette.colors.done.color, fn: () => 0.35 },
      { label: 'O(log n)', color: palette.colors.done.color, fn: (n: number) => 0.35 + Math.log2(n) * 0.25 },
      { label: 'O(n)', color: palette.colors.active.color, fn: (n: number) => 0.28 + n * 0.22 },
      { label: 'O(n log n)', color: palette.colors.active.color, fn: (n: number) => 0.25 + n * Math.log2(n + 1) * 0.11 },
      { label: 'O(n²)', color: palette.colors.pivot.color, fn: (n: number) => 0.25 + (n * n) * 0.044 },
      { label: 'O(2ⁿ)/n!', color: palette.colors.reject.color, fn: (n: number) => Math.min(4.8, 0.22 + Math.pow(2, n * 0.45) * 0.22) },
    ];
    return raw;
  }, [palette]);

  const master = useMemo(() => {
    const crit = Math.log(masterA) / Math.log(masterB);
    const critRounded = +crit.toFixed(2);
    let activeCase: 1 | 2 | 3 = 2;
    let theta = '';
    if (masterK < crit - 0.01) {
      activeCase = 1;
      theta = `Θ(n^${critRounded})`;
    } else if (Math.abs(masterK - crit) <= 0.01) {
      activeCase = 2;
      theta = masterK === 0 ? 'Θ(log n)' : masterK === 1 ? 'Θ(n log n)' : `Θ(n^${masterK} log n)`;
    } else {
      activeCase = 3;
      theta = masterK === 0 ? 'Θ(1)' : masterK === 1 ? 'Θ(n)' : `Θ(n^${masterK})`;
    }
    return { critRounded, activeCase, theta };
  }, [masterA, masterB, masterK]);

  const xSpacing = 0.78;
  const xStart = -((N_STEPS - 1) * xSpacing) / 2 + 0.55;
  const zSpacing = 1.0;
  const zStart = -((curves.length - 1) * zSpacing) / 2 - 0.9;

  const cases: { num: 1 | 2 | 3; label: string; sub: string }[] = [
    { num: 1, label: 'CASE 1', sub: 'Leaf-heavy' },
    { num: 2, label: 'CASE 2', sub: 'Balanced' },
    { num: 3, label: 'CASE 3', sub: 'Root-heavy' },
  ];

  return (
    <group>
      {/* 3D Growth-Rate Landscape (ribbons + connected tubes across n = 1..10) */}
      {curves.map((curve, cIdx) => {
        const z = zStart + cIdx * zSpacing;
        const pts = Array.from({ length: N_STEPS }, (_, i) => {
          const n = i + 1;
          const x = xStart + i * xSpacing;
          const y = curve.fn(n);
          return new THREE.Vector3(x, y, z);
        });

        return (
          <group key={curve.label}>
            {/* Pillars for each n */}
            {pts.map((p, i) => (
              <mesh key={`${curve.label}-p-${i}`} position={[p.x, p.y / 2, p.z]} castShadow receiveShadow>
                <boxGeometry args={[0.38, p.y, 0.38]} />
                <meshStandardMaterial
                  color={curve.color}
                  emissive={curve.color}
                  emissiveIntensity={0.22}
                  roughness={0.32}
                  metalness={0.18}
                  transparent
                  opacity={0.9}
                />
              </mesh>
            ))}

            {/* Connecting ribbon tubes along top */}
            {pts.slice(0, -1).map((aPt, i) => {
              const bPt = pts[i + 1];
              const dir = new THREE.Vector3().subVectors(bPt, aPt);
              const len = dir.length();
              const mid = new THREE.Vector3().addVectors(aPt, bPt).multiplyScalar(0.5);
              const quat = new THREE.Quaternion().setFromUnitVectors(
                new THREE.Vector3(0, 1, 0),
                dir.clone().normalize()
              );
              return (
                <mesh key={`${curve.label}-t-${i}`} position={mid} quaternion={quat}>
                  <cylinderGeometry args={[0.055, 0.055, len, 8]} />
                  <meshStandardMaterial color={curve.color} emissive={curve.color} emissiveIntensity={0.45} />
                </mesh>
              );
            })}

            {/* Curve label at left end */}
            <Billboard position={[xStart - 0.55, Math.min(4.6, pts[0].y + 0.35), z]}>
              <Text
                fontSize={0.22}
                color={curve.color}
                anchorX="right"
                anchorY="middle"
                renderOrder={10}
                material-depthTest={false}
                material-depthWrite={false}
              >
                {curve.label}
              </Text>
            </Billboard>
          </group>
        );
      })}

      {/* Input size axis label */}
      <Billboard position={[0, 0.14, zStart + curves.length * zSpacing - 0.3]}>
        <Text
          fontSize={0.22}
          color={palette.ink}
          fillOpacity={0.7}
          anchorX="center"
          anchorY="middle"
          renderOrder={10}
          material-depthTest={false}
          material-depthWrite={false}
        >
          INPUT SIZE n (1 → 10)
        </Text>
      </Billboard>

      {/* 3D Master Theorem Case Indicator Podium */}
      <group position={[0, 0, 3.3]}>
        <Billboard position={[0, 1.95, 0]}>
          <Text
            fontSize={0.28}
            color={palette.colors.pivot.color}
            anchorX="center"
            anchorY="middle"
            renderOrder={10}
            material-depthTest={false}
            material-depthWrite={false}
          >
            {`T(n) = ${masterA}·T(n/${masterB}) + Θ(n^${masterK})  →  ${master.theta}`}
          </Text>
        </Billboard>
        <Billboard position={[0, 1.6, 0]}>
          <Text
            fontSize={0.19}
            color={palette.ink}
            fillOpacity={0.75}
            anchorX="center"
            anchorY="middle"
            renderOrder={10}
            material-depthTest={false}
            material-depthWrite={false}
          >
            {`log_${masterB}(${masterA}) = ${master.critRounded} vs k = ${masterK}`}
          </Text>
        </Billboard>

        {cases.map((c, idx) => {
          const isActive = master.activeCase === c.num;
          const x = (idx - 1) * 2.55;
          const h = isActive ? 0.92 : 0.36;
          const col = isActive ? palette.colors.done.color : palette.colors.default.color;
          const emissive = isActive ? palette.colors.done.emissive : palette.colors.default.emissive;

          return (
            <group key={c.num} position={[x, 0, 0]}>
              <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
                <boxGeometry args={[2.0, h, 0.9]} />
                <meshStandardMaterial
                  color={col}
                  emissive={emissive}
                  emissiveIntensity={isActive ? 0.5 : 0.08}
                  roughness={0.3}
                />
              </mesh>
              <Billboard position={[0, h + 0.28, 0.2]}>
                <Text
                  fontSize={0.22}
                  color={isActive ? palette.colors.pivot.color : palette.ink}
                  anchorX="center"
                  anchorY="middle"
                  renderOrder={10}
                  material-depthTest={false}
                  material-depthWrite={false}
                >
                  {`${c.label}: ${c.sub}`}
                </Text>
              </Billboard>
            </group>
          );
        })}
      </group>
    </group>
  );
}
