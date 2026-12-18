export type SemanticRole = 'default' | 'active' | 'pivot' | 'reject' | 'done';

export interface Palette3D {
  bg: string;
  floor: string;
  grid: string;
  ink: string;
  colors: Record<SemanticRole, { color: string; emissive: string; emissiveIntensity: number }>;
}

export function getPalette3D(theme: 'dark' | 'light'): Palette3D {
  if (theme === 'light') {
    return {
      bg: '#edf2ef',
      floor: '#f8faf9',
      grid: '#c4d1ca',
      ink: '#0f1a14',
      colors: {
        default: { color: '#059669', emissive: '#047857', emissiveIntensity: 0.08 },
        active: { color: '#2563eb', emissive: '#1d4ed8', emissiveIntensity: 0.18 },
        pivot: { color: '#d97706', emissive: '#b45309', emissiveIntensity: 0.2 },
        reject: { color: '#dc2626', emissive: '#b91c1c', emissiveIntensity: 0.22 },
        done: { color: '#059669', emissive: '#047857', emissiveIntensity: 0.16 },
      },
    };
  }
  return {
    bg: '#010804',
    floor: '#031209',
    grid: '#147a38',
    ink: '#b6ffcc',
    colors: {
      default: { color: '#167a3b', emissive: '#0f5228', emissiveIntensity: 0.18 },
      active: { color: '#38bdf8', emissive: '#0284c7', emissiveIntensity: 0.45 },
      pivot: { color: '#facc15', emissive: '#ca8a04', emissiveIntensity: 0.5 },
      reject: { color: '#ff3b3b', emissive: '#b91c1c', emissiveIntensity: 0.55 },
      done: { color: '#33ff77', emissive: '#16a34a', emissiveIntensity: 0.35 },
    },
  };
}
