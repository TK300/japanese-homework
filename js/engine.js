/* Grading, seeded shuffle, and category labels ported from the homework canvas. */
(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.JP = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
const CAT_LABEL = {
  yoon: "Kleine ゃ・ゅ・ょ",
  sokuon: "Kleines っ",
  long: "Lange Vokale",
  chishi: "ち / し",
  wo: "Partikel を",
  wa: "Partikel は (wa)",
  iadj: "い-Adjektive",
  desu: "です am Satzende",
  narau: "ならう / べんきょうする",
  script: "Schrift (Hiragana, Katakana, Romaji)",
  particle: "Andere Partikeln",
  vocab: "Wortschatz",
  hand: "Handschrift",
  interview: "Selbstvorstellung",
  masu: "ます-Formen (Zeit / Verneinung)",
  other: "Sonstiges",
};

function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededRng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle(arr, key) {
  const out = arr.slice();
  const r = seededRng(hashStr(key));
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    const tmp = out[i];
    out[i] = out[j];
    out[j] = tmp;
  }
  return out;
}

/**
 * Display order per exercise id. MC: the correct choice's slot is drawn from a
 * seeded, shuffled deck of slots per lesson (so slots are spread evenly and the
 * same slot never comes three times in a row); distractors fill the rest in
 * seeded order. Tiles: seeded shuffle that never starts with the answer's
 * first two kana in order. Stored answers are choice ids / built strings, so
 * the order never affects grading or Speichercodes.
 */
function buildOrders(lessons) {
  const choices = {};
  const tiles = {};
  for (const les of lessons) {
    let deck = [];
    let deckNo = 0;
    const recent = [];
    for (const ex of les.exercises) {
      const key = `${les.id}:${ex.id}`;
      if (ex.type === "mc" && ex.choices && ex.choices.length > 1) {
        const k = ex.choices.length;
        const right = ex.choices.find((c) => c.id === ex.correct);
        if (!right) {
          choices[ex.id] = seededShuffle(ex.choices, key).map((c) => c.id);
          continue;
        }
        if (deck.length === 0) {
          deck = seededShuffle([0, 1, 2, 3], `${les.id}:deck:${deckNo++}`);
        }
        let pos = (deck.shift() ?? 0) % k;
        const n = recent.length;
        if (n >= 2 && recent[n - 1] === pos && recent[n - 2] === pos) {
          pos = (pos + 1) % k;
        }
        recent.push(pos);
        const others = seededShuffle(
          ex.choices.filter((c) => c.id !== right.id),
          key
        );
        others.splice(pos, 0, right);
        choices[ex.id] = others.map((c) => c.id);
      }
      if (ex.tiles && ex.tiles.length > 1) {
        const target = ex.targetKana ?? "";
        let t = seededShuffle(ex.tiles, `${key}:tiles`);
        for (let s = 1; s < 8 && target && target.startsWith(t[0] + t[1]); s++) {
          t = seededShuffle(ex.tiles, `${key}:tiles:${s}`);
        }
        tiles[ex.id] = t;
      }
    }
  }
  return { choices, tiles };
}

let ORDERS = { choices: {}, tiles: {} };

function setLessons(lessons) {
  ORDERS = buildOrders(lessons || []);
  return ORDERS;
}

function orderedChoices(ex) {
  const list = ex.choices ?? [];
  const ids = ORDERS.choices[ex.id];
  if (!ids || ids.length !== list.length) return list;
  const byId = new Map(list.map((c) => [c.id, c]));
  const out = [];
  for (const id of ids) {
    const c = byId.get(id);
    if (c) out.push(c);
  }
  return out.length === list.length ? out : list;
}

function orderedTiles(ex) {
  const list = ex.tiles ?? [];
  const t = ORDERS.tiles[ex.id];
  return t && t.length === list.length ? t : list;
}

/* ---------- Grading engine (shared by all lessons) ---------- */

function norm(s) {
  return s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\s\u3000。、｡､.,!?;:・「」『』()"'…]/g, "");
}

