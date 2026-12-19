import { test, expect, type Page } from "@playwright/test";
const btn = (p: Page, name: string) =>
  p.getByRole("button", { name, exact: true });
test("Quick Notes preserve links and narration while hiding prep", async ({
  page: p,
}) => {
  await p.goto("./#S01-A1/bargain");
  const prep = p.locator("#scene-S01-A1-bargain ~ p").first();
  await expect(prep).toBeVisible();
  const filter = btn(p, "Quick Notes only");
  await filter.click();
  await expect(prep).toBeHidden();
  await expect(filter).toHaveAttribute("aria-pressed", "true");
  const cue = p.getByRole("note", { name: "GM only · Pressure" }).first();
  await cue.getByRole("link", { name: "offer Voss terms" }).click();
  await expect(p.locator("#scene-S01-A3-parley")).toBeInViewport();
  const scene = p.locator("#scene-S01-A3");
  await expect(
    scene.locator(".quickNote button[aria-label='Focus narration']"),
  ).toHaveCount(0);
  await expect(scene).not.toContainText("[!");
  await expect(scene).not.toContainText("{#");
  const cards = ["GM cue", "Location", "Character", "Pressure"].map((label) =>
    scene.getByRole("note", { name: "GM only · " + label }).first(),
  );
  const narration = scene
    .locator("blockquote")
    .filter({ hasText: "You want your mechanic" });
  const accents = await Promise.all(
    [...cards, narration].map((c) =>
      c.evaluate((el) => getComputedStyle(el).borderLeftColor),
    ),
  );
  expect(new Set(accents).size).toBe(5);
  await narration.getByRole("button", { name: "Focus narration" }).click();
  const focus = p.getByRole("dialog", { name: "Read aloud" });
  await expect(focus).toContainText("You want your mechanic");
  await expect(focus).not.toContainText("GM only");
  await expect(focus).not.toContainText("Real leverage");
  await p.keyboard.press("Escape");
  await scene
    .getByRole("button", { name: "Voss", exact: true })
    .first()
    .click();
  const reference = p.getByRole("dialog", { name: "Lieutenant Voss" });
  await expect(reference.getByRole("note")).toContainText("the subject");
  await reference
    .getByRole("link", { name: "deal for evidence or passage" })
    .click();
  await expect(reference).toHaveCount(0);
  await expect(p.locator("#scene-S01-A3-parley")).toBeInViewport();
  await filter.click();
  await expect(scene.locator("#scene-S01-A3-parley ~ p").first()).toBeVisible();
});

