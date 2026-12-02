#!/usr/bin/env node
const assert = require("assert");
const RV = require("../js/review");
const LESSONS = require("../data/lessons");

const today = "2026-12-02";
const meta = { exerciseId: "l5-a1", lessonId: "l5", cat: "vocab", tag: "vocab" };

let pool = {};
pool = RV.applyOutcome(pool, meta, "falsch", today);
assert.equal(pool["l5-a1"].wrongCount, 1);
assert.equal(pool["l5-a1"].dueOn, "2026-12-03");
assert.deepEqual(pool["l5-a1"].correctDays, []);

pool = RV.applyOutcome(pool, meta, "richtig", today);
assert.equal(pool["l5-a1"].correctDays.length, 0, "same-day fix does not count");

pool = RV.applyOutcome(pool, meta, "richtig", "2026-12-03");
assert.equal(pool["l5-a1"].correctDays.length, 1);
assert.equal(pool["l5-a1"].dueOn, "2026-12-04");

pool = RV.applyOutcome(pool, meta, "richtig", "2026-12-03");
assert.equal(pool["l5-a1"].correctDays.length, 1, "second success on the same day is ignored");

pool = RV.applyOutcome(pool, meta, "fast", "2026-12-04");
assert.equal(pool["l5-a1"].correctDays.length, 0, "a near-miss resets the count");
assert.equal(pool["l5-a1"].wrongCount, 2);

pool = RV.applyOutcome(pool, meta, "richtig", "2026-12-05");
pool = RV.applyOutcome(pool, meta, "richtig", "2026-12-06");
assert.equal(pool["l5-a1"], undefined, "two later days retire the item");

const l6 = LESSONS.find((l) => l.id === "l6");
const seeded = {
  "l5-a2": {
    lessonId: "l5",
    exerciseId: "l5-a2",
    cat: "vocab",
    tag: "vocab",
    wrongCount: 2,
    correctDays: [],
    lastWrongOn: "2026-12-01",
    dueOn: "2026-12-02",
  },
};
const picked = RV.pickReview(LESSONS, seeded, l6, "2026-12-02", 5);
assert.ok(picked.length >= 1, "a due item from an earlier lesson is offered");
const card = picked[0].card;
assert.ok(card.prompt.indexOf("Lösung") === -1 || card.type === "mc");
const Rules = require("../js/content-rules");
for (const ex of l6.exercises) {
  assert.equal(Rules.leaksBetween(card, ex), false, "review card leaks into " + ex.id);
}
console.log("srs ok", picked[0].mode, card.prompt.slice(0, 60));
