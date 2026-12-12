// Lighthouse 12 results for the two demo pages (mobile preset: emulated mid-range phone,
// simulated slow 4G, 4x CPU slowdown), run against the production build.
// Each value is the median of 3 runs. See README for how to re-run.
export type Scores = { performance: number; accessibility: number; bestPractices: number; seo: number };

export const audit: {
  before: Scores;
  after: Scores;
  metrics: { label: string; before: string; after: string; note: string }[];
} = {
  before: { performance: 68, accessibility: 80, bestPractices: 96, seo: 82 },
  after: { performance: 92, accessibility: 100, bestPractices: 100, seo: 100 },
  metrics: [
    { label: "Largest Contentful Paint", before: "21.3 s", after: "3.4 s", note: "When the main content appears" },
    { label: "Page weight", before: "3.7 MB", after: "0.5 MB", note: "Data a phone downloads on first visit" },
    { label: "Total Blocking Time", before: "340 ms", after: "90 ms", note: "How long the page feels frozen" },
    { label: "Legible text on mobile", before: "7%", after: "100%", note: "Text large enough to read without zoom" },
    { label: "Ways to book", before: "Phone, open hours", after: "Online, 24/7", note: "Plus tap-to-call on every screen" },
  ],
};