function chars(s) {
  return Array.from(s);
}

function lev(a, b) {
  const m = a.length;
  const n = b.length;
  if (!m) return n;
  if (!n) return m;
  let prev = [];
  for (let j = 0; j <= n; j++) prev.push(j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur.push(
        Math.min(
          prev[j] + 1,
          cur[j - 1] + 1,
          prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
        )
      );
    }
    prev = cur;
  }
  return prev[n];
}

function toHira(s) {
  return chars(s)
    .map((c) => {
      const code = c.charCodeAt(0);
      return code >= 0x30a1 && code <= 0x30f6
        ? String.fromCharCode(code - 0x60)
        : c;
    })
    .join("");
}

const hasKatakana = (s) => /[\u30a1-\u30fa]/.test(s);
const hasKana = (s) => /[\u3041-\u30fa]/.test(s);
const hasLatin = (s) => /[a-z]/i.test(s);
const countOf = (arr, ch) =>
  arr.filter((c) => c === ch).length;

const V_A = "あかさたなはまやらわがざだばぱゃ";
const V_I = "いきしちにひみりぎじぢびぴ";
const V_U = "うくすつぬふむゆるぐずづぶぷゅ";
const V_E = "えけせてねへめれげぜでべぺ";
const V_O = "おこそとのほもよろをごぞどぼぽょ";

function vowelOf(c) {
  if (V_A.includes(c)) return "a";
  if (V_I.includes(c)) return "i";
  if (V_U.includes(c)) return "u";
  if (V_E.includes(c)) return "e";
  if (V_O.includes(c)) return "o";
  return "";
}

function isLongPair(prev, c) {
  const v = vowelOf(prev);
  if (v === "o") return c === "う" || c === "お";
  if (v === "e") return c === "い" || c === "え";
  if (v === "i") return c === "い";
  if (v === "u") return c === "う";
  if (v === "a") return c === "あ";
  return false;
}

const I_ROW = {
  き: "ki",
  し: "shi",
  ち: "chi",
  に: "ni",
  ひ: "hi",
  み: "mi",
  り: "ri",
  ぎ: "gi",
  じ: "ji",
  び: "bi",
  ぴ: "pi",
};
const BIG = { ゃ: "や", ゅ: "ゆ", ょ: "よ" };

function smallVowel(small) {
  return small === "ゃ" ? "a" : small === "ゅ" ? "u" : "o";
}
function yoonRead(base, small) {
  const r = I_ROW[base];
  if (!r) return "";
  const v = smallVowel(small);
  return r === "shi" || r === "chi" || r === "ji"
    ? r.slice(0, -1) + v
    : r.slice(0, -1) + "y" + v;
}
function bigRead(base, small) {
  const r = I_ROW[base];
  if (!r) return "";
  return `${r}-y${smallVowel(small)}`;
}

/**
 * Finds typical learner errors by comparing the answer with the target.
 * Each rule builds the "wrong" version of the target; if the answer is
 * closer to it than to the target, that error is reported (German hint).
 */
