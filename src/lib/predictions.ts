export interface Prediction {
  x: number;
  y: number;
  width: number;
  height: number;
  confidence: number;
  class: string;
}

export function predictionsFrom(response: unknown): Prediction[] {
  const rows = (response as { predictions?: unknown })?.predictions;
  if (!Array.isArray(rows) || !rows.every(row => row && typeof row.class === "string" &&
      [row.x, row.y, row.width, row.height, row.confidence].every(Number.isFinite) &&
      row.width > 0 && row.height > 0 && row.confidence >= 0 && row.confidence <= 1)) {
    throw new Error("Invalid prediction response");
  }
  return rows;
}

// Roboflow reports box centers in source pixels. Anchor to the actual image,
// so letterboxing and viewport changes do not move the annotations.
export function boxStyle(p: Prediction, width: number, height: number) {
  return {
    left: `${100 * (p.x - p.width / 2) / width}%`,
    top: `${100 * (p.y - p.height / 2) / height}%`,
    width: `${100 * p.width / width}%`,
    height: `${100 * p.height / height}%`,
  };
}
