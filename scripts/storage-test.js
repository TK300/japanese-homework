#!/usr/bin/env node
/* An update is old progress plus the current storage code.
   Nothing already saved may disappear: not on a new lesson file,
   not on an unknown version, not on a failed parse. */
const assert = require("assert");
const Store = require("../js/storage");

function memory(quota) {
  const map = new Map();
  return {
    getItem(key) {
      return map.has(key) ? map.get(key) : null;
    },
    setItem(key, value) {
      const text = String(value);
      if (quota && text.length > quota) {
        const err = new Error("quota");
        err.name = "QuotaExceededError";
        throw err;
      }
      map.set(key, text);
    },
    removeItem(key) {
      map.delete(key);
    },
    key(i) {
      return Array.from(map.keys())[i] || null;
    },
    get length() {
      return map.size;
    },
  };
}

const catalog = { l5: ["l5-a1", "l5-a2"], l6: ["l6-a1"] };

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

/* Shape written by the first deploy: v 2, no dims, lessons the file no longer lists. */
function oldProgress() {
  return {
    v: 2,
    view: "lesson",
    lessonId: "l5",
    theme: "dark",
    lessons: {
      l5: slice(
        { "l5-a1": "lehre", "retired-ex": "behalten" },
        { checked: { "l5-a1": true, "retired-ex": true }, evaluated: true, strokes: { "l5-a1": [[{ x: 1, y: 2 }]] } }
      ),
      l4: slice({ "l4-a1": "alt" }, { checked: { "l4-a1": true }, evaluated: true }),
    },
    reviews: { answers: { "rev:l5-a1": "x" }, checked: { "rev:l5-a1": true }, peeked: {}, showSol: {}, handOk: {}, strokes: {} },
    pool: {
      "l5-a1": { exerciseId: "l5-a1", lessonId: "l5", wrongCount: 2, dueOn: "2026-12-03", cat: "vocab" },
    },
    reviewQueue: { "l5-a1": 1 },
    exportedAt: "2026-12-02T17:00:00.000Z",
  };
}

function liveFrom(data) {
  const lessons = {};
  Object.keys(catalog).forEach((lid) => {
    const saved = (data.lessons && data.lessons[lid]) || {};
    const known = new Set(catalog[lid]);
    const pick = (rec) => {
      const out = {};
      Object.keys(rec || {}).forEach((k) => {
        if (known.has(String(k).split(":")[0])) out[k] = rec[k];
      });
      return out;
    };
    lessons[lid] = {
      answers: pick(saved.answers),
      checked: pick(saved.checked),
      peeked: pick(saved.peeked),
      showSol: pick(saved.showSol),
      handOk: pick(saved.handOk),
      strokes: pick(saved.strokes),
      evaluated: !!saved.evaluated,
    };
  });
  return {
    v: 2,
    view: data.view || "overview",
    lessonId: data.lessonId || "l5",
    theme: data.theme || "system",
    lessons: lessons,
    reviews: data.reviews || {},
    pool: data.pool || {},
    reviewQueue: data.reviewQueue || {},
    dims: { v: 1, seen: { "l5-a1": "falsch" }, errorType: {}, grammar: {}, wordGroup: {} },
    exportedAt: "2026-12-17T18:00:00.000Z",
  };
}

function boot(storage, raw) {
  storage.setItem(Store.KEY, raw);
  const loaded = Store.load(storage);
  assert.equal(loaded.ok, true, "old progress is readable");
  const res = Store.commit(storage, liveFrom(loaded.data), {
    reason: "startup",
    catalog: catalog,
    base: loaded.data,
  });
  assert.equal(res.ok, true, "startup save after an update");
  assert.equal(res.kept, false);
  return JSON.parse(storage.getItem(Store.KEY));
}

const updated = boot(memory(), JSON.stringify(oldProgress()));
assert.equal(updated.v, 2);
assert.equal(updated.lessons.l5.answers["l5-a1"], "lehre", "known answer survives the update");
assert.equal(updated.lessons.l5.checked["l5-a1"], true);
assert.equal(updated.lessons.l5.evaluated, true, "evaluation survives");
assert.equal(updated.lessons.l5.answers["retired-ex"], "behalten", "unknown exercise id is kept");
assert.equal(updated.lessons.l4.answers["l4-a1"], "alt", "unknown lesson is kept");
assert.equal(updated.pool["l5-a1"].wrongCount, 2, "error pool survives");
assert.equal(updated.reviews.answers["rev:l5-a1"], "x");
assert.equal(updated.reviewQueue["l5-a1"], 1);
assert.equal(updated.theme, "dark");
assert.ok(updated.dims && updated.dims.seen["l5-a1"], "new fields are added on top");
assert.deepEqual(updated.lessons.l5.strokes["l5-a1"], [[{ x: 1, y: 2 }]]);