test("a phone can jump past collapsed scenes to specific alternatives", async ({
  page: p,
}) => {
  await p.setViewportSize({ width: 320, height: 710 });
  await p.goto("./#S01/overview");
  await p.getByRole("link", { name: "Marta’s wagon" }).click();
  const destination = p.locator("#scene-S01-A2-caravan");
  await expect(destination).toBeInViewport();
  await expect(destination).toBeFocused();
  expect(
    await destination.evaluate(
      (e) =>
        e.getBoundingClientRect().top >=
        document.querySelector(".sceneBar")!.getBoundingClientRect().bottom,
    ),
  ).toBe(true);
  await btn(p, "Quick Notes only").click();
  await p
    .locator("#scene-S01-A2")
    .getByRole("link", { name: "south", exact: true })
    .click();
  await expect(p.locator("#scene-S01-A4 .sceneHead")).toBeInViewport();
  await expect(p.locator("#scene-S01-A3 .sceneBody")).toHaveCount(0);
  await btn(p, "Expand all").click();
  expect(
    await p.locator("main").evaluate((el) => el.scrollWidth - el.clientWidth),
  ).toBe(0);
  await p.reload();
  await expect(p.locator("#scene-S01-A4 .sceneHead")).toBeInViewport();
});
test("run scenes, open references and record prep", async ({ page: p }) => {
  await p.goto("./");
  await expect(
    p.getByRole("heading", { name: "Escape from Narshe" }),
  ).toBeVisible();
  await btn(p, "Collapse all").click();
  await expect(p.locator("blockquote")).toHaveCount(0);
  await btn(p, "Expand all").click();
  await expect(p.locator(".sceneBody")).toHaveCount(4);
  await btn(p, "Focus narration").first().click();
  await expect(p.getByRole("dialog")).toContainText("crackling");
  await p.keyboard.press("Escape");
  await btn(p, "elder").click();
  await expect(p.getByRole("dialog")).toContainText("Politically cautious");
  await btn(p, "Close").click();
  await btn(p, "Complete The Broken Crown").click();
  await p.getByRole("link", { name: "Overview", exact: true }).click();
  await p.getByRole("checkbox").first().check();
  await p.reload();
  await expect(p.getByRole("checkbox").first()).toBeChecked();
  await p
    .getByRole("link", { name: "Imperial Freight Yard", exact: true })
    .first()
    .click();
  await expect(p.locator("#scene-S01-A3 .sceneHead")).toBeInViewport();
  await btn(p, "Collapse all").click();
  await p
    .getByRole("link", { name: "Imperial Freight Yard", exact: true })
    .first()
    .click();
  await expect(p.locator("#scene-S01-A3 .sceneBody")).toBeVisible();
  await expect(btn(p, "Reopen The Broken Crown")).toHaveCount(1);
  await p.keyboard.press("Control+k");
  await p.getByPlaceholder("Search campaign…").fill("priority recovery");
  await p.keyboard.press("Enter");
  await expect(p.locator("main")).toContainText("alive to Vector");
});
test("clocks, combat and Fear persist and reset separately", async ({
  page: p,
}) => {
  await p.goto("./");
  for (const name of [
    "Increase Fear",
    "Advance",
    "Decrease Imperial Infantryman HP",
    "Decrease Imperial Infantryman Stress",
    "Add combatant",
  ])
    await btn(p, name).click();
  await btn(p, "Magitek Recovery Armor").click();
  await p.reload();
  await expect(p.locator(".fearCount")).toHaveText("5 / 12");
  await expect(p.locator(".clock")).toContainText("Departure imminent");
  await expect(p.locator(".fighter").first()).toContainText("3/4");
  await expect(p.locator(".fighter").first()).toContainText("1/2");
  await expect(p.locator(".fighter")).toHaveCount(3);
  p.on("dialog", (d) => d.accept());
  await btn(p, "Reset encounter").click();
  await expect(p.locator(".fighter").first()).toContainText("4/4");
  await btn(p, "Reverse Imperial Departure").click();
  await btn(p, "Add clock").click();
  await p.locator("form input[name=name]").fill("Breach");
  await p.locator("form select").selectOption("countdown");
  await p.locator("form input[type=number]").fill("2");
  await btn(p, "Save tracker").click();
  await p.locator(".clock").last().getByText("Advance").click();
  await expect(p.locator(".clock").last()).toContainText("1 / 2");
  await btn(p, "Reset Breach").click();
  await expect(p.locator(".clock").last()).toContainText("2 / 2");
  await btn(p, "Magitek Recovery Armor").click();
  await btn(p, "Remove Magitek Recovery Armor").click();
  await expect(p.locator(".fighter")).toHaveCount(2);
});
test("notes and validated backup restoration with cancellation", async ({
  page: p,
}) => {
  await p.goto("./#S01/notes");
  await p.locator("textarea").first().fill("Trade for Arvis");
  await p.reload();
  await expect(p.locator("textarea").first()).toHaveValue("Trade for Arvis");
  await p.getByText("Data & Backups").click();
  const download = p.waitForEvent("download");
  await btn(p, "Export JSON").click();
  const path = await (await download).path();
  await btn(p, "Increase Fear").click();
  const file = p.getByLabel("Import JSON");
  await file.setInputFiles({
    name: "invalid.json",
    mimeType: "application/json",
    buffer: Buffer.from("{}"),
  });
  await expect(p.getByRole("status")).toContainText("Invalid");
  p.once("dialog", (d) => d.dismiss());
  await file.setInputFiles(path);
  await expect(p.locator(".fearCount")).toHaveText("5 / 12");
  p.once("dialog", (d) => d.accept());
  await file.setInputFiles(path);
  await expect(p.locator(".fearCount")).toHaveText("4 / 12");
  await p.getByText("Session Records", { exact: true }).first().click();
  await expect(p.locator("textarea").first()).toHaveValue("Trade for Arvis");
});
test("small screens support tools, navigation and maps without overflow", async ({
  page: p,
}) => {
  await p.setViewportSize({ width: 375, height: 812 });
  await p.goto("./");
  await btn(p, "Toggle GM tools").click();
  await btn(p, "Decrease Fear").click();
  await btn(p, "Close tools").click();
  await btn(p, "Open navigation").click();
  await p.getByRole("link", { name: "World Atlas" }).click();
  await btn(p, "Zoom in").click();
  await expect(p.locator("main")).toContainText("150%");
  await expect(p.locator("main")).toContainText("Arvis");
  const popup = p.waitForEvent("popup");
  await p.getByText("Present", { exact: true }).click();
  const player = await popup;
  await expect(player.locator("svg[role=img]")).toBeVisible();
  await expect(player.locator("body")).not.toContainText("Arvis");
  await p.getByLabel("Import local image").setInputFiles("public/icon-192.png");
  await expect(p.locator(".mapFrame img")).toBeVisible();
  await p.reload();
  await expect(p.locator("option").last()).toHaveText("icon-192.png");
  for (const route of [
    "S01",
    "S01-A3",
    "S01/notes",
    "S01/overview",
    "backups",
    "atlas",
    "bible",
    "records",
  ]) {
    await p.goto("./#" + route);
    await p.waitForTimeout(100);
    expect(
      await p.locator("main").evaluate((el) => el.scrollWidth - el.clientWidth),
      route,
    ).toBe(0);
  }
});
test("cached production shell and deep links work offline", async ({
  page: p,
  context,
}) => {
  await p.goto("./");
  await p.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await context.setOffline(true);
  await p.reload();
  await p.getByText("The Road to Figaro", { exact: true }).first().click();
  await expect(p.locator("main")).toContainText("last crest of the dune");
});

