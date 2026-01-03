import { StoredPosition } from "../state/positionState";

export const initialSL = (
  entry: number,
  side: "LONG" | "SHORT"
): number => {
  return side === "LONG"
    ? entry - 10
    : entry + 10;
};

export const shouldTrailSL = (
  pos: StoredPosition,
  ltp: number
): number | null => {
  const step = pos.trailStep;

  if (pos.side === "LONG") {
    const next = pos.entry + step;
    if (ltp >= next) return pos.sl + step;
  }

  if (pos.side === "SHORT") {
    const next = pos.entry - step;
    if (ltp <= next) return pos.sl - step;
  }

  return null;
};
