/* Progress lives in localStorage under one stable key.
   A new lesson file must not rename that key, and a save must not drop
   answers whose ids the current file does not list. Unreadable bytes stay
   put. The last few raw snapshots can be restored from the progress page. */
(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.JPStorage = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const KEY = "jp-hw-v2";
  const BACKUP_KEY = "jp-hw-v2:backups";
  const PRESERVE_KEY = "jp-hw-v2:preserved";
  const SIDE_KEY = "jp-hw-v2:next";
  const PROBE_KEY = "jp-hw-v2:probe";
  const MAX_BACKUPS = 5;
  const GAP_MS = 15 * 60 * 1000;
  const MAPS = ["answers", "checked", "peeked", "showSol", "handOk", "strokes"];

  function reserved(key) {
    return key === KEY || key === BACKUP_KEY || key === PRESERVE_KEY || key === SIDE_KEY || key === PROBE_KEY;
  }

  function get(storage, key) {
    try {
      return storage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function set(storage, key, value) {
    storage.setItem(key, value);
  }

  function parseJSON(raw) {
    if (raw == null || raw === "") return { ok: false, reason: "empty" };
    try {
      return { ok: true, data: JSON.parse(raw) };
    } catch (e) {
      return { ok: false, reason: "parse" };
    }
  }

  function isProgress(data) {
    if (!data || typeof data !== "object" || Array.isArray(data)) return false;
    if (data.lessons && typeof data.lessons === "object" && !Array.isArray(data.lessons)) return true;
    if (data.pool && typeof data.pool === "object" && !Array.isArray(data.pool)) return true;
    if (data.reviews && typeof data.reviews === "object") return true;
    return false;
  }

  function mapSize(rec) {
    if (!rec || typeof rec !== "object") return 0;
    return Object.keys(rec).length;
  }

  function score(doc) {
    if (!isProgress(doc)) return 0;
    let n = 0;
    const lessons = doc.lessons || {};
    Object.keys(lessons).forEach((lid) => {
      const slice = lessons[lid] || {};
      MAPS.forEach((name) => {
        n += mapSize(slice[name]);
      });
      if (slice.evaluated) n += 1;
    });
    n += mapSize(doc.pool);
    const reviews = doc.reviews || {};
    n += mapSize(reviews.answers);
    n += mapSize(reviews.checked);
    n += mapSize(reviews.handOk);
    n += mapSize(reviews.strokes);
    return n;
  }

  function answerCount(doc) {
    if (!doc || !doc.lessons) return 0;
    let n = 0;
    Object.keys(doc.lessons).forEach((lid) => {
      n += mapSize((doc.lessons[lid] || {}).answers);
    });
    const reviews = doc.reviews || {};
    n += mapSize(reviews.answers);
    return n;
  }

  function poolCount(doc) {
    return mapSize(doc && doc.pool);
  }

  function eachKey(storage, fn) {
    let n = 0;
    try {
      n = storage.length || 0;
    } catch (e) {
      n = 0;
    }
    for (let i = 0; i < n; i++) {
      let key = null;
      try {
        key = storage.key(i);
      } catch (e) {
        key = null;
      }
      if (key) fn(key);
    }
  }

  function readBackups(storage) {
    const parsed = parseJSON(get(storage, BACKUP_KEY));
    if (!parsed.ok || !Array.isArray(parsed.data)) return [];
    return parsed.data.filter((entry) => entry && typeof entry.raw === "string" && entry.t);
  }

  function writeBackups(storage, entries) {
    const attempts = [entries];
    const slim = entries.map((entry) => {
      const parsed = parseJSON(entry.raw);
      if (!parsed.ok || !isProgress(parsed.data)) return entry;
      return Object.assign({}, entry, { raw: JSON.stringify(withoutStrokes(parsed.data)) });
    });
    attempts.push(slim);
    const dropping = slim.slice();
    while (dropping.length) {
      attempts.push(dropping.slice());
      dropping.shift();
    }
    for (let i = 0; i < attempts.length; i++) {
      try {
        set(storage, BACKUP_KEY, JSON.stringify(attempts[i]));
        return;
      } catch (e) {
        /* try a smaller ring */
      }
    }
  }

  function remember(storage, raw, force) {
    if (raw == null || raw === "") return;
    const entries = readBackups(storage);
    const last = entries[entries.length - 1];
    if (last && last.raw === raw) return;
    const now = Date.now();
    if (!force && last && now - last.t < GAP_MS) return;
    const parsed = parseJSON(raw);
    let t = now;
    while (entries.some((item) => item.t === t)) t += 1;
    const entry = {
      t: t,
      raw: raw,
      score: parsed.ok ? score(parsed.data) : 0,
      broken: !parsed.ok || !isProgress(parsed.data),
    };
    entries.push(entry);
    while (entries.length > MAX_BACKUPS) {
      let max = 0;
      entries.forEach((item) => {
        if ((item.score || 0) > max) max = item.score || 0;
      });
      let idx = -1;
      for (let i = 0; i < entries.length - 1; i++) {
        if ((entries[i].score || 0) < max) {
          idx = i;
          break;
        }
      }
      if (idx < 0) idx = 0;
      entries.splice(idx, 1);
    }
    writeBackups(storage, entries);
  }

  function holdRaw(storage, raw) {
    if (raw == null || raw === "") return;
    const already = get(storage, PRESERVE_KEY);
    if (already == null || already === "") {
      try {
        set(storage, PRESERVE_KEY, raw);
      } catch (e) {
        /* the backup ring still keeps the bytes */
      }
    }
    remember(storage, raw, true);
  }

  function richestOther(storage) {
    let best = null;
    eachKey(storage, (key) => {
      if (reserved(key)) return;
      const parsed = parseJSON(get(storage, key));
      if (!parsed.ok || !isProgress(parsed.data)) return;
      const value = score(parsed.data);
      if (!best || value > best.score) best = { key: key, data: parsed.data, score: value };
    });
    return best;
  }

  function load(storage) {
    const raw = get(storage, KEY);
    const parsed = parseJSON(raw);
    if (!parsed.ok && parsed.reason === "parse") {
      holdRaw(storage, raw);
      const side = parseJSON(get(storage, SIDE_KEY));
      if (side.ok && isProgress(side.data) && score(side.data) > 0) {
        return {
          ok: true,
          empty: false,
          blocked: true,
          data: side.data,
          notice:
            "Die ältere Sicherung ließ sich nicht lesen und bleibt unverändert. Wiederherstellen steht unter Fortschritt.",
        };
      }
      return {
        ok: false,
        empty: false,
        blocked: true,
        data: null,
        notice:
          "Die gespeicherte Sicherung ließ sich nicht lesen und wurde nicht überschrieben. Wiederherstellen steht unter Fortschritt.",
      };
    }
    if (!parsed.ok && parsed.reason === "empty") {
      const other = richestOther(storage);
      if (other && other.score > 0) {
        return {
          ok: true,
          empty: false,
          blocked: false,
          data: other.data,
          recoveredFrom: other.key,
          notice:
            "Dein Fortschritt lag noch unter «" +
            other.key +
            "» und ist wieder da. Der alte Eintrag bleibt zusätzlich stehen.",
        };
      }
      return { ok: false, empty: true, blocked: false, data: null, notice: "" };
    }
    if (!parsed.ok || !isProgress(parsed.data)) {
      holdRaw(storage, raw);
      return {
        ok: false,
        empty: false,
        blocked: true,
        data: null,
        notice:
          "Der gespeicherte Stand hat ein unbekanntes Format und wurde nicht überschrieben. Wiederherstellen steht unter Fortschritt.",
      };
    }
    if (score(parsed.data) === 0) {
      const other = richestOther(storage);
      if (other && other.score > 0) {
        remember(storage, raw, true);
        return {
          ok: true,
          empty: false,
          blocked: false,
          data: other.data,
          recoveredFrom: other.key,
          notice:
            "Dein Fortschritt lag noch unter «" +
            other.key +
            "» und ist wieder da. Der alte Eintrag bleibt zusätzlich stehen.",
        };
      }
    }
    return { ok: true, empty: false, blocked: false, data: parsed.data, notice: "" };
  }

  function mergeMap(saved, live, known) {
    const out = {};
    Object.keys(saved || {}).forEach((k) => {
      const id = String(k).split(":")[0];
      if (!known.has(id)) out[k] = saved[k];
    });
    Object.keys(live || {}).forEach((k) => {
      out[k] = live[k];
    });
    return out;
  }

  function mergeDoc(prev, live, catalog) {
    const base = prev && typeof prev === "object" && !Array.isArray(prev) ? prev : {};
    const prevLessons = base.lessons && typeof base.lessons === "object" ? base.lessons : {};
    const liveLessons = live && live.lessons && typeof live.lessons === "object" ? live.lessons : {};
    const ids = {};
    Object.keys(prevLessons).forEach((id) => {
      ids[id] = true;
    });
    Object.keys(liveLessons).forEach((id) => {
      ids[id] = true;
    });
    Object.keys(catalog || {}).forEach((id) => {
      ids[id] = true;
    });
    const lessons = {};
    Object.keys(ids).forEach((lid) => {
      const saved = prevLessons[lid] || {};
      const knownIds = catalog && catalog[lid];
      if (!knownIds) {
        if (prevLessons[lid]) lessons[lid] = saved;
        return;
      }
      const known = new Set(knownIds);
      const liveSlice = liveLessons[lid] || {};
      const slice = {};
      MAPS.forEach((name) => {
        slice[name] = mergeMap(saved[name], liveSlice[name], known);
      });
      slice.evaluated = Object.prototype.hasOwnProperty.call(liveLessons, lid)
        ? !!liveSlice.evaluated
        : !!saved.evaluated;
      lessons[lid] = slice;
    });
    return Object.assign({}, base, live || {}, { v: 2, lessons: lessons });
  }

  function withoutStrokes(doc) {
    const copy = JSON.parse(JSON.stringify(doc));
    Object.keys(copy.lessons || {}).forEach((lid) => {
      if (copy.lessons[lid]) copy.lessons[lid].strokes = {};
    });
    if (copy.reviews) copy.reviews.strokes = {};
    return copy;
  }

  function commit(storage, live, opts) {
    const options = opts || {};
    const reason = options.reason || "edit";
    const catalog = options.catalog || {};
    let blocked = !!options.blocked;
    let target = blocked ? SIDE_KEY : KEY;
    let prevRaw = get(storage, target);
    let prevParsed = parseJSON(prevRaw);
    if (!blocked && prevParsed.reason === "parse") {
      holdRaw(storage, prevRaw);
      blocked = true;
      target = SIDE_KEY;
      prevRaw = get(storage, target);
      prevParsed = parseJSON(prevRaw);
    }
    let prev = prevParsed.ok && isProgress(prevParsed.data) ? prevParsed.data : null;
    if (reason === "replace" && options.base && isProgress(options.base)) {
      prev = options.base;
    } else if (options.base && isProgress(options.base) && score(options.base) > (prev ? score(prev) : 0)) {
      prev = options.base;
    }
    const merged = mergeDoc(prev, live, catalog);
    const prevScore = prev ? score(prev) : 0;
    const storedScore = prevParsed.ok && isProgress(prevParsed.data) ? score(prevParsed.data) : 0;
    const nextScore = score(merged);
    if (reason === "startup" && (nextScore < prevScore || nextScore < storedScore)) {
      remember(storage, prevRaw, true);
      return { ok: false, kept: true, blocked: blocked, strippedStrokes: false };
    }
    const shrinking = nextScore < prevScore || nextScore < storedScore;
    remember(storage, prevRaw, shrinking || reason === "replace");
    const write = (doc) => set(storage, target, JSON.stringify(doc));
    try {
      write(merged);
      return { ok: true, kept: false, blocked: blocked, strippedStrokes: false };
    } catch (e) {
      try {
        write(withoutStrokes(merged));
        return { ok: true, kept: false, blocked: blocked, strippedStrokes: true };
      } catch (e2) {
        return { ok: false, kept: true, blocked: blocked, strippedStrokes: false, failed: true };
      }
    }
  }

  function stamp(t) {
    const d = new Date(t);
    if (isNaN(d.getTime())) return "";
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    return d.getDate() + "." + (d.getMonth() + 1) + ". " + hh + ":" + mm;
  }

  function describeRaw(id, t, raw) {
    const parsed = parseJSON(raw);
    const when = stamp(t);
    if (!parsed.ok || !isProgress(parsed.data)) {
      return { id: id, broken: true, label: (when || "Sicherung") + " · unlesbar" };
    }
    const answers = answerCount(parsed.data);
    const pool = poolCount(parsed.data);
    return {
      id: id,
      broken: false,
      label: when + " · " + answers + (answers === 1 ? " Antwort" : " Antworten") + ", " + pool + " im Fehlerpool",
    };
  }

  function listBackups(storage) {
    const entries = readBackups(storage);
    const out = [];
    for (let i = entries.length - 1; i >= 0; i--) {
      out.push(describeRaw(String(entries[i].t), entries[i].t, entries[i].raw));
    }
    const preserved = get(storage, PRESERVE_KEY);
    if (preserved && !entries.some((entry) => entry.raw === preserved)) {
      out.push(describeRaw("preserved", Date.now(), preserved));
    }
    const side = get(storage, SIDE_KEY);
    if (side && !entries.some((entry) => entry.raw === side) && side !== preserved) {
      out.push(describeRaw("side", Date.now(), side));
    }
    return out;
  }

  function backupRaw(storage, id) {
    if (id === "preserved") return get(storage, PRESERVE_KEY);
    if (id === "side") return get(storage, SIDE_KEY);
    const entries = readBackups(storage);
    for (let i = 0; i < entries.length; i++) {
      if (String(entries[i].t) === String(id)) return entries[i].raw;
    }
    return null;
  }

  function readBackup(storage, id) {
    const raw = backupRaw(storage, id);
    const parsed = parseJSON(raw);
    if (!parsed.ok || !isProgress(parsed.data)) return null;
    return parsed.data;
  }

  function releasePreserved(storage) {
    const raw = get(storage, KEY);
    const parsed = parseJSON(raw);
    if (!parsed.ok || !isProgress(parsed.data)) holdRaw(storage, raw);
  }

  return {
    KEY: KEY,
    BACKUP_KEY: BACKUP_KEY,
    PRESERVE_KEY: PRESERVE_KEY,
    SIDE_KEY: SIDE_KEY,
    score: score,
    load: load,
    commit: commit,
    listBackups: listBackups,
    readBackup: readBackup,
    backupRaw: backupRaw,
    releasePreserved: releasePreserved,
    mergeDoc: mergeDoc,
  };
});