function diagnose(answer, target) {
  const a = norm(answer);
  const t = norm(target);
  const hints = [];
  const add = (h) => {
    if (!hints.some((x) => x.text === h.text)) hints.push(h);
  };
  if (!a || a === t) return hints;
  if (hasLatin(a) && !hasLatin(t)) {
    add({
      cat: "script",
      text: "Bitte in Kana schreiben (japanische Tastatur), nicht in Romaji.",
    });
  }
  if (toHira(a) === toHira(t)) {
    add({
      cat: "script",
      text: hasKatakana(t)
        ? "Richtig gelesen, aber Namen und Fremdwörter schreibt man in Katakana."
        : "Richtig gelesen, aber hier gehört Hiragana hin, nicht Katakana.",
    });
    return hints;
  }
  if (t.includes("ならい") && a.includes("べんきょう")) {
    add({
      cat: "narau",
      text: "Bei jemandem lernen heißt ならう (ならいます). べんきょうする bedeutet selbst lernen und passt nicht zu 〜に.",
    });
  }
  if (t.includes("べんきょう") && a.includes("ならい")) {
    add({
      cat: "narau",
      text: "Selbst lernen heißt べんきょうする (べんきょうします). ならう bedeutet bei jemandem lernen.",
    });
  }
  if (a.includes("いな") && !t.includes("いな")) {
    add({
      cat: "iadj",
      text: "い-Adjektive stehen ohne な vor dem Nomen: ふるい くるま, nicht ふるいな くるま.",
    });
  }
  const A = chars(a);
  const T = chars(t);
  const d0 = lev(A, T);
  if (d0 > Math.max(2, Math.ceil(T.length * 0.5))) return hints;

  const tryErr = (err, plausible, h) => {
    if (plausible && lev(A, err) < d0) add(h);
  };
  const sub = (i, ch) =>
    T.slice(0, i).concat([ch], T.slice(i + 1));
  const del = (i) => T.slice(0, i).concat(T.slice(i + 1));
  const snip = (from, to) =>
    (from > 0 ? "…" : "") + T.slice(Math.max(0, from), to).join("");

  for (let i = 0; i < T.length; i++) {
    const c = T[i];
    const p = i > 0 ? T[i - 1] : "";
    if (BIG[c] && p) {
      const big = BIG[c];
      const r1 = yoonRead(p, c);
      const r2 = bigRead(p, c);
      tryErr(sub(i, big), countOf(A, big) > countOf(T, big), {
        cat: "yoon",
        text: `Kleines ${c}: ${p}${c}${r1 ? ` (${r1})` : ""} ist eine Silbe. Mit großem ${big} liest man ${p}${big}${r2 ? ` (${r2})` : ""}.`,
      });
    }
    if (c === "っ") {
      const s = snip(i - 1, i + 2);
      tryErr(del(i), countOf(A, "っ") < countOf(T, "っ"), {
        cat: "sokuon",
        text: `Kleines っ fehlt: ${s}. Das っ ist eine kurze Pause vor dem nächsten Laut.`,
      });
      tryErr(sub(i, "つ"), countOf(A, "つ") > countOf(T, "つ"), {
        cat: "sokuon",
        text: `Das っ muss klein sein: ${s}. Ein großes つ liest man «tsu».`,
      });
    }
    if (p) {
      const adjEnd =
        c === "い" &&
        (i === T.length - 1 || T.slice(i + 1, i + 3).join("") === "です");
      if (isLongPair(p, c)) {
        tryErr(del(i), countOf(A, c) < countOf(T, c), {
          cat: "long",
          text: `Langer Vokal fehlt: ${snip(i - 2, i + 1)}, nicht ${snip(i - 2, i)}. Das ${c} hält den Vokal lang.`,
        });
      } else if (adjEnd) {
        tryErr(del(i), countOf(A, c) < countOf(T, c), {
          cat: "iadj",
          text: `い-Adjektive enden immer auf い: ${snip(i - 2, i + 1)}, nicht ${snip(i - 2, i)}.`,
        });
      }
    }
    if (c === "ち") {
      tryErr(sub(i, "し"), countOf(A, "し") > countOf(T, "し"), {
        cat: "chishi",
        text: `ち/し verwechselt: richtig ist ${snip(i - 1, i + 2)} mit ち (chi, «tschi»), nicht し (shi, «schi»).`,
      });
    }
    if (c === "し") {
      tryErr(sub(i, "ち"), countOf(A, "ち") > countOf(T, "ち"), {
        cat: "chishi",
        text: `ち/し verwechselt: richtig ist ${snip(i - 1, i + 2)} mit し (shi, «schi»), nicht ち (chi, «tschi»).`,
      });
    }
    if (c === "を") {
      const before = snip(i - 3, i);
      tryErr(del(i), countOf(A, "を") < countOf(T, "を"), {
        cat: "wo",
        text: `Partikel を fehlt: ${before}を … – を markiert das Objekt (gesprochen «o»).`,
      });
      tryErr(sub(i, "お"), countOf(A, "お") > countOf(T, "お"), {
        cat: "wo",
        text: "Die Objekt-Partikel spricht man «o», schreibt sie aber を, nicht お.",
      });
      tryErr(sub(i, "は"), countOf(A, "は") > countOf(T, "は"), {
        cat: "wo",
        text: `Hier steht ein Objekt: ${before}を, nicht は.`,
      });
    }
    if (c === "は" && i > 0) {
      tryErr(sub(i, "わ"), countOf(A, "わ") > countOf(T, "わ"), {
        cat: "wa",
        text: `Die Partikel «wa» schreibt man は: ${snip(i - 3, i + 1)}, nicht わ.`,
      });
    }
  }
  if (
    t.endsWith("です") &&
    !a.endsWith("です") &&
    lev(A, T.slice(0, -2)) < d0
  ) {
    add({ cat: "desu", text: "です am Satzende fehlt (höfliche Form)." });
  }
  return hints;
}

