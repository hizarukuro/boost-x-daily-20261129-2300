// Boost X entry for boost-x-daily-20261129-2300: four quote posts on X
// that point back at make.fun. This program hands the grader the post
// list by copying POSTS.json, untouched, into the output directory.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR || ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || ".";

const source = join(botDir, "POSTS.json");
const target = join(outDir, "POSTS.json");

const bytes = readFileSync(source);
mkdirSync(outDir, { recursive: true });
writeFileSync(target, bytes);

console.log(`boost-x: delivered POSTS.json (${bytes.length} bytes) to ${target}`);
