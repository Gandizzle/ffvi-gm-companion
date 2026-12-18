import type { Root } from "mdast";

export const noteKinds = ["GM", "PLACE", "NPC", "PRESSURE"] as const;
export type NoteKind = (typeof noteKinds)[number];

export function sceneAnchor(scene: string, section?: string) {
  return "scene-" + scene + (section ? "-" + section : "");
}

// Interpret author marks on Markdown blocks, preserving inline links, lists and emphasis.
export function adventureMarkdown(pageId: string) {
  return (tree: Root) => {
    for (const block of tree.children) {
      if (block.type === "heading") {
        const last = block.children.at(-1);
        if (last?.type !== "text") continue;
        const anchor = last.value.match(/\s+\{#([a-z0-9-]+)\}$/);
        if (!anchor) continue;
        last.value = last.value.slice(0, anchor.index);
        block.data = {
          hProperties: { id: sceneAnchor(pageId, anchor[1]), tabIndex: -1 },
        };
      }
      if (block.type !== "blockquote") continue;
      const first = block.children[0];
      if (first?.type !== "paragraph") continue;
      const text = first.children[0];
      if (text?.type !== "text" || !text.value.startsWith("[!")) continue;
      const marker = text.value.match(/^\[!(\w+)\](?:\n|$)/);
      // Even a mistyped GM marker must never become focused narration.
      const kind = noteKinds.find((k) => k === marker?.[1]) ?? "GM";
      block.data = { hProperties: { className: [kind] } };
      if (marker) {
        text.value = text.value.slice(marker[0].length);
        if (!text.value) first.children.shift();
        if (!first.children.length) block.children.shift();
      }
    }
  };
}
