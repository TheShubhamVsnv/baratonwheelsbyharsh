// TODO(Harsh): put REAL numbers here. value: null shows a dash until filled in.
export type Stat = { value: number | null; suffix?: string; decimals?: number; label: string };

export const stats: Stat[] = [
  { value: null, suffix: "+", label: "Baraats Done" },
  { value: 3, label: "Cities Covered" },
  { value: null, decimals: 1, suffix: "★", label: "Average Rating" },
  { value: 100, suffix: "%", label: "Real Dhol, Every Time" },
];
