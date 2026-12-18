import { AlgorithmCodeMap, CodeImpl } from '../../types/algorithm';

export interface LangSpec {
  pseudocode: string;
  c: string;
  cpp: string;
  java: string;
  python: string;
  rust: string;
  ts: string;
  go: string;
  tags: Record<string, number[]>;
}

function makeImpl(code: string, tags: Record<string, number[]>): CodeImpl {
  const lineCount = code.split('\n').length;
  const clamped: Record<string, number[]> = {};
  for (const [k, lines] of Object.entries(tags)) {
    clamped[k] = lines.map((l) => Math.max(1, Math.min(lineCount, l)));
  }
  return { code, tagLines: clamped };
}

export function buildCodeMap(spec: LangSpec): AlgorithmCodeMap {
  return {
    pseudocode: makeImpl(spec.pseudocode, spec.tags),
    c: makeImpl(spec.c, spec.tags),
    cpp: makeImpl(spec.cpp, spec.tags),
    java: makeImpl(spec.java, spec.tags),
    python: makeImpl(spec.python, spec.tags),
    rust: makeImpl(spec.rust, spec.tags),
    ts: makeImpl(spec.ts, spec.tags),
    go: makeImpl(spec.go, spec.tags),
  };
}
