#!/usr/bin/env node
/* Content audit. Exit 1 on leaks, positional patterns, duplicate ids, or schema gaps.
   Run from the repo root: node scripts/audit.js
*/
const path = require("path");
const LESSONS = require(path.join(__dirname, "..", "data", "lessons.js"));
const JP = require(path.join(__dirname, "..", "js", "engine.js"));
const Rules = require(path.join(__dirname, "..", "js", "content-rules.js"));

const problems = [];
const fail = (msg) => problems.push(msg);

const ROMAJI = /^[A-Za-z0-9][A-Za-z0-9 \-',.]*$/;

function norm(s) {
  return String(s || "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\s\u3000。、｡､.,!?;:・「」『』()"'…_＿]/g, "");
}

function secrets(ex) {
  const list = [];
  if (ex.targetKana) list.push(ex.targetKana);
  if (ex.solution) list.push(ex.solution);
  for (const a of ex.accepted || []) list.push(a);
  if (ex.correct && ex.choices) {
    const c = ex.choices.find((x) => x.id === ex.correct);
    if (c) list.push(c.label);
  }
  return list;
}

const lessonIds = new Set();
const exerciseIds = new Set();

for (const les of LESSONS) {
  if (!les.id || !les.label || !les.title || !les.intro || !Array.isArray(les.exercises)) {
    fail(`${les.id || "?"} lesson is missing id, label, title, intro or exercises`);
  }
  if (lessonIds.has(les.id)) fail(`duplicate lesson id ${les.id}`);
  lessonIds.add(les.id);
  if (les.reviewTags) {
    if (!Array.isArray(les.reviewTags)) fail(`${les.id} reviewTags is not an array`);
    else {
      for (const t of les.reviewTags) {
        if (Rules.TAGS.indexOf(t) === -1) fail(`${les.id} reviewTags has unknown tag ${t}`);
      }
    }
  }
  const nums = new Set();
  for (const ex of les.exercises) {
    const where = `${les.id}/${ex.id || "?"}`;
    if (!ex.id || !ex.num || !ex.type || !ex.prompt) fail(`${where} missing id, num, type or prompt`);
    if (exerciseIds.has(ex.id)) fail(`duplicate exercise id ${ex.id}`);
    exerciseIds.add(ex.id);
    if (nums.has(ex.num)) fail(`${where} duplicate num ${ex.num} inside the lesson`);
    nums.add(ex.num);
    if (!ex.tag) fail(`${where} missing tag`);
    else if (Rules.TAGS.indexOf(ex.tag) === -1) fail(`${where} unknown tag ${ex.tag}`);
    if (!ex.errorType || Rules.ERROR_TYPES.indexOf(ex.errorType) === -1) {
      fail(`${where} missing or unknown errorType`);
    }
    if (!ex.grammar || Rules.GRAMMARS.indexOf(ex.grammar) === -1) {
      fail(`${where} missing or unknown grammar`);
    }
    if (!ex.wordGroup || Rules.WORD_GROUPS.indexOf(ex.wordGroup) === -1) {
      fail(`${where} missing or unknown wordGroup`);
    }
    if (!ex.explanation) fail(`${where} missing explanation`);
    if (ex.type === "mc") {
      if (!ex.choices || ex.choices.length < 2) fail(`${where} mc needs at least 2 choices`);
      const ids = new Set();
      for (const c of ex.choices || []) {
        if (!c.id || !c.label) fail(`${where} choice missing id or label`);
        if (ids.has(c.id)) fail(`${where} duplicate choice id ${c.id}`);
        ids.add(c.id);
        if (c.detail && !ROMAJI.test(c.detail)) {
          fail(`${where} choice.detail is not a romaji reading: ${c.detail}`);
        }
        if (c.id === ex.correct) {
          if (c.errorType) fail(`${where} correct choice must not be tagged as an error`);
        } else if (!c.errorType || Rules.ERROR_TYPES.indexOf(c.errorType) === -1) {
          fail(`${where} choice ${c.id} missing errorType`);
        }
      }
      if (!ids.has(ex.correct)) fail(`${where} correct id is not among the choices`);
    }
    if (ex.type === "builder" || ex.type === "builder_hand" || ex.type === "handwriting") {
      if (!ex.targetKana) fail(`${where} needs targetKana`);
    }
    if (ex.type === "builder" || ex.type === "builder_hand") {
      if (!ex.tiles || ex.tiles.length < 2) fail(`${where} needs tiles`);
    }
    if (ex.type === "freetext" && (!ex.accepted || !ex.accepted.length)) {
      fail(`${where} freetext needs accepted`);
    }
    if (ex.type === "freeform" && (!ex.required || !ex.required.length)) {
      fail(`${where} freeform needs required`);
    }

    const pre = [ex.placeholder || "", ex.promptExtra || ""];
    for (const secret of secrets(ex)) {
      const n = norm(secret);
      if (n.length < 2) continue;
      if (ex.placeholder && norm(ex.placeholder).indexOf(n) !== -1) {
        fail(`${where} placeholder contains the answer`);
      }
      const kana = /[\u3040-\u30ff]/.test(secret);
      if (kana && n.length >= 3 && ex.promptExtra && norm(ex.promptExtra).indexOf(n) !== -1) {
        fail(`${where} promptExtra contains the kana answer «${secret}»`);
      }
    }
    if (!Rules.isMeaningMc(ex)) {
      const surface = [ex.prompt, ex.promptExtra, ex.placeholder].filter(Boolean).join("\n");
      for (const t of Rules.lexicalTargets(ex)) {
        if (Rules.containsWord(surface, t)) fail(`${where} shows its own answer «${t}» before checking`);
      }
    }
    const full = Rules.compact(ex.solution || "");
    if (full.length >= 8) {
      for (const piece of ex.required || []) {
        const hints = [piece.hint].concat((piece.near || []).map((n) => n.hint));
        for (const h of hints) {
          if (h && norm(h).indexOf(norm(ex.solution)) !== -1) {
            fail(`${where} hint contains the full model answer`);
          }
        }
      }
    }
  }

  for (let i = 0; i < les.exercises.length; i++) {
    for (let j = i + 1; j < les.exercises.length; j++) {
      const a = les.exercises[i];
      const b = les.exercises[j];
      for (const t of Rules.lexicalTargets(a)) {
        if (Rules.containsWord(Rules.visibleText(b), t)) {
          fail(`${les.id}: «${t}» from ${a.id} is visible in ${b.id}`);
        }
      }
      for (const t of Rules.lexicalTargets(b)) {
        if (Rules.containsWord(Rules.visibleText(a), t)) {
          fail(`${les.id}: «${t}» from ${b.id} is visible in ${a.id}`);
        }
      }
      const sa = Rules.compact(a.solution || "");
      const sb = Rules.compact(b.solution || "");
      if (sa.length >= 12 && Rules.compact(Rules.visibleText(b)).indexOf(sa) !== -1) {
        fail(`${les.id}: solution of ${a.id} appears verbatim in ${b.id}`);
      }
      if (sb.length >= 12 && Rules.compact(Rules.visibleText(a)).indexOf(sb) !== -1) {
        fail(`${les.id}: solution of ${b.id} appears verbatim in ${a.id}`);
      }
    }
  }
}

const orders = JP.setLessons(LESSONS);
for (const les of LESSONS) {
  const positions = [];
  for (const ex of les.exercises) {
    if (ex.type === "mc" && ex.choices && ex.choices.length > 1 && orders.choices[ex.id]) {
      positions.push(orders.choices[ex.id].indexOf(ex.correct));
    }
    if (ex.tiles && ex.targetKana && orders.tiles[ex.id]) {
      const t = orders.tiles[ex.id];
      if (t[0] && t[1] && ex.targetKana.startsWith(t[0] + t[1])) {
        fail(`${ex.id} tile order starts with the answer`);
      }
    }
  }
  for (let i = 2; i < positions.length; i++) {
    if (positions[i] !== -1 && positions[i] === positions[i - 1] && positions[i] === positions[i - 2]) {
      fail(`${les.id} correct choice sits in slot ${positions[i]} three times in a row`);
    }
  }
  if (positions.length >= 4 && positions.every((p) => p === positions[0])) {
    fail(`${les.id} every correct choice is in the same slot`);
  }
}

if (problems.length) {
  console.error(`audit: ${problems.length} problem(s)`);
  for (const p of problems) console.error(" - " + p);
  process.exit(1);
}
console.log(
  `audit ok: ${LESSONS.length} lessons, ${exerciseIds.size} exercises, no leaks, no positional pattern, no duplicate ids`
);
