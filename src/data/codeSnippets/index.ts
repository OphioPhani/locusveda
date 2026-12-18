import { AlgorithmCodeMap } from '../../types/algorithm';
import { SORTING_CODES } from './sorting';
import { SORTING_EXTRA_CODES } from './sortingExtra';
import { SEARCHING_CODES } from './searching';
import { GRAPH_CODES } from './graphs';
import { PARADIGM_CODES } from './paradigms';

export const ALL_CODE_SNIPPETS: Record<string, AlgorithmCodeMap> = {
  ...SORTING_CODES,
  ...SORTING_EXTRA_CODES,
  ...SEARCHING_CODES,
  ...GRAPH_CODES,
  ...PARADIGM_CODES,
};

export function getCodeSnippets(algoId: string): AlgorithmCodeMap {
  return ALL_CODE_SNIPPETS[algoId] ?? SORTING_CODES['bubble-sort'];
}
