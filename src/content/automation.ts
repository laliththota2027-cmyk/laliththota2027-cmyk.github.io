// Weights, sample processes and factor scores come from HRX, Lalith's automation scoring tool.
export const factors = [
  { key: "volume", label: "How often it happens", weight: 20 },
  { key: "manual", label: "Done by hand", weight: 20 },
  { key: "repetition", label: "Repetitive", weight: 15 },
  { key: "rules", label: "Follows clear rules", weight: 15 },
  { key: "errors", label: "Errors and rework", weight: 10 },
  { key: "handoffs", label: "Passed between people", weight: 10 },
  { key: "systems", label: "Spread across systems", weight: 5 },
  { key: "feasible", label: "Easy to automate", weight: 5 },
] as const;

export const processes: { name: string; scores: number[] }[] = [
  { name: "Manager change", scores: [54.79, 100, 95, 95, 62.69, 82, 75, 95] },
  { name: "Employee promotion", scores: [73.87, 100, 89.08, 77.4, 47.31, 88, 50, 79.12] },
  { name: "Employee transfer", scores: [65.5, 100, 80.97, 72.93, 54.83, 94, 75, 75.17] },
  { name: "Verification letters", scores: [81.27, 100, 95, 95, 29.27, 48, 25, 95] },
  { name: "New hire setup", scores: [57.49, 95.38, 89.31, 73.46, 65.19, 58, 100, 75.69] },
  { name: "Offboarding", scores: [50.49, 100, 68.21, 60.71, 66.55, 72, 100, 63.93] },
  { name: "Payroll exceptions", scores: [61.52, 100, 69.33, 37.04, 91.52, 38, 100, 42.51] },
  { name: "Relocation support", scores: [21.96, 100, 28, 27.63, 75.27, 44, 100, 34] },
];

export const presets = [
  { name: "HRX weights", weights: factors.map((factor) => factor.weight) as number[] },
  { name: "Fix what breaks", weights: [10, 5, 5, 0, 50, 10, 20, 0] },
  { name: "Quick wins", weights: [20, 10, 15, 30, 0, 0, 0, 25] },
];

export function rank(weights: number[]) {
  const total = weights.reduce((sum, weight) => sum + weight, 0) || 1;
  return processes
    .map((process) => ({
      name: process.name,
      score: Math.round(process.scores.reduce((sum, score, i) => sum + score * weights[i], 0) / total),
    }))
    .sort((a, b) => b.score - a.score);
}
