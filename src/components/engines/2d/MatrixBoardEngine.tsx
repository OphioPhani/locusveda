import { MatrixVisualState, StepFrame } from '../../../types/algorithm';

interface Props {
  frame: StepFrame;
  state: MatrixVisualState;
  isTestMode: boolean;
  onCellClick?: (cellKey: string) => void;
}

export function MatrixBoardEngine({ state, isTestMode, onCellClick }: Props) {
  const {
    mode,
    rows,
    cols,
    rowHeaders,
    colHeaders,
    cells,
    activeCell,
    highlightCells = [],
    rejectCells = [],
    doneCells = [],
    fixedCells = [],
  } = state;

  const isBoard = mode === 'board' || mode === 'sudoku';

  const hasCoord = (list: [number, number][], r: number, c: number) =>
    list.some(([rr, cc]) => rr === r && cc === c);

  if (isBoard) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center p-4">
        <div
          className="grid border-2 border-codec-green/70 bg-codec-void"
          style={{
            gridTemplateColumns: `repeat(${cols}, minmax(44px, 64px))`,
          }}
        >
          {cells.map((row, r) =>
            row.map((val, c) => {
              const isDarkSquare = mode === 'board' && (r + c) % 2 === 1;
              const isActive = activeCell && activeCell[0] === r && activeCell[1] === c;
              const isReject = hasCoord(rejectCells, r, c);
              const isDone = hasCoord(doneCells, r, c);
              const isFixed = hasCoord(fixedCells, r, c);

              let cellCls = isDarkSquare ? 'bg-codec-faint/60' : 'bg-codec-panel';
              let textCls = isFixed ? 'text-codec-amber font-bold' : 'text-codec-bright';

              if (isReject) {
                cellCls = 'bg-codec-red/30 border-codec-red';
                textCls = 'text-codec-red';
              } else if (isActive) {
                cellCls = 'bg-codec-blue/30 border-codec-blue';
                textCls = 'text-codec-blue';
              } else if (isDone) {
                cellCls = 'bg-codec-green/25 border-codec-green';
                textCls = 'text-codec-green';
              }

              const boxRight = mode === 'sudoku' && c === 1 ? 'border-r-2 border-r-codec-green' : '';
              const boxBottom = mode === 'sudoku' && r === 1 ? 'border-b-2 border-b-codec-green' : '';

              return (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  disabled={!isTestMode}
                  onClick={() => isTestMode && onCellClick?.(`${r}-${c}`)}
                  className={`flex aspect-square items-center justify-center border border-codec-dimline text-xl sm:text-2xl transition-colors ${cellCls} ${textCls} ${boxRight} ${boxBottom} ${
                    isTestMode ? 'cursor-pointer hover:ring-1 hover:ring-codec-blue' : 'cursor-default'
                  }`}
                >
                  {val ?? ''}
                </button>
              );
            })
          )}
        </div>
        <div className="mt-2 text-[10px] tracking-[0.18em] text-codec-green/60">
          {mode === 'board' ? `${rows}×${cols} CHESSBOARD` : `${rows}×${cols} SUDOKU CONSTRAINT GRID`}
        </div>
      </div>
    );
  }

  // DP / Tabular Matrix Mode
  return (
    <div className="flex h-full w-full items-center justify-center overflow-auto p-3">
      <table className="border-collapse text-center text-xs">
        {colHeaders && (
          <thead>
            <tr>
              {rowHeaders && <th className="border border-codec-dimline bg-codec-void px-2 py-1 text-[10px] text-codec-green/50">#</th>}
              {colHeaders.map((h, c) => (
                <th
                  key={c}
                  className="border border-codec-dimline bg-codec-panel2 px-2.5 py-1.5 text-[10px] tracking-[0.12em] text-codec-green/75"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {cells.map((row, r) => (
            <tr key={r}>
              {rowHeaders && (
                <th className="border border-codec-dimline bg-codec-panel2 px-2.5 py-1.5 text-left text-[10px] text-codec-amber">
                  {rowHeaders[r]}
                </th>
              )}
              {row.map((val, c) => {
                const isActive = activeCell && activeCell[0] === r && activeCell[1] === c;
                const isDep = hasCoord(highlightCells, r, c);
                const isReject = hasCoord(rejectCells, r, c);
                const isDone = hasCoord(doneCells, r, c);

                let cls = 'border-codec-dimline bg-codec-panel text-codec-bright';
                if (isReject) cls = 'border-codec-red bg-codec-red/25 text-codec-red font-bold';
                else if (isActive) cls = 'border-codec-blue bg-codec-blue/30 text-codec-blue font-bold';
                else if (isDone) cls = 'border-codec-green bg-codec-green/25 text-codec-green font-bold';
                else if (isDep) cls = 'border-codec-amber bg-codec-amber/20 text-codec-amber';

                return (
                  <td key={c} className="p-0">
                    <button
                      type="button"
                      disabled={!isTestMode}
                      onClick={() => isTestMode && onCellClick?.(`${r}-${c}`)}
                      className={`h-9 min-w-[44px] w-full border px-2 py-1 tabular-nums transition-colors ${cls} ${
                        isTestMode ? 'cursor-pointer hover:border-codec-blue' : 'cursor-default'
                      }`}
                    >
                      {val ?? ''}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
