import React, { Suspense } from 'react';
import { getAlgoMeta } from '../../algorithms/registry';
import { useLocusStore } from '../../store/useLocusStore';
import { TacticalPanel } from '../ui/CodecPrimitives';
import { InputToolbar } from './InputToolbar';
import { ControlsBar } from './ControlsBar';
import { ArrayBarEngine } from '../engines/2d/ArrayBarEngine';
import { BucketLanesEngine } from '../engines/2d/BucketLanesEngine';
import { GraphTreeEngine } from '../engines/2d/GraphTreeEngine';
import { SlidingTapeEngine } from '../engines/2d/SlidingTapeEngine';
import { MatrixBoardEngine } from '../engines/2d/MatrixBoardEngine';
import { ComplexityReference } from '../engines/2d/ComplexityReference';

const LazyThreeStage = React.lazy(() => import('../engines/3d/ThreeStage'));

class ThreeStageErrorBoundary extends React.Component<
  { onFallback2D: () => void; children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { onFallback2D: () => void; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error?.message || '3D Stage failed to load' };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-xs">
          <p className="text-codec-amber">3D stage recovery: {this.state.message}</p>
          <button
            type="button"
            onClick={() => {
              this.setState({ hasError: false, message: '' });
              this.props.onFallback2D();
            }}
            className="codec-btn px-3 py-1.5 text-xs"
          >
            Switch to 2D Canvas
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export function WorkspaceCanvas() {
  const algoId = useLocusStore((s) => s.algoId);
  const frames = useLocusStore((s) => s.frames);
  const frameIndex = useLocusStore((s) => s.frameIndex);
  const appMode = useLocusStore((s) => s.appMode);
  const viewMode = useLocusStore((s) => s.viewMode);
  const theme = useLocusStore((s) => s.theme);
  const selectedFirstIndex = useLocusStore((s) => s.selectedFirstIndex);

  const setViewMode = useLocusStore((s) => s.setViewMode);
  const handleTestElementClick = useLocusStore((s) => s.handleTestElementClick);
  const confirmTestStep = useLocusStore((s) => s.confirmTestStep);

  const meta = getAlgoMeta(algoId);
  const frame = frames[frameIndex] ?? frames[0];
  const isTestMode = appMode === 'test';
  const show3D = viewMode === '3d' && meta.scene3d !== null;

  const render2D = () => {
    const st = frame.state;
    if (st.kind === 'complexity-ref') {
      return <ComplexityReference />;
    }
    if (st.kind === 'array') {
      return (
        <ArrayBarEngine
          frame={frame}
          state={st}
          variant={meta.scene3d === 'search-3d' ? 'tiles' : 'bars'}
          isTestMode={isTestMode}
          selectedFirstIndex={selectedFirstIndex}
          onElementClick={(idx) => handleTestElementClick(idx)}
        />
      );
    }
    if (st.kind === 'buckets') {
      return (
        <BucketLanesEngine
          frame={frame}
          state={st}
          isTestMode={isTestMode}
          onBucketClick={(b) => handleTestElementClick(b)}
        />
      );
    }
    if (st.kind === 'graph') {
      return (
        <GraphTreeEngine
          frame={frame}
          state={st}
          isTestMode={isTestMode}
          onNodeClick={(id) => handleTestElementClick(id)}
        />
      );
    }
    if (st.kind === 'tape') {
      return (
        <SlidingTapeEngine
          frame={frame}
          state={st}
          isTestMode={isTestMode}
          onConfirmStep={confirmTestStep}
        />
      );
    }
    if (st.kind === 'matrix') {
      return (
        <MatrixBoardEngine
          frame={frame}
          state={st}
          isTestMode={isTestMode}
          onCellClick={(key) => handleTestElementClick(key)}
        />
      );
    }
    return null;
  };

  return (
    <TacticalPanel
      title={meta.name.toUpperCase()}
      meta={show3D ? '3D WEBGL STAGE' : meta.engine.toUpperCase()}
      className="h-full"
      bodyClassName="flex flex-col overflow-hidden p-0"
    >
      <InputToolbar />

      <div className="relative min-h-[340px] flex-1 overflow-hidden bg-codec-void/40">
        {show3D && meta.scene3d ? (
          <ThreeStageErrorBoundary key={`${algoId}-${meta.scene3d}`} onFallback2D={() => setViewMode('2d')}>
            <Suspense
              fallback={
                <div className="flex h-full items-center justify-center text-xs tracking-[0.2em] text-codec-green">
                  INITIALIZING 3D WEBGL STAGE...
                </div>
              }
            >
              <LazyThreeStage
                algoId={algoId}
                sceneType={meta.scene3d}
                frame={frame}
                theme={theme}
                isTestMode={isTestMode}
                selectedFirstIndex={selectedFirstIndex}
                onElementClick={handleTestElementClick}
                onFallback2D={() => setViewMode('2d')}
              />
            </Suspense>
          </ThreeStageErrorBoundary>
        ) : (
          render2D()
        )}
      </div>

      {meta.engine !== 'complexity-ref' && <ControlsBar />}
    </TacticalPanel>
  );
}
