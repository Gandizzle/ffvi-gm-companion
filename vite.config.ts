import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";
import { parse } from "yaml";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

export default defineConfig({
  base: "/ffvi-gm-companion/",
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "react",
              test: /node_modules\/(react|react-dom|scheduler)\//,
            },
          ],
        },
      },
    },
  },
  test: { include: ["tests/*.test.ts"] },
  plugins: [
    react(),
    {
      name: "campaign-files",
      enforce: "pre",
      load(id) {
        if (!id.endsWith(".md?campaign")) return;
        const raw = readFileSync(id.split("?")[0], "utf8").replaceAll(
          "\r\n",
          "\n",
        );
        const parts = raw.match(/^---\n([\s\S]+?)\n---\n([\s\S]*)$/);
        if (!parts) throw new Error("Missing frontmatter in " + id);
        return (
          "export default " +
          JSON.stringify({ ...parse(parts[1]), body: parts[2].trim() })
        );
      },
    },
    {
      name: "offline-shell",
      apply: "build",
      writeBundle() {
        const files = readdirSync("dist", {
          recursive: true,
          withFileTypes: true,
        })
          .filter((f) => f.isFile() && f.name !== "sw.js")
          .map((f) => (f.parentPath + "/" + f.name).replace(/^dist\//, ""))
          .sort();
        const hash = createHash("sha256");
        for (const file of files)
          hash.update(file).update(readFileSync("dist/" + file));
        const worker = readFileSync("src/worker.js", "utf8");
        writeFileSync(
          "dist/sw.js",
          "const files=" +
            JSON.stringify(files) +
            ', version="' +
            hash.update(worker).digest("hex") +
            '";\n' +
            worker,
        );
      },
    },
  ],
});
