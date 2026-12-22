#!/usr/bin/env node
/* Local/cloud merge must never drop richer homework progress. */
const assert = require("assert");
const Merge = require("../js/sync-merge");

function slice(answers, extra) {
  return Object.assign(
    {
      answers: answers || {},
      checked: {},
      peeked: {},
      showSol: {},
      handOk: {},
      strokes: {},
      evaluated: false,
    },
    extra || {}
  );
}

function progress(extra) {
  return Object.assign(
    {
      v: 2,
      view: "overview",
      lessonId: "l5",
      theme: "light",
      lessons: {},
      reviews: { answers: {}, checked: {}, peeked: {}, showSol: {}, handOk: {}, strokes: {} },
      pool: {},
      reviewQueue: {},
      dims: { v: 1, seen: {}, errorType: {}, grammar: {}, wordGroup: {} },
      updatedAt: "2026-12-20T10:00:00.000Z",
    },
    extra || {}
  );
}

const cloudRich = progress({
  theme: "dark",
  updatedAt: "2026-12-21T10:00:00.000Z",
  lessons: {
    l5: slice(
      { "l5-a1": "lehre", "retired-ex": "behalten" },
      {
        checked: { "l5-a1": true },
        evaluated: true,
        strokes: { "l5-a1": [[{ x: 1, y: 2 }, { x: 3, y: 4 }]] },
      }
    ),
    l4: slice({ "l4-a1": "alt" }, { checked: { "l4-a1": true }, evaluated: true }),
  },
  pool: {
    "l5-a1": {
      exerciseId: "l5-a1",
      lessonId: "l5",
      wrongCount: 2,
      correctDays: [],
      lastWrongOn: "2026-12-03",
      dueOn: "2026-12-04",
      cat: "vocab",
    },
  },
  reviews: {
    answers: { "rev:l5-a1": "x" },
    checked: { "rev:l5-a1": true },
    peeked: {},
    showSol: {},
    handOk: {},
    strokes: {},
  },
});

const localRich = progress({
  updatedAt: "2026-12-22T10:00:00.000Z",
  lessons: {
    l5: slice({ "l5-a2": "neu" }, { checked: { "l5-a2": true } }),
    l6: slice({ "l6-a1": "sechs" }, { checked: { "l6-a1": true } }),
  },
  pool: {
    "l5-a1": {
      exerciseId: "l5-a1",
      lessonId: "l5",
      wrongCount: 3,
      correctDays: ["2026-12-05"],
      lastWrongOn: "2026-12-03",
      lastReviewOn: "2026-12-05",
      dueOn: "2026-12-06",
      cat: "vocab",
    },
    "l6-a1": {
      exerciseId: "l6-a1",
      lessonId: "l6",
      wrongCount: 1,
      correctDays: [],
      lastWrongOn: "2026-12-21",
      dueOn: "2026-12-22",
      cat: "grammar",
    },
  },
  dims: {
    v: 1,
    seen: { "l5-a2": "richtig|Bedeutung/Vokabel|Wortschatz|Alltag" },
    errorType: { "Bedeutung/Vokabel": { wrong: 1, total: 2 } },
    grammar: { Wortschatz: { wrong: 1, total: 2 } },
    wordGroup: { Alltag: { wrong: 1, total: 2 } },
  },
});

const empty = progress({ updatedAt: "2026-12-22T12:00:00.000Z" });

/* Fresh browser: empty local takes the cloud document. */
const fromCloud = Merge.mergeProgress(empty, cloudRich);
assert.equal(fromCloud.lessons.l5.answers["l5-a1"], "lehre");
assert.equal(fromCloud.lessons.l4.answers["l4-a1"], "alt");
assert.equal(fromCloud.pool["l5-a1"].wrongCount, 2);
assert.equal(fromCloud.theme, "dark");
assert.ok(Merge.score(fromCloud) >= Merge.score(cloudRich));

/* First sign-in with only local progress keeps the local document. */
const fromLocal = Merge.mergeProgress(localRich, empty);
assert.equal(fromLocal.lessons.l5.answers["l5-a2"], "neu");
assert.equal(fromLocal.lessons.l6.answers["l6-a1"], "sechs");
assert.equal(fromLocal.pool["l6-a1"].wrongCount, 1);
assert.ok(Merge.score(fromLocal) >= Merge.score(localRich));

