import { z } from "zod";
import { byId, pages } from "./content";

export const key = "ffvi.gm.v1";
const count = z.number().int().nonnegative();
const safeKey = z
  .string()
  .regex(/^[a-zA-Z0-9][\w.:-]*$/)
  .refine((s) => !Object.hasOwn(Object.prototype, s));
const tracker = z
  .object({
    id: safeKey,
    name: z.string().trim().min(1),
    type: z.enum(["clock", "countdown"]),
    stages: z.array(z.string()).min(2).max(101),
    value: count,
    consequence: z.string(),
  })
  .strict()
  .refine((t) => t.value < t.stages.length);
export type Tracker = z.infer<typeof tracker>;
const fighter = z
  .object({ id: safeKey, ref: safeKey, hp: count, stress: count })
  .strict()
  .refine((f) => {
    const stats = byId[f.ref]?.stats;
    return stats && f.hp <= stats.hp && f.stress <= stats.stress;
  });
function unique(list: { id: string }[]) {
  return new Set(list.map((i) => i.id)).size === list.length;
}
export const schema = z
  .object({
    version: z.literal(1),
    fear: count.max(12),
    fighters: z.array(fighter).refine(unique),
    trackers: z.array(tracker).refine(unique),
    checks: z.record(safeKey, z.boolean()),
    notes: z.record(safeKey, z.string()),
  })
  .strict();
export type State = z.infer<typeof schema>;
export function combatant(ref: string, id: string = crypto.randomUUID()) {
  const { hp, stress } = byId[ref].stats!;
  return { id, ref, hp, stress };
}
export function initial(): State {
  return {
    version: 1,
    fear: 4,
    checks: {},
    notes: {},
    fighters: [combatant("infantry", "guard"), combatant("officer", "voss")],
    trackers: [
      { ...byId.tactics.clock!, id: "departure", value: 0, type: "clock" },
    ],
  };
}
export function decode(json: string) {
  return schema.parse(JSON.parse(json));
}
export const fields = [
  "Session notes",
  "Decisions",
  "Discoveries",
  "Promises",
  "Debts",
  "NPC relationships",
  "Equipment",
  "Open questions",
  "Future consequences",
];
export function markdown(data: State, session?: string) {
  const entries = Object.entries(data.notes).filter(
    ([k, v]) => v.trim() && (!session || k.startsWith(session + ".")),
  );
  return (
    [
      "# " +
        (session
          ? byId[session].title + " · Session notes"
          : "Campaign history"),
      ...(!session
        ? pages
            .filter(
              (p) => p.status === "Completed" || p.group === "session-logs",
            )
            .map((p) => "## " + p.title + "\n\n" + p.body)
        : []),
      ...entries.map(([k, v]) => {
        const [sid, id] = k.split(".");
        return (
          "## " +
          sid +
          " · " +
          (fields.find((f) => fieldId(f) === id) ?? id) +
          "\n\n" +
          v
        );
      }),
    ].join("\n\n") + "\n"
  );
}
export function fieldId(field: string) {
  return field.toLowerCase().replaceAll(" ", "-");
}
export function download(name: string, text: string) {
  const url = URL.createObjectURL(
    new Blob([text], {
      type: name.endsWith(".json") ? "application/json" : "text/markdown",
    }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}
