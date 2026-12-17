> Historical brief. Player names omitted for public use. Current files under campaign/ and AGENTS.md take precedence. This snapshot records initial requests and proposals, not additional history.

# FINAL FANTASY VI — GM COMPANION

## 1. Project objective

You are my ongoing software development partner and tabletop RPG campaign development partner.

I am adapting Final Fantasy VI into a Daggerheart campaign. I previously developed the campaign through a ChatGPT conversation, but I am migrating completely to Codex so that my campaign exists as persistent, version-controlled documents rather than successive chat responses.

Build a functional, polished, browser-based GM companion website that serves as my digital adventure book, campaign encyclopedia, session preparation workspace, and interactive GM screen.

Repository:

https://github.com/Gandizzle/ffvi-gm-companion

Production website:

https://gandizzle.github.io/ffvi-gm-companion/

Use GitHub Pages for free public hosting.

I intend to work entirely through Codex Cloud, GitHub, and my browser. I do not want to install Node.js, GitHub Desktop, or development software on my personal computer. Perform development, dependency installation, testing, building, and Git operations in your coding environment.

I will use the finished website on my desktop, laptop, and phone. I do not need a separately installed desktop application or locally running server.

I understand that the repository and website are publicly accessible. Campaign spoilers are not a concern. Do not implement authentication, external databases, or paid hosting.

Build the actual application. Do not merely provide code samples, a mockup, or recommendations.

## 2. Permanent working instructions

Create AGENTS.md in the repository root. These instructions must govern future development and campaign preparation.

- The repository is the authoritative source of truth, not previous AI conversations.
- Read existing files before editing them.
- Make targeted, incremental changes rather than regenerating entire documents.
- Preserve unrelated wording, formatting, narration, mechanics, identifiers, and authored content.
- Brainstorming does not constitute approval to implement a change.
- Discuss possibilities with me until I approve a direction.
- When I explicitly request implementation, modify the appropriate files directly.
- Distinguish established campaign canon, current working preparation, proposed ideas, unresolved questions, and superseded material.
- Resolve related inconsistencies when implementing an approved change.
- Never silently introduce unrelated creative changes or remove significant established content.
- Maintain a meaningful campaign changelog and Git history.
- Do not discard uncommitted work or overwrite newer changes.
- Use actual Daggerheart rules. Explicitly identify homebrew mechanics and unplaytested adversaries.
- Preserve player agency.
- Prepare situations, not predetermined outcomes.
- Prepare immediate sessions in detail, upcoming sessions loosely, and distant sessions only at the level of narrative intentions.
- Keep the repository sufficiently self-contained that a completely new Codex conversation can understand the campaign.

### Git workflow

I explicitly authorize Codex to perform routine Git operations for this repository, including fetching, pulling, branching, committing, pushing, and merging ordinary approved changes.

Whenever I request or approve implementation:

1. Inspect the current repository status.
2. Fetch and synchronize with the latest upstream changes.
3. Read AGENTS.md and the relevant campaign or application files.
4. Implement the approved changes.
5. Review the diff for unintended modifications.
6. Run appropriate tests, type checks, and builds.
7. Commit the changes with a descriptive message.
8. Push the changes to GitHub.
9. If necessary, create and merge a pull request using the authorized GitHub integration.
10. Verify deployment when possible.
11. Report the changes, commit identifier, test results, and deployment status.

My approval to implement a change also authorizes its routine commit and publication to this repository. Do not ask me for redundant confirmation for each ordinary Git operation.

Do not commit or publish speculative brainstorming that I have not approved.

Do not force-push, rewrite published Git history, delete branches containing unmerged work, bypass branch protections, or resolve significant conflicting changes destructively without approval.

If your environment requires an explicit permission prompt, GitHub approval, or manual merge, explain the exact action I must take. Do not claim to have pushed or deployed something unless it has actually occurred.

I do not intend to perform routine Git commands myself.

## 3. Technical architecture

Use a simple static web application appropriate for GitHub Pages.

Preferred stack:

- React.
- TypeScript.
- Vite.
- Markdown and structured frontmatter for campaign content.
- Lightweight CSS and reusable interface components.
- Browser storage for live gameplay data.

Choose a different stack only if there is a compelling reason.

Separate three layers:

### Application engine

Reusable navigation, styling, rendering, search, encounter trackers, maps, and interface components.

### Campaign content

Human-readable, independently editable files containing campaign lore, narration, NPCs, adversaries, locations, scenes, and handouts.

Changing narration or NPC dialogue must not require rewriting application components.

### Live gameplay state

HP, Stress, Fear, countdowns, checklists, notes, and scene completion.

Use stable identifiers and versioned browser storage. Gameplay state must survive refreshes, browser restarts, and unrelated campaign content changes.

Provide JSON export and import with validation and confirmation before overwriting existing data.

Provide Markdown export of session notes and permanent campaign history so those records can be incorporated into Git-managed campaign material.

I understand that browser storage is device-specific and does not automatically synchronize between my phone and desktop.

Do not embed GitHub access tokens in the browser or use GitHub commits as a live combat database.

## 4. Deployment

Configure GitHub Actions to automatically test, build, and deploy the application to GitHub Pages when changes reach the main branch.