/** richtig = exact match (after normalising); fast = one small error; else falsch. */
function grade(answer, accepted) {
  const list = accepted.filter((x) => x.length > 0);
  const a = norm(answer);
  if (!a) {
    return { state: "falsch", points: 0, hints: [], target: list[0] ?? "", empty: true };
  }
  let best = list[0] ?? "";
  let bd = Number.POSITIVE_INFINITY;
  for (const acc of list) {
    const d = lev(chars(a), chars(norm(acc)));
    if (d < bd) {
      bd = d;
      best = acc;
    }
  }
  if (bd === 0) {
    return { state: "richtig", points: 1, hints: [], target: best, empty: false };
  }
  const hints = diagnose(answer, best);
  const scriptOnly = toHira(a) === toHira(norm(best));
  if (scriptOnly || bd === 1 || (hints.length === 1 && bd <= 2)) {
    return { state: "fast", points: 0.5, hints, target: best, empty: false };
  }
  return { state: "falsch", points: 0, hints, target: best, empty: false };
}

function evalPieces(
  answer,
  req
) {
  const a = norm(answer);
  const pieces = [];
  const hints = [];
  let pts = 0;
  for (const p of req) {
    if (p.any.some((x) => a.includes(norm(x)))) {
      pieces.push({ label: p.label, status: "ok" });
      pts += 1;
      continue;
    }
    const nr = (p.near ?? []).find((n) => n.match.some((m) => a.includes(norm(m))));
    if (nr) {
      pieces.push({ label: p.label, status: "near", hint: nr.hint });
      hints.push({ cat: nr.cat, text: nr.hint });
      pts += 0.5;
      continue;
    }
    pieces.push({ label: p.label, status: "miss", hint: p.hint });
    hints.push({ cat: p.cat, text: p.hint });
  }
  return { pieces, hints, frac: req.length ? pts / req.length : 0 };
}

function solutionOf(ex) {
  if (ex.type === "mc") {
    const right = ex.choices?.find((c) => c.id === ex.correct);
    if (!right) return "";
    return right.detail ? `${right.label} (${right.detail})` : right.label;
  }
  if (ex.type === "freetext" || ex.type === "freeform") return ex.solution ?? "";
  return ex.targetKana ?? "";
}

