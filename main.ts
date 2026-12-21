// A small gatekeeper for today's Boost X entry.
//
// POSTS.json, sitting beside this script, should contain an object
// with a "posts" array holding between one and four post links.
// This program reads that array, refuses blanks and repeats, prints
// the links as a numbered list with a tally, and exits 0 only when
// everything is in order. Problems are explained on stderr and end
// the run with a non-zero status instead.
//
// Runtime: Node 22.18 or newer, built-in modules only, no network.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const CEILING = 4;

function complain(reason: string): never {
  console.error(`entry check: ${reason}`);
  process.exit(1);
}

function gatherLinks(): string[] {
  const folder = dirname(fileURLToPath(import.meta.url));
  const target = join(folder, "POSTS.json");

  let text: string;
  try {
    text = readFileSync(target, "utf8");
  } catch {
    complain(`POSTS.json is missing (expected in ${folder})`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    complain("POSTS.json is not readable JSON");
  }

  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    complain('POSTS.json should be an object like { "posts": [...] }');
  }

  const raw = (parsed as Record<string, unknown>).posts;
  if (!Array.isArray(raw)) {
    complain('POSTS.json needs a "posts" array');
  }
  if (raw.length < 1 || raw.length > CEILING) {
    complain(`expected 1 to ${CEILING} posts, counted ${raw.length}`);
  }

  const links: string[] = [];
  raw.forEach((item, index) => {
    if (typeof item !== "string" || item.trim() === "") {
      complain(`posts[${index}] is blank; a full post URL belongs there`);
    }
    const link = item.trim();
    if (links.includes(link)) {
      complain(`posts[${index}] repeats an earlier link: ${link}`);
    }
    links.push(link);
  });
  return links;
}

const links = gatherLinks();
links.forEach((link, index) => {
  console.log(`${index + 1}. ${link}`);
});
const label = links.length === 1 ? "post" : "posts";
console.log(`total: ${links.length} ${label} — entry list is ready`);