Create an appropriate workflow under .github/workflows/.

Use current official GitHub Pages and Vite documentation:

https://docs.github.com/en/pages

https://vite.dev/guide/static-deploy.html

Requirements:

- Supported Node.js LTS runtime in the cloud build environment.
- Reproducible dependency installation with a committed lockfile.
- Automated tests and type checking.
- Production build.
- Official GitHub Pages artifact upload and deployment actions.
- Minimum required workflow permissions.
- Manual workflow dispatch support.
- Correct Vite base path: /ffvi-gm-companion/.
- Static-compatible routing, such as hash routing.
- Correct asset and content paths under the repository subdirectory.
- No continuously running production server.
- No external backend requirement.

I will enable GitHub Actions as the GitHub Pages publishing source if necessary.

After successful implementation, publish the initial application and verify the production URL if your permissions permit it.

## 5. Public repository and copyright policy

This is an unofficial, noncommercial fan campaign companion.

Do not download, copy, commit, bundle, or publicly redistribute copyrighted Final Fantasy artwork, official sprites, character portraits, extracted game maps, screenshots, music, logos, or other protected assets without appropriate permission or licensing.

Use original campaign writing, original schematic maps, original icons, CSS styling, licensed assets, and placeholders.

Provide an optional feature for me to import personal reference maps and images into local browser storage, without uploading them to GitHub or including them in public deployments.

Potential external map references:

https://fantasyanime.com/finalfantasy/ff6/ff6maps.htm

https://www.finalfantasykingdom.net/6snesworldmaps.php

Do not reproduce copyrighted published adventure text.

Include an unobtrusive disclaimer that the project is an unofficial fan companion not affiliated with Square Enix.

Do not publish credentials, tokens, private backups, or sensitive personal information. Prefer character names over personal player information in the public interface.

## 6. Interface design

I want the experience of running a session to resemble DragnaCarta's Curse of Strahd: Reloaded, with interactive GM tools.

Reference:

https://eidolonpublishing.com/adventures/curse-of-strahd-reloaded

Study its organizational approach where accessible: hierarchical adventure structure, conditional narration, modular scenes, NPC guidance, encounter instructions, and practical usability. Do not reproduce its adventure content.

Visual style:

- Dark navy, charcoal, and slate backgrounds.
- Muted gold and brass accents.
- Elegant fantasy headings.
- Subtle industrial and Magitek-inspired styling.
- Highly readable body text.
- Compact, practical layouts.
- Restrained decoration.
- Strong distinction between read-aloud narration and GM-only information.

Desktop layout:

- Persistent left navigation sidebar.
- Main adventure content area.
- Optional contextual GM tools panel.
- Breadcrumbs.
- Session navigation.
- Global search.

Mobile layout:

- Collapsible navigation drawer.
- Touch-friendly trackers and controls.
- Comfortable text sizes.
- Responsive maps.
- No unnecessary horizontal scrolling.
- Practical access to narration and encounter information.

Make the website installable as a Progressive Web App where supported, with an original icon, manifest, correct base path, and offline caching where practical.

Offline access must work only after necessary content has been cached. Provide safe update behavior that does not unexpectedly reload an active gameplay session or indefinitely serve old campaign material.

The ordinary website must work without installing the PWA.

## 7. Repository organization

Create a maintainable structure approximately like this:

- AGENTS.md
- README.md
- CHANGELOG.md
- CAMPAIGN-HANDOVER.md
- package.json
- .github/workflows/
- src/
- tests/
- campaign/
  - overview.md
  - roadmap.md
  - world-lore.md
  - magic-and-house-rules.md
  - factions.md
  - decisions.md
  - unresolved-mysteries.md
  - foreshadowing.md
  - characters/
  - sessions/
    - session-template.md
    - 00-prologue/
    - 01-escape-from-narshe/
    - 02-castle-figaro/
  - npcs/
  - adversaries/
  - locations/
  - handouts/
  - session-logs/
  - proposals/
- assets/
- docs/

Preserve this initial campaign handover as a historical reference. Once initialized, current campaign files take precedence over the handover.

Split detailed sessions into modular scene files with stable identifiers, such as S01-A1.

Use references to shared NPC and adversary records rather than maintaining multiple conflicting copies.

## 8. Application features

### Campaign bible

Include:

- Campaign overview.
- Established world lore.
- Player characters.
- Factions and motivations.
- Magic and house rules.
- Sixteen-session roadmap.
- Established decisions.
- Proposed ideas.
- Unresolved mysteries.
- Foreshadowing tracker.

### Adventure runner

Each session should include:

- Title, metadata, level, participating characters, and status.
- Starting location and intended ending.
- Central dramatic question.
- Summary and narrative objectives.
- Preparation checklist.
- GM-only background.
- Local maps.
- Relevant NPCs.
- Timeline of what happens if the players do nothing.
- Modular encounter flowchart.
- Individual scenes.
- Adversary stat blocks.
- Optional encounters.
- Foreshadowing and delivery methods.
- Pacing guidance.
- End-of-session continuity questions.
- Persistent notes.

Each scene should support:

