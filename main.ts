// Boost X Daily — entry program.
//
// The entry itself is the set of X posts named in POSTS.json at the
// repository root; the house reads those posts and their counts itself.
// This program's only job is to hand the grader a byte-exact copy of
// POSTS.json in the output directory, deterministically, every run.
//
// Node standard library only; no network.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(repoRoot, "POSTS.json");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const targetPath = join(outputDir, "POSTS.json");

// Read the source bytes once and sanity-check the shape the kit requires:
// a single JSON object whose "posts" value is a list of post addresses.
// The copy below is byte-for-byte, so the check never alters the payload.
const raw = readFileSync(sourcePath);
const parsed: unknown = JSON.parse(raw.toString("utf8"));
if (
  typeof parsed !== "object" ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  throw new Error("POSTS.json must be an object of the form {\"posts\": [...]}");
}

const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length > 4) {
  throw new Error(`POSTS.json lists ${posts.length} posts; at most 4 are allowed`);
}

// Every entry has to be a genuine X post address, and repeats are not
// tolerated: the grader counts a duplicated post only once, so accepting
// one here would silently waste a slot. Fail loudly before copying.
const postPattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
const seen = new Set<string>();
for (const entry of posts) {
  if (typeof entry !== "string" || !postPattern.test(entry)) {
    throw new Error(
      `Invalid post entry ${JSON.stringify(entry)}: expected https://x.com/<handle>/status/<numeric id>`,
    );
  }
  let host: string;
  try {
    host = new URL(entry).hostname;
  } catch {
    throw new Error(`Invalid post entry ${JSON.stringify(entry)}: not a parseable URL`);
  }
  if (host !== "x.com") {
    throw new Error(`Invalid post entry ${JSON.stringify(entry)}: host must be x.com`);
  }
  if (seen.has(entry)) {
    throw new Error(`Duplicate post entry: ${entry}`);
  }
  seen.add(entry);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(targetPath, raw);
