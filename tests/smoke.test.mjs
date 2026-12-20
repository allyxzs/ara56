import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";

const root = new URL("../", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8");

test("entry files exist and main.js parses", () => {
  for (const file of ["index.html", "src/main.js", "src/style.css", "src/supabase.js", "LICENSE"]) {
    assert.ok(existsSync(new URL(file, root)), file);
  }
  execFileSync(process.execPath, ["--check", new URL("src/main.js", root).pathname]);
});

test("user text is escaped before innerHTML", () => {
  const main = read("src/main.js");
  assert.match(main, /const esc=/);
  assert.match(main, /esc\(data\.exam\)/);
  assert.match(main, /esc\(data\.essay\)/);
  assert.ok(!main.includes("'+data.exam+'"));
});

test("local-first storage with caps and clamps", () => {
  const main = read("src/main.js");
  assert.match(main, /localStorage\.getItem\('ara56'\)/);
  assert.match(main, /data\.cards\.slice\(0,40\)/);
  assert.match(main, /Math\.max\(1,Math\.min\(12,/);
});

test("supabase stays off without env config", () => {
  const client = read("src/supabase.js");
  assert.match(client, /url && anonKey \? createClient\(url, anonKey\) : null/);
  assert.match(client, /if \(!supabase \|\| !userId\)/);
});

test("every table has RLS with owner-only policies", () => {
  const schema = read("supabase/schema.sql");
  const tables = ["study_profiles", "study_sessions", "question_attempts", "review_cards", "essay_drafts"];
  for (const table of tables) {
    assert.match(schema, new RegExp(`alter table public\\.${table} enable row level security`));
  }
  const policies = schema.match(/auth\.uid\(\) = user_id/g) || [];
  assert.equal(policies.length, tables.length * 2); // using + with check
});