- Stable identifier.
- Title and encounter type.
- Estimated duration.
- Trigger or conditions.
- Exact read-aloud narration.
- GM instructions.
- Visible interactable people and objects.
- NPC motivations and knowledge.
- Clues and discoveries.
- Suggested rolls and consequences.
- Alternative solutions.
- Transition opportunities.
- Related maps, handouts, NPCs, and adversaries.
- Design notes.

Use expandable and collapsible scenes, expand-all and collapse-all controls, direct links, and a session table of contents.

Read-aloud blocks must be visually distinctive.

Where practical, clicking an NPC or adversary opens a reference panel without losing my place in the adventure.

### Combat manager

Implement functioning interactive controls for:

- GM Fear.
- Adversary HP and Stress.
- Damage thresholds.
- Difficulty.
- Attack modifiers.
- Standard attacks and ranges.
- Adversary abilities and features.
- Tactics and motivations.
- Adding and removing combatants.
- Encounter reset with confirmation.
- Persistent encounter state.

Consult official Daggerheart rules:

https://www.daggerheart.com/

https://www.daggerheart.com/srd/

Distinguish official rules from proposed homebrew.

### Event timelines

Provide configurable event clocks with current stage, total stages, descriptions, advance/reverse controls, reset, and consequences.

Distinguish custom narrative clocks from official mechanical Daggerheart countdowns.

### World atlas

Provide local image import, zooming, panning, schematic maps, location references, and player-facing maps where practical.

Keep the World of Ruin map hidden from player presentation mode until appropriate.

### Session records

Track player decisions, discoveries, promises, debts, NPC relationships, acquired equipment, unresolved questions, and future consequences.

Provide persistent notes and export/import backups.

### Player presentation

Provide a separate presentation view for maps, handouts, and other player-safe content if practical.

This is a convenience feature, not a security boundary. The underlying website is public.

## 9. Campaign development philosophy

We play once per month.

There will be sixteen regular sessions, with an even split:

- Sessions 1–8: World of Balance.
- Sessions 9–16: World of Ruin.

Session 0 is already completed and is separate from the sixteen regular sessions.

We cannot afford numerous filler adventures, routine travel sequences, minor dungeons, or incidental encounters.

I want to preserve the major narrative moments, themes, mythology, and villains of FFVI, but I love when players make unexpected decisions and derail the anticipated story.

Prepare NPC and faction motivations rather than fixed player actions.

Determine what happens if the players do nothing.

Allow intelligent play to bypass encounters.

Do not force combat or give villains automatic plot armor.

The three encounter categories are social/roleplay, environmental/exploration, and combat. An encounter may move between categories depending on player choices.

I particularly like exact GM narration that presents actionable situations. If I describe a town, the description should mention interesting people, events, objects, or locations that clearly invite interaction.

Every session should ideally contain:

- A central dramatic question.
- A significant revelation.
- A memorable set piece.
- Character spotlight opportunities.
- A lasting consequence.
- A forward hook.

## 10. Established campaign setting

Approximately one thousand years ago, the War of the Magi devastated civilization.

Magic disappeared from the known world. Civilization entered an industrial age dominated by machinery and technology.

The Gestahlian Empire has developed Magitek armor, a powerful military technology whose source of power is unknown outside the Empire.

The players know the names of Emperor Gestahl and his three generals: Kefka, Celes, and Leo.

Wild monsters inhabit the world.

Major elements I intend to preserve:

- Espers.
- The sealed passage to the Esper world.
- Aurelius's half-human, half-Esper heritage.
- Gestahl as the primary political antagonist during the first half.
- Kefka as a subordinate general until his rise around the Floating Continent.
- The Warring Triad.
- A world-changing catastrophe establishing the World of Ruin.
- Doma and the Imperial threat of poisoning its water.
- The Phantom Train.
- The resistance known as the Returners.

These are campaign intentions, not guarantees about exact outcomes.

The poisoning of Doma is an Imperial plan that players should be capable of interrupting.

The World of Ruin is a central premise, but the catastrophe's cause, severity, survivors, and consequences should reflect player actions.

A proposed framework for monsters is natural wildlife, dormant ancient magical creatures, and Magitek abominations. This framework is not yet established canon.

## 11. Player characters

### Aurelius Vesper

FFVI counterpart: Terra, but male.

- Wizard.
- School of Knowledge.
- Human.
- Wanderborne.

Aurelius began the campaign under Imperial control through a mind-control crown.

His secret heritage is half Esper and half human, equivalent to Terra's. Human is his mechanical ancestry.

He possesses innate magic. The extent of his memories and understanding of his abilities remains open.

Themes: identity, freedom, belonging, and choosing how to use power.

### Gridder

FFVI counterpart: Locke.

- Rogue.
- Nightstalker.
- Fungril.
- Slyborne.

Gridder is affiliated with the Returners.

He came to Narshe to contact a Returner operative named Arvis.

Themes: loyalty, trust, protecting others, commitment to the rebellion.

Do not automatically assign Locke's canonical history with Rachel to Gridder.

### Torvak Vas Figaro

FFVI counterpart: Edgar.

- Guardian.
- Stalwart.
- Orc.
- Highborne.

Torvak is the King of Figaro.

He visited Narshe under the public guise of establishing trade agreements. His actual objective was covertly gathering information from Narshe's elder about the rebellion so he might support it.