const fresh = memory();
const originalRaw = JSON.stringify(oldProgress());
fresh.setItem(Store.KEY, originalRaw);
const loadedOnce = Store.load(fresh);
Store.commit(fresh, liveFrom(loadedOnce.data), { reason: "startup", catalog: catalog, base: loadedOnce.data });
const copies = Store.listBackups(fresh);
assert.ok(copies.length >= 1, "the pre-update bytes are in the rolling backup");
const backed = Store.readBackup(fresh, copies[0].id);
assert.equal(backed.lessons.l5.answers["l5-a1"], "lehre");
assert.equal(backed.lessons.l4.answers["l4-a1"], "alt");
assert.equal(backed.pool["l5-a1"].wrongCount, 2);

/* Opening the new code with an empty in-memory state must not replace the saved file. */
const keep = memory();
keep.setItem(Store.KEY, originalRaw);
const emptyLive = liveFrom({ lessons: {}, reviews: {}, pool: {}, reviewQueue: {} });
const refused = Store.commit(keep, emptyLive, { reason: "startup", catalog: catalog });
assert.equal(refused.kept, true);
assert.equal(JSON.parse(keep.getItem(Store.KEY)).lessons.l5.answers["l5-a1"], "lehre");
assert.equal(JSON.parse(keep.getItem(Store.KEY)).pool["l5-a1"].wrongCount, 2);

/* Unknown schema version is migrated, and the raw document stays recoverable. */
const oddStore = memory();
const odd = oldProgress();
odd.v = 99;
odd.custom = "bitte-behalten";
const oddRaw = JSON.stringify(odd);
oddStore.setItem(Store.KEY, oddRaw);
const oddLoaded = Store.load(oddStore);
assert.equal(oddLoaded.ok, true);
assert.equal(oddLoaded.blocked, false);
const oddSaved = Store.commit(oddStore, liveFrom(oddLoaded.data), {
  reason: "startup",
  catalog: catalog,
  base: oddLoaded.data,
});
assert.equal(oddSaved.ok, true);
const oddNow = JSON.parse(oddStore.getItem(Store.KEY));
assert.equal(oddNow.v, 2);
assert.equal(oddNow.custom, "bitte-behalten");
assert.equal(oddNow.lessons.l5.answers["l5-a1"], "lehre");
const oddCopy = Store.readBackup(oddStore, Store.listBackups(oddStore)[0].id);
assert.equal(oddCopy.v, 99);
assert.equal(oddCopy.lessons.l4.answers["l4-a1"], "alt");

/* A failed parse is not overwritten, including by a later save. */
const broken = memory();
const garbage = "{das ist kein json";
broken.setItem(Store.KEY, garbage);
const brokenLoad = Store.load(broken);
assert.equal(brokenLoad.ok, false);
assert.equal(brokenLoad.blocked, true);
const later = Store.commit(broken, liveFrom(oldProgress()), {
  reason: "edit",
  blocked: true,
  catalog: catalog,
});
assert.equal(later.ok, true);
assert.equal(broken.getItem(Store.KEY), garbage, "unreadable primary stays byte for byte");
assert.ok(broken.getItem(Store.PRESERVE_KEY) === garbage || Store.listBackups(broken).some((c) => c.broken));
const side = JSON.parse(broken.getItem(Store.SIDE_KEY));
assert.equal(side.lessons.l5.answers["l5-a1"], "lehre", "new work goes beside the preserved bytes");

/* pagehide-style startup save while blocked still leaves the garbage alone. */
Store.commit(broken, emptyLive, { reason: "startup", blocked: true, catalog: catalog });
assert.equal(broken.getItem(Store.KEY), garbage);

/* Progress left under another key is adopted when the current key is empty. */
const legacy = memory();
legacy.setItem(Store.KEY, JSON.stringify({ v: 2, lessons: {}, pool: {}, reviews: {}, reviewQueue: {} }));
legacy.setItem("jp-hw-v1", JSON.stringify(oldProgress()));
const found = Store.load(legacy);
assert.equal(found.recoveredFrom, "jp-hw-v1");
assert.equal(found.data.lessons.l5.answers["l5-a1"], "lehre");
Store.commit(legacy, liveFrom(found.data), { reason: "startup", catalog: catalog, base: found.data });
assert.equal(JSON.parse(legacy.getItem(Store.KEY)).lessons.l5.answers["l5-a1"], "lehre");
assert.equal(JSON.parse(legacy.getItem(Store.KEY)).pool["l5-a1"].wrongCount, 2);
assert.equal(JSON.parse(legacy.getItem("jp-hw-v1")).lessons.l4.answers["l4-a1"], "alt", "the old key is not deleted");

