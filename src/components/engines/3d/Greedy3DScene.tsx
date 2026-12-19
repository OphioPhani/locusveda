import { Billboard, Text } from '@react-three/drei';
import { MatrixVisualState } from '../../../types/algorithm';
import { getPalette3D, SemanticRole } from './palette3d';

interface Greedy3DSceneProps {
  algoId: string;
  state: MatrixVisualState;
  theme: 'dark' | 'light';
}

function ActivitySelection3D({ state, theme }: { state: MatrixVisualState; theme: 'dark' | 'light' }) {
  const palette = getPalette3D(theme);
  const rows = state.cells.map((r, idx) => ({
    idx,
    id: String(r[0] ?? `A${idx + 1}`),
    start: Number(r[1] ?? 0),
    finish: Number(r[2] ?? 0),
    status: String(r[3] ?? 'PENDING'),
  }));

  const maxEnd = Math.max(12, ...rows.map((r) => r.finish));
  const axisWidth = 10.5;
  const xForTime = (t: number) => -axisWidth / 2 + (t / maxEnd) * axisWidth;
  const activeRow = state.activeCell?.[0];

  const ticks = Array.from({ length: maxEnd + 1 }, (_, t) => t).filter((t) =>
    maxEnd > 14 ? t % 2 === 0 : true
  );

  return (
    <group>
      {/* Time Axis Bar */}
      <mesh position={[0, 0.08, 1.3]} receiveShadow>
        <boxGeometry args={[axisWidth + 0.6, 0.08, 0.16]} />
        <meshStandardMaterial color={palette.grid} emissive={palette.grid} emissiveIntensity={0.2} />
      </mesh>
      {ticks.map((t) => (
        <group key={`tick-${t}`} position={[xForTime(t), 0.08, 1.3]}>
          <mesh>
            <boxGeometry args={[0.04, 0.24, 0.06]} />
            <meshStandardMaterial color={palette.ink} />
          </mesh>
          <Billboard position={[0, -0.26, 0.25]}>
            <Text
              fontSize={0.22}
              color={palette.ink}
              fillOpacity={0.78}
              anchorX="center"
              anchorY="middle"
              renderOrder={10}
              material-depthTest={false}
              material-depthWrite={false}
            >
              {String(t)}
            </Text>
          </Billboard>
        </group>
      ))}

      <Billboard position={[0, rows.length * 0.56 + 0.95, 0]}>
        <Text
          fontSize={0.34}
          color={palette.colors.pivot.color}
          anchorX="center"
          anchorY="middle"
          renderOrder={10}
          material-depthTest={false}
          material-depthWrite={false}
        >
          ACTIVITY TIMELINE (SORTED BY FINISH TIME)
        </Text>
      </Billboard>

      {/* Activity 3D Timeline Slabs */}
      {rows.map((act, idx) => {
        const x1 = xForTime(act.start);
        const x2 = xForTime(act.finish);
        const len = Math.max(0.35, x2 - x1);
        const midX = (x1 + x2) / 2;
        const y = 0.58 + (rows.length - 1 - idx) * 0.54;
        const z = (idx % 2 === 0 ? -0.35 : 0.35) + (activeRow === idx ? 0.4 : 0);

        let role: SemanticRole = 'default';
        if (act.status === 'PICKED') role = 'done';
        else if (act.status === 'CONFLICT') role = 'reject';
        else if (activeRow === idx) role = 'active';
        if (activeRow === idx && act.status === 'PENDING') role = 'active';

        const mat = palette.colors[role];

        return (
          <group key={act.id} position={[midX, y, z]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[len, 0.36, 0.52]} />
              <meshStandardMaterial
                color={mat.color}
                emissive={mat.emissive}
                emissiveIntensity={mat.emissiveIntensity}
                roughness={0.32}
                metalness={0.2}
                transparent={act.status === 'CONFLICT'}
                opacity={act.status === 'CONFLICT' ? 0.65 : 1}
              />
            </mesh>
            <Billboard position={[0, 0, 0.42]}>
              <Text
                fontSize={0.2}
                color={palette.ink}
                anchorX="center"
                anchorY="middle"
                renderOrder={10}
                material-depthTest={false}
                material-depthWrite={false}
              >
                {`${act.id} [${act.start}→${act.finish}]`}
              </Text>
            </Billboard>
          </group>
        );
      })}
    </group>
  );
}