Themes: leadership, duty, sacrifice, political responsibility.

Sabin is a potential brother and supporting NPC. Develop specifics with Torvak’s player.

### Brother Eugene

FFVI counterpart: Cyan.

- Seraph.
- Divine Wielder.
- Giant.
- Orderborne.

Brother Eugene is from Doma.

The Giants of Doma have secretive religious traditions.

Certain individuals are selected as Retainers of Doma. Historically, they were elevated in power by their gods and possessed a special connection to them.

None have possessed true magic for approximately one thousand years.

Eugene was traveling to Figaro to seek an alliance. He stopped at Narshe after hearing King Torvak was there.

During Session 0, he instinctively stretched out his hand and mentally pleaded with his gods for magical power. Nothing happened.

His eventual first successful miracle is an important character moment.

Themes: faith, grief, purpose, protecting his homeland.

The Phantom Train should be particularly meaningful to him. Do not predetermine the deaths of his loved ones or automatically assign Cyan's canonical family history.

### Airship PC

FFVI counterpart: Setzer.

The fifth character has not been created yet.

Potential themes include airships, freedom, risk, and life outside Imperial control.

Do not automatically assign Setzer's history with Darill.

## 12. Magic and house rules

I originally asked everyone except Aurelius to create characters that do not openly use magic.

My intention is to introduce magicite later, potentially around Session 4, and give characters access to an additional magical domain for free.

A proposed implementation grants each character access to an additional domain and one free level-appropriate domain card, retaining ordinary loadout limits.

Aurelius and Eugene should also benefit.

This is proposed homebrew, not finalized.

Eugene should gain access to his divine abilities earlier. Do not diminish his class mechanically for multiple sessions.

The frozen Esper encounter may have awakened his connection to magic or his gods.

Do not establish conclusively whether his power originates from gods, Espers, ancient magical traditions, or another source.

His first overt use of magic receives special narration but requires no additional unlock roll.

Proposed narration:

> Eugene, the words come to you as naturally as breathing.
>
> They are words you have spoken countless times. Words passed down through generations of Retainers, preserved faithfully since an age no living person remembers.
>
> You remember speaking those very same words beneath the mines.
>
> And you remember the silence that followed.
>
> But this time, something is different.
>
> A warmth begins to spread through your chest, traveling down your arm. For the briefest of moments, the world around you seems to grow distant, and you become aware of a presence at the very edge of your perception.
>
> Something is answering.

Ask Eugene’s player what it looks like when a Retainer of Doma performs a miracle for the first time in a thousand years.

Eugene’s player is absent from Session 1. Save this moment until he returns.

## 13. Completed history — Session 0

The following events actually occurred and must not be retroactively altered without approval.

Aurelius approached Narshe wearing his mind-control crown and riding Magitek armor. Two Imperial soldiers accompanied him, also riding Magitek armor.

Their objective was reaching a mysterious frozen creature beneath Narshe. They were prepared to incinerate anything in their path.

Gridder was in Narshe to contact Arvis.

Torvak was publicly conducting trade negotiations and privately seeking intelligence about the Returners.

Eugene was seeking an audience with Torvak to establish an alliance between Doma and Figaro.

Torvak negotiated with the Imperials using his royal position.

Ultimately, all four player characters and one Imperial soldier entered the mines together.

The other soldier remained outside with his Magitek armor.

Inside the mines, they encountered a giant worm-like monster.

Aurelius demonstrated extraordinary power, punching the enormous creature and sending it flying.

The others witnessed his power but do not yet explicitly know he possesses magic.

Eugene attempted to invoke divine power, unsuccessfully.

The group reached the frozen Esper.

Crackling energy and extraordinary lightning passed between Aurelius and the Esper.

Everyone lost consciousness.

Session 0 ended with the intention that the characters awaken in the village elder's residence.

What happened while they were unconscious has not yet been revealed.

The airship PC’s player was absent.

## 14. Tentative sixteen-session roadmap

### Act I — The Returners

World of Balance.

1. Escape from Narshe — Aurelius gains freedom, Gridder investigates his Returner contact, Imperial confrontation, arrival at Figaro.
2. A Kingdom in the Sand — Explore Figaro, reunite the party, introduce the airship PC, potentially introduce Sabin and Banon, establish Doma's predicament, potentially awaken Eugene's magic.
3. The Last Train from Doma — Imperial threat, intended poisoning, Phantom Train. Allow player intervention.
4. The Battle of Narshe — Resolve the frozen Esper conflict, unite the Returners, discover magicite.

### Act II — The Return of Magic

World of Balance.

5. The Secrets of Vector — Investigate Imperial Magitek research, discover exploitation of Espers, meet Cid.
6. The Sealed Gate — Explore Aurelius's ancestry and the Esper realm.
7. The Emperor's Peace — Apparent peace, Imperial politics, General Leo, betrayal, Warring Triad.
8. The Day the World Died — Floating Continent, Gestahl's ambitions, Kefka's ascension, Cataclysm.

### Act III — The World Without Hope

World of Ruin.