/* A fuller current key is not replaced by a stale other key. */
const current = memory();
const newer = oldProgress();
newer.lessons.l5.answers["l5-a2"] = "neu";
current.setItem(Store.KEY, JSON.stringify(newer));
current.setItem("alt", JSON.stringify(oldProgress()));
const stay = Store.load(current);
assert.equal(stay.recoveredFrom, undefined);
assert.equal(stay.data.lessons.l5.answers["l5-a2"], "neu");

/* Reset of a known exercise drops that answer and keeps ids the file no longer has. */
const resetStore = memory();
const resetNow = boot(resetStore, originalRaw);
const afterEdit = liveFrom(resetNow);
delete afterEdit.lessons.l5.answers["l5-a1"];
delete afterEdit.lessons.l5.checked["l5-a1"];
afterEdit.lessons.l5.evaluated = false;
const edited = Store.commit(resetStore, afterEdit, { reason: "edit", catalog: catalog });
assert.equal(edited.ok, true);
const resetBack = JSON.parse(resetStore.getItem(Store.KEY));
assert.equal(resetBack.lessons.l5.answers["l5-a1"], undefined);
assert.equal(resetBack.lessons.l5.evaluated, false);
assert.equal(resetBack.lessons.l5.answers["retired-ex"], "behalten");
assert.equal(resetBack.lessons.l4.answers["l4-a1"], "alt");
assert.equal(resetBack.pool["l5-a1"].wrongCount, 2);
const beforeReset = Store.readBackup(resetStore, Store.listBackups(resetStore)[0].id);
assert.equal(beforeReset.lessons.l5.answers["l5-a1"], "lehre", "Wiederherstellen can bring the reset answer back");

/* A rich snapshot is not the first thing evicted when later snapshots are poorer. */
const ring = memory();
const rich = JSON.stringify(oldProgress());
Store.commit(ring, liveFrom(oldProgress()), { reason: "startup", catalog: catalog });
ring.setItem(Store.KEY, rich);
for (let i = 0; i < 6; i++) {
  const tiny = {
    v: 2,
    lessons: { l5: slice({ "l5-a1": "t" + i }) },
    pool: {},
    reviews: {},
    reviewQueue: {},
  };
  Store.commit(ring, liveFrom(tiny), { reason: "replace", catalog: catalog, base: tiny });
}
const ringDocs = Store.listBackups(ring)
  .map((copy) => Store.readBackup(ring, copy.id))
  .filter(Boolean);
assert.ok(
  ringDocs.some((doc) => doc.lessons && doc.lessons.l4 && doc.lessons.l4.answers["l4-a1"] === "alt"),
  "the rich pre-update snapshot stays in the ring"
);

/* Quota pressure drops strokes and still keeps answers. */
const tight = memory(1200);
const bulky = oldProgress();
bulky.lessons.l5.strokes = { "l5-a1": [[{ x: 1, y: 1 }, { x: 2, y: 2 }, { x: 3, y: 3 }]] };
const bulkyRaw = JSON.stringify(bulky);
assert.ok(bulkyRaw.length < 1200, "fixture itself fits");
tight.setItem(Store.KEY, bulkyRaw);
const grown = liveFrom(bulky);
grown.notes = "x".repeat(1500);
const squeezed = Store.commit(tight, grown, { reason: "edit", catalog: catalog, base: bulky });
assert.equal(squeezed.strippedStrokes || squeezed.kept, true);
const still = JSON.parse(tight.getItem(Store.KEY));
assert.equal(still.lessons.l5.answers["l5-a1"], "lehre");
assert.equal(still.pool["l5-a1"].wrongCount, 2);

/* A save while the page is open must not replace bytes that no longer parse. */
const mid = memory();
const seeded = oldProgress();
mid.setItem(Store.KEY, "{kaputt");
const diverted = Store.commit(mid, liveFrom(seeded), {
  reason: "edit",
  catalog: catalog,
  base: seeded,
});
assert.equal(diverted.blocked, true);
assert.equal(mid.getItem(Store.KEY), "{kaputt");
const beside = JSON.parse(mid.getItem(Store.SIDE_KEY));
assert.equal(beside.lessons.l5.answers["l5-a1"], "lehre");
assert.equal(beside.lessons.l4.answers["l4-a1"], "alt");
assert.equal(beside.lessons.l5.answers["retired-ex"], "behalten");

console.log("storage ok");
