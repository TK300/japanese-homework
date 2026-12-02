/* Spaced repetition and review cards. A mistake is due the next day.
   Two correct answers on different days, and not on the day of the last miss,
   retire the item. A new miss clears that count. */
(function (root, factory) {
  const api =
    typeof module !== "undefined" && module.exports
      ? factory(require("./engine"), require("./content-rules"))
      : factory(root.JP, root.JPRules);
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.JPReview = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (JP, Rules) {
  function localDate(d) {
    const x = d || new Date();
    const m = String(x.getMonth() + 1).padStart(2, "0");
    const day = String(x.getDate()).padStart(2, "0");
    return x.getFullYear() + "-" + m + "-" + day;
  }

  function addDays(iso, n) {
    const parts = String(iso).split("-").map(Number);
    const dt = new Date(parts[0], parts[1] - 1, parts[2]);
    dt.setDate(dt.getDate() + n);
    return localDate(dt);
  }

  function applyOutcome(pool, meta, stateName, today) {
    const next = Object.assign({}, pool || {});
    const id = meta.exerciseId;
    const prev = next[id];
    if (stateName === "richtig") {
      if (!prev) return next;
      if (prev.lastWrongOn === today) return next;
      const days = prev.correctDays || [];
      if (days.indexOf(today) !== -1) return next;
      const correctDays = days.concat([today]);
      if (correctDays.length >= 2) {
        delete next[id];
        return next;
      }
      next[id] = Object.assign({}, prev, {
        correctDays: correctDays,
        lastReviewOn: today,
        dueOn: addDays(today, 1),
      });
      return next;
    }
    if (stateName === "falsch" || stateName === "fast") {
      next[id] = {
        lessonId: meta.lessonId,
        exerciseId: id,
        cat: meta.cat || (prev && prev.cat) || "other",
        tag: meta.tag || (prev && prev.tag) || "vocab",
        wrongCount: ((prev && prev.wrongCount) || 0) + 1,
        correctDays: [],
        lastWrongOn: today,
        lastReviewOn: (prev && prev.lastReviewOn) || "",
        dueOn: addDays(today, 1),
        errorType: meta.errorType || (prev && prev.errorType) || "",
        grammar: meta.grammar || (prev && prev.grammar) || "",
        wordGroup: meta.wordGroup || (prev && prev.wordGroup) || "",
      };
    }
    return next;
  }

  function findExercise(lessons, id) {
    for (let i = 0; i < lessons.length; i++) {
      const ex = lessons[i].exercises.find((e) => e.id === id);
      if (ex) return { lesson: lessons[i], ex: ex };
    }
    return null;
  }

  function meaningWord(ex) {
    if (!ex || ex.type !== "mc") return "";
    if (!/Was bedeutet|Was heißt/.test(ex.prompt || "")) return "";
    const c = (ex.choices || []).find((x) => x.id === ex.correct);
    if (!c || Rules.isKanaWord(c.label)) return "";
    const runs = (ex.prompt || "").match(/[\u3040-\u30ffー]{2,}/g) || [];
    return runs.length === 1 ? runs[0] : "";
  }

  function glossOf(ex) {
    const quoted = (ex.prompt || "").match(/«([^»]+)»/);
    if (quoted && !/[\u3040-\u30ff\u4e00-\u9fff]/.test(quoted[1])) return quoted[1];
    if (ex.targetDe) {
      const t = String(ex.targetDe).split(/[,，]/)[0].trim();
      if (t && !/[\u3040-\u30ff\u4e00-\u9fff]/.test(t)) return t;
    }
    if (ex.type === "mc") {
      const c = (ex.choices || []).find((x) => x.id === ex.correct);
      if (c && !/[\u3040-\u30ff\u4e00-\u9fff]/.test(c.label)) return c.label;
    }
    return "";
  }

  function productionKana(ex) {
    if (
      ex.targetKana &&
      Rules.isKanaWord(ex.targetKana) &&
      Array.from(ex.targetKana).length >= 3 &&
      !Rules.endsGrammar(ex.targetKana)
    ) {
      return ex.targetKana;
    }
    if (ex.type === "mc") {
      const c = (ex.choices || []).find((x) => x.id === ex.correct);
      if (
        c &&
        Rules.isKanaWord(c.label) &&
        Array.from(c.label).length >= 3 &&
        !Rules.endsGrammar(c.label)
      ) {
        return c.label;
      }
    }
    return "";
  }

  function desiredMode(ex) {
    if (meaningWord(ex)) return "spell";
    if (productionKana(ex) && glossOf(ex)) return "meaning";
    return "same";
  }

  function mutateKana(word) {
    const chars = Array.from(word);
    const out = [];
    const add = (s) => {
      if (!s || s === word) return;
      if (Array.from(s).length < 2) return;
      if (out.indexOf(s) === -1) out.push(s);
    };
    if (word.indexOf("っ") !== -1) {
      add(word.replace("っ", ""));
      add(word.replace("っ", "つ"));
    } else if (chars.length >= 2) {
      const copy = chars.slice();
      copy.splice(chars.length - 1, 0, "っ");
      add(copy.join(""));
    }
    const small = { ゃ: "や", ゅ: "ゆ", ょ: "よ" };
    const big = { や: "ゃ", ゆ: "ゅ", よ: "ょ" };
    Object.keys(small).forEach((s) => {
      if (word.indexOf(s) !== -1) add(word.replace(s, small[s]));
    });
    Object.keys(big).forEach((b) => {
      if (word.indexOf(b) !== -1) add(word.replace(b, big[b]));
    });
    if (word.indexOf("し") !== -1) add(word.replace("し", "ち"));
    if (word.indexOf("ち") !== -1) add(word.replace("ち", "し"));
    if (chars.length > 2) add(chars.slice(0, -1).join(""));
    if (word.indexOf("う") === -1 && chars.length >= 2) {
      const copy = chars.slice();
      copy.splice(chars.length - 1, 0, "う");
      add(copy.join(""));
    }
    return out;
  }

  function glossPool(lessons) {
    const g = [];
    const add = (s) => {
      if (!s) return;
      const t = String(s).trim();
      if (t.length < 2 || t.length > 32) return;
      if (/[\u3040-\u30ff\u4e00-\u9fff]/.test(t)) return;
      if (g.some((x) => x.toLowerCase() === t.toLowerCase())) return;
      g.push(t);
    };
    lessons.forEach((les) => {
      les.exercises.forEach((ex) => {
        (ex.choices || []).forEach((c) => add(c.label));
        if (ex.targetDe) add(String(ex.targetDe).split(/[,，]/)[0]);
      });
    });
    return g;
  }

  function orderChoices(choices, correctId, key) {
    const right = choices.find((c) => c.id === correctId);
    const others = JP.seededShuffle(
      choices.filter((c) => c.id !== correctId),
      key
    );
    const pos = JP.hashStr(key + ":pos") % choices.length;
    const out = others.slice();
    out.splice(pos, 0, right);
    return out;
  }

  function buildCard(lessons, source, host, mode, today) {
    const id = "rev:" + source.id;
    const key = "review:" + source.id + ":" + today + ":" + mode;
    if (mode === "spell") {
      const word = meaningWord(source);
      const gloss = (source.choices.find((c) => c.id === source.correct) || {}).label;
      if (!word || !gloss) return null;
      const dists = JP.seededShuffle(mutateKana(word), key).slice(0, 3);
      if (dists.length < 2) return null;
      const choices = [{ id: "ok", label: word }].concat(
        dists.map((d, i) => ({
          id: "d" + i,
          label: d,
          errorType: "Kana-Schreibung/Verwechslung",
        }))
      );
      return {
        id: id,
        sourceId: source.id,
        review: true,
        num: source.num,
        type: "mc",
        tag: source.tag || "vocab",
        cat: source.cat || "vocab",
        prompt: "«" + gloss + "» – welche Schreibweise ist richtig?",
        promptExtra:
          "Wiederholung aus " +
          host.label +
          ", Aufgabe " +
          source.num +
          ". Richtung: Bedeutung → Kana.",
        choices: orderChoices(choices, "ok", key),
        correct: "ok",
        explanation: source.explanation,
      };
    }
    if (mode === "meaning") {
      const kana = productionKana(source);
      const gloss = glossOf(source);
      if (!kana || !gloss) return null;
      const dists = JP.seededShuffle(
        glossPool(lessons).filter((g) => g.toLowerCase() !== gloss.toLowerCase()),
        key
      ).slice(0, 3);
      if (dists.length < 2) return null;
      const choices = [{ id: "ok", label: gloss }].concat(
        dists.map((d, i) => ({
          id: "d" + i,
          label: d,
          errorType: "Bedeutung/Vokabel",
        }))
      );
      return {
        id: id,
        sourceId: source.id,
        review: true,
        num: source.num,
        type: "mc",
        tag: source.tag || "vocab",
        cat: source.cat || "vocab",
        prompt: "Was bedeutet " + kana + "?",
        promptExtra:
          "Wiederholung aus " +
          host.label +
          ", Aufgabe " +
          source.num +
          ". Richtung: Kana → Bedeutung.",
        choices: orderChoices(choices, "ok", key),
        correct: "ok",
        explanation: source.explanation,
      };
    }
    const clone = JSON.parse(JSON.stringify(source));
    clone.id = id;
    clone.sourceId = source.id;
    clone.review = true;
    const note =
      "Wiederholung aus " +
      host.label +
      ", Aufgabe " +
      source.num +
      ". Dieselbe Aufgabe, neu gemischt.";
    clone.promptExtra = clone.promptExtra ? note + " " + clone.promptExtra : note;
    if (clone.choices && clone.choices.length > 1 && clone.correct) {
      clone.choices = orderChoices(clone.choices, clone.correct, key);
    }
    if (clone.tiles && clone.tiles.length > 1) {
      let tiles = JP.seededShuffle(clone.tiles.slice(), key + ":tiles");
      const target = clone.targetKana || "";
      for (
        let s = 1;
        s < 8 && target && tiles[0] && tiles[1] && target.startsWith(tiles[0] + tiles[1]);
        s++
      ) {
        tiles = JP.seededShuffle(clone.tiles.slice(), key + ":tiles:" + s);
      }
      clone.tiles = tiles;
    }
    return clone;
  }

  function cardLeaks(card, others) {
    for (let i = 0; i < others.length; i++) {
      if (Rules.leaksBetween(card, others[i])) return true;
    }
    return false;
  }

  function makeBest(lessons, source, host, today, others) {
    const first = desiredMode(source);
    const modes = first === "same" ? ["same"] : [first, "same"];
    for (let i = 0; i < modes.length; i++) {
      const card = buildCard(lessons, source, host, modes[i], today);
      if (!card) continue;
      if (cardLeaks(card, others)) continue;
      return { card: card, mode: modes[i] };
    }
    return null;
  }

  function topKeys(obj, n) {
    return Object.keys(obj || {})
      .sort((a, b) => obj[b] - obj[a])
      .slice(0, n);
  }

  function profile(pool) {
    const cats = {};
    const tags = {};
    Object.keys(pool || {}).forEach((id) => {
      const e = pool[id];
      const w = e.wrongCount || 1;
      cats[e.cat || "other"] = (cats[e.cat || "other"] || 0) + w;
      tags[e.tag || "vocab"] = (tags[e.tag || "vocab"] || 0) + w;
    });
    return { cats: cats, tags: tags };
  }

  function matchesWeak(ex, weak) {
    if (!weak) return 0;
    let score = 0;
    if ((weak.grammar || []).indexOf(ex.grammar) !== -1) score += 4;
    if ((weak.wordGroup || []).indexOf(ex.wordGroup) !== -1) score += 2;
    if ((weak.errorType || []).indexOf(ex.errorType) !== -1) score += 1;
    return score;
  }

  function pickReview(lessons, pool, lesson, today, limit, extra) {
    extra = extra || {};
    const idx = lessons.findIndex((l) => l.id === lesson.id);
    const earlier = {};
    lessons.slice(0, Math.max(idx, 0)).forEach((l) => {
      earlier[l.id] = true;
    });
    const prof = profile(pool);
    const weak = {};
    topKeys(prof.cats, 3).forEach((c) => {
      weak[c] = true;
    });
    const tags = {};
    (lesson.reviewTags || []).forEach((t) => {
      tags[t] = true;
    });
    const rank = { mc: 0, builder: 1, builder_hand: 2, handwriting: 3, freetext: 4, freeform: 5 };
    const candidates = Object.keys(pool || {})
      .map((id) => pool[id])
      .filter((e) => earlier[e.lessonId] && e.dueOn && e.dueOn <= today);
    candidates.sort((a, b) => {
      const as = (tags[a.tag] ? 2 : 0) + (weak[a.cat] ? 2 : 0);
      const bs = (tags[b.tag] ? 2 : 0) + (weak[b.cat] ? 2 : 0);
      if (as !== bs) return bs - as;
      if ((b.wrongCount || 0) !== (a.wrongCount || 0)) return (b.wrongCount || 0) - (a.wrongCount || 0);
      if ((a.dueOn || "") !== (b.dueOn || "")) return String(a.dueOn).localeCompare(String(b.dueOn));
      const fa = findExercise(lessons, a.exerciseId);
      const fb = findExercise(lessons, b.exerciseId);
      return (rank[fa ? fa.ex.type : "freeform"] || 9) - (rank[fb ? fb.ex.type : "freeform"] || 9);
    });
    const blocked = lesson.exercises.slice();
    const chosen = [];
    for (let i = 0; i < candidates.length && chosen.length < limit; i++) {
      const found = findExercise(lessons, candidates[i].exerciseId);
      if (!found) continue;
      if (lesson.exercises.some((ex) => ex.id === found.ex.id)) continue;
      const others = blocked.concat(chosen.map((c) => c.card));
      const made = makeBest(lessons, found.ex, found.lesson, today, others);
      if (!made) continue;
      chosen.push({ sourceId: found.ex.id, mode: made.mode, card: made.card });
    }
    const areas = extra.weak || {};
    const mastered = extra.mastered || {};
    const hasWeak =
      (areas.grammar || []).length + (areas.wordGroup || []).length + (areas.errorType || []).length > 0;
    if (hasWeak) {
      const related = [];
      lessons.forEach((les) => {
        if (!earlier[les.id]) return;
        les.exercises.forEach((ex) => {
          if (mastered[ex.id]) return;
          if (chosen.some((c) => c.sourceId === ex.id)) return;
          const waiting = pool[ex.id];
          if (waiting && waiting.dueOn && waiting.dueOn > today) return;
          const score = matchesWeak(ex, areas);
          if (score > 0) related.push({ ex: ex, les: les, score: score });
        });
      });
      related.sort((a, b) => b.score - a.score || (rank[a.ex.type] || 9) - (rank[b.ex.type] || 9));
      for (let i = 0; i < related.length && chosen.length < limit; i++) {
        const item = related[i];
        const others = blocked.concat(chosen.map((c) => c.card));
        const made = makeBest(lessons, item.ex, item.les, today, others);
        if (!made) continue;
        chosen.push({ sourceId: item.ex.id, mode: made.mode, card: made.card });
      }
    }
    return chosen;
  }

  function cardsFromQueue(lessons, items, today) {
    const cards = [];
    (items || []).forEach((item) => {
      const found = findExercise(lessons, item.sourceId);
      if (!found) return;
      const card = buildCard(lessons, found.ex, found.lesson, item.mode, today);
      if (card) cards.push(card);
    });
    return cards;
  }

  return {
    localDate: localDate,
    addDays: addDays,
    applyOutcome: applyOutcome,
    profile: profile,
    topKeys: topKeys,
    desiredMode: desiredMode,
    pickReview: pickReview,
    cardsFromQueue: cardsFromQueue,
    findExercise: findExercise,
  };
});