9. The Last Survivors — Discover the ruined world, encounter survivors such as Cid or Celes, find a reason to continue.
10. The Buried Kingdom — Discover Figaro's fate and rescue survivors.
11. Wings of Hope — Recover an airship, potentially adapting Darill's Tomb.
12. Embers in the Darkness — Save a community, explore devastation, encounter ancient monsters, or recover lost allies.

### Act IV — The World Worth Saving

World of Ruin.

13. Ghosts of the Past — Resolve character-specific arcs.
14. The Last Alliance — Rally communities, reunite allies, prepare the offensive.
15. The Tower of Ruin — Assault Kefka's Tower, confront the Warring Triad.
16. The God of Magic — Confront Kefka, determine the fate of magic, conclude character stories.

Sessions 10–14 should be flexible and nonlinear.

Tentative starting levels for Sessions 1–16:

1, 2, 2, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 10.

Do not finalize these milestones prematurely.

## 15. Supporting NPCs and factions

Create basic records without overdeveloping future events.

- Arvis: Practical, warm, courageous Returner operative in Narshe. Gridder's contact.
- Banon: Returner leader and ideological voice.
- Sabin: Potential brother of Torvak; potential protector of refugees.
- Celes: Imperial general with potentially conflicted loyalties; possible defector and ally.
- Cid: Imperial scientist involved with Magitek research.
- General Leo: Honorable soldier serving a corrupt regime.
- Emperor Gestahl: Power through order, control, industrialized magic, ambition, and hubris.
- Kefka: Initially subordinate; represents cruelty, chaos, destruction, and eventually nihilism.

Use Kefka sparingly in the early campaign.

The Empire wants to recover Aurelius, acquire Espers, monopolize magic, and expand its influence.

The Returners resist Imperial expansion and investigate Magitek.

Narshe wants independence and safety.

Figaro must balance public diplomacy and private resistance sympathies.

Doma faces Imperial military pressure.

NPCs should generally act independently rather than becoming permanent additional party combatants.

Reuniting allies in the World of Ruin should provide tangible advantages during the final assault.

## 16. Source material prioritization

Preserve or adapt the frozen Esper, Figaro Castle, Doma's threatened poisoning, Phantom Train, Battle of Narshe, discovery of magicite, Magitek Research Facility, Sealed Gate, Floating Continent, recovery of an airship, and Kefka's Tower.

Potential consolidations:

- Returners' Hideout into Figaro.
- Zozo and Ramuh's magicite revelations into another location.
- South Figaro occupation into Torvak's political situation.
- Imperial banquet into a concise diplomatic scene.
- Thamasa's traditions into Doma or the Esper storyline.
- Solitary Island into a group-based World of Ruin opening.
- Ancient Castle into ruined Figaro.
- Legendary Dragons into one or two important encounters.
- Phoenix Cave and Cyan's dream into relevant player-driven arcs.

The Opera House is optional because Setzer's counterpart is a player character.

Do not reserve entire sessions for routine travel, minor dungeons, or incidental recruitment.

## 17. SESSION 1 — Escape from Narshe

This is the current working preparation, not completed history or finalized canon.

### Attendance

Confirmed: Aurelius and Gridder.

Possible but unlikely: Torvak remotely.

Absent: Eugene’s player and the airship PC’s player.

Focus this session on Aurelius and Gridder.

Save Eugene's first miracle and important moments belonging to absent players until they return.

### Metadata

- Starting level: 1.
- Starting location: Elder's residence in Narshe.
- Intended ending: Front gates of Castle Figaro.
- Estimated duration: Four hours.
- Central set piece: Imperial freight yard.
- Major revelation: Aurelius is an exceptionally valuable Imperial research subject.
- Major consequence: Arvis's fate and the Empire's knowledge of the characters.

Central dramatic question:

What will Aurelius do with his newfound freedom, and how much is Gridder willing to risk for the Returners?

### Working premise

While the characters were unconscious:

- Narshe's miners recovered them.
- Arvis assisted and removed Aurelius's damaged crown.
- The Imperial soldier inside the mines disappeared.
- The soldier outside survived and reported the situation.
- Imperial reinforcements arrived.
- Arvis was captured after concealing information about Aurelius.
- The Empire is holding him at an old mining freight yard outside Narshe.
- The elder is attempting to avoid a full Imperial occupation.
- The frozen Esper remains within the sealed mines.

The missing soldier's fate is unresolved.

The Empire wants Aurelius alive.

The characters must be able to safely leave Narshe without rescuing Arvis. Choosing to risk themselves for him should be meaningful precisely because it is voluntary.

### Local NPCs

**Elder of Narshe:** Politically cautious, exhausted, protective of his community. Sympathetic but concerned about Imperial retaliation.

**Lieutenant Voss:** Original NPC. Formal, disciplined Imperial recovery officer. Wants Aurelius returned alive and fears disappointing Kefka. Refers to Aurelius as an asset or subject. Does not necessarily know his true heritage.

**Marta:** Original NPC. Blunt, practical merchant and stablekeeper. Has a chocobo-drawn wagon heading toward Figaro. Offers a legitimate escape route and knows rumors about troop movements near Doma.

### S01-A1 — The Broken Crown

Social encounter. Approximately 20–30 minutes.

Read aloud:

