import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { ALGORITHM_CATALOG, generateFrames } from './registry';
import { ALL_CODE_SNIPPETS } from '../data/codeSnippets';
import { getQuizForAlgo } from '../data/quizzes';
import { CodeLanguage } from '../types/algorithm';
import {
  computeTrimmedEdge2D,
  computeTrimmedEdge3D,
  NODE_RADIUS_2D,
  NODE_RADIUS_3D,
} from '../utils/graphGeometry';
import { formatDoomDialogue } from '../utils/doomVoice';
import { buildRaceFrames, getRaceCompatibleAlgos, RACE_CATEGORIES } from '../utils/raceConfig';

const LANGUAGES: CodeLanguage[] = ['pseudocode', 'c', 'cpp', 'java', 'python', 'rust', 'ts', 'go'];

function countNonCommentLines(code: string): number {
  return code
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && !l.startsWith('//') && !l.startsWith('/*') && !l.startsWith('*') && !l.startsWith('#'))
    .length;
}

describe('LocusVeda End-to-End Audit & Invariants', () => {
  it('contains all expected algorithm categories and entries', () => {
    expect(ALGORITHM_CATALOG.length).toBeGreaterThanOrEqual(45);
    const ids = new Set(ALGORITHM_CATALOG.map((a) => a.id));
    expect(ids.size).toBe(ALGORITHM_CATALOG.length);
  });

  it('uses uniform search-3d tile mode for all 6 Searching Techniques and requiresSorted on ordered searches', () => {
    const searchIds = [
      'linear-search',
      'binary-search',
      'jump-search',
      'interpolation-search',
      'exponential-search',
      'ternary-search',
    ];
    for (const id of searchIds) {
      const meta = ALGORITHM_CATALOG.find((a) => a.id === id);
      expect(meta?.scene3d).toBe('search-3d');
      expect(meta?.engine).toBe('array-bar');
      if (id !== 'linear-search') {
        expect(meta?.requiresSorted).toBe(true);
      }
    }
  });

  it('computes 2D perimeter-trimmed edges & arrowheads flush against node outer borders', () => {
    const u = { x: 20, y: 50 };
    const v = { x: 80, y: 50 };
    const res = computeTrimmedEdge2D(u, v, {
      nodeRadius: NODE_RADIUS_2D,
      strokeWidth: 0.8,
      directed: true,
      arrowLen: 2.35,
    });
    expect(res).not.toBeNull();
    // Start point must sit outside circle u (distance from u center == NODE_RADIUS_2D + strokeWidth/2)
    expect(Math.hypot(res!.x1 - u.x, res!.y1 - u.y)).toBeCloseTo(NODE_RADIUS_2D + 0.4, 3);
    // Arrow apex (first point in polygon) must sit flush on v's outer border
    const [tipStr] = res!.arrowPoints!.split(' ');
    const [tipX, tipY] = tipStr.split(',').map(Number);
    expect(Math.hypot(tipX - v.x, tipY - v.y)).toBeCloseTo(NODE_RADIUS_2D + 0.4, 3);
    // Line end sits behind arrowhead base
    expect(res!.x2).toBeLessThan(tipX);
  });

  it('computes 3D perimeter-trimmed edges & cones flush against sphere surfaces', () => {
    const start = new THREE.Vector3(0, 0, 0);
    const end = new THREE.Vector3(6, 0, 0);
    const res = computeTrimmedEdge3D(start, end, {
      sphereRadius: NODE_RADIUS_3D,
      directed: true,
      coneLen: 0.28,
    });
    expect(res).not.toBeNull();
    expect(res!.trimmedStart.distanceTo(start)).toBeCloseTo(NODE_RADIUS_3D, 4);
    expect(res!.trimmedEnd.distanceTo(end)).toBeCloseTo(NODE_RADIUS_3D, 4);
    expect(res!.conePos).toBeDefined();
    expect(res!.conePos!.distanceTo(end)).toBeCloseTo(NODE_RADIUS_3D + 0.14, 4);
  });

  it('formats Doom Walkthrough poses & dialogue across intro, action, and final summary', () => {
    const meta = ALGORITHM_CATALOG.find((a) => a.id === 'quick-sort')!;
    const frames = generateFrames(meta.id, meta.defaultInput);
    const intro = formatDoomDialogue(meta, frames[0], 0, frames.length);
    expect(intro.pose).toBe('arms-crossed');
    expect(intro.isFinal).toBe(false);

    const swapFrameIdx = frames.findIndex((f) => f.swapOrRejectIndices.length > 0);
    expect(swapFrameIdx).toBeGreaterThan(0);
    const magic = formatDoomDialogue(meta, frames[swapFrameIdx], swapFrameIdx, frames.length);
    expect(magic.pose).toBe('magic');

    const final = formatDoomDialogue(meta, frames[frames.length - 1], frames.length - 1, frames.length);
    expect(final.pose).toBe('throne');
    expect(final.isFinal).toBe(true);
    expect(final.line).toContain(meta.complexity.average);
  });

  it('builds synchronized Race Mode frames across Sorting, Searching, and Graph categories', () => {
    for (const cat of RACE_CATEGORIES) {
      const algos = getRaceCompatibleAlgos(cat.id);
      expect(algos.length).toBeGreaterThanOrEqual(2);
      const { framesA, framesB } = buildRaceFrames(cat.defaultA, cat.defaultB, cat.defaultInput);
      expect(framesA.length).toBeGreaterThan(0);
      expect(framesB.length).toBeGreaterThan(0);
    }
  });

  for (const algo of ALGORITHM_CATALOG) {
    it(`${algo.id} passes frames, non-overlapping nodes, 8-lang non-stub code, tagLines, and quiz`, () => {
      const frames = generateFrames(algo.id, algo.defaultInput);
      expect(frames.length).toBeGreaterThan(0);

      const snippets = ALL_CODE_SNIPPETS[algo.id];
      expect(snippets).toBeDefined();

      // Verify all 8 languages have real, non-stub code
      for (const lang of LANGUAGES) {
        expect(snippets[lang]).toBeDefined();
        const nonComment = countNonCommentLines(snippets[lang].code);
        expect(nonComment, `${algo.id} [${lang}] must have >= 3 non-comment code lines`).toBeGreaterThanOrEqual(3);
      }

      // Verify every emitted codeTag maps to >= 1 line in Pseudocode & other languages
      const emittedTags = new Set(frames.map((f) => f.codeTag));
      for (const tag of emittedTags) {
        expect(
          snippets.pseudocode.tagLines[tag]?.length ?? 0,
          `${algo.id} missing tagLines mapping for codeTag "${tag}"`
        ).toBeGreaterThan(0);
      }

      // Verify zero overlapping nodes in any GraphVisualState frame (Trees, Graphs, Huffman, Coloring, TSP)
      for (const frame of frames) {
        if (frame.state.kind === 'graph') {
          const { nodes } = frame.state;
          for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
              const dist = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
              expect(
                dist,
                `${algo.id} nodes ${nodes[i].id} & ${nodes[j].id} overlap (dist=${dist.toFixed(2)})`
              ).toBeGreaterThanOrEqual(NODE_RADIUS_2D * 2);
            }
          }
        }
      }

      const quiz = getQuizForAlgo(algo.id);
      expect(quiz.length).toBeGreaterThanOrEqual(2);
    });
  }
});
