# Working on the GM companion

Read this file first. The repository is authoritative. Start with README.md, CHANGELOG.md and the relevant campaign and engine files. CAMPAIGN-HANDOVER.md is an archived, privacy-edited intake only. Current files override it. Do not rely on prior chats.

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

### Campaign preparation

- Read [Campaign Creation Best Practices](campaign/creation-best-practices.md) before preparing or reviewing a session. Keep it current with GM feedback and useful lessons you identify yourself. Label the source and include a concrete example. Recording a lesson does not authorize turning a brainstorm into campaign events.
- Write compact, labeled Quick Notes in complete sentences and use ordinary prose for deeper prep. Use familiar names and explain aliases when they appear. Keep spoken narration free of GM instructions. Link decision points directly to the relevant sections. Test each destination with the prep hidden.
- Check each scene and the transitions using “therefore” or “but.” Trace motives, information, leverage, travel, inventory, the unattended timeline and how choices alter later scenes. Check shared records, maps and clocks for consistency.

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

## Operational notes

- Use the current cloud checkout. Keep personal information, credentials, private references and live backups out of Git. Never add protected game assets.
- Write approved updates to the modular Markdown records. Keep original narration verbatim unless asked to change it. Do not advance session status without actual play confirmation. Preserve the distinction between historical events and GM intentions.
- Keep permanent IDs and browser data compatible. Read docs/authoring.md. Run npm ci when dependencies change, npm test, npm run typecheck and npm run build. Run npm run test:browser for UI changes with Chromium available.
- Test mobile and desktop at /ffvi-gm-companion/. Use the Pages workflow on main. Check Actions and the live site when reachable. Report permission or publishing failures accurately.
