# Editing the companion

## Source of truth

Use the current campaign tree and [changelog](../CHANGELOG.md). The [handover](../CAMPAIGN-HANDOVER.md) records the initial request. Do not infer played events from that snapshot, checkmarks, preparation or a PC’s game counterpart. After a session, review private exports, confirm the changes with the GM, then update played history, open threads and affected records together.

## Campaign records

The build reads Markdown under campaign/ with YAML between opening and closing lines of three hyphens. Use the existing records as examples. Keep IDs unique and permanent. Each record needs id, title and status. Use plain Markdown without embedded HTML. Read [Campaign Creation Best Practices](../campaign/creation-best-practices.md) for the table and continuity checks.

- Link to a record with `[Arvis](#arvis)`. Linked references open in place. A scene link like `[the yard](#S01-A3)` opens the adventure at that scene.
- For sessions use S followed by two digits. Include level, location, duration, party, checks keyed by stable IDs and questions. Copy the [preparation template](../campaign/sessions/session-template.md). For scenes set session to the parent ID, supply kind and duration, and use filenames that sort into reading order.
- Store shared people and opponents once under characters/, npcs/ and adversaries/. The stats object supplies combat controls. Use handouts/ only for fully player-facing text. Personal maps stay off the server. No World of Ruin map is published.
- The runner loads session and scene files automatically. The Campaign Bible index is ordered in src/content.ts. Add top-level reference IDs there. Page status distinguishes decisions, history, proposals, open questions, outlines and working prep.
- For the first session use [overview](../campaign/sessions/01-escape-from-narshe/index.md), [tactics](../campaign/sessions/01-escape-from-narshe/tactics.md), [foreshadowing](../campaign/foreshadowing.md) and [the yard](../campaign/locations/yard.md). Keep the rescue optional.

## Quick Notes and section links

Keep unboxed prose for prep. The Scenes switch hides that prose while keeping headings and colored boxes. Use top-level Markdown blockquotes, with an empty line between separate boxes. An unmarked quote is **read aloud** and can be enlarged. Keep GM information out of it. Put the GM marker alone on the first quoted line and prefix every line in the box with `>`.

```md
### Meeting the officer {#parley}

> [!NPC]
> **Voss** wants evidence. Ask what the party offers and how he can check it.

> “You want your mechanic. I need to account for a missing subject.”

> [!GM]
> If the pilot recognizes Aurelius, give the party a chance to [stop him from raising the alarm](#S01-A3/recognition).

Explain the reasons for his decision here in ordinary prep text.
```

Use `[!GM]` for the GM’s next action, `[!PLACE]` for locations and clues, `[!NPC]` for character cues and `[!PRESSURE]` for time, threats and consequences. A bare quoted line between quoted paragraphs keeps them in one box. Check both display modes and keep handouts free of GM notes.

Use complete sentences in every box. Name the person acting and what changes. Explain unfamiliar names where they occur in a handout or quotation, using the adjacent GM note. Open each linked section with prep hidden and check that the cue works on its own.

Give a scene’s level-two or level-three heading a unique key like `{#parley}` at the end, using lowercase letters, numbers and hyphens. Link with `[negotiate](#S01-A3/parley)`. Keep the key stable when titles change. Test from a different scene while the destination is collapsed. The engine handles the markup in src/adventureMarkdown.ts.

## Optional road encounters

Use [the Session 1 road folder](../campaign/sessions/01-escape-from-narshe/road) as a model. The guide has ID `S01-road`. It and the individual encounter files have `session: S01` and `track: road`. The guide title labels the extra tab. Use permanent IDs such as `S01-R3` for each encounter and include a one-sentence `bluf` in its frontmatter. The summary stays visible when collapsed. Road checkmarks are independent of the main scene count. Link directly to the guide or a heading such as `[the spectator](#S01-R6/sighting)`.

## Engine and storage

The Vite plugin in vite.config.ts turns frontmatter and Markdown into bundled data, validated in src/content.ts. Session.tsx renders the adventure, Reader.tsx renders references and records, Tools.tsx runs the GM controls and Atlas.tsx contains maps and presentation. The final build generates a self-contained service worker from src/worker.js. Its version covers files and worker logic.

Live records use the ffvi.gm.v1 key and src/state.ts. Notes use session and field IDs. Checkmarks use scene IDs or record and check IDs. Existing saved clocks retain their editable stage text. Titles and narration do not key saved data. Add explicit migrations before changing the save schema, removing opponents, lowering caps below saved values or renaming identifiers. Never overwrite an invalid save. Use throwaway browser profiles for testing.

The tabletop rules references are the Daggerheart SRD 1.0 sections on Fear, GM moves, countdowns, adversary statistics and building balanced encounters. Check the [official release](https://www.daggerheart.com/srd/) before changing mechanics. Treat suggested rolls, the departure timeline and adversary tuning as campaign prep. No automated rule adjudication is implied.
