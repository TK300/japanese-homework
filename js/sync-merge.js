/* Merge local and cloud homework progress without dropping answers,
   pool history, or ids the current lesson file no longer lists. */
(function (root, factory) {
  const api = factory(root && root.JPStorage);
  if (typeof module !== "undefined" && module.exports) {
    module.exports = factory(require("./storage"));
  }
  if (root) root.JPMerge = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (Store) {
  const MAPS = ["answers", "checked", "peeked", "showSol", "handOk", "strokes"];
  const SCHEMA_VERSION = 2;

  function clone(value) {
    return value == null ? value : JSON.parse(JSON.stringify(value));
  }

  function isObject(value) {
    return !!value && typeof value === "object" && !Array.isArray(value);
  }

  function isProgress(doc) {
    if (!isObject(doc)) return false;
    if (isObject(doc.lessons)) return true;
    if (isObject(doc.pool)) return true;
    if (isObject(doc.reviews)) return true;
    return false;
  }

  function score(doc) {
    if (Store && typeof Store.score === "function") return Store.score(doc);
    if (!isProgress(doc)) return 0;
    let n = 0;
    const lessons = doc.lessons || {};
    Object.keys(lessons).forEach((lid) => {
      const slice = lessons[lid] || {};
      MAPS.forEach((name) => {
        n += Object.keys(slice[name] || {}).length;
      });
      if (slice.evaluated) n += 1;
    });
    n += Object.keys(doc.pool || {}).length;
    const reviews = doc.reviews || {};
    n += Object.keys(reviews.answers || {}).length;
    n += Object.keys(reviews.checked || {}).length;
    n += Object.keys(reviews.handOk || {}).length;
    n += Object.keys(reviews.strokes || {}).length;
    return n;
  }

  function stampOf(doc) {
    if (!doc) return 0;
    const raw = doc.updatedAt || doc.exportedAt || "";
    const t = Date.parse(raw);
    return isNaN(t) ? 0 : t;
  }

  function isBlankValue(value) {
    if (value == null) return true;
    if (typeof value === "string") return value.trim() === "";
    if (Array.isArray(value)) return value.length === 0;
    if (isObject(value)) return Object.keys(value).length === 0;
    return false;
  }

  function strokeWeight(strokes) {
    if (!Array.isArray(strokes)) return 0;
    return strokes.reduce((n, stroke) => n + (Array.isArray(stroke) ? stroke.length : 0), 0);
  }

  function pickValue(localVal, cloudVal, localNewer, kind) {
    const localBlank = isBlankValue(localVal);
    const cloudBlank = isBlankValue(cloudVal);
    if (localBlank && cloudBlank) return localVal !== undefined ? localVal : cloudVal;
    if (localBlank) return clone(cloudVal);
    if (cloudBlank) return clone(localVal);
    if (kind === "flag") return !!(localVal || cloudVal);
    if (kind === "strokes") {
      const lw = strokeWeight(localVal);
      const cw = strokeWeight(cloudVal);
      if (lw !== cw) return clone(lw > cw ? localVal : cloudVal);
    }
    if (JSON.stringify(localVal) === JSON.stringify(cloudVal)) return clone(localVal);
    return clone(localNewer ? localVal : cloudVal);
  }

  function mergeValueMap(localMap, cloudMap, localNewer, kind) {
    const out = {};
    const keys = {};
    Object.keys(localMap || {}).forEach((k) => {
      keys[k] = true;
    });
    Object.keys(cloudMap || {}).forEach((k) => {
      keys[k] = true;
    });
    Object.keys(keys).forEach((k) => {
      const hasLocal = localMap && Object.prototype.hasOwnProperty.call(localMap, k);
      const hasCloud = cloudMap && Object.prototype.hasOwnProperty.call(cloudMap, k);
      if (hasLocal && hasCloud) out[k] = pickValue(localMap[k], cloudMap[k], localNewer, kind);
      else if (hasLocal) out[k] = clone(localMap[k]);
      else out[k] = clone(cloudMap[k]);
    });
    return out;
  }

  function laterDate(a, b) {
    if (!a) return b || "";
    if (!b) return a || "";
    return a >= b ? a : b;
  }

  function mergePoolEntry(localEntry, cloudEntry, localNewer) {
    if (!localEntry) return clone(cloudEntry);
    if (!cloudEntry) return clone(localEntry);
    const newer = localNewer ? localEntry : cloudEntry;
    const older = localNewer ? cloudEntry : localEntry;
    const days = {};
    (localEntry.correctDays || []).concat(cloudEntry.correctDays || []).forEach((day) => {
      if (day) days[day] = true;
    });
    const lastWrongOn = laterDate(localEntry.lastWrongOn, cloudEntry.lastWrongOn);
    const lastReviewOn = laterDate(localEntry.lastReviewOn, cloudEntry.lastReviewOn);
    let dueOn = laterDate(localEntry.dueOn, cloudEntry.dueOn);
    if (lastWrongOn && newer.lastWrongOn === lastWrongOn && newer.dueOn) dueOn = newer.dueOn;
    else if (lastReviewOn && newer.lastReviewOn === lastReviewOn && newer.dueOn) dueOn = newer.dueOn;
    return {
      lessonId: newer.lessonId || older.lessonId || "",
      exerciseId: newer.exerciseId || older.exerciseId || "",
      cat: newer.cat || older.cat || "other",
      tag: newer.tag || older.tag || "vocab",
      wrongCount: Math.max(localEntry.wrongCount || 0, cloudEntry.wrongCount || 0),
      correctDays: Object.keys(days).sort(),
      lastWrongOn: lastWrongOn,
      lastReviewOn: lastReviewOn,
      dueOn: dueOn,
      errorType: newer.errorType || older.errorType || "",
      grammar: newer.grammar || older.grammar || "",
      wordGroup: newer.wordGroup || older.wordGroup || "",
    };
  }

  function mergePool(localPool, cloudPool, localNewer) {
    const out = {};
    const ids = {};
    Object.keys(localPool || {}).forEach((id) => {
      ids[id] = true;
    });
    Object.keys(cloudPool || {}).forEach((id) => {
      ids[id] = true;
    });
    Object.keys(ids).forEach((id) => {
      out[id] = mergePoolEntry(
        localPool && localPool[id],
        cloudPool && cloudPool[id],
        localNewer
      );
    });
    return out;
  }

  function mergeDimBucket(localBucket, cloudBucket) {
    const out = {};
    const keys = {};
    Object.keys(localBucket || {}).forEach((k) => {
      keys[k] = true;
    });
    Object.keys(cloudBucket || {}).forEach((k) => {
      keys[k] = true;
    });
    Object.keys(keys).forEach((k) => {
      const a = (localBucket && localBucket[k]) || {};
      const b = (cloudBucket && cloudBucket[k]) || {};
      out[k] = {
        wrong: Math.max(a.wrong || 0, b.wrong || 0),
        total: Math.max(a.total || 0, b.total || 0),
      };
    });
    return out;
  }

  function mergeDims(localDims, cloudDims, localNewer) {
    if (!localDims && !cloudDims) return undefined;
    if (!localDims) return clone(cloudDims);
    if (!cloudDims) return clone(localDims);
    return {
      v: 1,
      seen: mergeValueMap(localDims.seen, cloudDims.seen, localNewer, "value"),
      errorType: mergeDimBucket(localDims.errorType, cloudDims.errorType),
      grammar: mergeDimBucket(localDims.grammar, cloudDims.grammar),
      wordGroup: mergeDimBucket(localDims.wordGroup, cloudDims.wordGroup),
    };
  }

  function mergeLesson(localSlice, cloudSlice, localNewer) {
    const local = localSlice || {};
    const cloud = cloudSlice || {};
    const slice = {};
    MAPS.forEach((name) => {
      const kind = name === "strokes" ? "strokes" : name === "answers" ? "value" : "flag";
      slice[name] = mergeValueMap(local[name], cloud[name], localNewer, kind);
    });
    slice.evaluated = !!(local.evaluated || cloud.evaluated);
    return slice;
  }

  function mergeReviews(localReviews, cloudReviews, localNewer) {
    const local = localReviews || {};
    const cloud = cloudReviews || {};
    return {
      answers: mergeValueMap(local.answers, cloud.answers, localNewer, "value"),
      checked: mergeValueMap(local.checked, cloud.checked, localNewer, "flag"),
      peeked: mergeValueMap(local.peeked, cloud.peeked, localNewer, "flag"),
      showSol: mergeValueMap(local.showSol, cloud.showSol, localNewer, "flag"),
      handOk: mergeValueMap(local.handOk, cloud.handOk, localNewer, "value"),
      strokes: mergeValueMap(local.strokes, cloud.strokes, localNewer, "strokes"),
    };
  }

  function emptyProgress() {
    return {
      v: 2,
      view: "overview",
      lessonId: "",
      theme: "system",
      lessons: {},
      reviews: { answers: {}, checked: {}, peeked: {}, showSol: {}, handOk: {}, strokes: {} },
      pool: {},
      reviewQueue: {},
      dims: { v: 1, seen: {}, errorType: {}, grammar: {}, wordGroup: {} },
    };
  }

  function normalize(doc) {
    if (!isProgress(doc)) return null;
    const out = clone(doc);
    out.v = 2;
    out.lessons = isObject(out.lessons) ? out.lessons : {};
    out.pool = isObject(out.pool) ? out.pool : {};
    out.reviewQueue = isObject(out.reviewQueue) ? out.reviewQueue : {};
    out.reviews = isObject(out.reviews) ? out.reviews : emptyProgress().reviews;
    return out;
  }

  function mergeProgress(localDoc, cloudDoc) {
    const local = normalize(localDoc);
    const cloud = normalize(cloudDoc);
    const localScore = score(local);
    const cloudScore = score(cloud);
    if (!local && !cloud) return emptyProgress();
    if (!local || (localScore === 0 && cloudScore > 0)) return cloud;
    if (!cloud || (cloudScore === 0 && localScore > 0)) return local;
    if (localScore === 0 && cloudScore === 0) {
      const newer = stampOf(local) >= stampOf(cloud) ? local : cloud;
      return newer || local || cloud;
    }

    const localNewer = stampOf(local) >= stampOf(cloud);
    const newer = localNewer ? local : cloud;
    const older = localNewer ? cloud : local;
    const lessonIds = {};
    Object.keys(local.lessons || {}).forEach((id) => {
      lessonIds[id] = true;
    });
    Object.keys(cloud.lessons || {}).forEach((id) => {
      lessonIds[id] = true;
    });
    const lessons = {};
    Object.keys(lessonIds).forEach((lid) => {
      lessons[lid] = mergeLesson(local.lessons[lid], cloud.lessons[lid], localNewer);
    });

    const merged = Object.assign({}, older, newer, {
      v: 2,
      view: newer.view || older.view || "overview",
      lessonId: newer.lessonId || older.lessonId || "",
      theme: newer.theme || older.theme || "system",
      lessons: lessons,
      reviews: mergeReviews(local.reviews, cloud.reviews, localNewer),
      pool: mergePool(local.pool, cloud.pool, localNewer),
      reviewQueue: mergeValueMap(local.reviewQueue, cloud.reviewQueue, localNewer, "value"),
      dims: mergeDims(local.dims, cloud.dims, localNewer),
      updatedAt: newer.updatedAt || older.updatedAt || newer.exportedAt || older.exportedAt || "",
      exportedAt: newer.exportedAt || older.exportedAt || "",
    });
    if (score(merged) < Math.max(localScore, cloudScore)) {
      return localScore >= cloudScore ? local : cloud;
    }
    return merged;
  }

  function cloudPayload(progress, updatedAt) {
    const body = clone(progress) || emptyProgress();
    const when = updatedAt || body.updatedAt || new Date().toISOString();
    body.v = 2;
    body.updatedAt = when;
    return {
      schemaVersion: SCHEMA_VERSION,
      updatedAt: when,
      v: 2,
      progress: body,
    };
  }

  function progressFromCloud(data) {
    if (!data || typeof data !== "object") return null;
    if (isProgress(data.progress)) {
      const doc = normalize(decodeProgress(data.progress));
      if (doc && data.updatedAt && !doc.updatedAt) doc.updatedAt = data.updatedAt;
      return doc;
    }
    if (isProgress(data)) {
      const doc = normalize(decodeProgress(data));
      if (doc && data.updatedAt && !doc.updatedAt) doc.updatedAt = data.updatedAt;
      return doc;
    }
    return null;
  }

  function wouldShrink(next, prev) {
    return score(next) < score(prev);
  }

  function encodeStrokes(map) {
    const out = {};
    Object.keys(map || {}).forEach((id) => {
      const strokes = map[id];
      if (!Array.isArray(strokes)) {
        out[id] = strokes;
        return;
      }
      const packed = { _strokes: true, items: {} };
      strokes.forEach((stroke, i) => {
        packed.items[String(i)] = stroke;
      });
      out[id] = packed;
    });
    return out;
  }

  function decodeStrokes(map) {
    const out = {};
    Object.keys(map || {}).forEach((id) => {
      const packed = map[id];
      if (packed && packed._strokes && packed.items) {
        out[id] = Object.keys(packed.items)
          .sort((a, b) => Number(a) - Number(b))
          .map((k) => packed.items[k]);
      } else {
        out[id] = packed;
      }
    });
    return out;
  }

  function encodeProgress(progress) {
    const copy = clone(progress || {});
    Object.keys(copy.lessons || {}).forEach((lid) => {
      if (copy.lessons[lid]) copy.lessons[lid].strokes = encodeStrokes(copy.lessons[lid].strokes);
    });
    if (copy.reviews) copy.reviews.strokes = encodeStrokes(copy.reviews.strokes);
    return copy;
  }

  function decodeProgress(progress) {
    if (!progress || typeof progress !== "object") return progress;
    const copy = clone(progress);
    Object.keys(copy.lessons || {}).forEach((lid) => {
      if (copy.lessons[lid]) copy.lessons[lid].strokes = decodeStrokes(copy.lessons[lid].strokes);
    });
    if (copy.reviews) copy.reviews.strokes = decodeStrokes(copy.reviews.strokes);
    return copy;
  }

  return {
    SCHEMA_VERSION: SCHEMA_VERSION,
    score: score,
    isProgress: isProgress,
    mergeProgress: mergeProgress,
    cloudPayload: cloudPayload,
    progressFromCloud: progressFromCloud,
    wouldShrink: wouldShrink,
    emptyProgress: emptyProgress,
    encodeProgress: encodeProgress,
    decodeProgress: decodeProgress,
  };
});