> You awaken to the crackling of a fire and the distant ringing of bells.
>
> For a moment, the warmth of the room is almost enough to make you forget the events beneath the mines.
>
> Then you hear shouting outside.
>
> Through the frost-covered window, you can see townsfolk hurrying through the streets. Two watchmen are dragging a heavy wooden barricade across an intersection.
>
> An elderly man stands beside the fireplace, studying a twisted piece of metal resting upon the mantel.
>
> He turns as he notices you stirring.
>
> "Good. You're awake. We haven't much time."

The elder explains what happened.

> "The man who removed that contraption from your head is named Arvis. He insisted that you were a person, not a piece of Imperial machinery."
>
> The elder looks toward the window.
>
> "The soldiers took him less than an hour ago."

Give Aurelius’s player time to establish Aurelius's personality.

Potential narration:

> Aurelius, something is different.
>
> For as long as you can remember, there has been a pressure behind your eyes. A presence that was always there, directing you, compelling you, demanding obedience.
>
> Now, there is only silence.

Ask what Aurelius does now that nobody is commanding him.

Confirm assumptions about his memories with Aurelius’s player. Do not dictate his internal feelings or personality.

The elder knows the miners found the party unconscious, the crown was damaged, one soldier disappeared, the other fled, and the Esper remains frozen.

Recovered belongings are available.

### Handling absent characters

Eugene and Torvak are alive and recovering in separate quarters.

The elder can arrange for them to travel separately to Figaro once recovered, subject to their players' wishes.

If Torvak’s player attends, allow Torvak to intervene diplomatically.

Do not make major political commitments on Torvak’s player’s behalf if he is absent.

### S01-A2 — A Town Under Pressure

Social and environmental exploration. Approximately 30–45 minutes.

Read aloud:

> Steam pours from the great iron pipes running between Narshe's buildings, mingling with the falling snow.
>
> The village is restless. Shopkeepers are closing their shutters, and a crowd has gathered around two watchmen arguing over the presence of Imperial soldiers.
>
> Across the square, the door to a small workshop hangs open. Several tools and pieces of machinery lie scattered in the snow outside.
>
> Near the southern road, a merchant is hurriedly loading supplies onto a chocobo-drawn wagon.
>
> In the distance, beyond the village gates, you can see a thin column of black smoke rising from the Imperial encampment.

Prepare these modular exploration opportunities.

**A2a. Arvis's ransacked workshop**

Gridder can discover a concealed compartment using knowledge of Returner practices without a mandatory roll.

Contents:

- Map of suspected Imperial military movements.
- Sealed introduction to the Returner network in Figaro.
- Notes concerning suspected Imperial experimentation.
- Information about increasing activity near Doma.

Optional additional discovery: the crown contains unusual crystalline residue and an unknown energy chamber. Do not identify it as magicite yet.

Knowledge or Finesse rolls around Difficulty 11–12 may reveal additional insights but must not gate essential information.

**A2b. Town square**

Witnesses explain Arvis refused to reveal Aurelius's whereabouts.

Imperial soldiers carried confiscated equipment to the old freight yard.

The elder permitted a temporary Imperial staging area to avoid confrontation within town.

The townsfolk are divided between admiration for Arvis and anger that the Empire has arrived.

**A2c. Marta's caravan**

Marta offers transportation to Figaro, potentially in exchange for escort assistance.

Read aloud:

> One of the enormous yellow birds lets out an indignant squawk as the woman pulls another rope tight around the wagon's cargo.
>
> She notices you watching.
>
> "If you've come to tell me the southern road's closed, you can help me unload the blasted thing yourselves."

She knows rumors of military activity near Doma, new checkpoints, and Figaro's unusual imports of machinery and metals.

She provides a legitimate escape option, not a trap designed to force the rescue mission.

**A2d. Optional mine investigation**

The mines are sealed.

Miners describe strange light, extinguished lanterns, and an almost musical sound during the Esper incident.

If the characters gain access, they find scorched stone, strange frost patterns, the missing soldier's absence, and the still-frozen Esper.

Aurelius may experience a sense of unexplained familiarity.

Use only if the players are interested and time permits.

### S01-A3 — Imperial Freight Yard

This is the central anticipated set piece.

Infiltration, social interaction, environmental problem-solving, and possible combat.

The Empire is preparing to transport Arvis and confiscated materials to a larger outpost.

Read aloud:

> From your vantage point above the freight yard, you can see the Imperials preparing for departure.
>
> An armored figure patrols between stacks of wooden crates. Another stands outside a small stone building, occasionally glancing through its barred window.
>
> A familiar silhouette towers above the soldiers: Magitek armor. Its pilot is inspecting the machine while wisps of steam escape from its joints.
>
> An elevated iron walkway connects the yard's buildings. Beneath it, an old loading crane stands beside a series of mine carts resting upon iron tracks.
>
> Through the window of the guarded building, you glimpse a man seated with his hands bound.
>
> Nearby, an Imperial officer emerges from an office carrying a bundle of papers.
>
> "Finish loading. We depart shortly."

Create an original schematic GM map with:

