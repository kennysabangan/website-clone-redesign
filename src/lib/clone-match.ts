// Produced by scripts/compare-clone.cjs (pixelmatch, threshold 0.1). Re-run the script after changing the clone.
import results from "../../public/images/clone-compare/results.json";

export type ShotInfo = { match: number; refHeight: number; cloneHeight: number; width: number };
export const cloneMatch = results as { desktop: ShotInfo; mobile: ShotInfo };
