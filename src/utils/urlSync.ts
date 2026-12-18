import { AlgorithmInput } from '../types/algorithm';

export interface ParsedUrlParams {
  algoId?: string;
  data?: number[];
  target?: number;
  text?: string;
  pattern?: string;
}

export function parseUrlState(): ParsedUrlParams {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const res: ParsedUrlParams = {};

  const algo = params.get('algo');
  if (algo) res.algoId = algo.trim();

  const dataStr = params.get('data');
  if (dataStr) {
    const nums = dataStr
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((n) => !Number.isNaN(n) && Number.isFinite(n));
    if (nums.length > 0) res.data = nums.slice(0, 24);
  }

  const targetStr = params.get('target');
  if (targetStr !== null && targetStr !== '') {
    const t = Number(targetStr);
    if (!Number.isNaN(t) && Number.isFinite(t)) res.target = t;
  }

  const text = params.get('text');
  if (text) res.text = text.slice(0, 40);

  const pattern = params.get('pattern');
  if (pattern) res.pattern = pattern.slice(0, 20);

  return res;
}

export function buildShareUrl(algoId: string, input: AlgorithmInput, includeString = false): string {
  if (typeof window === 'undefined') return '';
  const url = new URL(window.location.href);
  url.search = '';
  url.searchParams.set('algo', algoId);
  if (input.array && input.array.length > 0) {
    url.searchParams.set('data', input.array.join(','));
  }
  if (Number.isFinite(input.target)) {
    url.searchParams.set('target', String(input.target));
  }
  if (includeString && input.text) {
    url.searchParams.set('text', input.text);
    url.searchParams.set('pattern', input.pattern);
  }
  return url.toString();
}

export function syncUrlSilent(algoId: string, input: AlgorithmInput) {
  if (typeof window === 'undefined') return;
  try {
    const next = new URL(window.location.href);
    next.searchParams.set('algo', algoId);
    if (input.array.length > 0) {
      next.searchParams.set('data', input.array.join(','));
    }
    window.history.replaceState({}, '', next.toString());
  } catch {
    // Ignore history errors in sandboxed iframes
  }
}
