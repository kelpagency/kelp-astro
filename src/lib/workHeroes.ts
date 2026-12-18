import blueScrew from "../assets/images/work/blue-screw-valves.jpg";
import goodTime from "../assets/images/work/good-time.png";
import karv from "../assets/images/work/karv-globe.jpg";

// Prefer the editor's hero. Older projects can reuse artwork in the WP library.
type WorkHero = {
  background: number | ImageMetadata;
  accent?: string;
  light?: boolean;
};

export const workHeroes: Record<string, WorkHero> = {
  "the-blue-screw": { background: blueScrew, accent: "#00a8ff" },
  "good-time": { background: goodTime, accent: "#d34f34" },
  karv: { background: karv, accent: "#8aa5ae" },
  "us-labels": { background: 7379 },
  "compliance-signs-safework-insider-blog": { background: 7287 },
  "hivis-supply": { background: 7308 },
  "croom-brewery": { background: 7277, light: true },
  "hilltop-market-eatery": { background: 7325, light: true },
  "murray-family-foundation": { background: 7134, light: true },
  "the-lodge-at-smoky-cove": { background: 7056 },
  "whitehead-farms": { background: 6933 },
  hsr: { background: 7010, light: true },
  "herbert-sherbert-deliciousness": { background: 6975 },
  "blue-stone-construction": { background: 5048, light: true },
};
