// Boost X Daily 20261202-0600 — the program is a courier, not the entry.
//
// The entry itself is up to four posts of ours on X. Each one quotes, or
// replies directly to, a different post of @makefunai's pool, and each one
// carries make.fun (a link or written out) plus our play code
// makefun-basin-gibbon-atrium. The program below only ferries POSTS.json —
// the list of those four posts' addresses — from the repository into the
// output directory, so the house can read it and score the posts.
//
// Nothing this program writes is scored. It is a plain file copy: no
// network, no clock, no randomness, no deletion. Two runs write the same
// bytes and exit 0. The output keeps the name POSTS.json, so the house
// reads the same file from the repository and from the output alike.
//
// POSTS.json starts as {"posts":[]}. The four post addresses are filled in
// later, once slyy has posted them and each one is verified live; this
// program never invents an address.
//
// The pool for this edition starts at @makefunai's floor post
// 2127530658725556464 ("Make Minecraft (with a twist!)"), and every post
// @makefunai makes while entries are open joins it. Slyy must also like
// each pool post he answers, from the same X account, before we submit.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
const posts = readFileSync(join(botDir, "POSTS.json"));
writeFileSync(join(outDir, "POSTS.json"), posts);
