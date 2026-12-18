import { GraphVisualState, StepFrame } from '../../../types/algorithm';
import { computeTrimmedEdge2D, NODE_RADIUS_2D } from '../../../utils/graphGeometry';

interface Props {
  frame: StepFrame;
  state: GraphVisualState;
  isTestMode: boolean;
  onNodeClick?: (nodeId: string) => void;
}

const COLOR_GROUP_FILL = [
  'var(--bg-panel)',
  'rgba(56, 189, 248, 0.3)',
  'rgba(250, 204, 21, 0.3)',
  'rgba(51, 255, 119, 0.3)',
];

export function GraphTreeEngine({ frame, state, isTestMode, onNodeClick }: Props) {
  const { nodes, edges, frontier, frontierLabel } = state;

  return (
    <div className="flex h-full w-full flex-col gap-2 p-3">
      {/* Frontier / Structure bar */}
      {frontier && (
        <div className="flex flex-wrap items-center gap-2 border border-codec-dimline bg-codec-void/70 px-3 py-1.5 text-[11px]">
          <span className="codec-label !text-codec-amber">{frontierLabel ?? 'FRONTIER'}:</span>
          {frontier.length === 0 ? (
            <span className="text-codec-green/45">[empty]</span>
          ) : (
            frontier.map((item, i) => (
              <span
                key={i}
                className="border border-codec-line bg-codec-panel2 px-1.5 py-0.5 text-xs text-codec-bright"
              >
                {item}
              </span>
            ))
          )}
        </div>
      )}

      {/* SVG Graph Canvas */}
      <div className="relative flex-1 overflow-hidden border border-codec-dimline bg-codec-void/50">
        <svg viewBox="0 0 100 100" className="h-full w-full select-none" preserveAspectRatio="xMidYMid meet">
          {/* Perimeter-trimmed Edges */}
          {edges.map((e) => {
            const u = nodes.find((n) => n.id === e.from);
            const v = nodes.find((n) => n.id === e.to);
            if (!u || !v) return null;

            let stroke = 'var(--border-line)';
            let strokeWidth = 0.65;

            if (e.state === 'active') {
              stroke = 'var(--sem-blue)';
              strokeWidth = 1.15;
            } else if (e.state === 'mst' || e.state === 'path') {
              stroke = 'var(--sem-green)';
              strokeWidth = 1.25;
            } else if (e.state === 'reject') {
              stroke = 'var(--sem-red)';
              strokeWidth = 0.95;
            }

            const geo = computeTrimmedEdge2D(u, v, {
              nodeRadius: NODE_RADIUS_2D,
              strokeWidth,
              directed: e.directed,
              arrowLen: 2.35,
            });
            if (!geo) return null;

            const edgeLabel =
              e.capacity !== undefined ? `${e.flow ?? 0}/${e.capacity}` : e.weight !== undefined ? `${e.weight}` : null;
            const pillW = edgeLabel ? Math.max(4.4, edgeLabel.length * 1.9 + 1.8) : 0;

            return (
              <g key={e.id}>
                <line
                  x1={geo.x1}
                  y1={geo.y1}
                  x2={geo.x2}
                  y2={geo.y2}
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  strokeLinecap="butt"
                  strokeDasharray={e.state === 'reject' ? '1.5 1.2' : undefined}
                />
                {geo.arrowPoints && (
                  <polygon points={geo.arrowPoints} fill={stroke} />
                )}
                {edgeLabel !== null && (
                  <g transform={`translate(${geo.midX}, ${geo.midY})`}>
                    <rect
                      x={-pillW / 2}
                      y={-2.0}
                      width={pillW}
                      height={4.0}
                      rx={0.9}
                      fill="var(--bg-void)"
                      stroke={stroke}
                      strokeWidth={0.32}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="2.55"
                      fontWeight="bold"
                      fill={e.state === 'idle' || !e.state ? 'var(--ink-bright)' : stroke}
                    >
                      {edgeLabel}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {nodes.map((n) => {
            const isActive = frame.activeIndices.includes(n.id);
            const isPivot = frame.pivotOrTargetIndices.includes(n.id);
            const isReject = frame.swapOrRejectIndices.includes(n.id);
            const isDone = frame.doneIndices.includes(n.id);

            let stroke = 'var(--accent-green)';
            let fill = n.colorGroup ? COLOR_GROUP_FILL[n.colorGroup] ?? 'var(--bg-panel)' : 'var(--bg-panel)';
            let textFill = 'var(--ink-bright)';

            if (isReject) {
              stroke = 'var(--sem-red)';
              fill = 'rgba(255, 59, 59, 0.25)';
              textFill = 'var(--sem-red)';
            } else if (isActive) {
              stroke = 'var(--sem-blue)';
              fill = 'rgba(56, 189, 248, 0.28)';
              textFill = 'var(--sem-blue)';
            } else if (isPivot) {
              stroke = 'var(--sem-yellow)';
              fill = 'rgba(250, 204, 21, 0.25)';
              textFill = 'var(--sem-yellow)';
            } else if (isDone) {
              stroke = 'var(--sem-green)';
              fill = 'rgba(51, 255, 119, 0.25)';
            }

            const fontSize = n.label.length >= 4 ? '2.4' : n.label.length === 3 ? '2.8' : '3.3';

            return (
              <g
                key={n.id}
                transform={`translate(${n.x}, ${n.y})`}
                onClick={() => isTestMode && onNodeClick?.(n.id)}
                style={{ cursor: isTestMode ? 'pointer' : 'default' }}
              >
                <circle
                  r={NODE_RADIUS_2D}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={isActive || isPivot || isReject ? 0.9 : 0.65}
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={fontSize}
                  fontWeight="bold"
                  fill={textFill}
                >
                  {n.label}
                </text>
                {n.dist !== undefined && (
                  <text
                    y={NODE_RADIUS_2D + 2.5}
                    textAnchor="middle"
                    fontSize="2.4"
                    fill="var(--sem-yellow)"
                  >
                    {n.dist}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
