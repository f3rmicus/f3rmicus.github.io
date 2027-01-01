import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { defineMdastPlugin } from "satteri";

export const modifiedTime = defineMdastPlugin({
  name: "modified-time",
  before(_root, context) {
    if (!context.fileURL || !context.data.astro) return;
    const file = fileURLToPath(context.fileURL);
    // date of the last commit that touched this file; empty if never committed
    const date = execFileSync("git", ["log", "-1", "--format=%cI", "--", file], {
      encoding: "utf8",
    }).trim();
    if (date) context.data.astro.frontmatter.lastModified = date;
  },
});