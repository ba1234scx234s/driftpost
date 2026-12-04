// Checks every translation in src/locales against en.json: no missing or extra keys, the same
// {{placeholders}} and <tags>, and the plural forms each language needs (Polish has one, few,
// many and other; English only one and other). Run with: node scripts/check-locales.mjs [code…]

import { readFileSync, readdirSync } from "node:fs";

const dir = new URL("../src/locales/", import.meta.url);
const load = (code) => JSON.parse(readFileSync(new URL(`${code}.json`, dir), "utf8"));
const flatten = (obj, prefix = "") =>
  Object.entries(obj).flatMap(([k, v]) => (typeof v === "object" ? flatten(v, `${prefix}${k}.`) : [[prefix + k, v]]));
const marks = (s) => (s.match(/\{\{\w+\}\}|<\/?\w+>/g) ?? []).sort().join(" ");
const PLURAL = /_(zero|one|two|few|many|other)$/;

const en = new Map(flatten(load("en")));
// Plural keys collapse to their base ("app.newPosts"); the English "_other" is the reference text.
const base = new Map();
for (const [k, v] of en) {
  const b = k.replace(PLURAL, "");
  if (b !== k && !k.endsWith("_other")) continue;
  base.set(b, { plural: b !== k, text: v });
}

const codes = process.argv.slice(2).length
  ? process.argv.slice(2)
  : readdirSync(dir).filter((f) => f.endsWith(".json") && f !== "en.json").map((f) => f.slice(0, -5));

let failed = false;
for (const code of codes) {
  const problems = [];
  const tr = new Map(flatten(load(code)));
  // Only the forms counts up to 1000 use: French "many" exists, but only for numbers like a million.
  const rules = new Intl.PluralRules(code);
  const forms = [...new Set(Array.from({ length: 1001 }, (_, n) => rules.select(n)))];
  for (const [b, { plural, text }] of base) {
    const keys = plural ? forms.map((f) => `${b}_${f}`) : [b];
    for (const k of keys) {
      if (!tr.has(k)) problems.push(`missing ${k}`);
      // A form for a single number (like Latvian "zero" or "one") may leave out {{count}}.
      else if (marks(tr.get(k)).replace("{{count}}", "") !== marks(text).replace("{{count}}", ""))
        problems.push(`placeholders or tags differ in ${k}`);
    }
  }
  for (const k of tr.keys()) {
    const b = k.replace(PLURAL, "");
    const known = base.get(b);
    if (!known || (known.plural ? !forms.includes(k.slice(b.length + 1)) : b !== k)) problems.push(`extra ${k}`);
  }
  console.log(`${code}: ${tr.size} strings, ${problems.length ? problems.length + " problems" : "ok"}`);
  for (const p of problems) console.log(`  ${p}`);
  if (problems.length) failed = true;
}
process.exit(failed ? 1 : 0);
