// Lighthouse results for the two demo pages (mobile preset: emulated mid-range phone, simulated slow 4G,
// 4x CPU slowdown), run against the production build. Each value is the median of 3 runs.
// See README for how to re-run.
export type Scores = { performance: number; accessibility: number; bestPractices: number; seo: number };
export type PageAudit = Scores & { lcpSeconds: number; cls: number; tbtMs: number; weightKb: number };

export const audit: { before: PageAudit; after: PageAudit } = {
  before: { performance: 71, accessibility: 80, bestPractices: 96, seo: 82, lcpSeconds: 18.5, cls: 0, tbtMs: 239, weightKb: 3761 },
  after: { performance: 94, accessibility: 100, bestPractices: 100, seo: 100, lcpSeconds: 2.8, cls: 0, tbtMs: 80, weightKb: 420 },
};
