import React, { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { RotateCcw } from 'lucide-react';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { Scene3DType, StepFrame } from '../../../types/algorithm';
import { getPalette3D } from './palette3d';
import { useLocusStore } from '../../../store/useLocusStore';
import { Sorting3DScene } from './Sorting3DScene';
import { Search3DScene } from './Search3DScene';
import { Buckets3DScene } from './Buckets3DScene';
import { GraphTree3DScene } from './GraphTree3DScene';
import { Matrix3DScene } from './Matrix3DScene';
import { Board3DScene } from './Board3DScene';
import { Tape3DScene } from './Tape3DScene';
import { Greedy3DScene } from './Greedy3DScene';
import { BnBTree3DScene } from './BnBTree3DScene';
import { Complexity3DScene } from './Complexity3DScene';

class WebGLErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface ThreeStageProps {
  algoId: string;
  sceneType: Exclude<Scene3DType, null>;
  frame: StepFrame;
  theme: 'dark' | 'light';
  isTestMode: boolean;
  selectedFirstIndex: number | null;
  onElementClick: (id: number | string) => void;
  onFallback2D: () => void;
}

export default function ThreeStage({
  algoId,
  sceneType,
  frame,
  theme,
  isTestMode,
  selectedFirstIndex,
  onElementClick,
  onFallback2D,
}: ThreeStageProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const palette = getPalette3D(theme);
  const masterA = useLocusStore((s) => s.masterA);
  const masterB = useLocusStore((s) => s.masterB);
  const masterK = useLocusStore((s) => s.masterK);
  const setMasterParams = useLocusStore((s) => s.setMasterParams);

  const handleResetCamera = () => {
    const ctrl = controlsRef.current;
    if (!ctrl) return;
    const camZ = sceneType === 'complexity-3d' ? 13.5 : sceneType === 'bnb-tree-3d' ? 13 : 11.5;
    ctrl.object.position.set(0, 6.5, camZ);
    ctrl.target.set(0, 1.2, 0);
    ctrl.update();
  };

  const renderScene = () => {
    const st = frame.state;
    if (sceneType === 'sorting-3d' && st.kind === 'array') {
      return (
        <Sorting3DScene
          frame={frame}
          state={st}
          theme={theme}
          isTestMode={isTestMode}
          selectedFirstIndex={selectedFirstIndex}
          onElementClick={(idx) => onElementClick(idx)}
        />
      );
    }
    if (sceneType === 'search-3d' && st.kind === 'array') {
      return (
        <Search3DScene
          frame={frame}
          state={st}
          theme={theme}
          isTestMode={isTestMode}
          onElementClick={(idx) => onElementClick(idx)}
        />
      );
    }
    if (sceneType === 'buckets-3d' && st.kind === 'buckets') {
      return (
        <Buckets3DScene
          frame={frame}
          state={st}
          theme={theme}
          isTestMode={isTestMode}
          onBucketClick={(b) => onElementClick(b)}
        />
      );
    }
    if (sceneType === 'graph-3d' && st.kind === 'graph') {
      return (
        <GraphTree3DScene
          frame={frame}
          state={st}
          theme={theme}
          isTestMode={isTestMode}
          onNodeClick={(id) => onElementClick(id)}
        />
      );
    }
    if (sceneType === 'matrix-3d' && st.kind === 'matrix') {
      return (
        <Matrix3DScene
          state={st}
          theme={theme}
          isTestMode={isTestMode}
          onCellClick={(cell) => onElementClick(cell)}
        />
      );
    }
    if (sceneType === 'board-3d' && st.kind === 'matrix') {
      return (
        <Board3DScene
          state={st}
          theme={theme}
          isTestMode={isTestMode}
          onCellClick={(cell) => onElementClick(cell)}
        />
      );
    }
    if (sceneType === 'tape-3d' && st.kind === 'tape') {
      return <Tape3DScene frame={frame} state={st} theme={theme} />;
    }
    if (sceneType === 'greedy-3d' && st.kind === 'matrix') {
      return <Greedy3DScene algoId={algoId} state={st} theme={theme} />;
    }
    if (sceneType === 'bnb-tree-3d' && st.kind === 'matrix') {
      if (st.treeSnapshot) {
        return <BnBTree3DScene frame={frame} tree={st.treeSnapshot} theme={theme} />;
      }
      return (
        <Matrix3DScene
          state={st}
          theme={theme}
          isTestMode={isTestMode}
          onCellClick={(cell) => onElementClick(cell)}
        />
      );
    }
    if (sceneType === 'complexity-3d') {
      return (
        <Complexity3DScene
          theme={theme}
          masterA={masterA}
          masterB={masterB}
          masterK={masterK}
        />
      );
    }
    return null;
  };

  const hasValidScene =
    sceneType === 'complexity-3d' ||
    (sceneType === 'sorting-3d' && frame.state.kind === 'array') ||
    (sceneType === 'search-3d' && frame.state.kind === 'array') ||
    (sceneType === 'buckets-3d' && frame.state.kind === 'buckets') ||
    (sceneType === 'graph-3d' && frame.state.kind === 'graph') ||
    (sceneType === 'matrix-3d' && frame.state.kind === 'matrix') ||
    (sceneType === 'board-3d' && frame.state.kind === 'matrix') ||
    (sceneType === 'tape-3d' && frame.state.kind === 'tape') ||
    (sceneType === 'greedy-3d' && frame.state.kind === 'matrix') ||
    (sceneType === 'bnb-tree-3d' && frame.state.kind === 'matrix');

  return (
    <WebGLErrorBoundary
      fallback={
        <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-xs">
          <p className="text-codec-amber">WebGL 3D context unavailable in this browser/GPU environment.</p>
          <button type="button" onClick={onFallback2D} className="codec-btn px-3 py-1.5 text-xs">
            Switch to 2D Canvas
          </button>
        </div>
      }
    >
      <div className="relative h-full w-full min-h-[340px]">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 6.5, 11.5], fov: 45 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <color attach="background" args={[palette.bg]} />
          {theme === 'dark' && <fog attach="fog" args={[palette.bg, 16, 36]} />}

          <ambientLight intensity={theme === 'dark' ? 0.65 : 1.05} />
          <directionalLight
            position={[7, 13, 8]}
            intensity={theme === 'dark' ? 1.15 : 1.55}
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <pointLight
            position={[-6, 6, -5]}
            intensity={theme === 'dark' ? 0.4 : 0.45}
            color={theme === 'dark' ? '#33ff77' : '#ffffff'}
          />

          {/* Subtle transparent shadow-receiving floor (no grid lines, no depth occlusion) */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
            <planeGeometry args={[40, 40]} />
            <shadowMaterial transparent depthWrite={false} opacity={theme === 'dark' ? 0.28 : 0.14} />
          </mesh>

          {renderScene()}

          <OrbitControls
            ref={controlsRef}
            target={[0, 1.2, 0]}
            enableDamping
            dampingFactor={0.08}
            minDistance={5}
            maxDistance={24}
            maxPolarAngle={Math.PI / 2 - 0.05}
          />
        </Canvas>

        {/* Overlay HUD */}
        <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 text-[10px] tracking-[0.16em] text-codec-green/70">
          <span className="border border-codec-line bg-codec-void/80 px-2 py-0.5">
            3D ORBIT · DRAG TO ROTATE · SCROLL TO ZOOM
          </span>
        </div>

        <button
          type="button"
          onClick={handleResetCamera}
          className="codec-btn absolute right-3 top-3 flex items-center gap-1.5 px-2.5 py-1 text-[10px]"
          title="Reset 3D Camera"
        >
          <RotateCcw size={12} />
          Reset Camera
        </button>

        {!hasValidScene && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-codec-void/85 p-4 text-center text-xs">
            <p className="text-codec-amber">3D scene mismatch for current frame data.</p>
            <button type="button" onClick={onFallback2D} className="codec-btn px-3 py-1.5 text-xs">
              Switch to 2D Canvas
            </button>
          </div>
        )}

        {sceneType === 'complexity-3d' && (
          <div className="absolute inset-x-3 bottom-3 mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-4 border border-codec-line bg-codec-panel/92 px-3 py-2 text-[11px] backdrop-blur">
            <span className="codec-label !text-codec-amber">MASTER THEOREM:</span>
            <label className="flex items-center gap-1.5">
              <span className="text-codec-muted">a={masterA}</span>
              <input
                type="range"
                min={1}
                max={8}
                value={masterA}
                onChange={(e) => setMasterParams({ masterA: Number(e.target.value) })}
                className="w-20 accent-codec-green"
              />
            </label>
            <label className="flex items-center gap-1.5">
              <span className="text-codec-muted">b={masterB}</span>
              <input
                type="range"
                min={2}
                max={4}
                value={masterB}
                onChange={(e) => setMasterParams({ masterB: Number(e.target.value) })}
                className="w-16 accent-codec-green"
              />
            </label>
            <label className="flex items-center gap-1.5">
              <span className="text-codec-muted">k={masterK}</span>
              <input
                type="range"
                min={0}
                max={3}
                step={0.5}
                value={masterK}
                onChange={(e) => setMasterParams({ masterK: Number(e.target.value) })}
                className="w-20 accent-codec-green"
              />
            </label>
          </div>
        )}
      </div>
    </WebGLErrorBoundary>
  );
}
