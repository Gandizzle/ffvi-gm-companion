import { it, expect } from "vitest";
import {
  pages,
  byId,
  scenes,
  roadScenes,
  library,
  groupTitles,
  search,
} from "../src/content";
import { initial, decode, markdown } from "../src/state";
import { noteKinds } from "../src/adventureMarkdown";

it("keeps stable unique references and playable links", () => {
  expect(new Set(pages.map((p) => p.id)).size).toBe(pages.length);
  for (const id of library) expect(byId[id]).toBeDefined();
  for (const p of pages) {
    if (p.session) expect(byId[p.session]).toBeDefined();
    const targets = [...p.body.matchAll(/^#{2,3} .* \{#([a-z0-9-]+)\}$/gm)].map(
      (m) => m[1],
    );
    expect(new Set(targets).size, p.id + " duplicate heading keys").toBe(
      targets.length,
    );
    for (const [, link] of p.body.matchAll(/\]\(#([^)]+)\)/g)) {
      const [id, section] = link.split("/");
      const context = p.id + " → " + link;
      expect(byId[id] ?? groupTitles[id], context).toBeDefined();
      if (link.includes("/")) {
        expect(byId[id]?.session, context).toBeDefined();
        expect(link, context).toMatch(/^[\w-]+\/[a-z0-9-]+$/);
        expect(byId[id].body, context).toMatch(
          new RegExp("^#{2,3} .* \\{#" + section + "\\}$", "m"),
        );
      }
    }
  }
});
it("keeps GM markers separate from narration and player handouts", () => {
  for (const p of pages) {
    for (const marker of p.body
      .split("\n")
      .filter((line) => line.startsWith("> [!"))) {
      expect(
        noteKinds.map((k) => "> [!" + k + "]"),
        p.id,
      ).toContain(marker);
    }
    if (p.group === "handouts") expect(p.body).not.toContain("> [!");
  }
  for (const scene of scenes.filter((p) => p.session === "S01")) {
    expect(scene.body, scene.id).toMatch(/^> \[!GM\]$/m);
    expect(scene.body, scene.id).toMatch(/^> (?!\[!).+/m);
    expect(scene.body, scene.id).toMatch(/^> .*\]\(#S01-A\d/m);
  }
});
it("distinguishes the prologue, current scenes and distant intentions", () => {
  expect(byId.S00.status).toBe("Completed");
  expect(byId.S01.status).toBe("Working prep");
  expect(byId.roadmap.body.match(/^\d+\. /gm)).toHaveLength(16);
  expect(scenes.filter((p) => p.session === "S01").map((p) => p.id)).toEqual([
    "S01-A1",
    "S01-A2",
    "S01-A3",
    "S01-A4",
  ]);
  for (const p of scenes) expect(p.body).toContain("> ");
  expect(byId.S01.questions).toHaveLength(10);
  expect(search("crackling of a fire")[0].id).toBe("S01-A1");
});
it("keeps the directive player-safe and identifies experimental mechanics", () => {
  expect(byId.directive.body).toContain("alive to Vector");
  expect(byId.directive.body).not.toMatch(/\bespers?\b/i);
  for (const p of pages.filter((p) => p.stats))
    expect(p.status).toBe("Unplaytested homebrew");
  expect(byId.tactics.clock?.stages.length).toBe(5);
});
it("round trips live data using IDs independent of wording", () => {
  const state = initial();
  state.notes["S01.session-notes"] = "Negotiated";
  state.checks["S01-A3"] = true;
  state.trackers[0].value = 4;
  expect(decode(JSON.stringify(state))).toEqual(state);
  expect(markdown(state)).toContain("Everyone lost consciousness.");
  expect(markdown(state)).toContain("Negotiated");
  expect(markdown(state, "S00")).not.toContain("Negotiated");
});
it("rejects malformed or incompatible saves", () => {
  const s = initial();
  for (const bad of [
    { version: 2 },
    { fear: 13 },
    { fear: -1 },
    { checks: [] },
    { notes: { test: 123 } },
    { fighters: [...s.fighters, ...s.fighters] },
    { fighters: [{ ...s.fighters[0], hp: 100 }] },
    { fighters: [{ ...s.fighters[0], ref: "bogus" }] },
    { trackers: [{ ...s.trackers[0], value: 5 }] },
  ]) {
    expect(() => decode(JSON.stringify({ ...s, ...bad }))).toThrow();
  }
  expect(() => decode("{")).toThrow();
});

it("keeps the road optional and every detour playable in Quick Notes", () => {
  const road = roadScenes.filter((p) => p.session === "S01");
  expect(road.map((p) => p.id)).toEqual([
    "S01-R1",
    "S01-R2",
    "S01-R3",
    "S01-R4",
    "S01-R5",
    "S01-R6",
  ]);
  for (const p of roadScenes) {
    expect(byId[p.session + "-road"]?.track).toBe("road");
    expect(p.bluf, p.id).toBeTruthy();
    expect(p.body, p.id).toMatch(/^> \[!GM\]$/m);
    expect(p.body, p.id).toMatch(/^> (?!\[!).+/m);
    expect(p.body, p.id).toMatch(/^> \[!PRESSURE\]$/m);
  }
});
