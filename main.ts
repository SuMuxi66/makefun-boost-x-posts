// Entry for the make.fun bounty "Boost make.fun's newest posts on X".
// Reads POSTS.json (the X post addresses entered) and writes them to
// /output/posts.txt, one per line. Standard library only, no network.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw) as { posts: string[] };
const posts = data.posts.filter((p) => /^https:\/\/(x|twitter)\.com\/[^/]+\/status\/\d+$/.test(p));
if (posts.length < 1 || posts.length > 4) throw new Error("POSTS.json must name 1 to 4 X posts");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/posts.txt", posts.join("\n") + "\n", "utf8");
console.log(`entered ${posts.length} post(s):`);
console.log(posts.join("\n"));
