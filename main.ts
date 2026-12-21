// A quick checker for today's Boost X entry.
//
// The entry folder keeps its chosen X post links in POSTS.json, as an
// object with one "posts" array holding between one and four URLs.
// This program loads that list, makes sure nothing is blank or listed
// twice, prints the links back as a numbered list with a tally, and
// finishes with status 0 when everything looks sound. Anything off
// stops the run early with a plain explanation on stderr.
//
// Runtime: Node 22.18 or newer, built-in modules only, no network.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_POSTS = 4;

function stop(reason: string): never {
  console.error(`main.ts: ${reason}`);
  process.exit(1);
}

function gatherLinks(): string[] {
  const folder = dirname(fileURLToPath(import.meta.url));
  const target = join(folder, "POSTS.json");

  let body: string;
  try {
    body = readFileSync(target, "utf8");
  } catch {
    stop(`POSTS.json was not found beside main.ts (looked in ${folder})`);
  }

  let value: unknown;
  try {
    value = JSON.parse(body);
  } catch {
    stop("POSTS.json could not be read as JSON");
  }

  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    stop('POSTS.json should look like { "posts": ["https://..."] }');
  }

  const posts = (value as Record<string, unknown>).posts;
  if (!Array.isArray(posts)) {
    stop('POSTS.json is missing its "posts" array');
  }
  if (posts.length < 1 || posts.length > MAX_POSTS) {
    stop(`the entry needs 1 to ${MAX_POSTS} links, but ${posts.length} were listed`);
  }

  const seen = new Set<string>();
  const links: string[] = [];

  posts.forEach((item, index) => {
    if (typeof item !== "string" || item.trim() === "") {
      stop(`entry ${index + 1} is blank; each item must be a full post URL`);
    }
    const link = item.trim();
    if (seen.has(link)) {
      stop(`entry ${index + 1} repeats an earlier link: ${link}`);
    }
    seen.add(link);
    links.push(link);
  });

  return links;
}

const links = gatherLinks();
links.forEach((link, index) => {
  console.log(`${index + 1}. ${link}`);
});
const noun = links.length === 1 ? "post" : "posts";
console.log(`total: ${links.length} ${noun} — entry list looks good`);