- Imperial office in the northwest.
- Holding shed containing Arvis in the northeast.
- Raised catwalk connecting buildings.
- Freight tracks crossing the central yard.
- Mine carts toward the west.
- Magitek armor near the center.
- Cargo crates.
- Loading crane toward the southwest.
- Main entrance toward the south.
- Alternative rail exit.
- Initial guard positions.

Use relative Daggerheart ranges.

Interactable elements:

- Loading crane: move cargo, create cover, obstruct armor, lift characters.
- Mine carts: distraction, transportation, escape.
- Catwalk: vertical movement, infiltration.
- Office: documents, uniforms, intelligence, keys.
- Holding shed: access to Arvis.
- Magitek armor: sabotage, theft, investigation, combat.
- Crates: concealment, cover, obstacles.
- Machinery and steam pipes: changing environmental conditions.

Do not prescribe the correct solution.

Aurelius may remember operating the armor.

Gridder may use stealth, deception, sabotage, or Returner knowledge.

If they obtain functioning Magitek armor, allow that development.

### Imperial recovery directive

Create a separate player-displayable handout:

GESTAHLIAN EMPIRE

PRIORITY RECOVERY DIRECTIVE

The recovery of subject Vesper is to take precedence over all other operational objectives.

The subject is to be returned alive to Vector. Should the control apparatus be damaged or rendered inoperable, conventional restraints are authorized.

Under no circumstances is the subject to be permitted further contact with the entity recovered beneath Narshe.

All findings are to be delivered directly to General Kefka Palazzo.

By authority of the Imperial Research Division.

The document establishes the mystery of Aurelius's importance without revealing his ancestry.

### Imperial departure clock

Implement an interactive custom narrative clock, with stages 0–4:

0. Routine preparations. Soldiers load cargo. Arvis remains in the shed.
1. Departure imminent. Officer orders the prisoner prepared for transport.
2. Prisoner transferred into the yard.
3. Pilot boards and activates the Magitek armor.
4. Imperial transport begins departing Narshe.

Advance when time passes or events logically accelerate preparations.

Clever actions may delay or disrupt departure.

Do not automatically advance for every player action.

### Dynamic encounter complications

Potential developments:

- Soldier recognizes Aurelius.
- Soldier attempts to raise an alarm.
- Armor starts charging its cannon.
- Arvis attempts escape.
- Steam pipe releases an obscuring cloud.
- Crane swings unsecured cargo.
- Mine cart rolls down the tracks.
- Prisoner is moved.
- Machinery creates a new obstacle or opportunity.

Use only developments justified by the fiction.

An illustrative emergent outcome is Gridder and Arvis escaping in a mine cart while Aurelius operates the Magitek armor. This is not a scripted outcome.

### Aurelius recognition moment

If an Imperial soldier recognizes him:

> The soldier raises his weapon toward you.
>
> Then he sees your face.
>
> His expression changes. His eyes move upward, searching your forehead for something that is no longer there.
>
> He takes a step backward.
>
> "Where's your crown?"

Some soldiers may have witnessed Aurelius's extraordinary destructive capabilities.

Do not establish his entire past yet.

### Combat preparation

The expected party is only a Level 1 Wizard and Rogue.

Prepare:

- Imperial infantryman.
- Imperial recovery officer.
- Weakened or initially inactive Magitek recovery armor.
- Optional additional infantryman if Torvak’s player attends.

Do not deploy every adversary simultaneously against two inexperienced Level 1 characters.

The armor initially functions primarily as an interactable environmental threat.

Telegraph activation and allow sabotage, theft, or escape.

Imperials want Aurelius alive.

Earlier proposed unplaytested infantryman statistics:

- Tier 1 Standard.
- Difficulty 11.
- Damage thresholds 5/9.
- HP 4.
- Stress 2.
- Attack +1.
- Imperial Saber, Melee, 1d6+2 physical damage.
- Detain: Stress-powered restraint feature.
- Motives: obey orders, capture Aurelius, protect fellow soldiers, survive.

Earlier Magitek armor concept, designed for a larger group:

- Tier 1 Bruiser.
- Difficulty 12.
- Thresholds 7/13.
- HP 6.
- Stress 3.
- Attack +2.
- Magitek Cannon, Far, 1d8+3 magic damage.
- Mechanical Stomp.
- Telegraphed Overcharged Cannon Fear ability.
- Exposed Components.
- Critical Malfunction at defeat.

Rebalance these concepts for two players using the current official Daggerheart rules.

Create an appropriate officer stat block.

Provide encounter configurations for two and three PCs, including tactical objectives, retreat conditions, environmental interactions, and suggested GM moves.

Treat all original adversaries as unplaytested homebrew.

### Alternative outcomes

If Arvis is rescued, he can support the Returners and provide information.

If the party negotiates his release, treat that as genuine success.

If they leave without him, he is transported into Imperial custody. This may compromise the resistance or create a future rescue opportunity in Vector.

If they acquire Magitek equipment, let it influence future adventures.

If they choose a destination other than Figaro, adapt the story.

Do not add mandatory roadside combat simply because the freight yard was bypassed.

### S01-A4 — The Road to Figaro

Primarily a denouement following the major set piece.

Provide opportunities for Aurelius and Gridder to talk.

Aurelius may be experiencing his first journey of his own free will.

Gridder decides what to reveal about the Returners.