function evalMain(ex, ctx) {
  const ans = ctx.answers[ex.id] ?? "";
  const base = { key: ex.id, ex, part: "main", solution: solutionOf(ex) };
  if (!ctx.checked[ex.id]) {
    return { ...base, state: "offen", points: 0, your: ans, hints: [] };
  }
  if (ex.type === "mc") {
    const choice = ex.choices?.find((c) => c.id === ans);
    const right = ex.choices?.find((c) => c.id === ex.correct);
    if (!choice) {
      return { ...base, state: "falsch", points: 0, your: "", hints: [], note: "Nicht beantwortet." };
    }
    if (choice.id === ex.correct) {
      return { ...base, state: "richtig", points: 1, your: choice.label, hints: [] };
    }
    const hints =
      right && hasKana(choice.label) && hasKana(right.label) && !hasLatin(choice.label)
        ? diagnose(choice.label, right.label)
        : [];
    return { ...base, state: "falsch", points: 0, your: choice.label, hints };
  }
  const peekNote = "Lösung angesehen, bevor du geprüft hast – zählt 0 Punkte.";
  if (ex.type === "freeform") {
    if (!norm(ans)) {
      return { ...base, state: "falsch", points: 0, your: "", hints: [], note: "Nicht beantwortet." };
    }
    const r = evalPieces(ans, ex.required ?? []);
    const state = r.frac >= 0.999 ? "richtig" : r.frac >= 0.7 ? "fast" : "falsch";
    if (ctx.peeked[ex.id]) {
      return { ...base, state: "falsch", points: 0, your: ans, hints: r.hints, pieces: r.pieces, note: peekNote };
    }
    return { ...base, state, points: Math.round(r.frac * 100) / 100, your: ans, hints: r.hints, pieces: r.pieces };
  }
  if (ex.type === "freetext" && ctx.peeked[ex.id]) {
    return { ...base, state: "falsch", points: 0, your: ans, hints: [], note: peekNote };
  }
  const acc =
    ex.type === "freetext"
      ? ex.accepted ?? [ex.solution ?? ""]
      : [ex.targetKana ?? ""].concat(ex.accepted ?? []);
  const g = grade(ans, acc);
  return {
    ...base,
    state: g.state,
    points: g.points,
    your: ans,
    hints: g.hints,
    note: g.empty ? "Nicht beantwortet." : undefined,
  };
}

function evalHand(ex, ctx) {
  const mark = ctx.handOk[ex.id] ?? "";
  const base = {
    key: `${ex.id}:hand`,
    ex,
    part: "hand",
    solution: ex.targetKana ?? "",
  };
  if (mark === "ok") {
    return { ...base, state: "richtig", points: 1, your: "selbst geprüft: ok", hints: [] };
  }
  if (mark === "nicht") {
    return {
      ...base,
      state: "falsch",
      points: 0,
      your: "selbst geprüft: nicht ok",
      hints: [{ cat: "hand", text: `${ex.targetKana ?? ""} noch ein paar Mal von Hand schreiben.` }],
    };
  }
  if (ctx.evaluated) {
    return {
      ...base,
      state: "falsch",
      points: 0,
      your: "",
      hints: [],
      note: "Handschrift nicht selbst bewertet.",
    };
  }
  return { ...base, state: "offen", points: 0, your: "", hints: [] };
}

function evalLesson(lesson, ctx) {
  const out = [];
  for (const ex of lesson.exercises) {
    if (ex.type !== "handwriting") out.push(evalMain(ex, ctx));
    if (ex.type === "handwriting" || ex.type === "builder_hand") out.push(evalHand(ex, ctx));
  }
  return out;
}

function catsOf(r) {
  const cats = [];
  for (const h of r.hints) if (!cats.includes(h.cat)) cats.push(h.cat);
  if (!cats.length) cats.push(r.part === "hand" ? "hand" : r.ex.cat ?? "other");
  return cats;
}

function fmt(n) {
  const r = Math.round(n * 10) / 10;
  return Number.isInteger(r) ? String(r) : r.toFixed(1).replace(".", ",");
}

function stripKeys(rec, ids) {
  const next = {};
  for (const k of Object.keys(rec)) {
    const baseId = k.split(":")[0];
    if (!ids.has(baseId)) next[k] = rec[k];
  }
  return next;
}

  return {
    CAT_LABEL,
    hashStr,
    seededRng,
    seededShuffle,
    buildOrders,
    setLessons,
    orderedChoices,
    orderedTiles,
    norm,
    hasKana,
    hasLatin,
    toHira,
    diagnose,
    grade,
    evalPieces,
    solutionOf,
    evalMain,
    evalHand,
    evalLesson,
    catsOf,
    fmt,
    stripKeys,
  };
});