const missingCloud = Merge.mergeProgress(localRich, null);
assert.equal(missingCloud.lessons.l6.answers["l6-a1"], "sechs");

/* Both sides have progress: union answers, keep unknown ids, never shrink. */
const both = Merge.mergeProgress(localRich, cloudRich);
assert.equal(both.lessons.l5.answers["l5-a1"], "lehre", "cloud answer survives");
assert.equal(both.lessons.l5.answers["l5-a2"], "neu", "local answer survives");
assert.equal(both.lessons.l5.answers["retired-ex"], "behalten", "unknown exercise id survives");
assert.equal(both.lessons.l4.answers["l4-a1"], "alt", "unknown lesson survives");
assert.equal(both.lessons.l6.answers["l6-a1"], "sechs");
assert.equal(both.lessons.l5.evaluated, true);
assert.deepEqual(both.lessons.l5.strokes["l5-a1"], [[{ x: 1, y: 2 }, { x: 3, y: 4 }]]);
assert.equal(both.pool["l5-a1"].wrongCount, 3, "higher SRS error count wins");
assert.deepEqual(both.pool["l5-a1"].correctDays, ["2026-12-05"]);
assert.equal(both.pool["l6-a1"].wrongCount, 1);
assert.equal(both.reviews.answers["rev:l5-a1"], "x");
assert.equal(both.dims.seen["l5-a2"], "richtig|Bedeutung/Vokabel|Wortschatz|Alltag");
assert.ok(Merge.score(both) >= Merge.score(localRich));
assert.ok(Merge.score(both) >= Merge.score(cloudRich));
assert.equal(Merge.wouldShrink(empty, both), true);
assert.equal(Merge.wouldShrink(both, empty), false);

/* Empty must never replace a richer document. */
const wiped = Merge.mergeProgress(empty, both);
assert.equal(wiped.lessons.l5.answers["l5-a1"], "lehre");
assert.equal(wiped.lessons.l6.answers["l6-a1"], "sechs");
assert.ok(Merge.score(wiped) >= Merge.score(both));
const wipedOther = Merge.mergeProgress(both, empty);
assert.equal(wipedOther.lessons.l4.answers["l4-a1"], "alt");
assert.ok(Merge.score(wipedOther) >= Merge.score(both));

/* Conflicting answers: the newer timestamp wins, the older non-empty value is not replaced by blank. */
const older = progress({
  updatedAt: "2026-12-20T10:00:00.000Z",
  lessons: { l5: slice({ "l5-a1": "altwert", "l5-a2": "bleibt" }, { checked: { "l5-a1": true, "l5-a2": true } }) },
});
const newer = progress({
  updatedAt: "2026-12-22T10:00:00.000Z",
  lessons: { l5: slice({ "l5-a1": "neuwert", "l5-a2": "" }, { checked: { "l5-a1": true } }) },
});
const conflict = Merge.mergeProgress(newer, older);
assert.equal(conflict.lessons.l5.answers["l5-a1"], "neuwert");
assert.equal(conflict.lessons.l5.answers["l5-a2"], "bleibt", "blank does not clobber a saved answer");

/* Cloud payload keeps schema version and can round-trip encoded strokes. */
const payload = Merge.cloudPayload(both, "2026-12-22T15:00:00.000Z");
assert.equal(payload.schemaVersion, 2);
assert.equal(payload.updatedAt, "2026-12-22T15:00:00.000Z");
assert.equal(payload.progress.lessons.l5.answers["l5-a1"], "lehre");
const encoded = Merge.encodeProgress(payload.progress);
assert.equal(encoded.lessons.l5.strokes["l5-a1"]._strokes, true);
assert.ok(!Array.isArray(encoded.lessons.l5.strokes["l5-a1"]));
const decoded = Merge.decodeProgress(encoded);
assert.deepEqual(decoded.lessons.l5.strokes["l5-a1"], [[{ x: 1, y: 2 }, { x: 3, y: 4 }]]);
const roundTrip = Merge.progressFromCloud({
  schemaVersion: 2,
  updatedAt: payload.updatedAt,
  progress: decoded,
});
assert.equal(roundTrip.lessons.l4.answers["l4-a1"], "alt");
assert.equal(roundTrip.pool["l5-a1"].wrongCount, 3);

console.log("merge ok");