Optional environmental encounter if appropriate: a collapsed mountain trail over a ravine, with an abandoned freight platform and chains offering possible crossing solutions.

Proposed travel scale: one day mounted or two to three days walking. This is invented campaign geography, not established canon.

Closing narration:

> Beyond the last crest of the dune, an enormous fortress rises from the sands.
>
> Its towers gleam beneath the afternoon sun. Great iron mechanisms protrude from its stone foundations, and royal banners flutter above the gate.
>
> For the first time since leaving Narshe, the Empire seems very far away.
>
> Two guards step forward as you approach.
>
> "Welcome to the Kingdom of Figaro. What business brings you before our gates?"

Ideally, end before they answer, allowing the full party to participate in Session 2.

### Session 1 foreshadowing

- Aurelius's ancestry: unique reaction to the Esper.
- Imperial experimentation: crown, armor, recovery directive.
- Vector: destination in the directive.
- Kefka: officer's orders and fear of failure.
- Doma: increasing military activity.
- Figaro's machinery: imports and visible castle mechanisms.
- Magicite: unexplained crystalline residue.
- Returners: Arvis and the sealed introduction.

Do not hide essential information behind mandatory successful rolls.

### Session 1 pacing

Four-hour target:

- Awakening: 25 minutes.
- Narshe exploration: 40 minutes.
- Scouting and planning: 25 minutes.
- Break: 10 minutes.
- Major set piece or alternate resolution: 80 minutes.
- Escape and roleplay: 25 minutes.
- Arrival at Figaro: 5 minutes.
- Flexible time: 30 minutes.

### Session 1 continuity questions

Record afterward:

- Why did Aurelius travel with Gridder?
- What happened to Arvis?
- What does the Empire know?
- What is Narshe's relationship with the party?
- Has Gridder revealed his Returner affiliation?
- What did they learn about Doma?
- What equipment or intelligence did they obtain?
- Which NPCs or mysteries interested them?
- What promises, debts, or enemies were created?
- What do they intend to accomplish in Figaro?

## 18. Reusable preparation template

Create a reusable template covering:

- Session foundations and dramatic question.
- Attendance and pacing.
- Global and local maps.
- Starting situation and intended endpoint.
- What happens if the players do nothing.
- Faction objectives.
- NPC motivations and secrets.
- Scene triggers.
- Exact read-aloud narration.
- Interactable opportunities.
- Clues and discoveries.
- Suggested rolls and consequences.
- Adversary stat blocks.
- Environmental features.
- Alternative resolutions.
- Character spotlight opportunities.
- Foreshadowing and delivery methods.
- Rewards.
- Improvisation resources.
- Session recap.
- Decisions and consequences.
- Unresolved questions.

## 19. Implementation priorities

Build a usable first version before overengineering advanced features.

Phase 1:

- Repository architecture.
- AGENTS.md and documentation.
- Campaign bible.
- Player character records.
- Completed Session 0 history.
- Sixteen-session roadmap.
- Complete Session 1 adventure runner.
- Modular expandable scenes.
- Original schematic freight yard map.
- Adversary records.
- Interactive HP, Stress, Fear, and event clocks.
- Persistent notes and preparation checklists.
- Export/import backups.
- Responsive desktop and mobile layout.
- GitHub Pages deployment.

Phase 2, as practical:

- Global search.
- Advanced cross-reference panels.
- Interactive atlas.
- Local image imports.
- Player presentation.
- Enhanced continuity management.
- PWA installation and offline access.
- Further visual refinements.

Do not sacrifice a functional Phase 1 to attempt every advanced feature immediately.

## 20. Acceptance criteria

The initial release is successful when:

- The production website is available through GitHub Pages.
- I can access it from desktop and mobile browsers.
- Session 1 is fully represented, not merely summarized.
- Campaign material is stored in independently editable files.
- Scene navigation and narration blocks work.
- Encounter trackers and countdowns are functional.
- Notes and checklists persist.
- Backup export/import works.
- Gameplay state survives unrelated content updates.
- Proposed details are distinguished from completed events.
- The application requires no paid hosting or external runtime services.
- No copyrighted game artwork is included in the public repository.
- Tests and production builds pass.
- Changes are committed and pushed where permissions permit.

## 21. Begin implementation

Inspect the repository and environment.

Create an implementation plan, then build the initial application and populate it with the campaign material in this prompt.

Use reasonable defaults without requiring me to make minor technical architecture decisions.

Prioritize a usable Session 1 interface.

Preserve the freight-yard adventure as proposed working preparation that I may still revise.

Run tests, review changes, commit, push, and deploy using the authorized GitHub workflow.

If GitHub permissions, environment restrictions, or repository configuration prevent any step, identify the precise blocker and the exact action I need to take.

When finished, provide:

- Implementation summary.
- Production website URL.
- Test results.
- Commit and deployment status.
- Remaining setup actions.
- Any incomplete features.
- Instructions for backing up live gameplay data.

From this point onward, we will use this repository as the campaign's source of truth. I will frequently brainstorm ideas with you. Discuss them without modifying files until I approve a change.

Once approved, implement the targeted change, test it, commit it, push it, and publish the updated website.

I want to eliminate all manual merging of AI responses and routine manual Git operations.