function FractionalKnapsack3D({ state, theme }: { state: MatrixVisualState; theme: 'dark' | 'light' }) {
  const palette = getPalette3D(theme);
  const capacity = 50;
  const activeRow = state.activeCell?.[0];

  const items = state.cells.map((r, idx) => {
    const id = String(r[0] ?? `Item ${idx + 1}`);
    const weight = Number(r[1] ?? 10);
    const value = Number(r[2] ?? 0);
    const ratio = Number(r[3] ?? 0);
    const takenRaw = String(r[4] ?? '0%');
    const pctMatch = takenRaw.match(/(\d+)%/);
    const pct = pctMatch ? Math.min(100, Number(pctMatch[1])) : 0;
    const gainMatch = takenRaw.match(/\(\+([\d.]+)\)/);
    const takenValue = gainMatch ? Number(gainMatch[1]) : (value * pct) / 100;
    const takenWeight = value > 0 ? (takenValue / value) * weight : (weight * pct) / 100;
    return { idx, id, weight, value, ratio, takenRaw, pct, takenWeight, takenValue };
  });

  const maxRatio = Math.max(1, ...items.map((it) => it.ratio));
  const totalWeight = items.reduce((s, it) => s + it.takenWeight, 0);
  const totalValue = items.reduce((s, it) => s + it.takenValue, 0);

  const binHeight = 4.2;
  const binW = 2.1;
  const binD = 1.9;
  const binX = 3.8;

  // Compute stacked layers inside the knapsack bin
  let cursorY = 0;
  const layers = items
    .filter((it) => it.takenWeight > 0)
    .map((it) => {
      const h = (it.takenWeight / capacity) * binHeight;
      const yCenter = cursorY + h / 2;
      cursorY += h;
      return { ...it, h, yCenter };
    });

  return (
    <group>
      {/* Left side: Item Blocks scaled by weight & V/W ratio */}
      {items.map((it, idx) => {
        const x = -4.2 + idx * 2.5;
        const w = 0.72 + (it.weight / 30) * 0.7;
        const h = 0.8 + (it.ratio / maxRatio) * 3.1;
        const d = w;

        let role: SemanticRole = 'default';
        if (it.pct === 100) role = 'done';
        else if (it.pct > 0) role = 'pivot';
        else if (activeRow === idx) role = 'active';
        const mat = palette.colors[role];

        return (
          <group key={it.id} position={[x, 0, 0]}>
            <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
              <boxGeometry args={[w, h, d]} />
              <meshStandardMaterial
                color={mat.color}
                emissive={mat.emissive}
                emissiveIntensity={mat.emissiveIntensity}
                roughness={0.3}
                metalness={0.22}
              />
            </mesh>
            <Billboard position={[0, h + 0.52, 0]}>
              <Text
                fontSize={0.26}
                color={palette.ink}
                anchorX="center"
                anchorY="middle"
                renderOrder={10}
                material-depthTest={false}
                material-depthWrite={false}
              >
                {`${it.id} (V/W=${it.ratio})`}
              </Text>
            </Billboard>
            <Billboard position={[0, h + 0.2, 0]}>
              <Text
                fontSize={0.2}
                color={palette.colors.pivot.color}
                anchorX="center"
                anchorY="middle"
                renderOrder={10}
                material-depthTest={false}
                material-depthWrite={false}
              >
                {`w=${it.weight} · v=${it.value}`}
              </Text>
            </Billboard>
            <Billboard position={[0, 0.14, d / 2 + 0.35]}>
              <Text
                fontSize={0.2}
                color={palette.ink}
                anchorX="center"
                anchorY="middle"
                renderOrder={10}
                material-depthTest={false}
                material-depthWrite={false}
              >
                {`${it.pct}%`}
              </Text>
            </Billboard>
          </group>
        );
      })}

      {/* Right side: Translucent 3D Knapsack Capacity Bin */}
      <group position={[binX, 0, 0]}>
        {/* Glass shell */}
        <mesh position={[0, binHeight / 2, 0]}>
          <boxGeometry args={[binW, binHeight, binD]} />
          <meshStandardMaterial
            color={palette.grid}
            transparent
            opacity={theme === 'dark' ? 0.16 : 0.14}
            depthWrite={false}
          />
        </mesh>
        {/* Wireframe frame */}
        <mesh position={[0, binHeight / 2, 0]}>
          <boxGeometry args={[binW, binHeight, binD]} />
          <meshBasicMaterial color={palette.colors.done.color} wireframe />
        </mesh>

        {/* Stacked filled slices */}
        {layers.map((layer) => {
          const isFrac = layer.pct < 100;
          const fillMat = isFrac ? palette.colors.pivot : palette.colors.done;
          return (
            <group key={`slice-${layer.id}`} position={[0, layer.yCenter, 0]}>
              <mesh castShadow>
                <boxGeometry args={[binW * 0.88, Math.max(0.1, layer.h - 0.04), binD * 0.88]} />
                <meshStandardMaterial
                  color={fillMat.color}
                  emissive={fillMat.emissive}
                  emissiveIntensity={fillMat.emissiveIntensity}
                  roughness={0.28}
                />
              </mesh>
              <Billboard position={[0, 0, binD * 0.56]}>
                <Text
                  fontSize={0.21}
                  color={palette.ink}
                  anchorX="center"
                  anchorY="middle"
                  renderOrder={10}
                  material-depthTest={false}
                  material-depthWrite={false}
                >
                  {`${layer.id} (${layer.pct}%)`}
                </Text>
              </Billboard>
            </group>
          );
        })}

        <Billboard position={[0, binHeight + 0.65, 0]}>
          <Text
            fontSize={0.3}
            color={palette.colors.done.color}
            anchorX="center"
            anchorY="middle"
            renderOrder={10}
            material-depthTest={false}
            material-depthWrite={false}
          >
            {`KNAPSACK ${totalWeight.toFixed(0)}/${capacity}`}
          </Text>
        </Billboard>
        <Billboard position={[0, binHeight + 0.3, 0]}>
          <Text
            fontSize={0.24}
            color={palette.colors.pivot.color}
            anchorX="center"
            anchorY="middle"
            renderOrder={10}
            material-depthTest={false}
            material-depthWrite={false}
          >
            {`VALUE = ${totalValue.toFixed(1)}`}
          </Text>
        </Billboard>
      </group>
    </group>
  );
}

export function Greedy3DScene({ algoId, state, theme }: Greedy3DSceneProps) {
  if (algoId === 'fractional-knapsack') {
    return <FractionalKnapsack3D state={state} theme={theme} />;
  }
  return <ActivitySelection3D state={state} theme={theme} />;
}
