import * as THREE from 'three';

export const NODE_RADIUS_2D = 4.5;
export const NODE_RADIUS_3D = 0.42;

export interface TrimmedEdge2D {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  midX: number;
  midY: number;
  arrowPoints?: string;
}

/**
 * Computes perimeter-trimmed endpoints and an exact polygon arrowhead for a 2D SVG edge
 * so lines and arrowheads sit flush on each node circle's outer border.
 */
export function computeTrimmedEdge2D(
  u: { x: number; y: number },
  v: { x: number; y: number },
  opts: {
    nodeRadius?: number;
    strokeWidth?: number;
    directed?: boolean;
    arrowLen?: number;
  } = {}
): TrimmedEdge2D | null {
  const nodeRadius = opts.nodeRadius ?? NODE_RADIUS_2D;
  const strokeWidth = opts.strokeWidth ?? 0.65;
  const directed = opts.directed ?? false;
  const arrowLen = opts.arrowLen ?? 2.3;

  const dx = v.x - u.x;
  const dy = v.y - u.y;
  const dist = Math.hypot(dx, dy);
  if (dist <= nodeRadius * 2 + 0.4) {
    return null;
  }

  const ux = dx / dist;
  const uy = dy / dist;
  const borderOffset = nodeRadius + strokeWidth * 0.5;

  const x1 = u.x + ux * borderOffset;
  const y1 = u.y + uy * borderOffset;

  const tipX = v.x - ux * borderOffset;
  const tipY = v.y - uy * borderOffset;

  const endOffset = directed ? borderOffset + arrowLen * 0.85 : borderOffset;
  const x2 = v.x - ux * endOffset;
  const y2 = v.y - uy * endOffset;

  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;

  let arrowPoints: string | undefined;
  if (directed) {
    const baseX = v.x - ux * (borderOffset + arrowLen);
    const baseY = v.y - uy * (borderOffset + arrowLen);
    const perpX = -uy;
    const perpY = ux;
    const halfW = arrowLen * 0.44;
    const p1x = baseX + perpX * halfW;
    const p1y = baseY + perpY * halfW;
    const p2x = baseX - perpX * halfW;
    const p2y = baseY - perpY * halfW;
    arrowPoints = `${tipX.toFixed(3)},${tipY.toFixed(3)} ${p1x.toFixed(3)},${p1y.toFixed(3)} ${p2x.toFixed(3)},${p2y.toFixed(3)}`;
  }

  return { x1, y1, x2, y2, midX, midY, arrowPoints };
}

export interface TrimmedEdge3D {
  trimmedStart: THREE.Vector3;
  trimmedEnd: THREE.Vector3;
  cylMid: THREE.Vector3;
  cylLen: number;
  quat: THREE.Quaternion;
  labelPos: THREE.Vector3;
  conePos?: THREE.Vector3;
  coneLen: number;
}

/**
 * Computes perimeter-trimmed endpoints and cylinder/cone transforms for a 3D edge
 * so cylinders and directional cones connect cleanly to each node sphere's surface.
 */
export function computeTrimmedEdge3D(
  start: THREE.Vector3,
  end: THREE.Vector3,
  opts: {
    sphereRadius?: number;
    directed?: boolean;
    coneLen?: number;
  } = {}
): TrimmedEdge3D | null {
  const sphereRadius = opts.sphereRadius ?? NODE_RADIUS_3D;
  const directed = opts.directed ?? false;
  const coneLen = opts.coneLen ?? 0.28;

  const delta = new THREE.Vector3().subVectors(end, start);
  const dist = delta.length();
  if (dist <= sphereRadius * 2 + 0.05) {
    return null;
  }

  const dir = delta.clone().divideScalar(dist);
  const trimmedStart = start.clone().addScaledVector(dir, sphereRadius);
  const tipPoint = end.clone().addScaledVector(dir, -sphereRadius);
  const cylEnd = directed
    ? end.clone().addScaledVector(dir, -(sphereRadius + coneLen * 0.9))
    : tipPoint.clone();

  const cylVec = new THREE.Vector3().subVectors(cylEnd, trimmedStart);
  const cylLen = Math.max(0.02, cylVec.length());
  const cylMid = new THREE.Vector3().addVectors(trimmedStart, cylEnd).multiplyScalar(0.5);
  const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

  const labelPos = new THREE.Vector3().addVectors(trimmedStart, tipPoint).multiplyScalar(0.5);
  const conePos = directed
    ? end.clone().addScaledVector(dir, -(sphereRadius + coneLen * 0.5))
    : undefined;

  return {
    trimmedStart,
    trimmedEnd: tipPoint,
    cylMid,
    cylLen,
    quat,
    labelPos,
    conePos,
    coneLen,
  };
}
