/* Shared content rules for the audit and for review-card leak checks.
   A "lexical target" is a content word the learner must recognise or produce.
   Grammar endings (ます, です, …) are excluded: lessons repeat them on purpose.
*/
(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.JPRules = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const KANA_CHAR = /[\u3040-\u30ffー]/;
  const TAGS = ["vocab", "grammar", "kana", "kanji", "interview"];
  const ERROR_TYPES = [
    "Partikel",
    "Kana-Schreibung/Verwechslung",
    "Kanji-Lesung",
    "Verbform/Konjugation",
    "Satzstellung",
    "Bedeutung/Vokabel",
    "Hör-/Leseverständnis",
  ];
  const GRAMMARS = [
    "Kleines っ",
    "Lange Vokale",
    "Kleines ゃゅょ",
    "ち/し",
    "は vs が",
    "を",
    "に/で",
    "へ/に",
    "と (mit)",
    "ます-Form",
    "です",
    "〜たい",
    "から (weil)",
    "でも",
    "もう/まだ",
    "あります/います",
    "すき/きらい",
    "Adjektiv-Flexion",
    "こ/そ/あ/ど",
    "から/まで",
    "ならう / べんきょうする",
    "Wortschatz",
    "Interview",
    "Kanji",
  ];
  const WORD_GROUPS = [
    "Zahlen",
    "Zeit/Tage",
    "Familie",
    "Essen",
    "Orte",
    "Verben",
    "Adjektive",
    "Interview-Phrasen",
    "Schule/Lernen",
    "Beruf/Arbeit",
    "Verkehr",
    "Wohnen",
    "Kanji",
    "Alltag",
  ];

  function isKanaWord(s) {
    return typeof s === "string" && /^[\u3040-\u30ffー]+$/.test(s);
  }

  function endsGrammar(s) {
    return /(ませんでした|ましょう|ません|ました|ます|たいです|です|でしょう|でした|ですから|からです)$/.test(
      s || ""
    );
  }

  function lexicalTargets(ex) {
    const out = [];
    const push = (t) => {
      if (!isKanaWord(t)) return;
      const n = Array.from(t).length;
      if (n < 3 || n > 12) return;
      if (endsGrammar(t)) return;
      if (!out.includes(t)) out.push(t);
    };
    if (ex && ex.type === "mc" && ex.choices) {
      const c = ex.choices.find((x) => x.id === ex.correct);
      if (c) push(c.label);
      if (c && !isKanaWord(c.label) && /Was bedeutet|Was heißt/.test(ex.prompt || "")) {
        const runs = (ex.prompt || "").match(/[\u3040-\u30ffー]{3,12}/g) || [];
        if (runs.length === 1) push(runs[0]);
      }
    }
    if (ex) push(ex.targetKana);
    for (const a of (ex && ex.accepted) || []) push(String(a).trim());
    if (ex && ex.solution) push(String(ex.solution).trim());
    return out;
  }

  function visibleText(ex) {
    if (!ex) return "";
    const parts = [ex.prompt, ex.promptExtra, ex.placeholder];
    for (const c of ex.choices || []) parts.push(c.label, c.detail);
    return parts.filter(Boolean).join("\n");
  }

  function containsWord(text, word) {
    if (!text || !word) return false;
    let i = 0;
    while ((i = text.indexOf(word, i)) !== -1) {
      const before = i > 0 ? text[i - 1] : "";
      const after = text[i + word.length] || "";
      if (!(KANA_CHAR.test(before) || KANA_CHAR.test(after))) return true;
      i += word.length;
    }
    return false;
  }

  function isMeaningMc(ex) {
    return !!(ex && ex.type === "mc" && /Was bedeutet|Was heißt/.test(ex.prompt || ""));
  }

  /* True when A's answer is visible in B or the other way around. */
  function leaksBetween(a, b) {
    if (!a || !b) return false;
    const ta = lexicalTargets(a);
    const tb = lexicalTargets(b);
    const va = visibleText(a);
    const vb = visibleText(b);
    for (const t of ta) if (containsWord(vb, t)) return true;
    for (const t of tb) if (containsWord(va, t)) return true;
    return false;
  }

  function compact(s) {
    return String(s || "").replace(/[\s\u3000]/g, "");
  }

  return {
    TAGS,
    ERROR_TYPES,
    GRAMMARS,
    WORD_GROUPS,
    KANA_CHAR,
    isKanaWord,
    endsGrammar,
    lexicalTargets,
    visibleText,
    containsWord,
    isMeaningMc,
    leaksBetween,
    compact,
  };
});
