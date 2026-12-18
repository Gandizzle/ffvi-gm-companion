# Final Fantasy VI · GM Companion

[Open the companion](https://gandizzle.github.io/ffvi-gm-companion/) · [Campaign overview](campaign/overview.md) · [Campaign Creation Best Practices](campaign/creation-best-practices.md) · [Authoring guide](docs/authoring.md) · [Changelog](CHANGELOG.md)

An unofficial, noncommercial Daggerheart campaign notebook and GM screen. It runs in a browser with no account, backend or local installation. The public site contains spoilers. It is not affiliated with Square Enix, Darrington Press or Critical Role.

## At the table

1. Start in **Escape from Narshe**. Review the Overview checklist. Confirm the current Fear carried over from the prologue. Four is an initial placeholder for the four starting characters.
2. Read the plain text during prep. In **Scenes**, switch on **Quick Notes only** to keep headings, narration and live cues. Gold is safe to read aloud. Teal cues, blue locations, violet characters and coral pressure notes are labeled GM only. Follow a section link to open its scene at the relevant decision. Ctrl/⌘ K searches campaign files.
3. **GM Tools** contains Fear, manual clocks and the combat roster. HP and Stress show unmarked slots remaining. Use minus to mark a slot and plus to clear it. Expand an adversary for its attack, thresholds, full features or removal. Use the encounter plus to add the armor or an extra guard. The custom departure clock advances only when warranted.
4. Use **Map** to zoom, drag or open a player view. **Handouts** can also be presented in a new tab. Avoid showing private local images or unrevealed material. Presentation is a convenience, never an access control.
5. Open **Notes** and expand continuity fields. Export Markdown for review. Only approved history belongs in Git.

## Back up before moving devices

Use **Data & Backups → Export JSON** after play. Store it privately. On the destination device, open the same published site, select **Import JSON** and confirm replacement. Back up that device first. Invalid files are rejected. **Export history** includes played campaign history and local notes. Session notes also have a per-session Markdown download.

Gameplay uses localStorage on this browser profile. Images use IndexedDB and are excluded from backups. Keep the originals and reimport them on each device. Nothing syncs automatically. Clearing site data or closing a private browsing session can erase records. Avoid concurrent edits in multiple tabs.

Install from the browser menu if supported. First open online and let the full build cache before relying on offline use. Test by reloading offline before the session. A new service worker waits for open tabs to close or an explicit update. Updates never force a reload during play.

## Cloud development

Read [AGENTS.md](AGENTS.md). Use the existing checkout and Node 24 LTS. Run these in the repository root in Codex Cloud.

```sh
npm ci
npm run typecheck
npm test
npm run build
npm run test:browser
```

The browser suite serves the production build under its Pages path and uses system Chromium, CHROMIUM_PATH, or Playwright's installed Chromium. For development use `npm run dev`. Visit the printed URL including `/ffvi-gm-companion/`. Hash routes work directly on static hosts. No API credentials or environment files are required.

The [Actions workflow](.github/workflows/pages.yml) checks pushes to main and supports manual dispatch. Only main can publish. Pages must use **GitHub Actions** as its source. Only dist is deployed. Review the [workflow runs](https://github.com/Gandizzle/ffvi-gm-companion/actions) and check the published URL after releases.

## Credits

The banner is an original AI-generated mountain settlement illustration. The emblem and schematics were drawn for this companion. No extracted game assets are included. Source Sans 3, Source Serif 4 and Cinzel are self-hosted via Fontsource. UI icons use Lucide. [Third-party notices](public/notices.txt).

This product includes material from the Daggerheart System Reference Document 1.0, © 2025 Critical Role LLC, under the [Darrington Press Community Gaming License](https://www.darringtonpress.com/license). See the [official SRD](https://www.daggerheart.com/srd/). Campaign adversaries and encounter features are unofficial and unplaytested.
