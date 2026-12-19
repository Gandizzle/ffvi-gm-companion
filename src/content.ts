import { z } from "zod";
const positive = z.number().int().positive();
const strings = z.array(z.string());
const schema = z
  .object({
    id: z.string().regex(/^[\w-]+$/),
    title: z.string(),
    status: z.string(),
    body: z.string(),
    duration: z.string().optional(),
    kind: z.string().optional(),
    session: z.string().optional(),
    track: z.literal("road").optional(),
    bluf: z.string().min(1).optional(),
    level: positive.optional(),
    party: strings.optional(),
    location: z.string().optional(),
    checks: z.record(z.string(), z.string()).optional(),
    questions: strings.optional(),
    clock: z
      .object({
        name: z.string(),
        stages: strings.min(2),
        consequence: z.string(),
      })
      .optional(),
    stats: z
      .object({
        role: z.string(),
        difficulty: positive,
        thresholds: z.string(),
        hp: positive,
        stress: positive,
        attack: z.number(),
        weapon: z.string(),
      })
      .optional(),
  })
  .strict();
const files = import.meta.glob("../campaign/**/*.md", {
  eager: true,
  query: "?campaign",
  import: "default",
});
export const pages = Object.entries(files).map(([path, data]) => ({
  ...schema.parse(data),
  group: path.split("/")[2],
}));
export type Page = (typeof pages)[number];
export const byId: Record<string, Page> = Object.fromEntries(
  pages.map((p) => [p.id, p]),
);
export const sessions = pages.filter((p) => /^S\d+$/.test(p.id));
// Optional journeys have their own progress. Never count them toward core scenes.
export const scenes = pages.filter((p) => p.session && !p.track);
export const roadScenes = pages.filter(
  (p) => p.track === "road" && p.id !== p.session + "-road",
);
export const library = [
  "overview",
  "lore",
  "factions",
  "magic",
  "rules",
  "roadmap",
  "decisions",
  "proposals",
  "mysteries",
  "foreshadowing",
  "history",
  "best-practices",
  "template",
  "tactics",
];
export const groupTitles: Record<string, string> = {
  bible: "Campaign Bible",
  characters: "Characters",
  npcs: "NPCs",
  adversaries: "Adversaries",
  handouts: "Handouts",
  atlas: "World Atlas",
  records: "Session Records",
  backups: "Data & Backups",
  sessions: "Sessions",
};
export function search(query: string) {
  const q = query.toLowerCase().trim();
  return pages
    .filter((p) => JSON.stringify(p).toLowerCase().includes(q))
    .sort(
      (a, b) =>
        Number(b.title.toLowerCase().includes(q)) -
        Number(a.title.toLowerCase().includes(q)),
    );
}