test("road detours are optional, linked and tracked independently", async ({
  page: p,
}) => {
  await p.goto("./#S01");
  await p
    .locator(".tabs")
    .getByRole("link", { name: "Road to Figaro" })
    .click();
  await expect(p.locator(".sceneBluf")).toHaveCount(6);
  await expect(p.locator(".sceneBody")).toHaveCount(0);
  await expect(p.locator(".sceneProgress")).toContainText("0 / 6");
  await btn(p, "Quick Notes only").click();
  await p.getByRole("link", { name: "the bounty", exact: true }).click();
  const trap = p.locator("#scene-S01-R3");
  await expect(trap.locator(".sceneHead")).toBeInViewport();
  await expect(trap.locator(".sceneBluf")).toBeVisible();
  await trap.getByRole("button", { name: "Oren", exact: true }).click();
  const profile = p.getByRole("dialog", { name: "Oren Lark" });
  await profile
    .getByRole("link", { name: "The Man Who Wanted to Be Forgotten" })
    .click();
  await expect(p.locator("#scene-S01-R4-witness")).toBeInViewport();
  await expect(btn(p, "Quick Notes only")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await btn(p, "Complete The Man Who Wanted to Be Forgotten").click();
  await p.reload();
  await expect(p.locator(".sceneProgress")).toContainText("1 / 6");
  await p
    .locator(".tabs")
    .getByRole("link", { name: "Scenes", exact: true })
    .click();
  await expect(p.locator(".sceneProgress")).toContainText("0 / 4");
  await expect(p.locator(".scene")).toHaveCount(4);
  await p.goto("./#S02");
  await expect(p.locator(".tabs a[href='#S01-road']")).toHaveCount(0);
});

test("phone opens the rally from A4 and returns to the castle greeting", async ({
  page: p,
}) => {
  await p.setViewportSize({ width: 320, height: 710 });
  await p.goto("./#S01-A4/road");
  await btn(p, "Quick Notes only").click();
  await p.getByRole("link", { name: "the rally sighting" }).click();
  await expect(p.locator("#scene-S01-R6-sighting")).toBeInViewport();
  await btn(p, "Expand all").click();
  await expect(p.locator(".sceneBody")).toHaveCount(6);
  for (const scene of await p.locator(".scene").all()) {
    await expect(scene.locator(".sceneBluf")).toBeVisible();
    await expect(scene.locator("blockquote").first()).toBeVisible();
  }
  expect(
    await p.locator("main").evaluate((el) => el.scrollWidth - el.clientWidth),
  ).toBe(0);
  await p
    .locator("#scene-S01-R6")
    .getByRole("link", { name: "Castle Figaro", exact: true })
    .click();
  await expect(p.locator("#scene-S01-A4-gates")).toBeInViewport();
  await expect(btn(p, "Quick Notes only")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});
