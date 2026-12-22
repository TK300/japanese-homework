/* Japanisch-Hausaufgaben. Progress is stored in localStorage under jp-hw-v2. */
(function () {
  const LESSONS = window.JP_LESSONS;
  const JP = window.JP;
  const RV = window.JPReview;
  const Store = window.JPStorage;
  const app = document.getElementById("app");
  if (!Array.isArray(LESSONS) || !JP || !RV || !Store) {
    app.innerHTML = "<p>Die Lektionen konnten nicht geladen werden.</p>";
    return;
  }
  JP.setLessons(LESSONS);

  const KEY = Store.KEY;
  const TAG_DE = {
    vocab: "Wortschatz",
    grammar: "Grammatik",
    kana: "Schrift und Laute",
    kanji: "Kanji",
    interview: "Interview",
  };

  const state = {
    view: "overview",
    lessonId: LESSONS[0].id,
    theme: "system",
    answers: {},
    checked: {},
    peeked: {},
    showSol: {},
    handOk: {},
    strokes: {},
    evaluated: {},
    reviews: emptyReviews(),
    pool: {},
    reviewQueue: {},
    dims: emptyDims(),
    evalSort: { errorType: "rate", grammar: "rate", wordGroup: "rate" },
    persistOk: true,
    storageWarn: "",
    storageBlocked: false,
    bootstrapped: false,
    edited: false,
    copyMsg: "",
    copyFallback: "",
    saveMsg: "",
    saveErr: "",
    cloudMsg: "",
    authMode: "signin",
    authEmail: "",
    authPassword: "",
    authBusy: false,
    authError: "",
    authInfo: "",
    modal: null,
    focusEx: "",
    scroll: "keep",
  };

  function emptyReviews() {
    return { answers: {}, checked: {}, peeked: {}, showSol: {}, handOk: {}, strokes: {} };
  }

  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[c]));
  }

  function pick(rec, ids) {
    const out = {};
    Object.keys(rec || {}).forEach((k) => {
      if (ids.has(k.split(":")[0])) out[k] = rec[k];
    });
    return out;
  }

  function buildRoot(withStrokes) {
    const lessons = {};
    LESSONS.forEach((les) => {
      const ids = new Set(les.exercises.map((e) => e.id));
      lessons[les.id] = {
        answers: pick(state.answers, ids),
        checked: pick(state.checked, ids),
        peeked: pick(state.peeked, ids),
        showSol: pick(state.showSol, ids),
        handOk: pick(state.handOk, ids),
        evaluated: !!state.evaluated[les.id],
        strokes: withStrokes ? pick(state.strokes, ids) : {},
      };
    });
    return {
      v: 2,
      view: state.view,
      lessonId: state.lessonId,
      theme: state.theme,
      lessons: lessons,
      reviews: withStrokes
        ? state.reviews
        : Object.assign({}, state.reviews, { strokes: {} }),
      pool: state.pool,
      reviewQueue: state.reviewQueue,
      dims: state.dims,
      exportedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  function catalog() {
    const out = {};
    LESSONS.forEach((les) => {
      out[les.id] = les.exercises.map((ex) => ex.id);
    });
    return out;
  }

  function save(opts) {
    const reason = (opts && opts.reason) || "edit";
    if (reason === "edit") state.edited = true;
    if (!state.bootstrapped && reason !== "startup") return;
    let res = null;
    try {
      res = Store.commit(localStorage, buildRoot(true), {
        reason: reason,
        blocked: !!state.storageBlocked,
        catalog: catalog(),
        base: state.kept || null,
      });
    } catch (e) {
      res = { failed: true };
    }
    if (!res || res.failed) {
      state.persistOk = false;
      state.storageWarn =
        "Dieser Browser speichert nichts. Bitte exportiere eine Sicherung, bevor du die Seite schließt.";
      return;
    }
    if (res.blocked) {
      state.storageBlocked = true;
      if (!state.storageWarn) {
        state.storageWarn =
          "Die gespeicherte Sicherung ließ sich nicht lesen und wurde nicht überschrieben. Wiederherstellen steht unter Fortschritt.";
      }
    }
    if (res.kept && reason === "startup") return;
    state.persistOk = true;
    if (res.strippedStrokes) {
      state.storageWarn =
        "Die Stift-Zeichnungen wurden nicht gespeichert (Speicher voll). Antworten und Auswertungen bleiben erhalten.";
      return;
    }
    if (state.storageWarn && state.storageWarn.indexOf("Stift") === 0) state.storageWarn = "";
    if (window.JPCloud && typeof JPCloud.scheduleSave === "function") {
      JPCloud.scheduleSave({ replace: reason === "replace" || !!(opts && opts.replace) });
    }
  }

  function applyStored(raw) {
    state.kept = raw;
    state.view = raw.view === "lesson" ? "lesson" : "overview";
    state.lessonId = raw.lessonId || state.lessonId;
    state.theme = raw.theme || "system";
    state.pool = raw.pool || {};
    state.reviewQueue = raw.reviewQueue || {};
    state.reviews = Object.assign(emptyReviews(), raw.reviews || {});
    state.answers = {};
    state.checked = {};
    state.peeked = {};
    state.showSol = {};
    state.handOk = {};
    state.strokes = {};
    state.evaluated = {};
    Object.keys(raw.lessons || {}).forEach((lid) => {
      const slice = raw.lessons[lid] || {};
      Object.assign(state.answers, slice.answers || {});
      Object.assign(state.checked, slice.checked || {});
      Object.assign(state.peeked, slice.peeked || {});
      Object.assign(state.showSol, slice.showSol || {});
      Object.assign(state.handOk, slice.handOk || {});
      Object.assign(state.strokes, slice.strokes || {});
      state.evaluated[lid] = !!slice.evaluated;
    });
    adoptDims(raw.dims);
    enrichPool();
  }

  function load() {
    let result = null;
    try {
      result = Store.load(localStorage);
      state.storageBlocked = !!result.blocked;
      if (result.notice) state.storageWarn = result.notice;
      if (result.ok && result.data) applyStored(result.data);
      state.bootstrapped = true;
      if (result.ok && result.data) save({ reason: "startup" });
    } catch (e) {
      state.bootstrapped = false;
      state.storageBlocked = true;
      state.storageWarn =
        "Der gespeicherte Fortschritt konnte nicht übernommen werden und wurde nicht überschrieben.";
    }
  }

  function emptyDims() {
    return { v: 1, seen: {}, errorType: {}, grammar: {}, wordGroup: {} };
  }

  const CAT_TO_ERROR = {
    yoon: "Kana-Schreibung/Verwechslung",
    sokuon: "Kana-Schreibung/Verwechslung",
    long: "Kana-Schreibung/Verwechslung",
    chishi: "Kana-Schreibung/Verwechslung",
    script: "Kana-Schreibung/Verwechslung",
    hand: "Kana-Schreibung/Verwechslung",
    wo: "Partikel",
    wa: "Partikel",
    particle: "Partikel",
    masu: "Verbform/Konjugation",
    iadj: "Verbform/Konjugation",
    desu: "Verbform/Konjugation",
    narau: "Verbform/Konjugation",
    vocab: "Bedeutung/Vokabel",
    interview: "Hör-/Leseverständnis",
  };

  function sourceExercise(ex) {
    const id = ex.sourceId || ex.id;
    const found = RV.findExercise(LESSONS, id);
    return found ? found.ex : ex;
  }

  function classify(ex, result) {
    const base = sourceExercise(ex);
    let errorType = base.errorType || "Bedeutung/Vokabel";
    if (base.type === "mc" && result && result.state !== "richtig") {
      const bagAnswers = ex.review ? state.reviews.answers : state.answers;
      const cid = bagAnswers[ex.id];
      const choice = (ex.choices || base.choices || []).find((c) => c.id === cid);
      if (choice && choice.errorType) errorType = choice.errorType;
    } else if (result && result.hints && result.hints.length && result.state !== "richtig") {
      const mapped = CAT_TO_ERROR[result.hints[0].cat];
      if (mapped) errorType = mapped;
    }
    return {
      errorType: errorType,
      grammar: base.grammar || "Wortschatz",
      wordGroup: base.wordGroup || "Alltag",
    };
  }

  function bumpDim(bucket, key, wrong) {
    if (!key) return;
    const row = bucket[key] || { wrong: 0, total: 0 };
    row.total += 1;
    if (wrong) row.wrong += 1;
    bucket[key] = row;
  }

  function noteDim(ex, result) {
    if (!result || result.state === "offen") return;
    if (result.note === "Nicht beantwortet." || result.note === "Handschrift nicht selbst bewertet.") return;
    const peeked = result.note && result.note.indexOf("Lösung angesehen") === 0;
    if (!String(result.your || "").trim() && !peeked && result.state !== "richtig") return;
    const info = classify(ex, result);
    const id = ex.sourceId || ex.id;
    const sig = result.state + "|" + info.errorType + "|" + info.grammar + "|" + info.wordGroup;
    if (!state.dims || !state.dims.seen) state.dims = emptyDims();
    if (state.dims.seen[id] === sig) return;
    state.dims.seen[id] = sig;
    const wrong = result.state === "falsch" || result.state === "fast";
    bumpDim(state.dims.errorType, info.errorType, wrong);
    bumpDim(state.dims.grammar, info.grammar, wrong);
    bumpDim(state.dims.wordGroup, info.wordGroup, wrong);
  }

  function adoptDims(saved) {
    if (saved && saved.v === 1 && saved.seen && saved.errorType && saved.grammar && saved.wordGroup) {
      state.dims = saved;
      return;
    }
    state.dims = emptyDims();
    LESSONS.forEach((les) => {
      const ctx = ctxFor(les);
      les.exercises.forEach((ex) => {
        if (ex.type !== "handwriting" && ctx.checked[ex.id]) noteDim(ex, JP.evalMain(ex, ctx));
        if ((ex.type === "handwriting" || ex.type === "builder_hand") && ctx.handOk[ex.id]) {
          noteDim(ex, JP.evalHand(ex, ctx));
        }
      });
    });
  }

  function enrichPool() {
    Object.keys(state.pool || {}).forEach((id) => {
      const found = RV.findExercise(LESSONS, id);
      if (!found) return;
      const entry = state.pool[id];
      if (!entry.errorType) entry.errorType = found.ex.errorType || "";
      if (!entry.grammar) entry.grammar = found.ex.grammar || "";
      if (!entry.wordGroup) entry.wordGroup = found.ex.wordGroup || "";
    });
  }

  function weakLists() {
    function top(bucket) {
      return Object.keys(bucket || {})
        .map((key) => {
          const row = bucket[key] || { wrong: 0, total: 0 };
          return {
            key: key,
            wrong: row.wrong || 0,
            rate: row.total ? row.wrong / row.total : 0,
          };
        })
        .filter((row) => row.wrong > 0)
        .sort((a, b) => b.rate - a.rate || b.wrong - a.wrong)
        .slice(0, 3)
        .map((row) => row.key);
    }
    const dims = state.dims || emptyDims();
    return {
      errorType: top(dims.errorType),
      grammar: top(dims.grammar),
      wordGroup: top(dims.wordGroup),
    };
  }

  function masteredMap() {
    const out = {};
    LESSONS.forEach((les) => {
      const ctx = ctxFor(les);
      les.exercises.forEach((ex) => {
        if (ex.type === "handwriting") return;
        if (!ctx.checked[ex.id]) return;
        const result = JP.evalMain(ex, ctx);
        if (result.state === "richtig") out[ex.id] = true;
      });
    });
    return out;
  }

  function lessonById(id) {
    return LESSONS.find((l) => l.id === id) || LESSONS[0];
  }

  function numbered() {
    return LESSONS.filter((l) => /^l\d+$/.test(l.id)).sort(
      (a, b) => Number(a.id.slice(1)) - Number(b.id.slice(1))
    );
  }

  function topic(lesson) {
    const i = lesson.title.indexOf("–");
    return i >= 0 ? lesson.title.slice(i + 1).trim() : lesson.title;
  }

  function bag(bucket) {
    return bucket === "review" ? state.reviews : state;
  }

  function ctxFor(lesson) {
    return {
      answers: state.answers,
      checked: state.checked,
      peeked: state.peeked,
      handOk: state.handOk,
      evaluated: !!state.evaluated[lesson.id],
    };
  }

  function reviewCtx() {
    return {
      answers: state.reviews.answers,
      checked: state.reviews.checked,
      peeked: state.reviews.peeked,
      handOk: state.reviews.handOk,
      evaluated: false,
    };
  }

  function tally(results) {
    let points = 0;
    let done = 0;
    let nRight = 0;
    let nFast = 0;
    let nWrong = 0;
    results.forEach((r) => {
      if (r.state === "offen") return;
      done += 1;
      points += r.points;
      if (r.state === "richtig") nRight += 1;
      if (r.state === "fast") nFast += 1;
      if (r.state === "falsch") nWrong += 1;
    });
    const max = results.length;
    return {
      points: points,
      max: max,
      done: done,
      pct: max ? Math.round((points / max) * 100) : 0,
      nRight: nRight,
      nFast: nFast,
      nWrong: nWrong,
    };
  }

  function resultsOf(lesson) {
    return JP.evalLesson(lesson, ctxFor(lesson));
  }

  function statusOf(lesson) {
    const results = resultsOf(lesson);
    const started =
      !!state.evaluated[lesson.id] ||
      lesson.exercises.some((ex) => {
        const a = state.answers[ex.id];
        return (
          (a && String(a).trim()) ||
          state.handOk[ex.id] ||
          (state.strokes[ex.id] && state.strokes[ex.id].length) ||
          state.checked[ex.id]
        );
      });
    const done = results.length > 0 && results.every((r) => r.state !== "offen");
    if (done) return "fertig";
    if (started) return "angefangen";
    return "offen";
  }

  function nextLesson() {
    const openNum = numbered().find((l) => statusOf(l) !== "fertig");
    if (openNum) return openNum;
    return LESSONS.find((l) => statusOf(l) !== "fertig") || null;
  }

  function hostOf(exId) {
    const found = RV.findExercise(LESSONS, exId);
    return found ? found.lesson.id : "";
  }

  function commit(ex, result) {
    if (!result || result.state === "offen") return;
    if (result.note === "Nicht beantwortet." || result.note === "Handschrift nicht selbst bewertet.") return;
    const peeked = result.note && result.note.indexOf("Lösung angesehen") === 0;
    if (!String(result.your || "").trim() && !peeked && result.state !== "richtig") return;
    const sourceId = ex.sourceId || ex.id;
    const info = classify(ex, result);
    const base = sourceExercise(ex);
    const meta = {
      exerciseId: sourceId,
      lessonId: hostOf(sourceId),
      cat: base.cat || ex.cat || "other",
      tag: base.tag || ex.tag || "vocab",
      errorType: info.errorType,
      grammar: info.grammar,
      wordGroup: info.wordGroup,
    };
    noteDim(ex, result);
    const today = RV.localDate();
    state.pool = RV.applyOutcome(state.pool, meta, result.state, today);
  }

  function renderDimTable(kind, title) {
    const bucket = (state.dims && state.dims[kind]) || {};
    const rows = Object.keys(bucket)
      .map((key) => {
        const row = bucket[key] || { wrong: 0, total: 0 };
        const total = row.total || 0;
        const wrong = row.wrong || 0;
        return {
          key: key,
          wrong: wrong,
          total: total,
          rate: total ? wrong / total : 0,
        };
      })
      .filter((row) => row.total > 0);
    const sort = (state.evalSort && state.evalSort[kind]) || "rate";
    const weakKeys = rows
      .filter((row) => row.wrong > 0)
      .slice()
      .sort((a, b) => b.rate - a.rate || b.wrong - a.wrong)
      .slice(0, 3)
      .map((row) => row.key);
    rows.sort((a, b) => {
      if (sort === "name") return a.key.localeCompare(b.key, "de");
      if (sort === "count") return b.wrong - a.wrong || b.rate - a.rate;
      return b.rate - a.rate || b.wrong - a.wrong;
    });
    if (!rows.length) {
      return `<h3>${esc(title)}</h3><div class="note">Noch keine bewerteten Versuche.</div>`;
    }
    const body = rows
      .map((row) => {
        const pct = Math.round(row.rate * 100);
        const weak = weakKeys.indexOf(row.key) !== -1;
        return `<div class="item${weak ? " weak" : ""}"><div class="grow"><b>${esc(row.key)}</b><div class="muted">${
          row.wrong
        } falsch von ${row.total} · ${pct} %</div></div><div class="bar" aria-hidden="true"><span style="width:${pct}%"></span></div></div>`;
      })
      .join("");
    const btn = (by, label) =>
      `<button type="button" class="btn${sort === by ? " primary" : ""}" data-action="sort-dim" data-dim="${kind}" data-by="${by}">${label}</button>`;
    return `<h3>${esc(title)}</h3><div class="row">${btn("rate", "Quote")}${btn("count", "Anzahl")}${btn(
      "name",
      "Name"
    )}</div><div class="list">${body}</div>`;
  }

  function deDate(iso) {
    if (!iso) return "";
    const p = iso.split("-");
    return Number(p[2]) + "." + Number(p[1]) + ".";
  }

  function applyTheme() {
    const dark =
      state.theme === "dark" ||
      (state.theme !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#141210" : "#f3ecdf");
  }

  function readHash() {
    const h = (location.hash || "").replace(/^#\/?/, "");
    if (!h || h === "fortschritt") {
      state.view = "overview";
      state.focusEx = "";
      return;
    }
    const bits = h.split("/");
    const les = LESSONS.find((l) => l.id === bits[0]);
    if (!les) {
      state.view = "overview";
      return;
    }
    state.view = "lesson";
    state.lessonId = les.id;
    state.focusEx = bits[1] || state.focusEx;
  }

  function go(hash) {
    if (location.hash === hash) {
      readHash();
      state.scroll = "top";
      render();
      return;
    }
    location.hash = hash;
  }

  function dueFromEarlier(lesson) {
    const idx = LESSONS.findIndex((l) => l.id === lesson.id);
    const earlier = {};
    LESSONS.slice(0, Math.max(idx, 0)).forEach((l) => {
      earlier[l.id] = true;
    });
    const today = RV.localDate();
    return Object.keys(state.pool)
      .map((id) => state.pool[id])
      .filter((e) => earlier[e.lessonId] && e.dueOn && e.dueOn <= today);
  }

  function reviewCards(lesson) {
    const today = RV.localDate();
    const limit = lesson.id === "drill" ? 10 : 5;
    const q = state.reviewQueue[lesson.id];
    if (q && q.on === today && Array.isArray(q.items)) {
      return RV.cardsFromQueue(LESSONS, q.items, today);
    }
    const picked = RV.pickReview(LESSONS, state.pool, lesson, today, limit, {
      weak: weakLists(),
      mastered: masteredMap(),
    });
    state.reviewQueue[lesson.id] = {
      on: today,
      items: picked.map((p) => ({ sourceId: p.sourceId, mode: p.mode })),
    };
    save();
    return picked.map((p) => p.card);
  }

  function solutionExtra(ex) {
    if (ex.type === "freetext" || ex.type === "freeform") {
      return [ex.solutionRomaji, ex.solutionDe].filter(Boolean).join(" · ");
    }
    if (ex.type === "mc") return "";
    return [ex.targetRomaji, ex.targetDe].filter(Boolean).join(" · ");
  }

  function feedback(ex, r) {
    if (!r || r.state === "offen") return "";
    const head =
      r.state === "richtig"
        ? "Richtig!"
        : r.state === "fast"
          ? r.pieces
            ? "Fast vollständig."
            : "Fast richtig – ein kleiner Fehler."
          : "Falsch.";
    const differs = ex.type === "freetext" && JP.norm(r.your || "") !== JP.norm(ex.solution || "");
    const showSolution = r.state !== "richtig" || differs || ex.type === "freeform";
    let body = "";
    if (r.pieces) {
      body = r.pieces
        .map((p) => {
          const mark = p.status === "ok" ? "✓" : p.status === "near" ? "~" : "✗";
          return `<div>${mark} ${esc(p.label)}${p.hint ? " – " + esc(p.hint) : ""}</div>`;
        })
        .join("");
    } else {
      body = (r.hints || []).map((h) => `<div>• ${esc(h.text)}</div>`).join("");
    }
    if (r.state === "falsch" && !(r.hints || []).length && !r.pieces && !r.note && ex.type !== "mc") {
      body += "<div>Vergleiche mit der Lösung.</div>";
    }
    const extra = solutionExtra(ex);
    const sol = showSolution
      ? `<div class="answer">${ex.type === "freeform" ? "Modell: " : "Lösung: "}${esc(r.solution || "")}</div>${
          extra ? `<div>${esc(extra)}</div>` : ""
        }`
      : "";
    return `<div class="feedback ${esc(r.state)}"><strong>${head}</strong> ${
      r.note ? esc(r.note) : ""
    }${body}${sol}<div>${esc(ex.explanation || "")}</div></div>`;
  }

  function pill(stateName, prefix) {
    if (!stateName || stateName === "offen") return "";
    const label = stateName === "fast" ? "fast richtig" : stateName;
    return `<span class="pill ${esc(stateName)}">${esc(prefix || "")}${esc(label)}</span>`;
  }

  function exerciseCard(ex, bucket, resMap) {
    const main = ex.type === "handwriting" ? null : resMap[ex.id];
    const hand =
      ex.type === "handwriting" || ex.type === "builder_hand" ? resMap[ex.id + ":hand"] : null;
    const body =
      ex.type === "mc"
        ? renderMc(ex, bucket, main)
        : ex.type === "builder"
          ? renderBuilder(ex, bucket, main)
          : ex.type === "handwriting"
            ? renderHand(ex, bucket, hand)
            : ex.type === "builder_hand"
              ? renderBuilder(ex, bucket, main) + renderHand(ex, bucket, hand)
              : renderFree(ex, bucket, main);
    return `<article class="card" id="ex-${esc(ex.id)}" data-ex="${esc(ex.id)}">
      <div class="pills"><span class="pill accent">${esc(ex.num)}</span>${
        ex.review ? '<span class="pill">Wiederholung</span>' : ""
      }${main ? pill(main.state, "") : ""}${hand ? pill(hand.state, "Handschrift: ") : ""}</div>
      <div class="prompt">${esc(ex.prompt)}</div>
      ${ex.promptExtra ? `<div class="extra">${esc(ex.promptExtra)}</div>` : ""}
      ${body}
    </article>`;
  }

  function renderMc(ex, bucket, result) {
    const selected = bag(bucket).answers[ex.id];
    const done = !!bag(bucket).checked[ex.id];
    const buttons = JP.orderedChoices(ex)
      .map((c) => {
        let cls = "choice";
        if (done) {
          if (c.id === ex.correct) cls += " correct";
          else if (c.id === selected) cls += " wrong";
        } else if (c.id === selected) cls += " selected";
        return `<button type="button" class="${cls}" data-action="mc" data-bucket="${bucket}" data-ex="${esc(
          ex.id
        )}" data-choice="${esc(c.id)}"><span>${esc(c.label)}</span>${
          c.detail ? `<span class="detail">${esc(c.detail)}</span>` : ""
        }</button>`;
      })
      .join("");
    return `<div class="choices">${buttons}</div>${feedback(ex, result)}`;
  }

  function renderBuilder(ex, bucket, result) {
    const built = bag(bucket).answers[ex.id] || "";
    const tiles = JP.orderedTiles(ex)
      .map(
        (t, i) =>
          `<button type="button" class="tile" data-action="tile" data-bucket="${bucket}" data-ex="${esc(
            ex.id
          )}" data-i="${i}">${esc(t)}</button>`
      )
      .join("");
    return `<div class="built">${built ? esc(built) : "… tippe die Kana an …"}</div>
      <div class="tiles">${tiles}<button type="button" class="tile" data-action="backspace" data-bucket="${bucket}" data-ex="${esc(
        ex.id
      )}">⌫</button></div>
      <div class="row">
        <button type="button" class="btn primary" data-action="check" data-bucket="${bucket}" data-ex="${esc(
          ex.id
        )}" ${built ? "" : "disabled"}>Prüfen</button>
        <button type="button" class="btn" data-action="clear" data-bucket="${bucket}" data-ex="${esc(
          ex.id
        )}">Leeren</button>
      </div>
      ${feedback(ex, result)}`;
  }

  function renderHand(ex, bucket, handResult) {
    const b = bag(bucket);
    const shown = !!b.showSol[ex.id];
    const hk = b.handOk[ex.id] || "";
    const locked = ex.type === "builder_hand" && !b.checked[ex.id];
    const model = shown
      ? `<div class="kana">${esc(ex.targetKana || "")}</div><div class="muted">${esc(
          [ex.targetRomaji, ex.targetDe].filter(Boolean).join(" · ")
        )}</div>`
      : `<div class="muted">${
          locked
            ? "Erst die Kana-Aufgabe oben prüfen, dann hier die Lösung zeigen."
            : "Erst schreiben, dann «Lösung zeigen»."
        }</div>`;
    const note =
      handResult && handResult.note
        ? `<div class="feedback falsch">${esc(handResult.note)}</div>`
        : "";
    return `<div class="extra">Mit dem Stift oder dem Finger schreiben. Die Seite erkennt die Schrift nicht: Nach «Lösung zeigen» vergleichst du selbst und tippst ok oder nicht ok.</div>
      <div class="pad-wrap">
        <div class="pad-box">
          <canvas class="pad" data-pad="${esc(ex.id)}" data-bucket="${bucket}"></canvas>
          <div class="pad-tools">
            <button type="button" class="btn" data-action="pad-undo" data-bucket="${bucket}" data-pad="${esc(
              ex.id
            )}">Rückgängig</button>
            <button type="button" class="btn" data-action="pad-clear" data-bucket="${bucket}" data-pad="${esc(
              ex.id
            )}">Löschen</button>
            <span class="muted">Stift oder Finger</span>
          </div>
        </div>
        <div class="model">${model}</div>
      </div>
      <div class="row">
        <button type="button" class="btn" data-action="show-sol" data-bucket="${bucket}" data-ex="${esc(
          ex.id
        )}" ${locked && !shown ? "disabled" : ""}>${shown ? "Lösung verbergen" : "Lösung zeigen"}</button>
      </div>
      ${
        shown || hk
          ? `<div class="row"><span class="muted">Selbstkontrolle:</span>
            <button type="button" class="choice ${hk === "ok" ? "correct" : ""}" data-action="hand" data-mark="ok" data-bucket="${bucket}" data-ex="${esc(
              ex.id
            )}">ok</button>
            <button type="button" class="choice ${hk === "nicht" ? "wrong" : ""}" data-action="hand" data-mark="nicht" data-bucket="${bucket}" data-ex="${esc(
              ex.id
            )}">nicht ok</button></div>`
          : ""
      }
      ${note}`;
  }

  function reviewResultMap(cards) {
    const map = {};
    const ctx = reviewCtx();
    cards.forEach((ex) => {
      if (ex.type !== "handwriting") map[ex.id] = JP.evalMain(ex, ctx);
      if (ex.type === "handwriting" || ex.type === "builder_hand") {
        map[ex.id + ":hand"] = JP.evalHand(ex, ctx);
      }
    });
    return map;
  }

  function renderFree(ex, bucket, result) {
    const val = bag(bucket).answers[ex.id] || "";
    const multi = ex.type === "freeform";
    const done = !!bag(bucket).checked[ex.id];
    return `<textarea data-answer="1" data-bucket="${bucket}" data-ex="${esc(ex.id)}" data-multi="${
      multi ? "1" : "0"
    }" class="${multi ? "tall" : ""}" rows="${multi ? 5 : 2}" placeholder="${esc(
      ex.placeholder || ""
    )}" autocomplete="off" autocapitalize="off" spellcheck="false">${esc(val)}</textarea>
      <div class="row">
        <button type="button" class="btn primary" data-action="check" data-bucket="${bucket}" data-ex="${esc(
          ex.id
        )}" ${!val.trim() || done ? "disabled" : ""}>Prüfen</button>
        ${
          done
            ? ""
            : `<button type="button" class="btn" data-action="peek" data-bucket="${bucket}" data-ex="${esc(
                ex.id
              )}">Weiß ich nicht – Lösung zeigen</button>`
        }
      </div>
      ${feedback(ex, result)}`;
  }

  function matchNote(lesson) {
    const prof = RV.profile(state.pool);
    if (!Object.keys(prof.cats).length) return "";
    const labels = [];
    RV.topKeys(prof.tags, 2).forEach((t) => {
      if ((lesson.reviewTags || []).indexOf(t) !== -1 && TAG_DE[t]) labels.push(TAG_DE[t]);
    });
    RV.topKeys(prof.cats, 3).forEach((c) => {
      if (!lesson.exercises.some((ex) => ex.cat === c)) return;
      const name = (JP.CAT_LABEL && JP.CAT_LABEL[c]) || c;
      if (labels.indexOf(name) === -1) labels.push(name);
    });
    return labels.length ? "Passt zu deinen Schwachstellen: " + labels.slice(0, 3).join(", ") : "";
  }

  function renderOverview() {
    const nxt = nextLesson();
    const openCount = numbered().filter((l) => statusOf(l) !== "fertig").length;
    const poolIds = Object.keys(state.pool);
    const today = RV.localDate();
    const due = poolIds.filter((id) => state.pool[id].dueOn && state.pool[id].dueOn <= today);
    const waiting = poolIds.length - due.length;
    const cards = LESSONS.map((les) => {
      const st = statusOf(les);
      const sc = tally(resultsOf(les));
      const note = matchNote(les);
      const score =
        st === "offen" ? "noch nicht begonnen" : `${JP.fmt(sc.points)} / ${sc.max} · ${sc.pct} %`;
      return `<button type="button" class="lesson-card card" data-action="open" data-lesson="${esc(
        les.id
      )}"><span class="kicker">${esc(les.label)}</span><b>${esc(topic(les))}</b><span class="pill ${st}">${
        st === "fertig" ? "fertig" : st === "angefangen" ? "angefangen" : "offen"
      }</span><span class="muted">${esc(score)}</span>${
        note ? `<span class="muted">${esc(note)}</span>` : ""
      }</button>`;
    }).join("");
    const catRows = RV.topKeys(RV.profile(state.pool).cats, 12).map((cat) => {
      const n = RV.profile(state.pool).cats[cat];
      return { cat: cat, n: n };
    });
    const maxCat = catRows.length ? catRows[0].n : 1;
    const bars = catRows
      .map(
        (row) => `<div class="item"><div class="grow"><b>${esc(
          (JP.CAT_LABEL && JP.CAT_LABEL[row.cat]) || row.cat
        )}</b><div class="muted">${row.n} Fehler</div></div><div class="bar" aria-hidden="true"><span style="width:${Math.round(
          (row.n / maxCat) * 100
        )}%"></span></div></div>`
      )
      .join("");
    const poolList = poolIds
      .map((id) => state.pool[id])
      .sort((a, b) => {
        const ad = a.dueOn && a.dueOn <= today ? 0 : 1;
        const bd = b.dueOn && b.dueOn <= today ? 0 : 1;
        if (ad !== bd) return ad - bd;
        return (b.wrongCount || 0) - (a.wrongCount || 0);
      })
      .map((e) => {
        const found = RV.findExercise(LESSONS, e.exerciseId);
        const label = found ? found.lesson.label + " · " + found.ex.num : e.exerciseId;
        const prompt = found ? found.ex.prompt : "";
        const isDue = e.dueOn && e.dueOn <= today;
        const days = (e.correctDays || []).length;
        return `<div class="item"><div class="grow"><b>${esc(label)}</b><div>${esc(
          prompt.length > 90 ? prompt.slice(0, 90) + "…" : prompt
        )}</div><div class="muted">${esc((JP.CAT_LABEL && JP.CAT_LABEL[e.cat]) || e.cat)} · ${
          e.wrongCount
        }× falsch · ${days}/2 spätere Treffer · ${
          isDue ? "heute fällig" : "fällig ab " + deDate(e.dueOn)
        }</div></div><button type="button" class="btn" data-action="practice" data-lesson="${esc(
          e.lessonId
        )}" data-ex="${esc(e.exerciseId)}">Nochmal üben</button></div>`;
      })
      .join("");
    const mistakes = [];
    LESSONS.forEach((les) => {
      resultsOf(les).forEach((r) => {
        if (r.state !== "falsch" && r.state !== "fast") return;
        if (r.note === "Nicht beantwortet." || r.note === "Handschrift nicht selbst bewertet.") return;
        mistakes.push({ lesson: les, r: r });
      });
    });
    const mistakeList = mistakes
      .map(({ lesson, r }) => {
        const your = (r.your || "—").replace(/\s+/g, " ");
        return `<div class="item"><div class="grow"><b>${esc(lesson.label)} · ${esc(
          r.ex.num
        )}${r.part === "hand" ? " Handschrift" : ""}</b><div>${esc(your)} → ${esc(
          r.solution || ""
        )}</div><div class="muted">${esc(
          (r.hints || []).map((h) => h.text).join(" ") || r.ex.explanation || ""
        )}</div></div><span class="pill ${r.state === "fast" ? "fast" : "falsch"}">${
          r.state === "fast" ? "fast richtig" : "falsch"
        }</span><button type="button" class="btn" data-action="practice" data-lesson="${esc(
          lesson.id
        )}" data-ex="${esc(r.ex.id)}">Nochmal üben</button></div>`;
      })
      .join("");
    return `<h1>Fortschritt</h1>
      <p class="lead">Lektionen sind alle offen. Du gehst weiter, wenn du fertig bist – nicht an einem Datum.</p>
      ${
        openCount < 2
          ? `<div class="banner next"><strong>Bald neue Lektionen</strong>Weniger als zwei Lektionen sind noch offen. Sag Bescheid, damit der Vorrat nicht ausgeht.</div>`
          : ""
      }
      <div class="row">
        ${
          nxt
            ? `<button type="button" class="btn primary" data-action="open" data-lesson="${esc(
                nxt.id
              )}">Nächste Lektion · ${esc(nxt.label)}</button>`
            : `<span class="pill fertig">Alles fertig</span>`
        }
        <button type="button" class="btn" data-action="open" data-lesson="drill">Drill</button>
      </div>
      <h2>Lektionen</h2>
      <div class="grid">${cards}</div>
      <h2>Fehlerpool</h2>
      <p class="muted">${poolIds.length === 1 ? "1 Aufgabe" : poolIds.length + " Aufgaben"} im Pool, ${
        due.length === 1 ? "1 heute fällig" : due.length + " heute fällig"
      }${
        waiting ? ", " + waiting + (waiting === 1 ? " wartet" : " warten") + " auf einen späteren Tag" : ""
      }. Eine Aufgabe fällt heraus, wenn du sie an zwei verschiedenen Tagen richtig hast – nicht am Tag des Fehlers, und nicht zweimal am selben Tag. Ein neuer Fehler setzt den Zähler zurück.</p>
      <div class="row"><button type="button" class="btn" data-action="open" data-lesson="drill">Fällige im Drill üben</button></div>
      ${
        poolList
          ? `<div class="list">${poolList}</div>`
          : `<div class="note">Noch keine Fehler gespeichert. Sobald eine Aufgabe falsch oder nur fast richtig ist, landet sie hier und kommt in späteren Lektionen wieder.</div>`
      }
      <h2>Fehlerauswertung</h2>
      <p class="muted">Gezählt wird jeder bewertete Versuch. Die Quote ist der Anteil falscher und fast richtiger Versuche. Die drei schwächsten Bereiche sind markiert. Eine zurückgesetzte Lektion löscht die Antworten, nicht diese Zählung.</p>
      ${renderDimTable("errorType", "Fehlertyp")}
      ${renderDimTable("grammar", "Grammatikpunkt")}
      ${renderDimTable("wordGroup", "Wortgruppe")}
      <h2>Zuletzt falsch in den Lektionen</h2>
      ${
        mistakeList
          ? `<div class="list">${mistakeList}</div>`
          : `<div class="note">Keine falsch bewertete Aufgabe in den aktuellen Lektionen.</div>`
      }
      ${backupBox()}`;
  }

  function cloudSnap() {
    if (window.JPCloud && typeof JPCloud.snapshot === "function") return JPCloud.snapshot();
    return { available: false, signedIn: false, email: "", message: "", error: "" };
  }

  function updateAccountChrome() {
    const snap = cloudSnap();
    const btn = document.getElementById("account-btn");
    const out = document.getElementById("account-out");
    const status = document.getElementById("sync-status");
    if (btn) {
      if (snap.signedIn) {
        btn.textContent = snap.email || "Konto";
        btn.title = snap.email || "Konto";
        btn.classList.add("signed-in");
      } else {
        btn.textContent = "Anmelden";
        btn.title = "Anmelden";
        btn.classList.remove("signed-in");
      }
    }
    if (out) out.hidden = !snap.signedIn;
    if (status) {
      const text = snap.signedIn ? snap.message || "" : "";
      status.hidden = !text;
      status.textContent = text;
    }
  }

  function accountBox() {
    const snap = cloudSnap();
    if (!snap.available) {
      return `<h2>Konto</h2>
        <p class="muted">Die Anmeldung ist gerade nicht erreichbar. Der Fortschritt bleibt in diesem Browser und in der JSON-Sicherung.</p>`;
    }
    if (snap.signedIn) {
      return `<h2>Konto</h2>
        <p class="muted">Angemeldet als ${esc(snap.email)}. Der Fortschritt wird mit der Cloud abgeglichen und bleibt auf anderen Geräten erhalten.</p>
        <div class="row">
          <span class="pill ${snap.status === "synced" ? "fertig" : snap.status === "saving" ? "angefangen" : "warn"}">${esc(
            snap.message || "Synchronisiert"
          )}</span>
          <button type="button" class="btn" data-action="sync-now">Jetzt synchronisieren</button>
          <button type="button" class="btn" data-action="auth-out">Abmelden</button>
        </div>
        ${state.cloudMsg ? `<div class="note">${esc(state.cloudMsg)}</div>` : ""}`;
    }
    return `<h2>Konto</h2>
      <p class="muted">Ohne Anmeldung bleibt alles in diesem Browser. Mit einem Konto bleibt der Fortschritt auch erhalten, wenn der Browser lokale Daten löscht, und auf anderen Geräten.</p>
      <div class="row">
        <button type="button" class="btn" data-action="auth-open">Anmelden</button>
      </div>`;
  }

  function backupBox() {
    const copies = Store.listBackups(localStorage);
    const rows = copies
      .map(
        (copy) => `<div class="item"><div class="grow"><b>${esc(copy.label)}</b></div>${
          copy.broken
            ? `<button type="button" class="btn" data-action="export-backup" data-backup="${esc(
                copy.id
              )}">Herunterladen</button>`
            : `<button type="button" class="btn" data-action="restore-ask" data-backup="${esc(
                copy.id
              )}">Wiederherstellen</button>`
        }</div>`
      )
      .join("");
    return `${accountBox()}
      <h2>Sicherung</h2>
      <p class="muted">Alles liegt in diesem Browser und bleibt bei einem Update der Seite erhalten. Eine JSON-Datei ist die zusätzliche Kopie für einen anderen Rechner. Stift-Zeichnungen sind dabei.</p>
      <div class="row">
        <button type="button" class="btn" data-action="export">Export</button>
        <button type="button" class="btn" data-action="import-pick">Import</button>
        <input id="import-file" class="hidden" type="file" accept="application/json,.json">
      </div>
      <h2>Automatische Sicherungen</h2>
      <p class="muted">Der Browser behält die letzten Stände selbst. Wiederherstellen lädt einen davon zurück. Der jetzige Stand bleibt als weitere Sicherung erhalten.</p>
      ${rows ? `<div class="list">${rows}</div>` : `<div class="note">Noch keine automatische Sicherung.</div>`}
      ${state.saveMsg ? `<div class="note">${esc(state.saveMsg)}</div>` : ""}
      ${state.saveErr ? `<div class="banner"><strong>Sicherung</strong>${esc(state.saveErr)}</div>` : ""}`;
  }

  function renderLesson() {
    const lesson = lessonById(state.lessonId);
    const results = resultsOf(lesson);
    const resMap = {};
    results.forEach((r) => {
      resMap[r.key] = r;
    });
    const score = tally(results);
    const cards = reviewCards(lesson);
    const revMap = reviewResultMap(cards);
    const today = RV.localDate();
    const waiting = Object.keys(state.pool).filter((id) => state.pool[id].dueOn > today).length;
    let reviewHtml = "";
    if (cards.length) {
      const done = cards.filter((c) => revMap[c.id] && revMap[c.id].state === "richtig").length;
      reviewHtml = `<h2>Wiederholung deiner Fehler</h2>
        <p class="muted">Bis zu ${
          lesson.id === "drill" ? "zehn" : "fünf"
        } Aufgaben: fällige Fehler und Übungen aus den schwächsten Bereichen. ${done} von ${
          cards.length
        } gerade richtig. Sie zählen nicht in den Punktestand dieser Lektion.</p>
        ${cards.map((ex) => exerciseCard(ex, "review", revMap)).join("")}`;
    } else if (dueFromEarlier(lesson).length) {
      reviewHtml = `<div class="note">${dueFromEarlier(lesson).length} Fehler sind fällig, aber in dieser Lektion wäre dabei eine Antwort sichtbar. Sie bleiben im Pool und kommen im Drill oder in einer späteren Lektion.</div>`;
    } else if (Object.keys(state.pool).length && lesson.id !== numbered()[0].id) {
      reviewHtml = `<div class="note">Keine fälligen Fehler aus früheren Lektionen.${
        waiting
          ? " " + waiting + (waiting === 1 ? " Aufgabe wartet" : " Aufgaben warten") + " auf einen späteren Tag."
          : ""
      }</div>`;
    }
    let exercises = lesson.exercises.slice();
    let drillNote = "";
    if (lesson.id === "drill") {
      const weak = weakLists();
      const tagged = exercises.map((ex, i) => {
        let score = 0;
        if (weak.grammar.indexOf(ex.grammar) !== -1) score += 4;
        if (weak.wordGroup.indexOf(ex.wordGroup) !== -1) score += 2;
        if (weak.errorType.indexOf(ex.errorType) !== -1) score += 1;
        return { ex: ex, i: i, score: score };
      });
      if (tagged.some((t) => t.score > 0)) {
        drillNote = "Übungen zu deinen schwachen Grammatikpunkten, Wortgruppen und Fehlertypen stehen oben.";
      }
      exercises = tagged.sort((a, b) => b.score - a.score || a.i - b.i).map((t) => t.ex);
    }
    const nxt = nextLesson();
    const finished = statusOf(lesson) === "fertig";
    const evalBlock = state.evaluated[lesson.id] ? renderEval(lesson, results, score) : "";
    return `<div class="row">
        <button type="button" class="btn ghost" data-action="overview">Fortschritt</button>
        <select class="lesson-pick" data-action="pick" aria-label="Lektion wählen">${LESSONS.map(
          (l) =>
            `<option value="${esc(l.id)}" ${l.id === lesson.id ? "selected" : ""}>${esc(l.label)} · ${esc(
              topic(l)
            )}</option>`
        ).join("")}</select>
      </div>
      <h1>${esc(lesson.title)}</h1>
      <p class="lead">${esc(lesson.intro)}</p>
      ${reviewHtml}
      <h2>Punktestand · ${esc(JP.fmt(score.points))} / ${score.max}</h2>
      <div class="meter" aria-hidden="true"><span style="width:${score.pct}%"></span></div>
      <div class="pills">
        <span class="pill">${score.done} von ${score.max} bewertet</span>
        <span class="pill richtig">${score.nRight} richtig</span>
        <span class="pill fast">${score.nFast} fast richtig</span>
        <span class="pill falsch">${score.nWrong} falsch</span>
      </div>
      <h2>Aufgaben</h2>
      ${drillNote ? `<p class="muted">${esc(drillNote)}</p>` : ""}
      ${exercises.map((ex) => exerciseCard(ex, "main", resMap)).join("")}
      <h2>Lektion auswerten</h2>
      <p class="muted">Prüft alle noch offenen Aufgaben auf einmal. Leere Aufgaben und nicht selbst bewertete Handschrift zählen 0 Punkte. Der Fehlerpool merkt sich nur Aufgaben, die du wirklich beantwortet hast.</p>
      <div class="row">
        <button type="button" class="btn primary" data-action="evaluate">Lektion auswerten</button>
        <button type="button" class="btn warn" data-action="reset-ask">Lektion zurücksetzen</button>
      </div>
      ${evalBlock}
      ${
        finished && nxt && nxt.id !== lesson.id
          ? `<div class="banner next"><strong>Weiter</strong><div class="row"><button type="button" class="btn primary" data-action="open" data-lesson="${esc(
              nxt.id
            )}">Nächste Lektion · ${esc(nxt.label)}</button></div></div>`
          : ""
      }`;
  }

  function renderEval(lesson, results, score) {
    const mistakes = results.filter((r) => r.state === "falsch" || r.state === "fast");
    const groups = {};
    mistakes.forEach((r) => {
      const hints = r.hints && r.hints.length
        ? r.hints
        : [{ cat: r.part === "hand" ? "hand" : r.ex.cat || "other", text: r.note || r.ex.explanation }];
      const seen = {};
      hints.forEach((h) => {
        const g = groups[h.cat] || { cat: h.cat, count: 0, texts: [] };
        if (!seen[h.cat]) {
          g.count += 1;
          seen[h.cat] = true;
        }
        if (g.texts.indexOf(h.text) === -1) g.texts.push(h.text);
        groups[h.cat] = g;
      });
    });
    const weak = Object.values(groups).sort((a, b) => b.count - a.count);
    const rows = mistakes
      .map((r) => {
        const your = (r.your || "—").replace(/\s+/g, " ");
        return `<div class="item"><div class="grow"><b>${esc(r.ex.num)}${
          r.part === "hand" ? " · Handschrift" : ""
        }</b><div>${esc(your)} → ${esc(r.solution || "")}</div><div class="muted">${esc(
          [r.note || ""].concat((r.hints || []).map((h) => h.text)).filter(Boolean).join(" ") ||
            r.ex.explanation
        )}</div></div><span class="pill ${r.state === "fast" ? "fast" : "falsch"}">${
          r.state === "fast" ? "fast richtig" : "falsch"
        }</span></div>`;
      })
      .join("");
    const weakRows = weak
      .map(
        (g) =>
          `<div class="item"><div class="grow"><b>${esc(
            (JP.CAT_LABEL && JP.CAT_LABEL[g.cat]) || g.cat
          )}</b><div class="muted">${esc(g.texts.slice(0, 2).join(" "))}</div></div><span class="pill">${
            g.count
          }×</span></div>`
      )
      .join("");
    return `<section class="panel eval" id="ergebnis">
      <h2>Ergebnis · ${esc(lesson.label)}</h2>
      <p>Du hast ${esc(JP.fmt(score.points))} von ${score.max} Punkten, das sind ${score.pct} %.</p>
      <div class="metrics">
        <div class="metric"><b>${esc(JP.fmt(score.points))} / ${score.max}</b>Punkte</div>
        <div class="metric"><b>${score.pct} %</b>Ergebnis</div>
        <div class="metric"><b>${score.nRight}</b>richtig</div>
        <div class="metric"><b>${score.nFast} / ${score.nWrong}</b>fast / falsch</div>
      </div>
      ${
        mistakes.length
          ? `<h2>Deine Fehler</h2><div class="list">${rows}</div>`
          : `<div class="note">Alles richtig – sehr gut.</div>`
      }
      ${weak.length ? `<h2>Schwachstellen in dieser Lektion</h2><div class="list">${weakRows}</div>` : ""}
      <h2>Ergebnis kopieren</h2>
      <p class="muted">Optional, zum Beispiel für deinen Lehrer.</p>
      <button type="button" class="btn" data-action="copy">Ergebnis kopieren</button>
      ${state.copyMsg ? `<p>${esc(state.copyMsg)}</p>` : ""}
      ${
        state.copyFallback
          ? `<textarea readonly rows="8">${esc(state.copyFallback)}</textarea>`
          : ""
      }
    </section>`;
  }

  function renderModal() {
    if (!state.modal) return "";
    if (state.modal.type === "reset") {
      return `<div class="modal-back"><div class="modal" role="dialog" aria-modal="true">
        <h2>Lektion zurücksetzen?</h2>
        <p>Antworten, Häkchen und die Auswertung dieser Lektion werden gelöscht. Einträge im Fehlerpool bleiben, damit du sie später wiederholst.</p>
        <div class="row">
          <button type="button" class="btn warn" data-action="reset-yes">Löschen</button>
          <button type="button" class="btn" data-action="close">Abbrechen</button>
        </div>
      </div></div>`;
    }
    if (state.modal.type === "import") {
      return `<div class="modal-back"><div class="modal" role="dialog" aria-modal="true">
        <h2>Sicherung laden?</h2>
        <p>Der Stand in diesem Browser wird durch die Datei ersetzt. Der jetzige Stand bleibt als automatische Sicherung erhalten.</p>
        <div class="row">
          <button type="button" class="btn primary" data-action="import-yes">Ersetzen</button>
          <button type="button" class="btn" data-action="close">Abbrechen</button>
        </div>
      </div></div>`;
    }
    if (state.modal.type === "restore") {
      return `<div class="modal-back"><div class="modal" role="dialog" aria-modal="true">
        <h2>Stand wiederherstellen?</h2>
        <p>Antworten, Auswertungen und der Fehlerpool werden auf diese automatische Sicherung gesetzt. Der jetzige Stand bleibt als weitere Sicherung erhalten.</p>
        <div class="row">
          <button type="button" class="btn primary" data-action="restore-yes">Wiederherstellen</button>
          <button type="button" class="btn" data-action="close">Abbrechen</button>
        </div>
      </div></div>`;
    }
    if (state.modal.type === "auth") {
      const mode = state.authMode || "signin";
      const title = mode === "signup" ? "Konto erstellen" : mode === "reset" ? "Passwort vergessen" : "Anmelden";
      const submit =
        mode === "signup" ? "Konto erstellen" : mode === "reset" ? "Link senden" : "Anmelden";
      return `<div class="modal-back"><div class="modal auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title">
        <h2 id="auth-title">${title}</h2>
        <p class="muted">Ohne Konto bleibt die Seite voll nutzbar. Mit Konto bleibt der Fortschritt in der Cloud.</p>
        <div class="auth-tabs" role="tablist">
          <button type="button" class="btn${mode === "signin" ? " primary" : ""}" data-action="auth-mode" data-mode="signin">Anmelden</button>
          <button type="button" class="btn${mode === "signup" ? " primary" : ""}" data-action="auth-mode" data-mode="signup">Konto erstellen</button>
        </div>
        <form class="auth-form" id="auth-form">
          <label>E-Mail
            <input id="auth-email" name="email" type="email" autocomplete="username" value="${esc(
              state.authEmail
            )}" required>
          </label>
          ${
            mode === "reset"
              ? ""
              : `<label>Passwort
            <input id="auth-password" name="password" type="password" autocomplete="${
              mode === "signup" ? "new-password" : "current-password"
            }" value="${esc(state.authPassword)}" required>
          </label>`
          }
          ${state.authError ? `<div class="banner"><strong>Anmeldung</strong>${esc(state.authError)}</div>` : ""}
          ${state.authInfo ? `<div class="note">${esc(state.authInfo)}</div>` : ""}
          <div class="row">
            <button type="submit" class="btn primary"${state.authBusy ? " disabled" : ""}>${
              state.authBusy ? "Bitte warten…" : submit
            }</button>
            <button type="button" class="btn" data-action="close">Abbrechen</button>
          </div>
        </form>
        ${
          mode === "reset"
            ? `<p><button type="button" class="btn ghost" data-action="auth-mode" data-mode="signin">Zurück zur Anmeldung</button></p>`
            : `<p><button type="button" class="btn ghost" data-action="auth-mode" data-mode="reset">Passwort vergessen</button></p>`
        }
      </div></div>`;
    }
    return "";
  }

  function render() {
    const y = state.scroll === "keep" ? window.scrollY : 0;
    const warn = !state.persistOk || state.storageWarn
      ? `<div class="banner"><strong>Speicher</strong>${esc(
          state.storageWarn || "Kein Dauer-Speicher."
        )}</div>`
      : "";
    const main = state.view === "overview" ? renderOverview() : renderLesson();
    app.innerHTML = `<div class="wrap">${warn}${main}</div>${renderModal()}`;
    state.scroll = "keep";
    updateAccountChrome();
    initPads();
    if (state.modal && state.modal.type === "auth") {
      const email = document.getElementById("auth-email");
      if (email && document.activeElement !== email) email.focus();
    }
    if (state.focusEx) {
      const el = document.getElementById("ex-" + state.focusEx);
      state.focusEx = "";
      if (el) el.scrollIntoView({ block: "center" });
      else window.scrollTo(0, 0);
    } else {
      window.scrollTo(0, y);
    }
  }

  const pads = new Map();
  function initPads() {
    pads.clear();
    document.querySelectorAll("canvas.pad").forEach((canvas) => {
      const id = canvas.dataset.pad;
      const bucket = canvas.dataset.bucket || "main";
      const store = bag(bucket).strokes;
      const initial = (store[id] || []).map((s) => s.map((p) => ({ x: p.x, y: p.y })));
      pads.set(canvas, bindPad(canvas, initial, (strokes) => {
        store[id] = strokes;
        save();
      }));
    });
    requestAnimationFrame(() => pads.forEach((p) => p.fit()));
  }

  function bindPad(canvas, strokes, onChange) {
    const strokesRef = strokes.map((s) => s.slice());
    let current = [];
    let drawing = false;
    let activeId = null;
    let penSeen = false;
    const redraw = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const w = canvas.width;
      const h = canvas.height;
      const css = getComputedStyle(document.documentElement);
      const bg = css.getPropertyValue("--bg-elev").trim() || "#fff";
      const line = css.getPropertyValue("--line").trim() || "#ddd";
      const ink = css.getPropertyValue("--ink").trim() || "#111";
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = line;
      ctx.lineWidth = 1;
      for (let x = 0; x <= w; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, h);
        ctx.stroke();
      }
      for (let y = 0; y <= h; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(w, y + 0.5);
        ctx.stroke();
      }
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      const all = strokesRef.concat(current.length ? [current] : []);
      all.forEach((stroke) => {
        if (stroke.length < 2) return;
        ctx.beginPath();
        ctx.moveTo(stroke[0].x, stroke[0].y);
        for (let i = 1; i < stroke.length; i++) ctx.lineTo(stroke[i].x, stroke[i].y);
        ctx.stroke();
      });
    };
    const fit = () => {
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(280, Math.round(rect.width || 560));
      if (canvas.width !== width || canvas.height !== 180) {
        canvas.width = width;
        canvas.height = 180;
      }
      redraw();
    };
    const pos = (e) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      return { x: (e.clientX - rect.left) * scaleX, y: (e.clientY - rect.top) * scaleY };
    };
    const down = (e) => {
      const type = e.pointerType || "";
      if (type === "pen") penSeen = true;
      if (type === "touch" && penSeen) return;
      if (drawing && activeId !== e.pointerId) return;
      e.preventDefault();
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* optional */ }
      activeId = e.pointerId;
      drawing = true;
      current = [pos(e)];
      redraw();
    };
    const move = (e) => {
      if (!drawing || activeId !== e.pointerId) return;
      e.preventDefault();
      current = current.concat([pos(e)]);
      redraw();
    };
    const up = (e) => {
      try {
        if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
      } catch (err) { /* already released */ }
      if (!drawing || activeId !== e.pointerId) return;
      drawing = false;
      activeId = null;
      if (current.length > 1) strokesRef.push(current);
      current = [];
      onChange(strokesRef.map((s) => s.map((p) => ({ x: p.x, y: p.y }))));
      redraw();
    };
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    canvas.addEventListener("lostpointercapture", up);
    return {
      fit: fit,
      undo: () => {
        strokesRef.pop();
        onChange(strokesRef.map((s) => s.map((p) => ({ x: p.x, y: p.y }))));
        redraw();
      },
      clear: () => {
        strokesRef.length = 0;
        onChange([]);
        redraw();
      },
    };
  }
  window.addEventListener("resize", () => pads.forEach((p) => p.fit()));

  function findEx(id) {
    if (String(id).indexOf("rev:") === 0) {
      const lesson = lessonById(state.lessonId);
      const card = reviewCards(lesson).find((c) => c.id === id);
      if (card) return card;
    }
    const found = RV.findExercise(LESSONS, id);
    return found ? found.ex : null;
  }

  function doCheck(id, bucket) {
    const ex = findEx(id);
    if (!ex || ex.type === "handwriting") return;
    const b = bag(bucket);
    if (b.checked[id] && ex.type !== "builder" && ex.type !== "builder_hand") return;
    b.checked[id] = true;
    const ctx = bucket === "review" ? reviewCtx() : ctxFor(lessonById(state.lessonId));
    commit(ex, JP.evalMain(ex, ctx));
    save();
    render();
  }

  function onClick(e) {
    const t = e.target.closest("[data-action]");
    if (!t || !app.contains(t)) {
      if (e.target.classList && e.target.classList.contains("modal-back")) {
        state.modal = null;
        render();
      }
      return;
    }
    const action = t.dataset.action;
    const bucket = t.dataset.bucket || "main";
    if (action === "overview") return go("#/fortschritt");
    if (action === "sort-dim") {
      state.evalSort[t.dataset.dim] = t.dataset.by;
      render();
      return;
    }
    if (action === "open") return go("#/" + t.dataset.lesson);
    if (action === "mc") {
      const ex = findEx(t.dataset.ex);
      const b = bag(bucket);
      if (!ex || b.checked[ex.id]) return;
      b.answers[ex.id] = t.dataset.choice;
      b.checked[ex.id] = true;
      const ctx = bucket === "review" ? reviewCtx() : ctxFor(lessonById(state.lessonId));
      commit(ex, JP.evalMain(ex, ctx));
      save();
      render();
      return;
    }
    if (action === "tile") {
      const ex = findEx(t.dataset.ex);
      if (!ex) return;
      const tiles = JP.orderedTiles(ex);
      const tile = tiles[Number(t.dataset.i)] || "";
      const b = bag(bucket);
      b.answers[ex.id] = (b.answers[ex.id] || "") + tile;
      delete b.checked[ex.id];
      save();
      render();
      return;
    }
    if (action === "backspace") {
      const b = bag(bucket);
      const cur = Array.from(b.answers[t.dataset.ex] || "");
      cur.pop();
      b.answers[t.dataset.ex] = cur.join("");
      delete b.checked[t.dataset.ex];
      save();
      render();
      return;
    }
    if (action === "clear") {
      const b = bag(bucket);
      b.answers[t.dataset.ex] = "";
      delete b.checked[t.dataset.ex];
      save();
      render();
      return;
    }
    if (action === "check") return doCheck(t.dataset.ex, bucket);
    if (action === "peek") {
      const ex = findEx(t.dataset.ex);
      if (!ex) return;
      const b = bag(bucket);
      b.peeked[ex.id] = true;
      b.checked[ex.id] = true;
      const ctx = bucket === "review" ? reviewCtx() : ctxFor(lessonById(state.lessonId));
      commit(ex, JP.evalMain(ex, ctx));
      save();
      render();
      return;
    }
    if (action === "show-sol") {
      const b = bag(bucket);
      b.showSol[t.dataset.ex] = !b.showSol[t.dataset.ex];
      save();
      render();
      return;
    }
    if (action === "hand") {
      const ex = findEx(t.dataset.ex);
      if (!ex) return;
      const b = bag(bucket);
      b.handOk[ex.id] = t.dataset.mark;
      const ctx = bucket === "review" ? reviewCtx() : ctxFor(lessonById(state.lessonId));
      commit(ex, JP.evalHand(ex, ctx));
      save();
      render();
      return;
    }
    if (action === "pad-undo" || action === "pad-clear") {
      const canvas = app.querySelector(
        `canvas.pad[data-pad="${CSS.escape(t.dataset.pad)}"][data-bucket="${bucket}"]`
      );
      const pad = canvas && pads.get(canvas);
      if (!pad) return;
      if (action === "pad-undo") pad.undo();
      else pad.clear();
      return;
    }
    if (action === "evaluate") {
      const lesson = lessonById(state.lessonId);
      const ctx = ctxFor(lesson);
      lesson.exercises.forEach((ex) => {
        if (ex.type === "handwriting") return;
        if (state.checked[ex.id]) return;
        state.checked[ex.id] = true;
        commit(ex, JP.evalMain(ex, ctxFor(lesson)));
      });
      state.evaluated[lesson.id] = true;
      state.copyMsg = "";
      state.copyFallback = "";
      save();
      render();
      const ergebnis = document.getElementById("ergebnis");
      if (ergebnis) ergebnis.scrollIntoView({ block: "start" });
      return;
    }
    if (action === "reset-ask") {
      state.modal = { type: "reset" };
      render();
      return;
    }
    if (action === "reset-yes") {
      const lesson = lessonById(state.lessonId);
      const ids = new Set(lesson.exercises.map((ex) => ex.id));
      ["answers", "checked", "peeked", "showSol", "handOk", "strokes"].forEach((key) => {
        state[key] = JP.stripKeys(state[key], ids);
      });
      state.evaluated[lesson.id] = false;
      state.modal = null;
      save({ replace: true });
      render();
      return;
    }
    if (action === "close") {
      state.modal = null;
      state.pendingImport = null;
      state.pendingBackup = null;
      state.authBusy = false;
      state.authPassword = "";
      state.authError = "";
      state.authInfo = "";
      render();
      return;
    }
    if (action === "auth-open") {
      openAuth();
      return;
    }
    if (action === "auth-mode") {
      readAuthFields();
      state.authMode = t.dataset.mode || "signin";
      state.authError = "";
      state.authInfo = "";
      render();
      return;
    }
    if (action === "auth-out") {
      doSignOut();
      return;
    }
    if (action === "sync-now") {
      doSyncNow();
      return;
    }
    if (action === "practice") {
      const id = t.dataset.ex;
      delete state.checked[id];
      delete state.peeked[id];
      delete state.showSol[id];
      state.focusEx = id;
      save();
      state.scroll = "top";
      go("#/" + t.dataset.lesson + "/" + id);
      return;
    }
    if (action === "export") {
      download("japanisch-fortschritt-" + RV.localDate() + ".json", JSON.stringify(buildRoot(true), null, 2));
      state.saveMsg = "Sicherung heruntergeladen.";
      state.saveErr = "";
      render();
      return;
    }
    if (action === "export-backup") {
      const raw = Store.backupRaw(localStorage, t.dataset.backup);
      if (!raw) {
        state.saveErr = "Diese Sicherung ist nicht mehr da.";
        render();
        return;
      }
      download("japanisch-sicherung-" + RV.localDate() + ".json", raw);
      state.saveMsg = "Sicherung heruntergeladen.";
      state.saveErr = "";
      render();
      return;
    }
    if (action === "restore-ask") {
      state.pendingBackup = t.dataset.backup;
      state.modal = { type: "restore" };
      render();
      return;
    }
    if (action === "restore-yes" && state.pendingBackup) {
      const data = Store.readBackup(localStorage, state.pendingBackup);
      if (!data) {
        state.modal = null;
        state.saveErr = "Diese Sicherung lässt sich nicht lesen.";
        render();
        return;
      }
      applyImport(data);
      state.view = "overview";
      state.saveMsg = "Sicherung wiederhergestellt.";
      render();
      return;
    }
    if (action === "import-pick") {
      const input = document.getElementById("import-file");
      if (input) input.click();
      return;
    }
    if (action === "import-yes" && state.pendingImport) {
      applyImport(state.pendingImport);
      return;
    }
    if (action === "copy") {
      const lesson = lessonById(state.lessonId);
      const results = resultsOf(lesson);
      const score = tally(results);
      const mistakes = results.filter((r) => r.state === "falsch" || r.state === "fast");
      const lines = [
        `Japanisch-Hausaufgaben – ${lesson.title}: ${JP.fmt(score.points)}/${score.max} Punkte (${score.pct} %)`,
      ];
      if (!mistakes.length) lines.push("Keine Fehler.");
      mistakes.forEach((r) => {
        const cats = (JP.catsOf(r) || []).map((c) => (JP.CAT_LABEL && JP.CAT_LABEL[c]) || c).join(", ");
        const your = (r.your || "—").replace(/\s*\n\s*/g, " ");
        const what = r.part === "hand" ? " Handschrift" : "";
        const st = r.state === "fast" ? "fast richtig" : "falsch";
        lines.push(`${r.ex.num}${what} (${st}): «${your}» → «${r.solution}» [${cats}]`);
      });
      const text = lines.join("\n");
      const done = (msg, fallback) => {
        state.copyMsg = msg;
        state.copyFallback = fallback || "";
        render();
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          () => done("Kopiert."),
          () => done("Kopieren wurde blockiert – du kannst den Text unten markieren.", text)
        );
      } else done("Kopieren wurde blockiert – du kannst den Text unten markieren.", text);
    }
  }

  function download(filename, text) {
    const blob = new Blob([text], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function applyImport(data) {
    Store.releasePreserved(localStorage);
    state.storageBlocked = false;
    applyStored(data);
    if (data.lessonId && LESSONS.some((l) => l.id === data.lessonId)) state.lessonId = data.lessonId;
    state.pendingImport = null;
    state.pendingBackup = null;
    state.modal = null;
    state.saveErr = "";
    state.saveMsg = "Sicherung geladen.";
    save({ reason: "replace", replace: true });
    applyTheme();
    render();
  }

  function openAuth() {
    state.modal = { type: "auth" };
    state.authMode = state.authMode || "signin";
    state.authError = "";
    state.authInfo = "";
    render();
  }

  function readAuthFields() {
    const email = document.getElementById("auth-email");
    const password = document.getElementById("auth-password");
    if (email) state.authEmail = email.value;
    if (password) state.authPassword = password.value;
  }

  function doAuthSubmit() {
    if (state.authBusy) return;
    if (!window.JPCloud || !cloudSnap().available) {
      state.authError = "Die Anmeldung ist gerade nicht erreichbar.";
      render();
      return;
    }
    readAuthFields();
    const email = String(state.authEmail || "").trim();
    const password = String(state.authPassword || "");
    if (!email) {
      state.authError = "Bitte eine E-Mail-Adresse eingeben.";
      render();
      return;
    }
    if (state.authMode !== "reset" && !password) {
      state.authError = "Bitte ein Passwort eingeben.";
      render();
      return;
    }
    state.authBusy = true;
    state.authError = "";
    state.authInfo = "";
    render();
    const mode = state.authMode;
    const work =
      mode === "signup"
        ? JPCloud.signUp(email, password)
        : mode === "reset"
          ? JPCloud.resetPassword(email)
          : JPCloud.signIn(email, password);
    work
      .then(() => {
        state.authBusy = false;
        state.authPassword = "";
        if (mode === "reset") {
          state.authInfo = "Wenn ein Konto zu dieser E-Mail existiert, ist eine Nachricht zum Zurücksetzen unterwegs.";
          render();
          return;
        }
        state.modal = null;
        state.cloudMsg = "Fortschritt synchronisiert.";
        updateAccountChrome();
        render();
      })
      .catch((err) => {
        state.authBusy = false;
        state.authError = (JPCloud.snapshot && JPCloud.snapshot().error) || JPCloud.authError(err);
        render();
      });
  }

  function doSignOut() {
    if (!window.JPCloud) return;
    JPCloud.signOut().then(() => {
      state.cloudMsg = "";
      updateAccountChrome();
      render();
    });
  }

  function doSyncNow() {
    if (!window.JPCloud) return;
    state.cloudMsg = "Speichert…";
    render();
    JPCloud.syncNow().then((doc) => {
      const snap = JPCloud.snapshot();
      state.cloudMsg = doc ? "Synchronisiert." : snap.message || "Sync fehlgeschlagen – lokal gespeichert";
      updateAccountChrome();
      render();
    });
  }

  function applyCloudProgress(doc) {
    if (!doc) return;
    const local = buildRoot(true);
    const merged = window.JPMerge ? JPMerge.mergeProgress(local, doc) : doc;
    const keepUi = Store.score(local) > 0;
    const view = state.view;
    const lessonId = state.lessonId;
    const theme = state.theme;
    applyStored(merged);
    if (keepUi) {
      state.view = view;
      state.lessonId = lessonId;
      state.theme = theme;
    }
    save({ reason: "replace" });
    applyTheme();
    if (themeBtn) themeBtn.textContent = document.documentElement.dataset.theme === "dark" ? "Hell" : "Dunkel";
    render();
  }

  app.addEventListener("click", onClick);
  app.addEventListener("submit", (e) => {
    if (e.target && e.target.id === "auth-form") {
      e.preventDefault();
      doAuthSubmit();
    }
  });
  app.addEventListener("change", (e) => {
    const t = e.target;
    if (t.dataset && t.dataset.action === "pick") {
      go("#/" + t.value);
      return;
    }
    if (t.id === "import-file" && t.files && t.files[0]) {
      const file = t.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(String(reader.result || ""));
          if (
            !data ||
            typeof data !== "object" ||
            Array.isArray(data) ||
            !data.lessons ||
            typeof data.lessons !== "object" ||
            Array.isArray(data.lessons)
          ) {
            throw new Error("format");
          }
          state.pendingImport = data;
          state.modal = { type: "import" };
          state.saveErr = "";
          render();
        } catch (err) {
          state.saveErr = "Diese Datei ist keine Sicherung der Hausaufgaben.";
          state.saveMsg = "";
          render();
        }
        t.value = "";
      };
      reader.readAsText(file);
    }
  });
  app.addEventListener("input", (e) => {
    const t = e.target;
    if (t.id === "auth-email") {
      state.authEmail = t.value;
      return;
    }
    if (t.id === "auth-password") {
      state.authPassword = t.value;
      return;
    }
    if (!t.dataset || !t.dataset.answer) return;
    const b = bag(t.dataset.bucket || "main");
    b.answers[t.dataset.ex] = t.value;
    delete b.checked[t.dataset.ex];
    save();
    const card = t.closest(".card");
    const fb = card && card.querySelector(".feedback");
    if (fb) fb.remove();
    const btn = card && card.querySelector('[data-action="check"]');
    if (btn) btn.disabled = !t.value.trim();
  });
  app.addEventListener("keydown", (e) => {
    const t = e.target;
    if (!t.dataset || !t.dataset.answer) return;
    if (t.dataset.multi === "1") return;
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      if (t.value.trim()) doCheck(t.dataset.ex, t.dataset.bucket || "main");
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.modal) {
      state.modal = null;
      state.pendingImport = null;
      state.pendingBackup = null;
      state.authBusy = false;
      state.authPassword = "";
      state.authError = "";
      state.authInfo = "";
      render();
    }
  });

  const themeBtn = document.getElementById("theme");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const dark = document.documentElement.dataset.theme === "dark";
      state.theme = dark ? "light" : "dark";
      applyTheme();
      save();
      themeBtn.textContent = dark ? "Dunkel" : "Hell";
      render();
    });
  }
  const homeBtn = document.getElementById("home");
  if (homeBtn) homeBtn.addEventListener("click", () => go("#/fortschritt"));
  const accountBtn = document.getElementById("account-btn");
  if (accountBtn) {
    accountBtn.addEventListener("click", () => {
      const snap = cloudSnap();
      if (snap.signedIn) {
        go("#/fortschritt");
        return;
      }
      openAuth();
    });
  }
  const accountOut = document.getElementById("account-out");
  if (accountOut) accountOut.addEventListener("click", () => doSignOut());

  window.addEventListener("hashchange", () => {
    readHash();
    state.scroll = "top";
    state.copyMsg = "";
    state.copyFallback = "";
    render();
  });
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if (state.theme === "system") {
      applyTheme();
      render();
    }
  });
  function flushLocalAndCloud() {
    if (!state.bootstrapped && !state.edited) return;
    if (state.storageBlocked && !state.edited) return;
    save({ reason: state.edited ? "edit" : "startup" });
    if (window.JPCloud && typeof JPCloud.flush === "function") JPCloud.flush({ force: true });
  }
  window.addEventListener("pagehide", flushLocalAndCloud);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flushLocalAndCloud();
  });

  load();
  try {
    localStorage.setItem(KEY + ":probe", "1");
    localStorage.removeItem(KEY + ":probe");
    state.persistOk = true;
  } catch (e) {
    state.persistOk = false;
  }
  if (!location.hash) {
    const hash =
      state.view === "lesson" && LESSONS.some((l) => l.id === state.lessonId)
        ? "#/" + state.lessonId
        : "#/fortschritt";
    history.replaceState(null, "", hash);
  }
  readHash();
  applyTheme();
  if (themeBtn) themeBtn.textContent = document.documentElement.dataset.theme === "dark" ? "Hell" : "Dunkel";
  state.scroll = "top";
  render();
  if (window.JPCloud && typeof JPCloud.start === "function") {
    JPCloud.start({
      getLocalProgress: function () {
        try {
          const raw = localStorage.getItem(KEY);
          const parsed = raw ? JSON.parse(raw) : null;
          if (parsed && typeof parsed === "object" && parsed.lessons) return parsed;
        } catch (e) {}
        return buildRoot(true);
      },
      applyProgress: applyCloudProgress,
      onChange: function () {
        updateAccountChrome();
      },
    });
  } else {
    updateAccountChrome();
  }
  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
