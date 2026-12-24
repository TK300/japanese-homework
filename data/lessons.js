/* Japanisch-Hausaufgaben – Lektionen.
   Schema, Inhaltsregeln und «eine Lektion anhängen»: siehe README.md.
   Neue Lektion als Objekt in dieses Array einfügen (vor drill/interview oder ans Ende der nummerierten Lektionen).
   js/ dabei nicht anfassen. Fortschritt hängt an lesson.id und exercise.id – diese ids nie ändern.
*/
(function (root, factory) {
  const lessons = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = lessons;
  if (root) root.JP_LESSONS = lessons;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  return [
  {
    "id": "l5",
    "label": "Lektion 5",
    "title": "Lektion 5 (Mi 04.11.) – kleines っ und lange Vokale",
    "reviewTags": [
      "kana"
    ],
    "intro": "Kleines っ (kurze Pause) und lange Vokale (doppelt so lang). Alles wird hier direkt geprüft.",
    "exercises": [
      {
        "id": "l5-a1",
        "num": "A1",
        "type": "mc",
        "prompt": "Was bedeutet がっこう (gakkou)?",
        "choices": [
          {
            "id": "schule",
            "label": "Schule"
          },
          {
            "id": "lehre",
            "label": "Lehre (Ausbildung)",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "fahrkarte",
            "label": "Fahrkarte",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "lehrer",
            "label": "Lehrer",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "schule",
        "cat": "vocab",
        "explanation": "がっこう (gakkou) = Schule. Die Lehre (Ausbildung) ist ein anderes Wort.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l5-a2",
        "num": "A2",
        "type": "mc",
        "prompt": "Was bedeutet きっぷ (kippu)?",
        "choices": [
          {
            "id": "fahrkarte",
            "label": "Fahrkarte"
          },
          {
            "id": "briefmarke",
            "label": "Briefmarke",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "zeitschrift",
            "label": "Zeitschrift",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "ausgang",
            "label": "Ausgang",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "fahrkarte",
        "cat": "vocab",
        "explanation": "きっぷ (kippu) = Fahrkarte. Das kleine っ macht eine kurze Pause vor ぷ.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Alltag"
      },
      {
        "id": "l5-a3",
        "num": "A3",
        "type": "mc",
        "prompt": "Was bedeutet せんせい (sensei)?",
        "choices": [
          {
            "id": "lehrer",
            "label": "Lehrer / Lehrerin"
          },
          {
            "id": "schule",
            "label": "Schule",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "unterricht",
            "label": "Unterricht",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "fabrik",
            "label": "Fabrik",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "lehrer",
        "cat": "vocab",
        "explanation": "せんせい (sensei) = Lehrer, Lehrerin.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l5-a4",
        "num": "A4",
        "type": "mc",
        "prompt": "Was bedeutet きょう (kyou)?",
        "choices": [
          {
            "id": "heute",
            "label": "heute"
          },
          {
            "id": "tokio",
            "label": "Tokio",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "letztesjahr",
            "label": "letztes Jahr",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "gross",
            "label": "groß",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "heute",
        "cat": "vocab",
        "explanation": "きょう (kyou) = heute. Tokio ist とうきょう (toukyou).",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Orte"
      },
      {
        "id": "l5-b1-v2",
        "num": "B1",
        "type": "mc",
        "prompt": "«Briefmarke» – welche Schreibweise ist richtig?",
        "choices": [
          {
            "id": "kitte",
            "label": "きって"
          },
          {
            "id": "kite",
            "label": "きて",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "kitsute",
            "label": "きつて",
            "errorType": "Kana-Schreibung/Verwechslung"
          }
        ],
        "correct": "kitte",
        "cat": "sokuon",
        "explanation": "きって (kitte) = Briefmarke: kleines っ vor て. Mit großem つ (きつて) wäre es falsch.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines っ",
        "wordGroup": "Alltag"
      },
      {
        "id": "l5-b2-v2",
        "num": "B2",
        "type": "mc",
        "prompt": "«geradeaus» – welche Schreibweise ist richtig?",
        "choices": [
          {
            "id": "massugu",
            "label": "まっすぐ"
          },
          {
            "id": "masugu",
            "label": "ますぐ",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "matsusugu",
            "label": "まつすぐ",
            "errorType": "Kana-Schreibung/Verwechslung"
          }
        ],
        "correct": "massugu",
        "cat": "sokuon",
        "explanation": "まっすぐ (massugu): kleines っ vor す – kurze Pause.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines っ",
        "wordGroup": "Alltag"
      },
      {
        "id": "l5-c1",
        "num": "C1",
        "type": "mc",
        "prompt": "Welcher Vokal ist in とうきょう (Tokio) lang?",
        "choices": [
          {
            "id": "a",
            "label": "langes a",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "i",
            "label": "langes i",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "u",
            "label": "langes u",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "e",
            "label": "langes e",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "o",
            "label": "langes o"
          }
        ],
        "correct": "o",
        "cat": "long",
        "explanation": "とうきょう (toukyou): zweimal langes o, beide Male als う geschrieben (とう + きょう).",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Lange Vokale",
        "wordGroup": "Orte"
      },
      {
        "id": "l5-c2",
        "num": "C2",
        "type": "mc",
        "prompt": "Welcher Vokal ist in おおさか (Osaka) lang?",
        "choices": [
          {
            "id": "a",
            "label": "langes a",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "i",
            "label": "langes i",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "u",
            "label": "langes u",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "e",
            "label": "langes e",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "o",
            "label": "langes o"
          }
        ],
        "correct": "o",
        "cat": "long",
        "explanation": "おおさか (oosaka): das erste o ist lang, hier ausnahmsweise als おお geschrieben.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Lange Vokale",
        "wordGroup": "Orte"
      },
      {
        "id": "l5-c3-v2",
        "num": "C3",
        "type": "mc",
        "prompt": "Welcher Vokal ist in ちいさい (klein) lang?",
        "choices": [
          {
            "id": "a",
            "label": "langes a",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "i",
            "label": "langes i"
          },
          {
            "id": "u",
            "label": "langes u",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "e",
            "label": "langes e",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "o",
            "label": "langes o",
            "errorType": "Kana-Schreibung/Verwechslung"
          }
        ],
        "correct": "i",
        "cat": "long",
        "explanation": "ちいさい (chiisai): langes i, geschrieben als ちい.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Lange Vokale",
        "wordGroup": "Alltag"
      },
      {
        "id": "l5-c4",
        "num": "C4",
        "type": "mc",
        "prompt": "Welcher Vokal ist in こうじょう (Fabrik) lang?",
        "choices": [
          {
            "id": "a",
            "label": "langes a",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "i",
            "label": "langes i",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "u",
            "label": "langes u",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "e",
            "label": "langes e",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "o",
            "label": "langes o"
          }
        ],
        "correct": "o",
        "cat": "long",
        "explanation": "こうじょう (koujou): zwei lange o, beide als う geschrieben (こう + じょう).",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Lange Vokale",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l5-d1-v2",
        "num": "D1",
        "type": "freetext",
        "prompt": "Lücke füllen: にほんの こうじょうは ＿＿です。",
        "promptExtra": "(Nihon no koujou wa ____ desu. – Die Fabrik in Japan ist groß.) Schreib nur das fehlende Adjektiv.",
        "placeholder": "Das fehlende Adjektiv in Hiragana …",
        "accepted": [
          "おおきい",
          "大きい",
          "にほんの こうじょうは おおきいです"
        ],
        "solution": "おおきい",
        "solutionRomaji": "ookii",
        "solutionDe": "groß",
        "cat": "iadj",
        "explanation": "おおきい (ookii) = groß: langes o (おお), und das い am Ende gehört immer dazu.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l5-d2-v2",
        "num": "D2",
        "type": "freetext",
        "prompt": "Lücke füllen: これは にほんの ＿＿です。",
        "promptExtra": "(Kore wa Nihon no ____ desu. – Das ist eine japanische Zeitschrift.) Schreib nur das fehlende Wort.",
        "placeholder": "Das fehlende Wort in Hiragana …",
        "accepted": [
          "ざっし",
          "雑誌",
          "これは にほんの ざっしです"
        ],
        "solution": "ざっし",
        "solutionRomaji": "zasshi",
        "solutionDe": "Zeitschrift",
        "cat": "sokuon",
        "explanation": "ざっし (zasshi) = Zeitschrift: kleines っ vor し.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines っ",
        "wordGroup": "Alltag"
      },
      {
        "id": "l5-d3-v2",
        "num": "D3",
        "type": "freetext",
        "prompt": "Lücke füllen: まいにち にほんごを ＿＿。",
        "promptExtra": "(Mainichi nihongo o ____. – Ich lerne jeden Tag Japanisch.) Gesucht: «selbst lernen» in der ます-Form.",
        "placeholder": "Das fehlende Verb in Hiragana …",
        "accepted": [
          "べんきょうします",
          "勉強します",
          "まいにち にほんごを べんきょうします"
        ],
        "solution": "べんきょうします",
        "solutionRomaji": "benkyou shimasu",
        "solutionDe": "(ich) lerne",
        "cat": "narau",
        "explanation": "べんきょうする = selbst lernen. ならう = bei jemandem lernen.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "ならう / べんきょうする",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l5-e1-v2",
        "num": "E1",
        "type": "freetext",
        "prompt": "Übersetze: Tokio ist groß.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "とうきょうは おおきいです",
          "とうきょうは おおきい",
          "東京は大きいです"
        ],
        "solution": "とうきょうは おおきいです。",
        "solutionRomaji": "Toukyou wa ookii desu.",
        "solutionDe": "Tokio ist groß.",
        "cat": "other",
        "explanation": "とうきょう (kleines ょ, zwei lange o) + は (wa) + おおきい (das い bleibt) + です.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Adjektive"
      },
      {
        "id": "l5-e2-v2",
        "num": "E2",
        "type": "freetext",
        "prompt": "Übersetze: Die Zeitschrift ist klein.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "ざっしは ちいさいです",
          "ざっしは ちいさい",
          "雑誌は小さいです"
        ],
        "solution": "ざっしは ちいさいです。",
        "solutionRomaji": "Zasshi wa chiisai desu.",
        "solutionDe": "Die Zeitschrift ist klein.",
        "cat": "other",
        "explanation": "ざっし (kleines っ) + は (wa) + ちいさい (langes i, das い bleibt) + です.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Alltag"
      },
      {
        "id": "l5-e3-v2",
        "num": "E3",
        "type": "freetext",
        "prompt": "Übersetze: Ich gehe nach Osaka.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "おおさかに いきます",
          "おおさかへ いきます",
          "わたしは おおさかに いきます",
          "わたしは おおさかへ いきます",
          "大阪に行きます",
          "大阪へ行きます"
        ],
        "solution": "おおさかに いきます。",
        "solutionRomaji": "Oosaka ni ikimasu.",
        "solutionDe": "Ich gehe nach Osaka.",
        "cat": "other",
        "explanation": "おおさか: das erste o ist lang (おお). Ziel + に (oder へ) + いきます.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Orte"
      },
      {
        "id": "l5-f1-v2",
        "num": "F",
        "type": "freetext",
        "prompt": "Fehler finden: うちで にほんごを ならいます。",
        "promptExtra": "(Uchi de nihongo o naraimasu. – Gemeint ist: «Ich lerne zu Hause selbst Japanisch.») Schreib den Satz richtig.",
        "placeholder": "Der korrigierte Satz in Hiragana …",
        "accepted": [
          "うちで にほんごを べんきょうします",
          "わたしは うちで にほんごを べんきょうします",
          "いえで にほんごを べんきょうします",
          "家で日本語を勉強します",
          "うちで 日本語を 勉強します"
        ],
        "solution": "うちで にほんごを べんきょうします。",
        "solutionRomaji": "Uchi de nihongo o benkyou shimasu.",
        "solutionDe": "Ich lerne zu Hause Japanisch.",
        "cat": "narau",
        "explanation": "Selbst lernen = べんきょうする. ならう heißt «bei jemandem lernen» (〜に ならいます).",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "ならう / べんきょうする",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l5-g1-v2",
        "num": "G1",
        "type": "builder_hand",
        "prompt": "Baue und schreibe «Café»: kissaten",
        "tiles": [
          "き",
          "っ",
          "さ",
          "て",
          "ん",
          "つ",
          "ざ",
          "で"
        ],
        "targetKana": "きっさてん",
        "targetRomaji": "kissaten",
        "targetDe": "Café",
        "cat": "sokuon",
        "explanation": "き + っ (klein) + さ + て + ん.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines っ",
        "wordGroup": "Alltag"
      },
      {
        "id": "l5-g2-v2",
        "num": "G2",
        "type": "builder_hand",
        "prompt": "Baue und schreibe «drei (Stück)»: mittsu",
        "tiles": [
          "み",
          "っ",
          "つ",
          "ち",
          "す",
          "む",
          "づ",
          "ぬ"
        ],
        "targetKana": "みっつ",
        "targetRomaji": "mittsu",
        "targetDe": "drei (Stück)",
        "cat": "sokuon",
        "explanation": "み + っ (klein) + つ (groß): kurze Pause vor つ.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines っ",
        "wordGroup": "Zahlen"
      },
      {
        "id": "l5-g3-v2",
        "num": "G3",
        "type": "builder_hand",
        "prompt": "Baue und schreibe «Uhr»: tokei",
        "tiles": [
          "と",
          "け",
          "い",
          "え",
          "こ",
          "げ",
          "ど",
          "き"
        ],
        "targetKana": "とけい",
        "targetRomaji": "tokei",
        "targetDe": "Uhr",
        "cat": "long",
        "explanation": "と + け + い: das lange e schreibt man meist als え-Laut + い (けい).",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Lange Vokale",
        "wordGroup": "Alltag"
      }
    ]
  },
  {
    "id": "l6",
    "label": "Lektion 6",
    "title": "Lektion 6 (Fr 06.11.) – きゃ・しゃ・ちゃ",
    "reviewTags": [
      "kana"
    ],
    "intro": "Youon-Kombinationen üben: Antippen, Kana bauen, mit dem Stift schreiben. Alles wird hier direkt geprüft.",
    "exercises": [
      {
        "id": "l6-a1",
        "num": "A1",
        "type": "mc",
        "prompt": "Was bedeutet しゅくだい (shukudai)?",
        "choices": [
          {
            "id": "hausaufgabe",
            "label": "Hausaufgabe"
          },
          {
            "id": "schule",
            "label": "Schule",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "lehrer",
            "label": "Lehrer",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "foto",
            "label": "Foto",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "hausaufgabe",
        "cat": "vocab",
        "explanation": "しゅくだい (shukudai) = Hausaufgabe.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l6-a2",
        "num": "A2",
        "type": "mc",
        "prompt": "Was bedeutet びょういん (byouin)?",
        "choices": [
          {
            "id": "krankenhaus",
            "label": "Krankenhaus"
          },
          {
            "id": "klassenzimmer",
            "label": "Klassenzimmer",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "reise",
            "label": "Reise",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "kochen",
            "label": "Kochen / Gericht",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "krankenhaus",
        "cat": "vocab",
        "explanation": "びょういん (byouin) = Krankenhaus.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Alltag"
      },
      {
        "id": "l6-a3",
        "num": "A3",
        "type": "mc",
        "prompt": "Was bedeutet りょこう (ryokou)?",
        "choices": [
          {
            "id": "reise",
            "label": "Reise"
          },
          {
            "id": "hundert",
            "label": "hundert",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "unterricht",
            "label": "Unterricht",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "gast",
            "label": "Gast / Kunde",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "reise",
        "cat": "vocab",
        "explanation": "りょこう (ryokou) = Reise.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Alltag"
      },
      {
        "id": "l6-a4",
        "num": "A4",
        "type": "mc",
        "prompt": "Was bedeutet ひゃく (hyaku)?",
        "choices": [
          {
            "id": "hundert",
            "label": "hundert"
          },
          {
            "id": "heute",
            "label": "heute",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "foto",
            "label": "Foto",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "schule",
            "label": "Schule",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "hundert",
        "cat": "vocab",
        "explanation": "ひゃく (hyaku) = hundert.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Zahlen"
      },
      {
        "id": "l6-b1",
        "num": "B1",
        "type": "builder_hand",
        "prompt": "Schreibe «Gast / Kunde» in Hiragana: kyaku",
        "tiles": [
          "き",
          "ゃ",
          "や",
          "く",
          "か",
          "ゅ",
          "きゃ",
          "っ"
        ],
        "targetKana": "きゃく",
        "targetRomaji": "kyaku",
        "targetDe": "Gast, Kunde",
        "cat": "yoon",
        "explanation": "きゃく (kyaku) – das ゃ muss klein sein, sonst liest man ki-ya-ku.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Alltag"
      },
      {
        "id": "l6-b2-v2",
        "num": "B2",
        "type": "builder_hand",
        "prompt": "Schreibe «Tee» in Hiragana: ocha",
        "tiles": [
          "お",
          "ち",
          "ゃ",
          "や",
          "し",
          "ゅ",
          "ちゃ",
          "つ"
        ],
        "targetKana": "おちゃ",
        "targetRomaji": "ocha",
        "targetDe": "Tee",
        "cat": "yoon",
        "explanation": "お + ちゃ (ち + kleines ゃ).",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Essen"
      },
      {
        "id": "l6-b3",
        "num": "B3",
        "type": "builder_hand",
        "prompt": "Schreibe «letztes Jahr» in Hiragana: kyonen",
        "tiles": [
          "き",
          "ょ",
          "よ",
          "ね",
          "ん",
          "きょ",
          "う",
          "ゃ"
        ],
        "targetKana": "きょねん",
        "targetRomaji": "kyonen",
        "targetDe": "letztes Jahr",
        "cat": "yoon",
        "explanation": "きょねん (kyonen) – kleines ょ, nicht きよねん.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Alltag"
      },
      {
        "id": "l6-b4",
        "num": "B4",
        "type": "builder_hand",
        "prompt": "Schreibe «Kochen / Gericht» in Hiragana: ryouri",
        "tiles": [
          "り",
          "ょ",
          "よ",
          "う",
          "り",
          "りょ",
          "ゃ",
          "ゅ"
        ],
        "targetKana": "りょうり",
        "targetRomaji": "ryouri",
        "targetDe": "Kochen, Gericht",
        "cat": "yoon",
        "explanation": "りょうり (ryouri) – りょ + langes o als う.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Essen"
      },
      {
        "id": "l6-c1",
        "num": "C1",
        "type": "mc",
        "prompt": "＿きん = Ersparnisse. Welches Wort ist richtig?",
        "choices": [
          {
            "id": "cho",
            "label": "ちょきん",
            "detail": "chokin"
          },
          {
            "id": "sho",
            "label": "しょきん",
            "detail": "shokin",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "chiyo",
            "label": "ちよきん",
            "detail": "chiyokin",
            "errorType": "Kana-Schreibung/Verwechslung"
          }
        ],
        "correct": "cho",
        "cat": "chishi",
        "explanation": "ちょきん (chokin) – kleines ょ und ち, nicht し.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "ち/し",
        "wordGroup": "Alltag"
      },
      {
        "id": "l6-c2",
        "num": "C2",
        "type": "mc",
        "prompt": "＿くどう = Kantine. Welches Wort ist richtig?",
        "choices": [
          {
            "id": "sho",
            "label": "しょくどう",
            "detail": "shokudou"
          },
          {
            "id": "cho",
            "label": "ちょくどう",
            "detail": "chokudou",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "shiyo",
            "label": "しよくどう",
            "detail": "shiyokudou",
            "errorType": "Kana-Schreibung/Verwechslung"
          }
        ],
        "correct": "sho",
        "cat": "yoon",
        "explanation": "しょくどう (shokudou) = Kantine – しょ mit kleinem ょ.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Essen"
      },
      {
        "id": "l6-d1",
        "num": "D1",
        "type": "mc",
        "prompt": "きょう にほんごの ＿＿ が あります。",
        "promptExtra": "(Kyou nihongo no ____ ga arimasu. – Heute gibt es Japanisch-Unterricht.)",
        "choices": [
          {
            "id": "jugyou",
            "label": "じゅぎょう",
            "detail": "jugyou"
          },
          {
            "id": "gakkou",
            "label": "がっこう",
            "detail": "gakkou",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "sensei",
            "label": "せんせい",
            "detail": "sensei",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "densha",
            "label": "でんしゃ",
            "detail": "densha",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "jugyou",
        "cat": "vocab",
        "explanation": "じゅぎょう (jugyou) = Unterricht: kleines ゅ, kleines ょ und langes o.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l6-e1-v2",
        "num": "E1",
        "type": "freetext",
        "prompt": "Übersetze: Der Gast kommt aus Osaka.",
        "promptExtra": "Tipp: «aus … kommen» = 〜から きました (kara kimashita).",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "きゃくは おおさかから きました",
          "おきゃくさんは おおさかから きました",
          "きゃくは 大阪から 来ました",
          "客は大阪から来ました"
        ],
        "solution": "きゃくは おおさかから きました。",
        "solutionRomaji": "Kyaku wa Oosaka kara kimashita.",
        "solutionDe": "Der Gast kommt aus Osaka.",
        "cat": "yoon",
        "explanation": "きゃく (kleines ゃ) + は (wa) + おおさか + から きました.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Orte"
      },
      {
        "id": "l6-e2",
        "num": "E2",
        "type": "freetext",
        "prompt": "Übersetze: Letztes Jahr war ich in Osaka.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "きょねん おおさかに いました",
          "きょねん わたしは おおさかに いました",
          "わたしは きょねん おおさかに いました",
          "去年大阪にいました"
        ],
        "solution": "きょねん おおさかに いました。",
        "solutionRomaji": "Kyonen oosaka ni imashita.",
        "solutionDe": "Letztes Jahr war ich in Osaka.",
        "cat": "other",
        "explanation": "きょねん (kleines ょ) + おおさか (langes o) + に いました.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Orte"
      },
      {
        "id": "l6-e3-v2",
        "num": "E3",
        "type": "freetext",
        "prompt": "Übersetze: Der Unterricht ist schwierig.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "じゅぎょうは むずかしいです",
          "じゅぎょうが むずかしいです",
          "じゅぎょうは むずかしい",
          "授業は難しいです"
        ],
        "solution": "じゅぎょうは むずかしいです。",
        "solutionRomaji": "Jugyou wa muzukashii desu.",
        "solutionDe": "Der Unterricht ist schwierig.",
        "cat": "yoon",
        "explanation": "じゅぎょう (kleines ゅ und ょ, langes o) + は (wa) + むずかしい (das い bleibt) + です.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l6-f1",
        "num": "F1",
        "type": "mc",
        "prompt": "しゃしん＿とります。 (Ich mache Fotos.) Welche Partikel?",
        "choices": [
          {
            "id": "o",
            "label": "を",
            "detail": "o"
          },
          {
            "id": "wa",
            "label": "は",
            "detail": "wa",
            "errorType": "Partikel"
          },
          {
            "id": "no",
            "label": "の",
            "detail": "no",
            "errorType": "Partikel"
          },
          {
            "id": "ni",
            "label": "に",
            "detail": "ni",
            "errorType": "Partikel"
          }
        ],
        "correct": "o",
        "cat": "wo",
        "explanation": "を (gesprochen «o») markiert das Objekt: しゃしんを とります.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "を",
        "wordGroup": "Verben"
      },
      {
        "id": "l6-f2-v2",
        "num": "F2",
        "type": "mc",
        "prompt": "にほんご＿べんきょうします。 (Ich lerne Japanisch.) Welche Partikel?",
        "choices": [
          {
            "id": "wo",
            "label": "を",
            "detail": "o"
          },
          {
            "id": "wa",
            "label": "は",
            "detail": "wa",
            "errorType": "Partikel"
          },
          {
            "id": "no",
            "label": "の",
            "detail": "no",
            "errorType": "Partikel"
          },
          {
            "id": "de",
            "label": "で",
            "detail": "de",
            "errorType": "Partikel"
          }
        ],
        "correct": "wo",
        "cat": "wo",
        "explanation": "Das Objekt bekommt を: にほんごを べんきょうします.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "を",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l6-g1",
        "num": "G",
        "type": "freeform",
        "prompt": "Freie Antwort (1–2 Sätze): Was machst du im Klassenzimmer (きょうしつ / kyoushitsu)? Nutze «Unterricht» oder «lernen».",
        "placeholder": "Dein Satz in Hiragana …",
        "required": [
          {
            "label": "Ort: きょうしつ",
            "any": [
              "きょうしつ",
              "教室"
            ],
            "hint": "Das Wort für Klassenzimmer fehlt: きょうしつ (kyoushitsu).",
            "cat": "vocab",
            "near": [
              {
                "match": [
                  "きようしつ"
                ],
                "cat": "yoon",
                "hint": "Kleines ょ: きょうしつ, nicht きようしつ."
              },
              {
                "match": [
                  "きょしつ"
                ],
                "cat": "long",
                "hint": "Langer Vokal: きょうしつ (kyoushitsu), nicht きょしつ."
              }
            ]
          },
          {
            "label": "Partikel で nach dem Ort",
            "any": [
              "きょうしつで",
              "教室で"
            ],
            "hint": "Ort einer Handlung mit で: きょうしつで …",
            "cat": "particle",
            "near": [
              {
                "match": [
                  "きょうしつに",
                  "きょうしつは"
                ],
                "cat": "particle",
                "hint": "Wo etwas passiert, steht で: きょうしつで, nicht に oder は."
              }
            ]
          },
          {
            "label": "じゅぎょう oder べんきょう",
            "any": [
              "じゅぎょう",
              "べんきょう",
              "授業",
              "勉強"
            ],
            "hint": "Nutze じゅぎょう (Unterricht) oder べんきょう (lernen).",
            "cat": "vocab",
            "near": [
              {
                "match": [
                  "じゆぎょう",
                  "じゅぎよう",
                  "べんきよう",
                  "じゆぎよう"
                ],
                "cat": "yoon",
                "hint": "Kleine ゅ/ょ: じゅぎょう, べんきょう."
              },
              {
                "match": [
                  "じゅぎょ",
                  "べんきょ"
                ],
                "cat": "long",
                "hint": "Langes o am Ende: じゅぎょう, べんきょう."
              }
            ]
          },
          {
            "label": "Satzende in ます-Form",
            "any": [
              "ます"
            ],
            "hint": "Beende den Satz höflich mit ます, z. B. あります oder べんきょうします.",
            "cat": "other"
          }
        ],
        "solution": "きょうしつで じゅぎょうが あります。 / きょうしつで にほんごを べんきょうします。",
        "solutionRomaji": "Kyoushitsu de jugyou ga arimasu. / Kyoushitsu de nihongo o benkyou shimasu.",
        "solutionDe": "Im Klassenzimmer gibt es Unterricht. / Im Klassenzimmer lerne ich Japanisch.",
        "cat": "other",
        "explanation": "Jeder sinnvolle Satz mit きょうしつで … ます zählt. Die Seite prüft die Bausteine, nicht jedes Wort.",
        "tag": "grammar",
        "errorType": "Hör-/Leseverständnis",
        "grammar": "Wortschatz",
        "wordGroup": "Schule/Lernen"
      }
    ]
  },
  {
    "id": "l7",
    "label": "Lektion 7",
    "title": "Lektion 7 (Mo 09.11.) – ます・ません・ました・ませんでした",
    "reviewTags": [
      "grammar",
      "kana"
    ],
    "intro": "Höfliche Verben in vier Formen: jetzt/Zukunft, verneint, Vergangenheit, verneinte Vergangenheit. Dazu Wiederholung von kleinem ょ und langen Vokalen. Alles wird hier direkt geprüft.",
    "exercises": [
      {
        "id": "l7-a1-v2",
        "num": "A1",
        "type": "mc",
        "prompt": "Was bedeutet ねます (nemasu)?",
        "choices": [
          {
            "id": "schlafen",
            "label": "schlafen, ins Bett gehen"
          },
          {
            "id": "aufstehen",
            "label": "aufstehen",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "essen",
            "label": "essen",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "trinken",
            "label": "trinken",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "schlafen",
        "cat": "vocab",
        "explanation": "ねます (nemasu) = schlafen, ins Bett gehen.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Verben"
      },
      {
        "id": "l7-a2",
        "num": "A2",
        "type": "mc",
        "prompt": "Was bedeutet やすみます (yasumimasu)?",
        "choices": [
          {
            "id": "ausruhen",
            "label": "sich ausruhen / frei haben"
          },
          {
            "id": "schlafen",
            "label": "schlafen",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "trinken",
            "label": "trinken",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "arbeiten",
            "label": "arbeiten",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "ausruhen",
        "cat": "vocab",
        "explanation": "やすみます (yasumimasu) = sich ausruhen, Pause machen, frei haben.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Wohnen"
      },
      {
        "id": "l7-a3-v2",
        "num": "A3",
        "type": "mc",
        "prompt": "Was bedeutet かえります (kaerimasu)?",
        "choices": [
          {
            "id": "heim",
            "label": "nach Hause gehen, zurückkehren"
          },
          {
            "id": "aufstehen",
            "label": "aufstehen",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "arbeiten",
            "label": "arbeiten",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "lernen",
            "label": "lernen",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "heim",
        "cat": "vocab",
        "explanation": "かえります (kaerimasu) = nach Hause gehen, zurückkehren.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Verben"
      },
      {
        "id": "l7-a4",
        "num": "A4",
        "type": "mc",
        "prompt": "Was bedeutet がっこう (gakkou)?",
        "choices": [
          {
            "id": "lehre",
            "label": "Lehre (Ausbildung)",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "fabrik",
            "label": "Fabrik",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "schule",
            "label": "Schule"
          },
          {
            "id": "kantine",
            "label": "Kantine",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "schule",
        "cat": "vocab",
        "explanation": "がっこう (gakkou) = Schule. Nicht Lehre! Die Sprachschule heißt にほんごがっこう.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l7-b1",
        "num": "B1",
        "type": "mc",
        "prompt": "きのう はたらき＿＿。",
        "promptExtra": "(Kinou hataraki____. – Gestern habe ich gearbeitet.) Welche Endung?",
        "choices": [
          {
            "id": "masu",
            "label": "ます",
            "detail": "masu",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "masen",
            "label": "ません",
            "detail": "masen",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "mashita",
            "label": "ました",
            "detail": "mashita"
          },
          {
            "id": "masendeshita",
            "label": "ませんでした",
            "detail": "masen deshita",
            "errorType": "Verbform/Konjugation"
          }
        ],
        "correct": "mashita",
        "cat": "masu",
        "explanation": "Vergangenheit, bejaht: 〜ました. きのう はたらきました.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l7-b2",
        "num": "B2",
        "type": "mc",
        "prompt": "あした はたらき＿＿。",
        "promptExtra": "(Ashita hataraki____. – Morgen arbeite ich nicht.) Welche Endung?",
        "choices": [
          {
            "id": "masu",
            "label": "ます",
            "detail": "masu",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "masen",
            "label": "ません",
            "detail": "masen"
          },
          {
            "id": "mashita",
            "label": "ました",
            "detail": "mashita",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "masendeshita",
            "label": "ませんでした",
            "detail": "masen deshita",
            "errorType": "Verbform/Konjugation"
          }
        ],
        "correct": "masen",
        "cat": "masu",
        "explanation": "Zukunft und Gegenwart sind dieselbe Form. Verneint: 〜ません. あした はたらきません.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l7-b3",
        "num": "B3",
        "type": "mc",
        "prompt": "きのう コーヒーを のみ＿＿。",
        "promptExtra": "(Kinou koohii o nomi____. – Gestern habe ich keinen Kaffee getrunken.) Welche Endung?",
        "choices": [
          {
            "id": "masu",
            "label": "ます",
            "detail": "masu",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "masen",
            "label": "ません",
            "detail": "masen",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "mashita",
            "label": "ました",
            "detail": "mashita",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "masendeshita",
            "label": "ませんでした",
            "detail": "masen deshita"
          }
        ],
        "correct": "masendeshita",
        "cat": "masu",
        "explanation": "Vergangenheit, verneint: 〜ませんでした. きのう コーヒーを のみませんでした.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Verben"
      },
      {
        "id": "l7-b4",
        "num": "B4",
        "type": "mc",
        "prompt": "まいにち ろくじに おき＿＿。",
        "promptExtra": "(Mainichi rokuji ni oki____. – Jeden Tag stehe ich um 6 Uhr auf.) Welche Endung?",
        "choices": [
          {
            "id": "masu",
            "label": "ます",
            "detail": "masu"
          },
          {
            "id": "masen",
            "label": "ません",
            "detail": "masen",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "mashita",
            "label": "ました",
            "detail": "mashita",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "masendeshita",
            "label": "ませんでした",
            "detail": "masen deshita",
            "errorType": "Verbform/Konjugation"
          }
        ],
        "correct": "masu",
        "cat": "masu",
        "explanation": "Gewohnheit (jeden Tag) steht in der Gegenwartsform: 〜ます. まいにち ろくじに おきます.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Verben"
      },
      {
        "id": "l7-c1-v2",
        "num": "C1",
        "type": "builder_hand",
        "prompt": "Baue und schreibe «Kantine»: shokudou",
        "tiles": [
          "し",
          "ょ",
          "よ",
          "く",
          "ど",
          "う",
          "つ",
          "ち"
        ],
        "targetKana": "しょくどう",
        "targetRomaji": "shokudou",
        "targetDe": "Kantine",
        "cat": "yoon",
        "explanation": "しょ (し + kleines ょ) + く + ど + う (langes o).",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Essen"
      },
      {
        "id": "l7-c2-v2",
        "num": "C2",
        "type": "builder_hand",
        "prompt": "Baue und schreibe «Tokio»: toukyou",
        "tiles": [
          "と",
          "う",
          "き",
          "ょ",
          "よ",
          "う",
          "お",
          "こ"
        ],
        "targetKana": "とうきょう",
        "targetRomaji": "toukyou",
        "targetDe": "Tokio",
        "cat": "long",
        "explanation": "と + う + きょ (kleines ょ) + う.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Lange Vokale",
        "wordGroup": "Orte"
      },
      {
        "id": "l7-d1-v2",
        "num": "D1",
        "type": "freetext",
        "prompt": "Lücke füllen: きのう にほんごを ＿＿。",
        "promptExtra": "(Kinou nihongo o ____. – Gestern habe ich Japanisch gelernt.) Schreib nur das fehlende Verb.",
        "placeholder": "Das fehlende Verb in Hiragana …",
        "accepted": [
          "べんきょうしました",
          "勉強しました",
          "きのう にほんごを べんきょうしました"
        ],
        "solution": "べんきょうしました",
        "solutionRomaji": "benkyou shimashita",
        "solutionDe": "(ich) habe gelernt",
        "cat": "masu",
        "explanation": "Vergangenheit bejaht: べんきょうします → べんきょうしました.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l7-d2-v2",
        "num": "D2",
        "type": "freetext",
        "prompt": "Lücke füllen: あさごはんを ＿＿。",
        "promptExtra": "(Asagohan o ____. – Ich esse kein Frühstück.) Schreib nur das fehlende Verb.",
        "placeholder": "Das fehlende Verb in Hiragana …",
        "accepted": [
          "たべません",
          "食べません",
          "あさごはんを たべません"
        ],
        "solution": "たべません",
        "solutionRomaji": "tabemasen",
        "solutionDe": "(ich) esse nicht",
        "cat": "masu",
        "explanation": "Gegenwart verneint: たべます → たべません.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Essen"
      },
      {
        "id": "l7-e1-v2",
        "num": "E1",
        "type": "freetext",
        "prompt": "Übersetze: Gestern habe ich nicht gearbeitet.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "きのう はたらきませんでした",
          "わたしは きのう はたらきませんでした",
          "きのう わたしは はたらきませんでした",
          "きのうは はたらきませんでした",
          "昨日働きませんでした",
          "昨日は働きませんでした"
        ],
        "solution": "きのう はたらきませんでした。",
        "solutionRomaji": "Kinou hatarakimasen deshita.",
        "solutionDe": "Gestern habe ich nicht gearbeitet.",
        "cat": "masu",
        "explanation": "Vergangenheit verneint: 〜ませんでした. きのう braucht keine Partikel.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Verben"
      },
      {
        "id": "l7-e2-v2",
        "num": "E2",
        "type": "freetext",
        "prompt": "Übersetze: Morgen gehe ich nicht in die Fabrik.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "あした こうじょうに いきません",
          "あした こうじょうへ いきません",
          "わたしは あした こうじょうに いきません",
          "わたしは あした こうじょうへ いきません",
          "あしたは こうじょうに いきません",
          "あしたは こうじょうへ いきません",
          "明日工場に行きません",
          "明日工場へ行きません"
        ],
        "solution": "あした こうじょうに いきません。",
        "solutionRomaji": "Ashita koujou ni ikimasen.",
        "solutionDe": "Morgen gehe ich nicht in die Fabrik.",
        "cat": "masu",
        "explanation": "Zukunft verneint = 〜ません. こうじょう hat zwei lange o.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l7-e3",
        "num": "E3",
        "type": "freetext",
        "prompt": "Übersetze: Ich esse jeden Tag in der Kantine.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "まいにち しょくどうで たべます",
          "わたしは まいにち しょくどうで たべます",
          "しょくどうで まいにち たべます",
          "毎日食堂で食べます"
        ],
        "solution": "まいにち しょくどうで たべます。",
        "solutionRomaji": "Mainichi shokudou de tabemasu.",
        "solutionDe": "Ich esse jeden Tag in der Kantine.",
        "cat": "masu",
        "explanation": "しょくどう (kleines ょ, langes o) + で (Ort der Handlung) + たべます.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Essen"
      },
      {
        "id": "l7-f1",
        "num": "F",
        "type": "freetext",
        "prompt": "Fehler finden: きのう こうじょうで はたらきます。",
        "promptExtra": "(Gemeint ist: «Gestern habe ich in der Fabrik gearbeitet.») Schreib den Satz richtig.",
        "placeholder": "Der korrigierte Satz in Hiragana …",
        "accepted": [
          "きのう こうじょうで はたらきました",
          "わたしは きのう こうじょうで はたらきました",
          "昨日工場で働きました"
        ],
        "solution": "きのう こうじょうで はたらきました。",
        "solutionRomaji": "Kinou koujou de hatarakimashita.",
        "solutionDe": "Gestern habe ich in der Fabrik gearbeitet.",
        "cat": "masu",
        "explanation": "Mit きのう braucht das Verb die Vergangenheit: 〜ました.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l7-g1",
        "num": "G",
        "type": "freeform",
        "prompt": "Freie Antwort (2 Sätze): Was hast du gestern gemacht – und was nicht? Ein Satz bejaht, ein Satz verneint, beide in der Vergangenheit, mit きのう.",
        "placeholder": "Deine zwei Sätze in Hiragana …",
        "required": [
          {
            "label": "Zeitwort: きのう",
            "any": [
              "きのう",
              "昨日"
            ],
            "hint": "Beginne mit dem Wort für gestern: きのう (kinou).",
            "cat": "vocab",
            "near": [
              {
                "match": [
                  "きの"
                ],
                "cat": "long",
                "hint": "Langes o am Ende: きのう, nicht きの."
              }
            ]
          },
          {
            "label": "Bejahte Vergangenheit: 〜ました",
            "any": [
              "ました"
            ],
            "hint": "Ein Satz braucht die bejahte Vergangenheit 〜ました (z. B. はたらきました).",
            "cat": "masu"
          },
          {
            "label": "Verneinte Vergangenheit: 〜ませんでした",
            "any": [
              "ませんでした"
            ],
            "hint": "Ein Satz braucht die verneinte Vergangenheit 〜ませんでした (z. B. のみませんでした).",
            "cat": "masu",
            "near": [
              {
                "match": [
                  "ません"
                ],
                "cat": "masu",
                "hint": "〜ません ist Gegenwart. Für gestern: 〜ませんでした."
              }
            ]
          }
        ],
        "solution": "きのう こうじょうで はたらきました。きのう にほんごを べんきょうしませんでした。",
        "solutionRomaji": "Kinou koujou de hatarakimashita. Kinou nihongo o benkyou shimasen deshita.",
        "solutionDe": "Gestern habe ich in der Fabrik gearbeitet. Gestern habe ich kein Japanisch gelernt.",
        "cat": "masu",
        "explanation": "Jeder sinnvolle Satz mit きのう, einmal 〜ました und einmal 〜ませんでした, zählt.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l7-h1",
        "num": "H",
        "type": "freeform",
        "prompt": "Interview: しゅうまつは なにを しますか。 (Shuumatsu wa nani o shimasu ka. – Was machen Sie am Wochenende?) Schreib deine eigene Antwort in 2–3 Sätzen.",
        "placeholder": "Deine Antwort in Hiragana/Katakana …",
        "required": [
          {
            "label": "Thema: しゅうまつは",
            "any": [
              "しゅうまつは",
              "週末は"
            ],
            "hint": "Beginne mit しゅうまつは (shuumatsu wa) – «am Wochenende».",
            "cat": "interview",
            "near": [
              {
                "match": [
                  "しゆうまつ"
                ],
                "cat": "yoon",
                "hint": "Kleines ゅ: しゅうまつ, nicht しゆうまつ."
              },
              {
                "match": [
                  "しゅまつ"
                ],
                "cat": "long",
                "hint": "Langes u: しゅうまつ (shuumatsu), nicht しゅまつ."
              },
              {
                "match": [
                  "しゅうまつわ"
                ],
                "cat": "wa",
                "hint": "Die Partikel «wa» schreibt man は: しゅうまつは."
              }
            ]
          },
          {
            "label": "Objekt mit を",
            "any": [
              "を"
            ],
            "hint": "Mindestens ein Satz mit Objekt und を, z. B. にほんごを べんきょうします.",
            "cat": "wo"
          },
          {
            "label": "Höfliches Verb auf ます",
            "any": [
              "ます"
            ],
            "hint": "Antworte höflich in der ます-Form, z. B. やすみます.",
            "cat": "masu"
          }
        ],
        "solution": "しゅうまつは うちで やすみます。それから にほんごを べんきょうします。ときどき 3Dプリンターで ものを つくります。",
        "solutionRomaji": "Shuumatsu wa uchi de yasumimasu. Sorekara nihongo o benkyou shimasu. Tokidoki 3D purintaa de mono o tsukurimasu.",
        "solutionDe": "Am Wochenende ruhe ich mich zu Hause aus. Danach lerne ich Japanisch. Manchmal baue ich Sachen mit dem 3D-Drucker.",
        "cat": "interview",
        "explanation": "Eine gute Interview-Antwort: kurz, höflich (ます), und mit einem persönlichen Detail.",
        "tag": "interview",
        "errorType": "Hör-/Leseverständnis",
        "grammar": "Interview",
        "wordGroup": "Interview-Phrasen"
      }
    ]
  },
  {
    "id": "l8",
    "label": "Lektion 8",
    "title": "Lektion 8 (Mi 11.11.) – へ/に いきます・で (Verkehrsmittel)",
    "reviewTags": [
      "grammar",
      "kana"
    ],
    "intro": "Wohin gehst du, womit fährst du? Ziel mit へ/に, Verkehrsmittel mit で, dazu いきます・きます・かえります in allen ます-Formen. Viele neue Wörter mit kleinem ゃ und langen Vokalen – genau deine Schwachstellen.",
    "exercises": [
      {
        "id": "l8-a1",
        "num": "A1",
        "type": "mc",
        "prompt": "Was bedeutet ひこうき (hikouki)?",
        "choices": [
          {
            "id": "flugzeug",
            "label": "Flugzeug"
          },
          {
            "id": "flughafen",
            "label": "Flughafen",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "zug",
            "label": "Zug",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "fahrrad",
            "label": "Fahrrad",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "flugzeug",
        "cat": "vocab",
        "explanation": "ひこうき (hikouki) = Flugzeug.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Verkehr"
      },
      {
        "id": "l8-a2",
        "num": "A2",
        "type": "mc",
        "prompt": "Was bedeutet えき (eki)?",
        "choices": [
          {
            "id": "bahnhof",
            "label": "Bahnhof"
          },
          {
            "id": "bus",
            "label": "Bus",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "firma",
            "label": "Firma",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "zuhause",
            "label": "Zuhause",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "bahnhof",
        "cat": "vocab",
        "explanation": "えき (eki) = Bahnhof. なごやえき = Bahnhof Nagoya.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Verkehr"
      },
      {
        "id": "l8-a3-v2",
        "num": "A3",
        "type": "mc",
        "prompt": "Was bedeutet あるいて (aruite)?",
        "choices": [
          {
            "id": "fuss",
            "label": "zu Fuß"
          },
          {
            "id": "auto",
            "label": "mit dem Auto",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "zug",
            "label": "mit dem Zug",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "rad",
            "label": "mit dem Fahrrad",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "fuss",
        "cat": "vocab",
        "explanation": "あるいて (aruite) = zu Fuß. Ohne で: あるいて いきます.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Verkehr"
      },
      {
        "id": "l8-a4",
        "num": "A4",
        "type": "mc",
        "prompt": "Wie sagt man «Japanisch-Sprachschule»?",
        "choices": [
          {
            "id": "ok",
            "label": "にほんごがっこう",
            "detail": "nihongo gakkou"
          },
          {
            "id": "sensei",
            "label": "にほんごせんせい",
            "detail": "nihongo sensei",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "koujou",
            "label": "にほんごこうじょう",
            "detail": "nihongo koujou",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "shukudai",
            "label": "にほんごしゅくだい",
            "detail": "nihongo shukudai",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "ok",
        "cat": "vocab",
        "explanation": "がっこう = Schule (nicht Lehre!), also にほんごがっこう = Japanisch-Sprachschule.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l8-b1",
        "num": "B1",
        "type": "mc",
        "prompt": "あした なごや＿ いきます。",
        "promptExtra": "(Ashita Nagoya __ ikimasu. – Morgen gehe ich nach Nagoya.) Welche Partikel?",
        "choices": [
          {
            "id": "e",
            "label": "へ",
            "detail": "e"
          },
          {
            "id": "o",
            "label": "を",
            "detail": "o",
            "errorType": "Partikel"
          },
          {
            "id": "de",
            "label": "で",
            "detail": "de",
            "errorType": "Partikel"
          },
          {
            "id": "ga",
            "label": "が",
            "detail": "ga",
            "errorType": "Partikel"
          }
        ],
        "correct": "e",
        "cat": "particle",
        "explanation": "Ziel einer Bewegung: へ (gesprochen «e») oder に. なごやへ いきます.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "へ/に",
        "wordGroup": "Orte"
      },
      {
        "id": "l8-b2-v2",
        "num": "B2",
        "type": "mc",
        "prompt": "でんしゃ＿ おおさかに いきます。",
        "promptExtra": "(Densha __ Oosaka ni ikimasu. – Ich fahre mit dem Zug nach Osaka.) Welche Partikel?",
        "choices": [
          {
            "id": "de",
            "label": "で",
            "detail": "de"
          },
          {
            "id": "ni",
            "label": "に",
            "detail": "ni",
            "errorType": "Partikel"
          },
          {
            "id": "wo",
            "label": "を",
            "detail": "o",
            "errorType": "Partikel"
          },
          {
            "id": "wa",
            "label": "は",
            "detail": "wa",
            "errorType": "Partikel"
          }
        ],
        "correct": "de",
        "cat": "particle",
        "explanation": "Verkehrsmittel + で: でんしゃで (mit dem Zug). Nicht を!",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "に/で",
        "wordGroup": "Verkehr"
      },
      {
        "id": "l8-b3-v2",
        "num": "B3",
        "type": "mc",
        "prompt": "きのう くじに とうきょう＿ いきました。",
        "promptExtra": "(Kinou kuji ni Toukyou __ ikimashita. – Gestern bin ich um 9 Uhr nach Tokio gefahren.) Welche Partikel?",
        "choices": [
          {
            "id": "ni",
            "label": "に",
            "detail": "ni"
          },
          {
            "id": "wo",
            "label": "を",
            "detail": "o",
            "errorType": "Partikel"
          },
          {
            "id": "de",
            "label": "で",
            "detail": "de",
            "errorType": "Partikel"
          },
          {
            "id": "no",
            "label": "の",
            "detail": "no",
            "errorType": "Partikel"
          }
        ],
        "correct": "ni",
        "cat": "particle",
        "explanation": "Ziel einer Bewegung → に (oder へ).",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "へ/に",
        "wordGroup": "Orte"
      },
      {
        "id": "l8-b4",
        "num": "B4",
        "type": "mc",
        "prompt": "Flughafen richtig schreiben:",
        "choices": [
          {
            "id": "short1",
            "label": "くこう",
            "detail": "kukou",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "ok",
            "label": "くうこう",
            "detail": "kuukou"
          },
          {
            "id": "short2",
            "label": "くうこ",
            "detail": "kuuko",
            "errorType": "Kana-Schreibung/Verwechslung"
          }
        ],
        "correct": "ok",
        "cat": "long",
        "explanation": "くうこう – zwei lange Vokale: くう (langes u) und こう (langes o).",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Lange Vokale",
        "wordGroup": "Verkehr"
      },
      {
        "id": "l8-c1-v2",
        "num": "C1",
        "type": "builder_hand",
        "prompt": "Baue und schreibe «Fahrrad»: jitensha",
        "tiles": [
          "じ",
          "て",
          "ん",
          "し",
          "ゃ",
          "や",
          "ち",
          "で"
        ],
        "targetKana": "じてんしゃ",
        "targetRomaji": "jitensha",
        "targetDe": "Fahrrad",
        "cat": "yoon",
        "explanation": "じ + て + ん + しゃ (し + kleines ゃ).",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Verkehr"
      },
      {
        "id": "l8-c2-v2",
        "num": "C2",
        "type": "builder_hand",
        "prompt": "Baue und schreibe «Firma»: kaisha",
        "tiles": [
          "か",
          "い",
          "し",
          "ゃ",
          "や",
          "ち",
          "さ",
          "ゅ"
        ],
        "targetKana": "かいしゃ",
        "targetRomaji": "kaisha",
        "targetDe": "Firma",
        "cat": "yoon",
        "explanation": "か + い + しゃ (し + kleines ゃ).",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l8-d1",
        "num": "D1",
        "type": "freetext",
        "prompt": "Lücke füllen: まいにち くるまで こうじょうに ＿＿。",
        "promptExtra": "(Mainichi kuruma de koujou ni ____. – Jeden Tag fahre ich mit dem Auto in die Fabrik.) Schreib nur das fehlende Verb in der ます-Form.",
        "placeholder": "Das fehlende Verb in Hiragana …",
        "accepted": [
          "いきます",
          "行きます"
        ],
        "solution": "いきます",
        "solutionRomaji": "ikimasu",
        "solutionDe": "(ich) gehe / fahre",
        "cat": "masu",
        "explanation": "Gewohnheit → Gegenwart: いきます.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l8-d2-v2",
        "num": "D2",
        "type": "freetext",
        "prompt": "Lücke füllen: きのう ろくじに うちに ＿＿。",
        "promptExtra": "(Kinou rokuji ni uchi ni ____. – Gestern bin ich um 6 Uhr nach Hause gegangen.) Schreib nur das fehlende Verb.",
        "placeholder": "Das fehlende Verb in Hiragana …",
        "accepted": [
          "かえりました",
          "帰りました",
          "きのう ろくじに うちに かえりました"
        ],
        "solution": "かえりました",
        "solutionRomaji": "kaerimashita",
        "solutionDe": "(ich) bin nach Hause gegangen",
        "cat": "masu",
        "explanation": "かえります → Vergangenheit かえりました.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Verben"
      },
      {
        "id": "l8-e1",
        "num": "E1",
        "type": "freetext",
        "prompt": "Übersetze: Nächstes Jahr gehe ich nach Japan.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "らいねん にほんへ いきます",
          "らいねん にほんに いきます",
          "わたしは らいねん にほんへ いきます",
          "わたしは らいねん にほんに いきます",
          "らいねん わたしは にほんへ いきます",
          "らいねん わたしは にほんに いきます",
          "来年日本へ行きます",
          "来年日本に行きます"
        ],
        "solution": "らいねん にほんへ いきます。",
        "solutionRomaji": "Rainen Nihon e ikimasu.",
        "solutionDe": "Nächstes Jahr gehe ich nach Japan.",
        "cat": "particle",
        "explanation": "Zeit + Ziel へ/に + いきます. らいねん braucht kein に.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "へ/に",
        "wordGroup": "Verben"
      },
      {
        "id": "l8-e2-v2",
        "num": "E2",
        "type": "freetext",
        "prompt": "Übersetze: Ich fahre mit dem Bus zur Firma.",
        "placeholder": "Deine Antwort in Hiragana/Katakana …",
        "accepted": [
          "バスで かいしゃに いきます",
          "バスで かいしゃへ いきます",
          "かいしゃに バスで いきます",
          "かいしゃへ バスで いきます",
          "わたしは バスで かいしゃに いきます",
          "わたしは バスで かいしゃへ いきます",
          "バスで会社に行きます",
          "バスで会社へ行きます"
        ],
        "solution": "バスで かいしゃに いきます。",
        "solutionRomaji": "Basu de kaisha ni ikimasu.",
        "solutionDe": "Ich fahre mit dem Bus zur Firma.",
        "cat": "particle",
        "explanation": "バス (Katakana) + で (Verkehrsmittel) + かいしゃ (kleines ゃ) + に/へ + いきます.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "へ/に",
        "wordGroup": "Verkehr"
      },
      {
        "id": "l8-e3",
        "num": "E3",
        "type": "freetext",
        "prompt": "Übersetze: Gestern bin ich nicht in die Fabrik gegangen.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "きのう こうじょうに いきませんでした",
          "きのう こうじょうへ いきませんでした",
          "わたしは きのう こうじょうに いきませんでした",
          "わたしは きのう こうじょうへ いきませんでした",
          "きのうは こうじょうに いきませんでした",
          "昨日工場に行きませんでした",
          "昨日工場へ行きませんでした"
        ],
        "solution": "きのう こうじょうに いきませんでした。",
        "solutionRomaji": "Kinou koujou ni ikimasen deshita.",
        "solutionDe": "Gestern bin ich nicht in die Fabrik gegangen.",
        "cat": "masu",
        "explanation": "きのう + こうじょう (zwei lange o) + に + いきませんでした (verneinte Vergangenheit).",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l8-f1",
        "num": "F",
        "type": "freetext",
        "prompt": "Fehler finden: でんしゃを なごやに いきます。",
        "promptExtra": "(Gemeint ist: «Ich fahre mit dem Zug nach Nagoya.») Schreib den Satz richtig.",
        "placeholder": "Der korrigierte Satz in Hiragana …",
        "accepted": [
          "でんしゃで なごやに いきます",
          "でんしゃで なごやへ いきます",
          "なごやに でんしゃで いきます",
          "なごやへ でんしゃで いきます",
          "電車で名古屋に行きます",
          "電車で名古屋へ行きます"
        ],
        "solution": "でんしゃで なごやに いきます。",
        "solutionRomaji": "Densha de Nagoya ni ikimasu.",
        "solutionDe": "Ich fahre mit dem Zug nach Nagoya.",
        "cat": "particle",
        "explanation": "Der Zug ist kein Objekt, sondern das Mittel: でんしゃで, nicht でんしゃを.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "へ/に",
        "wordGroup": "Verkehr"
      },
      {
        "id": "l8-g1",
        "num": "G",
        "type": "freeform",
        "prompt": "Freie Antwort (2 Sätze): Wie kommst du jeden Tag zur Arbeit, und wann fährst du nach Hause? Nenne ein Verkehrsmittel und sag, wohin du fährst und wann du nach Hause fährst.",
        "placeholder": "Deine zwei Sätze in Hiragana/Katakana …",
        "required": [
          {
            "label": "Verkehrsmittel (+ で) oder あるいて",
            "any": [
              "でんしゃで",
              "バスで",
              "くるまで",
              "じてんしゃで",
              "あるいて",
              "電車で",
              "車で",
              "自転車で",
              "歩いて"
            ],
            "hint": "Nenne ein Verkehrsmittel mit で, z. B. くるまで (kurumade), oder あるいて (zu Fuß).",
            "cat": "particle",
            "near": [
              {
                "match": [
                  "でんしやで",
                  "じてんしやで"
                ],
                "cat": "yoon",
                "hint": "Kleines ゃ: でんしゃ / じてんしゃ, nicht しや."
              },
              {
                "match": [
                  "くるまを",
                  "でんしゃを",
                  "バスを",
                  "じてんしゃを"
                ],
                "cat": "particle",
                "hint": "Verkehrsmittel bekommt で, nicht を."
              }
            ]
          },
          {
            "label": "Verb いきます",
            "any": [
              "いきます",
              "行きます"
            ],
            "hint": "Ein Satz braucht いきます (ikimasu), z. B. こうじょうに いきます.",
            "cat": "masu"
          },
          {
            "label": "Verb かえります",
            "any": [
              "かえります",
              "帰ります"
            ],
            "hint": "Ein Satz braucht かえります (kaerimasu), z. B. ごじに うちに かえります.",
            "cat": "masu"
          }
        ],
        "solution": "まいにち くるまで こうじょうに いきます。ごじに うちに かえります。",
        "solutionRomaji": "Mainichi kuruma de koujou ni ikimasu. Goji ni uchi ni kaerimasu.",
        "solutionDe": "Jeden Tag fahre ich mit dem Auto in die Fabrik. Um 5 Uhr fahre ich nach Hause.",
        "cat": "particle",
        "explanation": "Jeder sinnvolle Satz mit Verkehrsmittel + で, いきます und かえります zählt.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "へ/に",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l8-h1",
        "num": "H",
        "type": "freeform",
        "prompt": "Interview: いつ にほんに きますか。 (Itsu Nihon ni kimasu ka. – Wann kommen Sie nach Japan?) Schreib deine eigene Antwort in 2–3 Sätzen: wann, wohin, was du dort machst.",
        "placeholder": "Deine Antwort in Hiragana/Katakana …",
        "required": [
          {
            "label": "Zeitangabe",
            "any": [
              "らいねん",
              "ことし",
              "がつ",
              "来年",
              "今年",
              "月"
            ],
            "hint": "Sag, wann: z. B. らいねん (nächstes Jahr) oder ～がつ (Monat).",
            "cat": "interview"
          },
          {
            "label": "Ziel: にほん / なごや",
            "any": [
              "にほん",
              "なごや",
              "日本",
              "名古屋"
            ],
            "hint": "Nenne das Ziel: にほん oder なごや.",
            "cat": "interview"
          },
          {
            "label": "Verb いきます / きます",
            "any": [
              "いきます",
              "きます",
              "行きます",
              "来ます"
            ],
            "hint": "Antworte mit いきます (aus Deutschland gesehen) oder きます (aus Japan gesehen).",
            "cat": "masu"
          }
        ],
        "solution": "らいねん にほんに いきます。なごやの にほんごがっこうで べんきょうします。",
        "solutionRomaji": "Rainen Nihon ni ikimasu. Nagoya no nihongo gakkou de benkyou shimasu.",
        "solutionDe": "Nächstes Jahr gehe ich nach Japan. Ich lerne an einer Japanisch-Sprachschule in Nagoya.",
        "cat": "interview",
        "explanation": "Kurz und konkret: Zeit, Ziel, Zweck. Wenn das Interview schon in Japan stattfindet, sagst du きます.",
        "tag": "interview",
        "errorType": "Hör-/Leseverständnis",
        "grammar": "Interview",
        "wordGroup": "Interview-Phrasen"
      }
    ]
  },
  {
    "id": "l9",
    "label": "Lektion 9",
    "title": "Lektion 9 (Fr 13.11.) – で (Ort der Handlung) vs. に/へ (Ziel)",
    "reviewTags": [
      "grammar",
      "kana"
    ],
    "intro": "Wo passiert etwas, wohin gehst du? Ort der Handlung mit で, Ziel mit に/へ, Wohnort mit すみます + に. Dazu Wiederholung von Lektion 8 (Verkehrsmittel, いきます/かえります) und deine Schwachstellen: kleines ゃゅょ und lange Vokale.",
    "exercises": [
      {
        "id": "l9-a1-v2",
        "num": "A1",
        "type": "mc",
        "prompt": "Was bedeutet しんぶん (shinbun)?",
        "choices": [
          {
            "id": "zeitung",
            "label": "Zeitung"
          },
          {
            "id": "film",
            "label": "Film",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "tv",
            "label": "Fernseher",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "buch",
            "label": "Buch",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "zeitung",
        "cat": "vocab",
        "explanation": "しんぶん (shinbun) = Zeitung.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Alltag"
      },
      {
        "id": "l9-a2-v2",
        "num": "A2",
        "type": "mc",
        "prompt": "Was bedeutet かいます (kaimasu)?",
        "choices": [
          {
            "id": "kaufen",
            "label": "kaufen"
          },
          {
            "id": "lesen",
            "label": "lesen",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "sehen",
            "label": "sehen",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "gehen",
            "label": "gehen",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "kaufen",
        "cat": "vocab",
        "explanation": "かいます (kaimasu) = kaufen.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Verben"
      },
      {
        "id": "l9-a3",
        "num": "A3",
        "type": "mc",
        "prompt": "Wie schreibt man «Supermarkt» richtig?",
        "choices": [
          {
            "id": "hira",
            "label": "すうぱあ",
            "detail": "suupaa",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "short",
            "label": "スパー",
            "detail": "supaa",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "ok",
            "label": "スーパー",
            "detail": "suupaa"
          }
        ],
        "correct": "ok",
        "cat": "script",
        "explanation": "Lehnwort → Katakana. Lange Vokale schreibt man in Katakana mit ー: スーパー.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Alltag"
      },
      {
        "id": "l9-a4",
        "num": "A4",
        "type": "mc",
        "prompt": "Was bedeutet こうえん (kouen)?",
        "choices": [
          {
            "id": "park",
            "label": "Park"
          },
          {
            "id": "fabrik",
            "label": "Fabrik",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "flughafen",
            "label": "Flughafen",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "schule",
            "label": "Schule",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "park",
        "cat": "vocab",
        "explanation": "こうえん (kouen) = Park, mit langem o.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Orte"
      },
      {
        "id": "l9-b1-v2",
        "num": "B1",
        "type": "mc",
        "prompt": "レストラン＿ ひるごはんを たべます。",
        "promptExtra": "(Resutoran __ hirugohan o tabemasu. – Im Restaurant esse ich zu Mittag.) Welche Partikel?",
        "choices": [
          {
            "id": "de",
            "label": "で",
            "detail": "de"
          },
          {
            "id": "ni",
            "label": "に",
            "detail": "ni",
            "errorType": "Partikel"
          },
          {
            "id": "wo",
            "label": "を",
            "detail": "o",
            "errorType": "Partikel"
          },
          {
            "id": "no",
            "label": "の",
            "detail": "no",
            "errorType": "Partikel"
          }
        ],
        "correct": "de",
        "cat": "particle",
        "explanation": "Im Restaurant passiert etwas (essen) → Ort + で.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "に/で",
        "wordGroup": "Essen"
      },
      {
        "id": "l9-b2-v2",
        "num": "B2",
        "type": "mc",
        "prompt": "あした えき＿ いきます。",
        "promptExtra": "(Ashita eki __ ikimasu. – Morgen gehe ich zum Bahnhof.) Welche Partikel?",
        "choices": [
          {
            "id": "ni",
            "label": "に",
            "detail": "ni"
          },
          {
            "id": "de",
            "label": "で",
            "detail": "de",
            "errorType": "Partikel"
          },
          {
            "id": "wo",
            "label": "を",
            "detail": "o",
            "errorType": "Partikel"
          },
          {
            "id": "wa",
            "label": "は",
            "detail": "wa",
            "errorType": "Partikel"
          }
        ],
        "correct": "ni",
        "cat": "particle",
        "explanation": "Ziel einer Bewegung → に (oder へ).",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "へ/に",
        "wordGroup": "Verkehr"
      },
      {
        "id": "l9-b3",
        "num": "B3",
        "type": "mc",
        "prompt": "うち＿ テレビを みます。",
        "promptExtra": "(Uchi __ terebi o mimasu. – Zu Hause sehe ich fern.) Welche Partikel?",
        "choices": [
          {
            "id": "de",
            "label": "で",
            "detail": "de"
          },
          {
            "id": "ni",
            "label": "に",
            "detail": "ni",
            "errorType": "Partikel"
          },
          {
            "id": "e",
            "label": "へ",
            "detail": "e",
            "errorType": "Partikel"
          },
          {
            "id": "ga",
            "label": "が",
            "detail": "ga",
            "errorType": "Partikel"
          }
        ],
        "correct": "de",
        "cat": "particle",
        "explanation": "Fernsehen ist eine Tätigkeit an einem Ort → うちで. (うちに nur mit Bewegung: うちに かえります.)",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "に/で",
        "wordGroup": "Verben"
      },
      {
        "id": "l9-b4-v2",
        "num": "B4",
        "type": "mc",
        "prompt": "ごじに うち＿ かえります。",
        "promptExtra": "(Goji ni uchi __ kaerimasu. – Um 5 Uhr gehe ich nach Hause.) Welche Partikel?",
        "choices": [
          {
            "id": "ni",
            "label": "に",
            "detail": "ni"
          },
          {
            "id": "de",
            "label": "で",
            "detail": "de",
            "errorType": "Partikel"
          },
          {
            "id": "wo",
            "label": "を",
            "detail": "o",
            "errorType": "Partikel"
          },
          {
            "id": "ga",
            "label": "が",
            "detail": "ga",
            "errorType": "Partikel"
          }
        ],
        "correct": "ni",
        "cat": "particle",
        "explanation": "Nach Hause zurückkehren = Ziel → うちに かえります.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "へ/に",
        "wordGroup": "Verben"
      },
      {
        "id": "l9-b5-v2",
        "num": "B5",
        "type": "mc",
        "prompt": "Flughafen richtig schreiben:",
        "choices": [
          {
            "id": "kukou",
            "label": "くこう",
            "detail": "kukou",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "kuukou",
            "label": "くうこう",
            "detail": "kuukou"
          },
          {
            "id": "kuuko",
            "label": "くうこ",
            "detail": "kuuko",
            "errorType": "Kana-Schreibung/Verwechslung"
          }
        ],
        "correct": "kuukou",
        "cat": "long",
        "explanation": "くうこう (kuukou): zwei lange Vokale – くう und こう.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Lange Vokale",
        "wordGroup": "Verkehr"
      },
      {
        "id": "l9-c1",
        "num": "C1",
        "type": "builder_hand",
        "prompt": "Baue und schreibe «Bibliothek»: toshokan",
        "tiles": [
          "と",
          "し",
          "ょ",
          "よ",
          "か",
          "ん",
          "う",
          "ち"
        ],
        "targetKana": "としょかん",
        "targetRomaji": "toshokan",
        "targetDe": "Bibliothek",
        "cat": "yoon",
        "explanation": "と + しょ (kleines ょ) + か + ん.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l9-c2-v2",
        "num": "C2",
        "type": "builder_hand",
        "prompt": "Baue und schreibe «Film»: eiga",
        "tiles": [
          "え",
          "い",
          "が",
          "か",
          "け",
          "お",
          "ぎ",
          "う"
        ],
        "targetKana": "えいが",
        "targetRomaji": "eiga",
        "targetDe": "Film",
        "cat": "long",
        "explanation": "え + い + が: えい ist ein langes e.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Lange Vokale",
        "wordGroup": "Alltag"
      },
      {
        "id": "l9-d1",
        "num": "D1",
        "type": "freetext",
        "prompt": "Lücke füllen: まいにち こうじょう＿ はたらきます。",
        "promptExtra": "(Mainichi koujou __ hatarakimasu. – Jeden Tag arbeite ich in der Fabrik.) Schreib nur die fehlende Partikel.",
        "placeholder": "Eine Partikel in Hiragana …",
        "accepted": [
          "で"
        ],
        "solution": "で",
        "solutionRomaji": "de",
        "solutionDe": "in (Ort der Handlung)",
        "cat": "particle",
        "explanation": "Arbeiten ist eine Tätigkeit → Ort mit で: こうじょうで はたらきます.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "に/で",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l9-d2-v2",
        "num": "D2",
        "type": "freetext",
        "prompt": "Lücke füllen: きのう でんしゃで ほんを ＿＿。",
        "promptExtra": "(Kinou densha de hon o ____. – Gestern habe ich im Zug ein Buch gelesen.) Schreib nur das fehlende Verb.",
        "placeholder": "Das fehlende Verb in Hiragana …",
        "accepted": [
          "よみました",
          "読みました"
        ],
        "solution": "よみました",
        "solutionRomaji": "yomimashita",
        "solutionDe": "(ich) habe gelesen",
        "cat": "masu",
        "explanation": "よみます → Vergangenheit よみました.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Verkehr"
      },
      {
        "id": "l9-e1-v2",
        "num": "E1",
        "type": "freetext",
        "prompt": "Übersetze: Ich lese in der Bibliothek ein Buch.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "としょかんで ほんを よみます",
          "わたしは としょかんで ほんを よみます",
          "図書館で本を読みます"
        ],
        "solution": "としょかんで ほんを よみます。",
        "solutionRomaji": "Toshokan de hon o yomimasu.",
        "solutionDe": "Ich lese in der Bibliothek ein Buch.",
        "cat": "particle",
        "explanation": "Ort der Handlung + で. としょかん: kleines ょ, kein langes o.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "に/で",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l9-e2",
        "num": "E2",
        "type": "freetext",
        "prompt": "Übersetze: Am Wochenende sehe ich in Nagoya einen Film.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "しゅうまつ なごやで えいがを みます",
          "しゅうまつは なごやで えいがを みます",
          "しゅうまつに なごやで えいがを みます",
          "わたしは しゅうまつ なごやで えいがを みます",
          "わたしは しゅうまつは なごやで えいがを みます",
          "しゅうまつ わたしは なごやで えいがを みます",
          "週末名古屋で映画を見ます",
          "週末は名古屋で映画を見ます"
        ],
        "solution": "しゅうまつ なごやで えいがを みます。",
        "solutionRomaji": "Shuumatsu Nagoya de eiga o mimasu.",
        "solutionDe": "Am Wochenende sehe ich in Nagoya einen Film.",
        "cat": "particle",
        "explanation": "しゅうまつ (kleines ゅ + langes u) + なごやで (Ort der Handlung) + えいがを みます.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "に/で",
        "wordGroup": "Zeit/Tage"
      },
      {
        "id": "l9-e3",
        "num": "E3",
        "type": "freetext",
        "prompt": "Übersetze (Wiederholung L8): Gestern bin ich mit dem Zug zum Flughafen gefahren.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "きのう でんしゃで くうこうに いきました",
          "きのう でんしゃで くうこうへ いきました",
          "きのう くうこうに でんしゃで いきました",
          "きのう くうこうへ でんしゃで いきました",
          "わたしは きのう でんしゃで くうこうに いきました",
          "わたしは きのう でんしゃで くうこうへ いきました",
          "昨日電車で空港に行きました",
          "昨日電車で空港へ行きました"
        ],
        "solution": "きのう でんしゃで くうこうに いきました。",
        "solutionRomaji": "Kinou densha de kuukou ni ikimashita.",
        "solutionDe": "Gestern bin ich mit dem Zug zum Flughafen gefahren.",
        "cat": "particle",
        "explanation": "でんしゃ (kleines ゃ) + で (Mittel) + くうこう (zwei lange Vokale) + に (Ziel) + いきました.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "に/で",
        "wordGroup": "Verkehr"
      },
      {
        "id": "l9-f1-v2",
        "num": "F",
        "type": "freetext",
        "prompt": "Fehler finden: がっこうに にほんごを べんきょうします。",
        "promptExtra": "(Gemeint ist: «Ich lerne in der Schule Japanisch.») Schreib den Satz richtig.",
        "placeholder": "Der korrigierte Satz in Hiragana …",
        "accepted": [
          "がっこうで にほんごを べんきょうします",
          "わたしは がっこうで にほんごを べんきょうします",
          "学校で日本語を勉強します"
        ],
        "solution": "がっこうで にほんごを べんきょうします。",
        "solutionRomaji": "Gakkou de nihongo o benkyou shimasu.",
        "solutionDe": "Ich lerne in der Schule Japanisch.",
        "cat": "particle",
        "explanation": "In der Schule wird gelernt (Handlung) → がっこうで, nicht に.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "に/で",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l9-g1",
        "num": "G",
        "type": "freeform",
        "prompt": "Freie Antwort (2 Sätze): Was machst du am Wochenende? Ein Satz mit Ziel + いきます, ein Satz mit Ort + で + Tätigkeit (mit を).",
        "placeholder": "Deine zwei Sätze in Hiragana/Katakana …",
        "required": [
          {
            "label": "Ort + で",
            "any": [
              "うちで",
              "こうえんで",
              "としょかんで",
              "スーパーで",
              "レストランで",
              "なごやで",
              "まちで",
              "みせで",
              "家で",
              "公園で",
              "図書館で"
            ],
            "hint": "Nenne einen Ort mit で, z. B. うちで (uchi de) oder こうえんで (kouen de).",
            "cat": "particle",
            "near": [
              {
                "match": [
                  "としよかん"
                ],
                "cat": "yoon",
                "hint": "Kleines ょ: としょかん, nicht としよかん."
              },
              {
                "match": [
                  "こえん"
                ],
                "cat": "long",
                "hint": "Langes o: こうえん, nicht こえん."
              }
            ]
          },
          {
            "label": "Verb いきます",
            "any": [
              "いきます",
              "行きます"
            ],
            "hint": "Ein Satz braucht いきます (ikimasu) mit Ziel + に/へ.",
            "cat": "masu"
          },
          {
            "label": "Objekt mit を",
            "any": [
              "を"
            ],
            "hint": "Die Tätigkeit braucht ein Objekt mit を, z. B. えいがを みます (eiga o mimasu).",
            "cat": "wo"
          }
        ],
        "solution": "しゅうまつ スーパーに いきます。うちで えいがを みます。",
        "solutionRomaji": "Shuumatsu suupaa ni ikimasu. Uchi de eiga o mimasu.",
        "solutionDe": "Am Wochenende gehe ich in den Supermarkt. Zu Hause sehe ich einen Film.",
        "cat": "particle",
        "explanation": "Jeder sinnvolle Satz mit Ziel + に/へ + いきます und Ort + で + を + Verb zählt.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "に/で",
        "wordGroup": "Zeit/Tage"
      },
      {
        "id": "l9-h1",
        "num": "H",
        "type": "freeform",
        "prompt": "Interview: にほんで どこに すみますか。 (Nihon de doko ni sumimasu ka. – Wo werden Sie in Japan wohnen?) Schreib deine eigene Antwort in 1–2 Sätzen.",
        "placeholder": "Deine Antwort in Hiragana/Katakana …",
        "required": [
          {
            "label": "Ort (Stadt oder Wohnung)",
            "any": [
              "なごや",
              "名古屋",
              "とうきょう",
              "東京",
              "おおさか",
              "大阪",
              "アパート",
              "りょう",
              "寮"
            ],
            "hint": "Nenne einen Ort, z. B. なごや (Nagoya) oder アパート (apaato).",
            "cat": "interview"
          },
          {
            "label": "すみます mit に",
            "any": [
              "に すみます",
              "にすみます",
              "に住みます"
            ],
            "hint": "Der Wohnort bekommt に + すみます.",
            "cat": "particle",
            "near": [
              {
                "match": [
                  "で すみます",
                  "ですみます",
                  "で住みます"
                ],
                "cat": "particle",
                "hint": "Bei すみます steht der Wohnort mit に, nicht mit で."
              }
            ]
          }
        ],
        "solution": "なごやに すみます。がっこうの ちかくの アパートに すみます。",
        "solutionRomaji": "Nagoya ni sumimasu. Gakkou no chikaku no apaato ni sumimasu.",
        "solutionDe": "Ich werde in Nagoya wohnen. Ich wohne in einer Wohnung in der Nähe der Schule.",
        "cat": "interview",
        "explanation": "Kurz und konkret: Stadt + に すみます, dann ein Detail (Wohnheim りょう oder Wohnung アパート).",
        "tag": "interview",
        "errorType": "Hör-/Leseverständnis",
        "grammar": "Interview",
        "wordGroup": "Interview-Phrasen"
      }
    ]
  },
  {
    "id": "l10",
    "label": "Lektion 10",
    "title": "Lektion 10 (Mo 23.11.) – と (mit jemandem) und ひとりで",
    "reviewTags": [
      "grammar"
    ],
    "intro": "Mit wem machst du etwas? Person + と = mit, ひとりで = allein, Nomen と Nomen = und. Dazu Wiederholung von Lektion 9 (で für den Ort der Handlung, に/へ für das Ziel) und deine Schwachstellen: kleines ゃゅょ und lange Vokale.",
    "exercises": [
      {
        "id": "l10-a1-v2",
        "num": "A1",
        "type": "mc",
        "prompt": "Was bedeutet あそびます (asobimasu)?",
        "choices": [
          {
            "id": "zeit",
            "label": "Zeit verbringen, spielen"
          },
          {
            "id": "sprechen",
            "label": "sprechen",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "arbeiten",
            "label": "arbeiten",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "schlafen",
            "label": "schlafen",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "zeit",
        "cat": "vocab",
        "explanation": "あそびます (asobimasu) = Zeit verbringen, spielen, sich vergnügen.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Verben"
      },
      {
        "id": "l10-a2",
        "num": "A2",
        "type": "mc",
        "prompt": "Was bedeutet いっしょに (issho ni)?",
        "choices": [
          {
            "id": "allein",
            "label": "allein",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "zusammen",
            "label": "zusammen"
          },
          {
            "id": "jeden-tag",
            "label": "jeden Tag",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "morgen",
            "label": "morgen",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "zusammen",
        "cat": "vocab",
        "explanation": "いっしょに (issho ni) = zusammen. Allein = ひとりで.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Alltag"
      },
      {
        "id": "l10-a3-v2",
        "num": "A3",
        "type": "mc",
        "prompt": "Reise richtig schreiben:",
        "choices": [
          {
            "id": "ryokou",
            "label": "りょこう",
            "detail": "ryokou"
          },
          {
            "id": "riyokou",
            "label": "りよこう",
            "detail": "riyokou",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "ryoko",
            "label": "りょこ",
            "detail": "ryoko",
            "errorType": "Kana-Schreibung/Verwechslung"
          }
        ],
        "correct": "ryokou",
        "cat": "yoon",
        "explanation": "りょこう (ryokou): kleines ょ und langes o am Ende.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Alltag"
      },
      {
        "id": "l10-a4-v2",
        "num": "A4",
        "type": "mc",
        "prompt": "Was bedeutet ひるごはん (hirugohan)?",
        "choices": [
          {
            "id": "mittag",
            "label": "Mittagessen"
          },
          {
            "id": "frueh",
            "label": "Frühstück",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "abend",
            "label": "Abendessen",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "kantine",
            "label": "Kantine",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "mittag",
        "cat": "vocab",
        "explanation": "ひるごはん (hirugohan) = Mittagessen.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Essen"
      },
      {
        "id": "l10-b1",
        "num": "B1",
        "type": "mc",
        "prompt": "ともだち＿ えいがを みます。",
        "promptExtra": "(Tomodachi __ eiga o mimasu. – Ich sehe mit einem Freund einen Film.) Welche Partikel?",
        "choices": [
          {
            "id": "de",
            "label": "で",
            "detail": "de",
            "errorType": "Partikel"
          },
          {
            "id": "to",
            "label": "と",
            "detail": "to"
          },
          {
            "id": "ni",
            "label": "に",
            "detail": "ni",
            "errorType": "Partikel"
          },
          {
            "id": "o",
            "label": "を",
            "detail": "o",
            "errorType": "Partikel"
          }
        ],
        "correct": "to",
        "cat": "particle",
        "explanation": "Person, mit der du etwas tust → と: ともだちと えいがを みます.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "と (mit)",
        "wordGroup": "Verben"
      },
      {
        "id": "l10-b2-v2",
        "num": "B2",
        "type": "mc",
        "prompt": "うち＿ テレビを みます。",
        "promptExtra": "(Uchi __ terebi o mimasu. – Zu Hause sehe ich fern.) Welche Partikel?",
        "choices": [
          {
            "id": "ni",
            "label": "に",
            "detail": "ni",
            "errorType": "Partikel"
          },
          {
            "id": "to",
            "label": "と",
            "detail": "to",
            "errorType": "Partikel"
          },
          {
            "id": "de",
            "label": "で",
            "detail": "de"
          },
          {
            "id": "e",
            "label": "へ",
            "detail": "e",
            "errorType": "Partikel"
          }
        ],
        "correct": "de",
        "cat": "particle",
        "explanation": "Zu Hause passiert etwas (fernsehen) → Ort + で.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "に/で",
        "wordGroup": "Verben"
      },
      {
        "id": "l10-b3",
        "num": "B3",
        "type": "mc",
        "prompt": "ひとり＿ にほんに いきます。",
        "promptExtra": "(Hitori __ Nihon ni ikimasu. – Ich gehe allein nach Japan.) Welche Partikel?",
        "choices": [
          {
            "id": "to",
            "label": "と",
            "detail": "to",
            "errorType": "Partikel"
          },
          {
            "id": "de",
            "label": "で",
            "detail": "de"
          },
          {
            "id": "ni",
            "label": "に",
            "detail": "ni",
            "errorType": "Partikel"
          },
          {
            "id": "wa",
            "label": "は",
            "detail": "wa",
            "errorType": "Partikel"
          }
        ],
        "correct": "de",
        "cat": "particle",
        "explanation": "«Allein» ist eine feste Verbindung: ひとりで. Mit と bräuchtest du eine zweite Person.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "と (mit)",
        "wordGroup": "Verben"
      },
      {
        "id": "l10-b4",
        "num": "B4",
        "type": "mc",
        "prompt": "らいねん なごや＿ いきます。",
        "promptExtra": "(Rainen Nagoya __ ikimasu. – Nächstes Jahr gehe ich nach Nagoya.) Welche Partikel?",
        "choices": [
          {
            "id": "de",
            "label": "で",
            "detail": "de",
            "errorType": "Partikel"
          },
          {
            "id": "to",
            "label": "と",
            "detail": "to",
            "errorType": "Partikel"
          },
          {
            "id": "ni",
            "label": "に",
            "detail": "ni"
          },
          {
            "id": "o",
            "label": "を",
            "detail": "o",
            "errorType": "Partikel"
          }
        ],
        "correct": "ni",
        "cat": "particle",
        "explanation": "Bewegung zu einem Ziel → に (oder へ). で nur, wenn du dort etwas tust.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "へ/に",
        "wordGroup": "Orte"
      },
      {
        "id": "l10-c1",
        "num": "C1",
        "type": "builder_hand",
        "prompt": "Baue und schreibe «Kollege»: douryou",
        "tiles": [
          "ど",
          "う",
          "り",
          "ょ",
          "よ",
          "う",
          "こ",
          "ゃ"
        ],
        "targetKana": "どうりょう",
        "targetRomaji": "douryou",
        "targetDe": "Kollege",
        "cat": "yoon",
        "explanation": "ど + う + りょ (kleines ょ) + う.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l10-c2",
        "num": "C2",
        "type": "builder_hand",
        "prompt": "Baue und schreibe «Kantine»: shokudou",
        "tiles": [
          "し",
          "ょ",
          "よ",
          "く",
          "ど",
          "う",
          "つ",
          "ち"
        ],
        "targetKana": "しょくどう",
        "targetRomaji": "shokudou",
        "targetDe": "Kantine",
        "cat": "long",
        "explanation": "しょ (kleines ょ) + く + どう (langes o).",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Lange Vokale",
        "wordGroup": "Essen"
      },
      {
        "id": "l10-d1-v2",
        "num": "D1",
        "type": "freetext",
        "prompt": "Lücke füllen: せんせい＿ こうえんに いきます。",
        "promptExtra": "(Sensei __ kouen ni ikimasu. – Ich gehe mit dem Lehrer in den Park.) Schreib nur die fehlende Partikel.",
        "placeholder": "Eine Partikel in Hiragana …",
        "accepted": [
          "と"
        ],
        "solution": "と",
        "solutionRomaji": "to",
        "solutionDe": "mit",
        "cat": "particle",
        "explanation": "Mit einer Person → Person + と.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "と (mit)",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l10-d2-v2",
        "num": "D2",
        "type": "freetext",
        "prompt": "Lücke füllen: きのう にほんごで ＿＿。",
        "promptExtra": "(Kinou nihongo de ____. – Gestern habe ich auf Japanisch gesprochen.) Schreib nur das fehlende Verb.",
        "placeholder": "Das fehlende Verb in Hiragana …",
        "accepted": [
          "はなしました",
          "話しました"
        ],
        "solution": "はなしました",
        "solutionRomaji": "hanashimashita",
        "solutionDe": "(ich) habe gesprochen",
        "cat": "masu",
        "explanation": "はなします → Vergangenheit はなしました. にほんごで = auf Japanisch.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Verben"
      },
      {
        "id": "l10-e1-v2",
        "num": "E1",
        "type": "freetext",
        "prompt": "Übersetze: Ich esse mit Kollegen in der Kantine.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "どうりょうと しょくどうで たべます",
          "しょくどうで どうりょうと たべます",
          "わたしは どうりょうと しょくどうで たべます",
          "わたしは しょくどうで どうりょうと たべます",
          "どうりょうと いっしょに しょくどうで たべます",
          "しょくどうで どうりょうと いっしょに たべます",
          "どうりょうと しょくどうで ひるごはんを たべます",
          "同僚と食堂で食べます"
        ],
        "solution": "どうりょうと しょくどうで たべます。",
        "solutionRomaji": "Douryou to shokudou de tabemasu.",
        "solutionDe": "Ich esse mit Kollegen in der Kantine.",
        "cat": "particle",
        "explanation": "Person + と, Ort der Handlung + で. どうりょう und しょくどう: kleines ょ und lange o.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "と (mit)",
        "wordGroup": "Essen"
      },
      {
        "id": "l10-e2",
        "num": "E2",
        "type": "freetext",
        "prompt": "Übersetze: Nächstes Jahr gehe ich allein nach Japan.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "らいねん ひとりで にほんに いきます",
          "らいねん ひとりで にほんへ いきます",
          "らいねん にほんに ひとりで いきます",
          "らいねん にほんへ ひとりで いきます",
          "わたしは らいねん ひとりで にほんに いきます",
          "わたしは らいねん ひとりで にほんへ いきます",
          "来年一人で日本に行きます",
          "来年一人で日本へ行きます"
        ],
        "solution": "らいねん ひとりで にほんに いきます。",
        "solutionRomaji": "Rainen hitori de Nihon ni ikimasu.",
        "solutionDe": "Nächstes Jahr gehe ich allein nach Japan.",
        "cat": "particle",
        "explanation": "らいねん (Zeit) + ひとりで (allein) + にほんに (Ziel) + いきます.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "と (mit)",
        "wordGroup": "Verben"
      },
      {
        "id": "l10-f1",
        "num": "F",
        "type": "freetext",
        "prompt": "Fehler finden: ともだちで こうえんに いきます。",
        "promptExtra": "(Gemeint ist: «Ich gehe mit einem Freund in den Park.») Schreib den Satz richtig.",
        "placeholder": "Der korrigierte Satz in Hiragana …",
        "accepted": [
          "ともだちと こうえんに いきます",
          "ともだちと こうえんへ いきます",
          "こうえんに ともだちと いきます",
          "わたしは ともだちと こうえんに いきます",
          "ともだちと いっしょに こうえんに いきます",
          "友達と公園に行きます"
        ],
        "solution": "ともだちと こうえんに いきます。",
        "solutionRomaji": "Tomodachi to kouen ni ikimasu.",
        "solutionDe": "Ich gehe mit einem Freund in den Park.",
        "cat": "particle",
        "explanation": "Mit einer Person → と, nicht で. で steht für Ort der Handlung oder Mittel.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "と (mit)",
        "wordGroup": "Orte"
      },
      {
        "id": "l10-g1",
        "num": "G",
        "type": "freeform",
        "prompt": "Freie Antwort (2 Sätze): Was machst du am Wochenende und mit wem? Ein Satz mit Person + と (oder «allein»), ein Satz mit Ort + で + Tätigkeit (mit を).",
        "placeholder": "Deine zwei Sätze in Hiragana/Katakana …",
        "required": [
          {
            "label": "Person + と oder ひとりで",
            "any": [
              "ともだちと",
              "どうりょうと",
              "かぞくと",
              "せんせいと",
              "ひとりで",
              "友達と",
              "同僚と",
              "家族と",
              "一人で"
            ],
            "hint": "Sag, mit wem: z. B. ともだちと (tomodachi to) oder ひとりで (hitori de).",
            "cat": "particle",
            "near": [
              {
                "match": [
                  "ともだちで",
                  "どうりょうで",
                  "かぞくで"
                ],
                "cat": "particle",
                "hint": "Mit einer Person → と, nicht で."
              },
              {
                "match": [
                  "どうりよう",
                  "どりょう"
                ],
                "cat": "yoon",
                "hint": "どうりょう: langes o und kleines ょ."
              }
            ]
          },
          {
            "label": "Ort + で",
            "any": [
              "うちで",
              "こうえんで",
              "としょかんで",
              "スーパーで",
              "レストランで",
              "なごやで",
              "しょくどうで",
              "家で",
              "公園で",
              "図書館で"
            ],
            "hint": "Nenne einen Ort mit で, z. B. うちで (uchi de) oder レストランで (resutoran de).",
            "cat": "particle"
          },
          {
            "label": "Objekt mit を",
            "any": [
              "を"
            ],
            "hint": "Die Tätigkeit braucht ein Objekt mit を, z. B. えいがを みます (eiga o mimasu).",
            "cat": "wo"
          }
        ],
        "solution": "しゅうまつ ともだちと こうえんに いきます。レストランで ひるごはんを たべます。",
        "solutionRomaji": "Shuumatsu tomodachi to kouen ni ikimasu. Resutoran de hirugohan o tabemasu.",
        "solutionDe": "Am Wochenende gehe ich mit einem Freund in den Park. Im Restaurant esse ich zu Mittag.",
        "cat": "particle",
        "explanation": "Jeder sinnvolle Satz mit Person + と (oder «allein») und Ort + で + を + Verb zählt.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "と (mit)",
        "wordGroup": "Zeit/Tage"
      },
      {
        "id": "l10-h1",
        "num": "H",
        "type": "freeform",
        "prompt": "Interview: だれと にほんに きますか。 (Dare to Nihon ni kimasu ka. – Mit wem kommen Sie nach Japan?) Schreib deine eigene Antwort in 1–2 Sätzen.",
        "placeholder": "Deine Antwort in Hiragana/Katakana …",
        "required": [
          {
            "label": "Mit wem (ひとりで oder Person + と)",
            "any": [
              "ひとりで",
              "一人で",
              "ともだちと",
              "かぞくと",
              "友達と",
              "家族と"
            ],
            "hint": "Sag, mit wem du kommst, z. B. ひとりで (hitori de).",
            "cat": "interview",
            "near": [
              {
                "match": [
                  "ひとりと"
                ],
                "cat": "particle",
                "hint": "«Allein» heißt ひとりで, nicht ひとりと."
              }
            ]
          },
          {
            "label": "Verb いきます / きます",
            "any": [
              "いきます",
              "きます",
              "行きます",
              "来ます"
            ],
            "hint": "Antworte mit いきます (aus Deutschland gesehen) oder きます (aus Japan gesehen).",
            "cat": "masu"
          }
        ],
        "solution": "ひとりで いきます。なごやで にほんごを べんきょうします。",
        "solutionRomaji": "Hitori de ikimasu. Nagoya de nihongo o benkyou shimasu.",
        "solutionDe": "Ich komme allein. In Nagoya lerne ich Japanisch.",
        "cat": "interview",
        "explanation": "Kurz und klar: ひとりで + Verb, dann ein Satz, was du dort machst (Ort + で).",
        "tag": "interview",
        "errorType": "Hör-/Leseverständnis",
        "grammar": "Interview",
        "wordGroup": "Interview-Phrasen"
      }
    ]
  },
  {
    "id": "l11",
    "label": "Lektion 11",
    "title": "Lektion 11 (Mi 25.11.) – Verb + たいです (ich möchte …)",
    "reviewTags": [
      "grammar"
    ],
    "intro": "Wünsche und Pläne: Verbstamm (ます weg) + たいです = ich möchte … Dazu Wiederholung von Lektion 10 (と = mit, ひとりで = allein) und deine Schwachstellen: kleines ゃゅょ und lange Vokale.",
    "exercises": [
      {
        "id": "l11-a1-v2",
        "num": "A1",
        "type": "mc",
        "prompt": "Was bedeutet ゆめ (yume)?",
        "choices": [
          {
            "id": "traum",
            "label": "Traum"
          },
          {
            "id": "zukunft",
            "label": "Zukunft",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "firma",
            "label": "Firma",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "reise",
            "label": "Reise",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "traum",
        "cat": "vocab",
        "explanation": "ゆめ (yume) = Traum.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Alltag"
      },
      {
        "id": "l11-a2",
        "num": "A2",
        "type": "mc",
        "prompt": "Was bedeutet ぶひん (buhin)?",
        "choices": [
          {
            "id": "maschine",
            "label": "Maschine",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "firma",
            "label": "Firma",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "bauteil",
            "label": "Bauteil"
          },
          {
            "id": "kantine",
            "label": "Kantine",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "bauteil",
        "cat": "vocab",
        "explanation": "ぶひん (buhin) = Bauteil, Werkstück. ぶひんを つくります = Bauteile herstellen.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l11-a3",
        "num": "A3",
        "type": "mc",
        "prompt": "Firma richtig schreiben:",
        "choices": [
          {
            "id": "big",
            "label": "かいしや",
            "detail": "kaishiya",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "ok",
            "label": "かいしゃ",
            "detail": "kaisha"
          },
          {
            "id": "short",
            "label": "かしゃ",
            "detail": "kasha",
            "errorType": "Kana-Schreibung/Verwechslung"
          }
        ],
        "correct": "ok",
        "cat": "yoon",
        "explanation": "かいしゃ – das ゃ ist klein (しゃ = sha).",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l11-a4",
        "num": "A4",
        "type": "mc",
        "prompt": "Zukunft richtig schreiben:",
        "choices": [
          {
            "id": "short",
            "label": "しょらい",
            "detail": "shorai",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "big",
            "label": "しようらい",
            "detail": "shiyourai",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "ok",
            "label": "しょうらい",
            "detail": "shourai"
          }
        ],
        "correct": "ok",
        "cat": "long",
        "explanation": "しょうらい – kleines ょ und langes o (しょう).",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Lange Vokale",
        "wordGroup": "Alltag"
      },
      {
        "id": "l11-b1",
        "num": "B1",
        "type": "mc",
        "prompt": "にほんで はたらき＿＿＿。",
        "promptExtra": "(Nihon de hataraki ___. – Ich möchte in Japan arbeiten.) Welche Endung?",
        "choices": [
          {
            "id": "masu",
            "label": "ます",
            "detail": "masu",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "tai",
            "label": "たいです",
            "detail": "tai desu"
          },
          {
            "id": "mashita",
            "label": "ました",
            "detail": "mashita",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "masen",
            "label": "ません",
            "detail": "masen",
            "errorType": "Verbform/Konjugation"
          }
        ],
        "correct": "tai",
        "cat": "masu",
        "explanation": "Wunsch: Verbstamm + たいです. はたらきます → はたらき → はたらきたいです.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "〜たい",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l11-b2",
        "num": "B2",
        "type": "mc",
        "prompt": "Welche Form ist richtig? «Ich möchte Japanisch lernen.»",
        "choices": [
          {
            "id": "masutai",
            "label": "にほんごを べんきょうしますたいです",
            "detail": "nihongo o benkyou shimasu tai desu",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "taishimasu",
            "label": "にほんごを べんきょうたいします",
            "detail": "nihongo o benkyou tai shimasu",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "ok",
            "label": "にほんごを べんきょうしたいです",
            "detail": "nihongo o benkyou shitai desu"
          }
        ],
        "correct": "ok",
        "cat": "masu",
        "explanation": "べんきょうします → ます weg → べんきょうし → べんきょうしたいです.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "〜たい",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l11-b3",
        "num": "B3",
        "type": "mc",
        "prompt": "ふじさん＿ のぼりたいです。",
        "promptExtra": "(Fujisan __ noboritai desu. – Ich möchte auf den Fuji steigen.) Welche Partikel?",
        "choices": [
          {
            "id": "de",
            "label": "で",
            "detail": "de",
            "errorType": "Partikel"
          },
          {
            "id": "to",
            "label": "と",
            "detail": "to",
            "errorType": "Partikel"
          },
          {
            "id": "ni",
            "label": "に",
            "detail": "ni"
          },
          {
            "id": "kara",
            "label": "から",
            "detail": "kara",
            "errorType": "Partikel"
          }
        ],
        "correct": "ni",
        "cat": "particle",
        "explanation": "Ziel der Bewegung (hinauf) → に: ふじさんに のぼります.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "〜たい",
        "wordGroup": "Verben"
      },
      {
        "id": "l11-b4",
        "num": "B4",
        "type": "mc",
        "prompt": "どうりょう＿ ひるごはんを たべたいです。",
        "promptExtra": "(Douryou __ hirugohan o tabetai desu. – Ich möchte mit Kollegen zu Mittag essen.) Welche Partikel?",
        "choices": [
          {
            "id": "de",
            "label": "で",
            "detail": "de",
            "errorType": "Partikel"
          },
          {
            "id": "ni",
            "label": "に",
            "detail": "ni",
            "errorType": "Partikel"
          },
          {
            "id": "o",
            "label": "を",
            "detail": "o",
            "errorType": "Partikel"
          },
          {
            "id": "to",
            "label": "と",
            "detail": "to"
          }
        ],
        "correct": "to",
        "cat": "particle",
        "explanation": "Person, mit der du etwas tust → と (Lektion 10).",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "と (mit)",
        "wordGroup": "Essen"
      },
      {
        "id": "l11-c1",
        "num": "C1",
        "type": "builder_hand",
        "prompt": "Baue und schreibe «Anstellung finden»: shuushoku",
        "tiles": [
          "し",
          "ゅ",
          "ゆ",
          "う",
          "し",
          "ょ",
          "よ",
          "く"
        ],
        "targetKana": "しゅうしょく",
        "targetRomaji": "shuushoku",
        "targetDe": "Anstellung (Jobeinstieg)",
        "cat": "yoon",
        "explanation": "しゅ (kleines ゅ) + う (langes u) + しょ (kleines ょ) + く.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Alltag"
      },
      {
        "id": "l11-c2",
        "num": "C2",
        "type": "builder_hand",
        "prompt": "Baue und schreibe «geschickt, gut (in etwas)»: jouzu",
        "tiles": [
          "じ",
          "ょ",
          "よ",
          "う",
          "ず",
          "づ",
          "ち",
          "ゃ"
        ],
        "targetKana": "じょうず",
        "targetRomaji": "jouzu",
        "targetDe": "geschickt, gut",
        "cat": "long",
        "explanation": "じょ (kleines ょ) + う (langes o) + ず.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Lange Vokale",
        "wordGroup": "Alltag"
      },
      {
        "id": "l11-d1-v2",
        "num": "D1",
        "type": "freetext",
        "prompt": "Lücke füllen: なごやに ＿＿たいです。",
        "promptExtra": "(Nagoya ni ____tai desu. – Ich möchte in Nagoya wohnen.) Schreib nur den fehlenden Verbstamm.",
        "placeholder": "Der Verbstamm in Hiragana …",
        "accepted": [
          "すみ",
          "住み"
        ],
        "solution": "すみ",
        "solutionRomaji": "sumi",
        "solutionDe": "wohnen (Stamm von すみます)",
        "cat": "masu",
        "explanation": "すみます → Stamm すみ + たいです = すみたいです. Der Wohnort bekommt に.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "〜たい",
        "wordGroup": "Wohnen"
      },
      {
        "id": "l11-d2-v2",
        "num": "D2",
        "type": "freetext",
        "prompt": "Lücke füllen: こうじょうで くるまを ＿＿。",
        "promptExtra": "(Koujou de kuruma o ____. – In der Fabrik stelle ich Autos her.) Schreib nur das fehlende Verb.",
        "placeholder": "Das fehlende Verb in Hiragana …",
        "accepted": [
          "つくります",
          "作ります",
          "造ります"
        ],
        "solution": "つくります",
        "solutionRomaji": "tsukurimasu",
        "solutionDe": "(ich) stelle her",
        "cat": "masu",
        "explanation": "つくります = herstellen, machen.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "〜たい",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l11-e1",
        "num": "E1",
        "type": "freetext",
        "prompt": "Übersetze: Ich möchte mit einem Freund einen Film sehen.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "ともだちと えいがを みたいです",
          "ともだちと えいがが みたいです",
          "ともだちと いっしょに えいがを みたいです",
          "ともだちと いっしょに えいがが みたいです",
          "わたしは ともだちと えいがを みたいです",
          "わたしは ともだちと いっしょに えいがを みたいです",
          "友達と映画を見たいです",
          "友達と一緒に映画を見たいです"
        ],
        "solution": "ともだちと えいがを みたいです。",
        "solutionRomaji": "Tomodachi to eiga o mitai desu.",
        "solutionDe": "Ich möchte mit einem Freund einen Film sehen.",
        "cat": "masu",
        "explanation": "Person + と, Objekt + を, みます → み + たいです.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "〜たい",
        "wordGroup": "Verben"
      },
      {
        "id": "l11-e2-v2",
        "num": "E2",
        "type": "freetext",
        "prompt": "Übersetze: In Zukunft möchte ich in einer japanischen Firma arbeiten.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "しょうらい にほんの かいしゃで はたらきたいです",
          "わたしは しょうらい にほんの かいしゃで はたらきたいです",
          "しょうらい わたしは にほんの かいしゃで はたらきたいです",
          "しょうらい にほんの かいしゃで はたらきたい",
          "将来日本の会社で働きたいです",
          "しょうらい 日本の 会社で 働きたいです"
        ],
        "solution": "しょうらい にほんの かいしゃで はたらきたいです。",
        "solutionRomaji": "Shourai Nihon no kaisha de hatarakitai desu.",
        "solutionDe": "In Zukunft möchte ich in einer japanischen Firma arbeiten.",
        "cat": "masu",
        "explanation": "しょうらい (kleines ょ, langes o) + にほんの かいしゃ (kleines ゃ) + で + はたらき + たいです.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "〜たい",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l11-f1",
        "num": "F",
        "type": "freetext",
        "prompt": "Fehler finden: にほんで はたらきますたいです。",
        "promptExtra": "(Gemeint ist: «Ich möchte in Japan arbeiten.») Schreib den Satz richtig.",
        "placeholder": "Der korrigierte Satz in Hiragana …",
        "accepted": [
          "にほんで はたらきたいです",
          "わたしは にほんで はたらきたいです",
          "日本で働きたいです",
          "にほんで 働きたいです"
        ],
        "solution": "にほんで はたらきたいです。",
        "solutionRomaji": "Nihon de hatarakitai desu.",
        "solutionDe": "Ich möchte in Japan arbeiten.",
        "cat": "masu",
        "explanation": "たい hängt am Stamm, nicht an der ます-Form: はたらき + たいです.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "〜たい",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l11-g1",
        "num": "G",
        "type": "freeform",
        "prompt": "Freie Antwort (2 Sätze): Was möchtest du in Japan machen? Beide Sätze mit Verb + たいです, mindestens einer mit Ort + で und Objekt + を.",
        "placeholder": "Deine zwei Sätze in Hiragana/Katakana …",
        "required": [
          {
            "label": "Wunsch mit たいです",
            "any": [
              "たいです"
            ],
            "hint": "Verbstamm + たいです, z. B. はたらきたいです (hatarakitai desu).",
            "cat": "masu",
            "near": [
              {
                "match": [
                  "ますたい"
                ],
                "cat": "masu",
                "hint": "たい kommt an den Stamm: はたらき + たいです, nicht はたらきますたい."
              },
              {
                "match": [
                  "たい"
                ],
                "cat": "desu",
                "hint": "Im höflichen Gespräch fehlt です: …たいです."
              }
            ]
          },
          {
            "label": "Ort + で",
            "any": [
              "にほんで",
              "なごやで",
              "こうじょうで",
              "かいしゃで",
              "がっこうで",
              "しょくどうで",
              "日本で",
              "名古屋で",
              "工場で",
              "会社で",
              "学校で"
            ],
            "hint": "Nenne einen Ort der Tätigkeit mit で, z. B. なごやで (Nagoya de).",
            "cat": "particle",
            "near": [
              {
                "match": [
                  "にほんにはたらき",
                  "なごやにはたらき",
                  "かいしゃにはたらき",
                  "にほんにべんきょう",
                  "なごやにべんきょう"
                ],
                "cat": "particle",
                "hint": "Arbeiten/lernen ist eine Tätigkeit an einem Ort → で, nicht に."
              }
            ]
          },
          {
            "label": "Objekt mit を",
            "any": [
              "を"
            ],
            "hint": "Ein Objekt mit を, z. B. にほんごを べんきょうしたいです.",
            "cat": "wo"
          }
        ],
        "solution": "なごやで にほんごを べんきょうしたいです。こうじょうで ぶひんを つくりたいです。",
        "solutionRomaji": "Nagoya de nihongo o benkyou shitai desu. Koujou de buhin o tsukuritai desu.",
        "solutionDe": "Ich möchte in Nagoya Japanisch lernen. Ich möchte in einer Fabrik Bauteile herstellen.",
        "cat": "masu",
        "explanation": "Jeder sinnvolle Satz mit Ort + で, Objekt + を und Verbstamm + たいです zählt.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "〜たい",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l11-h1",
        "num": "H",
        "type": "freeform",
        "prompt": "Interview: にほんで なにを したいですか。 (Nihon de nani o shitai desu ka. – Was möchten Sie in Japan machen?) Schreib deine eigene Antwort in 1–2 Sätzen.",
        "placeholder": "Deine Antwort in Hiragana/Katakana …",
        "required": [
          {
            "label": "Wunsch mit たいです",
            "any": [
              "たいです"
            ],
            "hint": "Antworte mit Verbstamm + たいです, z. B. べんきょうしたいです.",
            "cat": "interview",
            "near": [
              {
                "match": [
                  "ますたい"
                ],
                "cat": "masu",
                "hint": "たい kommt an den Stamm: べんきょうし + たいです."
              }
            ]
          },
          {
            "label": "Was (Objekt mit を)",
            "any": [
              "を"
            ],
            "hint": "Sag, was du machen möchtest, mit を: にほんごを …",
            "cat": "wo"
          }
        ],
        "solution": "にほんごがっこうで にほんごを べんきょうしたいです。しょうらい にほんの かいしゃで はたらきたいです。",
        "solutionRomaji": "Nihongo gakkou de nihongo o benkyou shitai desu. Shourai Nihon no kaisha de hatarakitai desu.",
        "solutionDe": "Ich möchte an einer Sprachschule Japanisch lernen. In Zukunft möchte ich in einer japanischen Firma arbeiten.",
        "cat": "interview",
        "explanation": "Erst das Studium (Sprachschule = にほんごがっこう), dann das Ziel danach. Beides mit たいです.",
        "tag": "interview",
        "errorType": "Hör-/Leseverständnis",
        "grammar": "Interview",
        "wordGroup": "Interview-Phrasen"
      }
    ]
  },
  {
    "id": "l12",
    "label": "Lektion 12",
    "title": "Lektion 12 (Fr 27.11.) – から (weil) und どうして (warum)",
    "reviewTags": [
      "grammar"
    ],
    "intro": "Gründe nennen: Grund + から、Folge. Auf どうして … か antwortest du mit … からです. Dazu Wiederholung von Lektion 11 (Verbstamm + たいです), い- und な-Adjektive mit です und deine Schwachstellen: kleines ゃゅょ, lange Vokale, das い am Ende.",
    "exercises": [
      {
        "id": "l12-a1-v2",
        "num": "A1",
        "type": "mc",
        "prompt": "Was bedeutet ぶんか (bunka)?",
        "choices": [
          {
            "id": "kultur",
            "label": "Kultur"
          },
          {
            "id": "technik",
            "label": "Technik, Technologie",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "maschine",
            "label": "Maschine",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "firma",
            "label": "Firma",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "kultur",
        "cat": "vocab",
        "explanation": "ぶんか (bunka) = Kultur.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Alltag"
      },
      {
        "id": "l12-a2-v2",
        "num": "A2",
        "type": "mc",
        "prompt": "Was bedeutet なぜ (naze)?",
        "choices": [
          {
            "id": "wo",
            "label": "wo",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "warum",
            "label": "warum"
          },
          {
            "id": "wann",
            "label": "wann",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "wer",
            "label": "wer",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "warum",
        "cat": "vocab",
        "explanation": "なぜ (naze) = warum – etwas förmlicher als どうして, oft im Interview.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Alltag"
      },
      {
        "id": "l12-a3-v2",
        "num": "A3",
        "type": "mc",
        "prompt": "Was bedeutet きかい (kikai)?",
        "choices": [
          {
            "id": "maschine",
            "label": "Maschine"
          },
          {
            "id": "kultur",
            "label": "Kultur",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "technik",
            "label": "Technik, Technologie",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "firma",
            "label": "Firma",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "maschine",
        "cat": "vocab",
        "explanation": "きかい (kikai) = Maschine.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Alltag"
      },
      {
        "id": "l12-a4-v2",
        "num": "A4",
        "type": "mc",
        "prompt": "«Die Arbeit ist schwierig.» Welche Form ist richtig?",
        "choices": [
          {
            "id": "muzukashi",
            "label": "しごとは むずかしです",
            "detail": "Shigoto wa muzukashi desu",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "muzukashii",
            "label": "しごとは むずかしいです",
            "detail": "Shigoto wa muzukashii desu"
          },
          {
            "id": "muzukashiina",
            "label": "しごとは むずかしいなです",
            "detail": "Shigoto wa muzukashii na desu",
            "errorType": "Verbform/Konjugation"
          }
        ],
        "correct": "muzukashii",
        "cat": "iadj",
        "explanation": "むずかしい ist ein い-Adjektiv: Das い bleibt vor です, und es kommt kein な dazu.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Adjektive"
      },
      {
        "id": "l12-a5",
        "num": "A5",
        "type": "mc",
        "prompt": "«Japan ist sicher.» Welche Form ist richtig?",
        "choices": [
          {
            "id": "i",
            "label": "にほんは あんぜんいです",
            "detail": "Nihon wa anzen-i desu",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "na",
            "label": "にほんは あんぜんなです",
            "detail": "Nihon wa anzen na desu",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "ok",
            "label": "にほんは あんぜんです",
            "detail": "Nihon wa anzen desu"
          }
        ],
        "correct": "ok",
        "cat": "iadj",
        "explanation": "あんぜん ist ein な-Adjektiv: am Satzende direkt です, ohne い und ohne な.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Adjektive"
      },
      {
        "id": "l12-b1",
        "num": "B1",
        "type": "mc",
        "prompt": "«Weil ich in Japan arbeiten möchte, lerne ich Japanisch.» Welcher Satz ist richtig?",
        "choices": [
          {
            "id": "rev",
            "label": "にほんごを べんきょうしますから、にほんで はたらきたいです",
            "detail": "Nihongo o benkyou shimasu kara, Nihon de hatarakitai desu",
            "errorType": "Satzstellung"
          },
          {
            "id": "ok",
            "label": "にほんで はたらきたいですから、にほんごを べんきょうします",
            "detail": "Nihon de hatarakitai desu kara, nihongo o benkyou shimasu"
          },
          {
            "id": "front",
            "label": "から にほんで はたらきたいです、にほんごを べんきょうします",
            "detail": "Kara Nihon de hatarakitai desu, nihongo o benkyou shimasu",
            "errorType": "Satzstellung"
          }
        ],
        "correct": "ok",
        "cat": "particle",
        "explanation": "Der Grund steht vorne und から kommt direkt dahinter: Grund + から、Folge.",
        "tag": "grammar",
        "errorType": "Satzstellung",
        "grammar": "から (weil)",
        "wordGroup": "Alltag"
      },
      {
        "id": "l12-b2-v2",
        "num": "B2",
        "type": "mc",
        "prompt": "どうして にほんに いきたいですか。 — にほんで はたらきたい＿＿＿。",
        "promptExtra": "(Doushite Nihon ni ikitai desu ka. – Nihon de hatarakitai ___.) Welches Ende passt?",
        "choices": [
          {
            "id": "dekara",
            "label": "でから",
            "detail": "de kara",
            "errorType": "Partikel"
          },
          {
            "id": "karadesu",
            "label": "からです",
            "detail": "kara desu"
          },
          {
            "id": "todesu",
            "label": "とです",
            "detail": "to desu",
            "errorType": "Partikel"
          },
          {
            "id": "nidesu",
            "label": "にです",
            "detail": "ni desu",
            "errorType": "Partikel"
          }
        ],
        "correct": "karadesu",
        "cat": "particle",
        "explanation": "Antwort auf どうして: Grund + からです. たいからです ist ein fester Block.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "から (weil)",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l12-b3-v2",
        "num": "B3",
        "type": "mc",
        "prompt": "こうじょう＿ ぶひんを つくりたいです。",
        "promptExtra": "(Koujou __ buhin o tsukuritai desu. – In der Fabrik möchte ich Bauteile herstellen.) Welche Partikel?",
        "choices": [
          {
            "id": "ni",
            "label": "に",
            "detail": "ni",
            "errorType": "Partikel"
          },
          {
            "id": "to",
            "label": "と",
            "detail": "to",
            "errorType": "Partikel"
          },
          {
            "id": "de",
            "label": "で",
            "detail": "de"
          },
          {
            "id": "wo",
            "label": "を",
            "detail": "o",
            "errorType": "Partikel"
          }
        ],
        "correct": "de",
        "cat": "particle",
        "explanation": "In der Fabrik passiert etwas (herstellen) → Ort + で.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "に/で",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l12-c1",
        "num": "C1",
        "type": "builder_hand",
        "prompt": "Baue und schreibe «Technik»: gijutsu",
        "tiles": [
          "ぎ",
          "じ",
          "ゅ",
          "ゆ",
          "つ",
          "ち",
          "し",
          "ょ"
        ],
        "targetKana": "ぎじゅつ",
        "targetRomaji": "gijutsu",
        "targetDe": "Technik",
        "cat": "yoon",
        "explanation": "ぎ + じゅ (kleines ゅ) + つ.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Alltag"
      },
      {
        "id": "l12-c2",
        "num": "C2",
        "type": "builder_hand",
        "prompt": "Baue und schreibe «interessant»: omoshiroi",
        "tiles": [
          "お",
          "も",
          "し",
          "ろ",
          "い",
          "う",
          "ち",
          "る"
        ],
        "targetKana": "おもしろい",
        "targetRomaji": "omoshiroi",
        "targetDe": "interessant",
        "cat": "iadj",
        "explanation": "おもしろい – das い am Ende gehört zum Wort.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Adjektive"
      },
      {
        "id": "l12-d1",
        "num": "D1",
        "type": "freetext",
        "prompt": "Lücke füllen: にほんは あんぜん＿＿＿、なごやに すみたいです。",
        "promptExtra": "(Nihon wa anzen ___, Nagoya ni sumitai desu. – Weil Japan sicher ist, möchte ich in Nagoya wohnen.) Schreib nur die fehlenden Silben.",
        "placeholder": "Die fehlenden Silben in Hiragana …",
        "accepted": [
          "ですから"
        ],
        "solution": "ですから",
        "solutionRomaji": "desu kara",
        "solutionDe": "ist, weil … (Grund)",
        "cat": "particle",
        "explanation": "な-Adjektiv + です + から: あんぜんですから.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "から (weil)",
        "wordGroup": "Adjektive"
      },
      {
        "id": "l12-d2-v2",
        "num": "D2",
        "type": "freetext",
        "prompt": "Lücke füllen: こうじょうの しごとは ＿＿＿＿。",
        "promptExtra": "(Koujou no shigoto wa ____. – Die Arbeit in der Fabrik macht Spaß.) Schreib Adjektiv + です.",
        "placeholder": "Adjektiv + です in Hiragana …",
        "accepted": [
          "たのしいです",
          "楽しいです"
        ],
        "solution": "たのしいです",
        "solutionRomaji": "tanoshii desu",
        "solutionDe": "macht Spaß",
        "cat": "iadj",
        "explanation": "たのしい ist ein い-Adjektiv: Das い bleibt, dann です.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l12-e1",
        "num": "E1",
        "type": "freetext",
        "prompt": "Übersetze: Warum lernst du Japanisch?",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "どうして にほんごを べんきょうしますか",
          "なぜ にほんごを べんきょうしますか",
          "どうして にほんごを べんきょうしていますか",
          "なぜ にほんごを べんきょうしていますか",
          "どうして 日本語を 勉強しますか",
          "なぜ 日本語を 勉強しますか"
        ],
        "solution": "どうして にほんごを べんきょうしますか。",
        "solutionRomaji": "Doushite nihongo o benkyou shimasu ka.",
        "solutionDe": "Warum lernst du Japanisch?",
        "cat": "wo",
        "explanation": "Fragewort どうして vorne, Objekt + を, Frage mit か am Ende.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "を",
        "wordGroup": "Alltag"
      },
      {
        "id": "l12-e2",
        "num": "E2",
        "type": "freetext",
        "prompt": "Übersetze: Weil die Technik interessant ist, möchte ich in Japan arbeiten.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "ぎじゅつは おもしろいですから にほんで はたらきたいです",
          "にほんの ぎじゅつは おもしろいですから にほんで はたらきたいです",
          "ぎじゅつが おもしろいですから にほんで はたらきたいです",
          "にほんの ぎじゅつが おもしろいですから にほんで はたらきたいです",
          "ぎじゅつは おもしろいから にほんで はたらきたいです",
          "ぎじゅつが おもしろいから にほんで はたらきたいです",
          "にほんの ぎじゅつは おもしろいから にほんで はたらきたいです",
          "技術は面白いですから日本で働きたいです",
          "日本の技術は面白いですから日本で働きたいです"
        ],
        "solution": "ぎじゅつは おもしろいですから、にほんで はたらきたいです。",
        "solutionRomaji": "Gijutsu wa omoshiroi desu kara, Nihon de hatarakitai desu.",
        "solutionDe": "Weil die Technik interessant ist, möchte ich in Japan arbeiten.",
        "cat": "particle",
        "explanation": "Grund (おもしろいです) + から、dann der Wunsch mit で + たいです.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "から (weil)",
        "wordGroup": "Adjektive"
      },
      {
        "id": "l12-f1-v2",
        "num": "F",
        "type": "freetext",
        "prompt": "Fehler finden: にほんの ひとは しんせつなですから、なごやに すみたいです。",
        "promptExtra": "(Ein Wort ist falsch.) Schreib den ganzen Satz richtig.",
        "placeholder": "Der korrigierte Satz in Hiragana …",
        "accepted": [
          "にほんの ひとは しんせつですから なごやに すみたいです",
          "にほんの ひとは しんせつですから、なごやに すみたいです",
          "日本の人は親切ですから名古屋に住みたいです",
          "にほんの ひとは 親切ですから なごやに すみたいです"
        ],
        "solution": "にほんの ひとは しんせつですから、なごやに すみたいです。",
        "solutionRomaji": "Nihon no hito wa shinsetsu desu kara, Nagoya ni sumitai desu.",
        "solutionDe": "Weil die Menschen in Japan freundlich sind, möchte ich in Nagoya wohnen.",
        "cat": "desu",
        "explanation": "しんせつ ist ein な-Adjektiv: Vor です steht kein な. Also しんせつですから.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "から (weil)",
        "wordGroup": "Adjektive"
      },
      {
        "id": "l12-g1",
        "num": "G",
        "type": "freeform",
        "prompt": "Freie Antwort (1–2 Sätze): Warum möchtest du in Nagoya wohnen? Nenne einen Grund mit から und einen Wunsch mit たいです.",
        "placeholder": "Deine Sätze in Hiragana/Katakana …",
        "required": [
          {
            "label": "Grund mit から",
            "any": [
              "から"
            ],
            "hint": "Grund + から, z. B. あんぜんですから (anzen desu kara).",
            "cat": "particle"
          },
          {
            "label": "Wunsch mit たいです",
            "any": [
              "たいです"
            ],
            "hint": "Verbstamm + たいです, z. B. すみたいです (sumitai desu).",
            "cat": "masu",
            "near": [
              {
                "match": [
                  "ますたい"
                ],
                "cat": "masu",
                "hint": "たい kommt an den Stamm: すみ + たいです, nicht すみますたい."
              }
            ]
          }
        ],
        "solution": "なごやの ひとは しんせつですから、なごやに すみたいです。",
        "solutionRomaji": "Nagoya no hito wa shinsetsu desu kara, Nagoya ni sumitai desu.",
        "solutionDe": "Weil die Menschen in Nagoya freundlich sind, möchte ich in Nagoya wohnen.",
        "cat": "particle",
        "explanation": "Jeder sinnvolle Grund + から mit einem Wunsch + たいです zählt. すみます nimmt に.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "から (weil)",
        "wordGroup": "Wohnen"
      },
      {
        "id": "l12-h1",
        "num": "H",
        "type": "freeform",
        "prompt": "Interview: どうして にほんに いきたいですか。 (Doushite Nihon ni ikitai desu ka. – Warum möchten Sie nach Japan?) Schreib deine eigene Antwort in 1–2 Sätzen.",
        "placeholder": "Deine Antwort in Hiragana/Katakana …",
        "required": [
          {
            "label": "Grund mit から",
            "any": [
              "から"
            ],
            "hint": "Gib einen Grund mit から oder からです an.",
            "cat": "interview"
          },
          {
            "label": "Wunsch mit たい",
            "any": [
              "たい"
            ],
            "hint": "Sag, was du machen möchtest: Verbstamm + たい(です).",
            "cat": "masu",
            "near": [
              {
                "match": [
                  "ますたい"
                ],
                "cat": "masu",
                "hint": "たい kommt an den Stamm: はたらき + たいです."
              }
            ]
          }
        ],
        "solution": "にほんの ぎじゅつは おもしろいですから、にほんの こうじょうで はたらきたいです。それに、にほんは あんぜんですから、なごやに すみたいです。",
        "solutionRomaji": "Nihon no gijutsu wa omoshiroi desu kara, Nihon no koujou de hatarakitai desu. Sore ni, Nihon wa anzen desu kara, Nagoya ni sumitai desu.",
        "solutionDe": "Weil die japanische Technik interessant ist, möchte ich in einer japanischen Fabrik arbeiten. Außerdem ist Japan sicher, deshalb möchte ich in Nagoya wohnen.",
        "cat": "interview",
        "explanation": "Erst der Grund mit から, dann der Wunsch mit たいです. Ein persönlicher Grund (Beruf, Technik) wirkt im Interview am stärksten.",
        "tag": "interview",
        "errorType": "Hör-/Leseverständnis",
        "grammar": "Interview",
        "wordGroup": "Interview-Phrasen"
      }
    ]
  },
  {
    "id": "l13",
    "label": "Lektion 13",
    "title": "Lektion 13 (Mo 30.11.) – «aber» am Satzanfang, «schon» und «noch nicht»",
    "reviewTags": [
      "grammar",
      "vocab"
    ],
    "intro": "Gegensätze ausdrücken: zwei Sätze mit «aber» verbinden. Dazu «schon» / «noch nicht», Wiederholung von Lektion 12 (Grund + Folge), い- und な-Adjektive mit です und deine Schwachstellen: kleines ゃゅょ, lange Vokale, das い am Ende.",
    "exercises": [
      {
        "id": "l13-a1",
        "num": "A1",
        "type": "mc",
        "prompt": "Was bedeutet たくさん (takusan)?",
        "choices": [
          {
            "id": "zusammen",
            "label": "zusammen",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "immer",
            "label": "immer",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "viel",
            "label": "viel, viele"
          },
          {
            "id": "allein",
            "label": "allein",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "viel",
        "cat": "vocab",
        "explanation": "たくさん (takusan) = viel, viele.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Alltag"
      },
      {
        "id": "l13-a2",
        "num": "A2",
        "type": "mc",
        "prompt": "Was bedeutet いそがしい (isogashii)?",
        "choices": [
          {
            "id": "teuer",
            "label": "teuer",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "billig",
            "label": "billig",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "schwierig",
            "label": "schwierig",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "busy",
            "label": "beschäftigt, viel zu tun"
          }
        ],
        "correct": "busy",
        "cat": "vocab",
        "explanation": "いそがしい (isogashii) = beschäftigt. Ein い-Adjektiv: いそがしいです.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Adjektive"
      },
      {
        "id": "l13-a3",
        "num": "A3",
        "type": "mc",
        "prompt": "Was bedeutet はじめて (hajimete)?",
        "choices": [
          {
            "id": "morgen",
            "label": "morgen",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "first",
            "label": "zum ersten Mal"
          },
          {
            "id": "jedentag",
            "label": "jeden Tag",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "wochenende",
            "label": "am Wochenende",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "first",
        "cat": "vocab",
        "explanation": "はじめて (hajimete) = zum ersten Mal. Kennst du aus はじめまして.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Alltag"
      },
      {
        "id": "l13-a4",
        "num": "A4",
        "type": "mc",
        "prompt": "Was bedeutet いちがつ (ichigatsu)?",
        "choices": [
          {
            "id": "montag",
            "label": "Montag",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "einmonat",
            "label": "ein Monat",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "juli",
            "label": "Juli",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "januar",
            "label": "Januar"
          }
        ],
        "correct": "januar",
        "cat": "vocab",
        "explanation": "いち (1) + がつ (Monat) = Januar. Ein Monat lang heißt dagegen いっかげつ.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Alltag"
      },
      {
        "id": "l13-b1",
        "num": "B1",
        "type": "mc",
        "prompt": "わたしの アパートは ちいさいです。＿＿、えきに ちかいです。",
        "promptExtra": "(Watashi no apaato wa chiisai desu. __, eki ni chikai desu. – Meine Wohnung ist klein. Aber sie liegt nah am Bahnhof.) Welches Wort passt?",
        "choices": [
          {
            "id": "to",
            "label": "と",
            "detail": "to",
            "errorType": "Partikel"
          },
          {
            "id": "demo",
            "label": "でも",
            "detail": "demo"
          },
          {
            "id": "e",
            "label": "へ",
            "detail": "e",
            "errorType": "Partikel"
          },
          {
            "id": "wo",
            "label": "を",
            "detail": "o",
            "errorType": "Partikel"
          }
        ],
        "correct": "demo",
        "cat": "particle",
        "explanation": "«Aber» am Anfang des zweiten Satzes: Satz。でも、Satz。",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "でも",
        "wordGroup": "Verkehr"
      },
      {
        "id": "l13-b2",
        "num": "B2",
        "type": "mc",
        "prompt": "にほんは あんぜんです＿＿、にほんに すみたいです。",
        "promptExtra": "(Nihon wa anzen desu __, Nihon ni sumitai desu. – Weil Japan sicher ist, möchte ich in Japan wohnen.) Was passt?",
        "choices": [
          {
            "id": "no",
            "label": "の",
            "detail": "no",
            "errorType": "Partikel"
          },
          {
            "id": "e",
            "label": "へ",
            "detail": "e",
            "errorType": "Partikel"
          },
          {
            "id": "kara",
            "label": "から",
            "detail": "kara"
          },
          {
            "id": "wo",
            "label": "を",
            "detail": "o",
            "errorType": "Partikel"
          }
        ],
        "correct": "kara",
        "cat": "particle",
        "explanation": "Wiederholung Lektion 12: Grund + から、Folge.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "から (weil)",
        "wordGroup": "Wohnen"
      },
      {
        "id": "l13-b3",
        "num": "B3",
        "type": "mc",
        "prompt": "＿＿ きっぷを かいました。",
        "promptExtra": "(__ kippu o kaimashita. – Ich habe die Fahrkarte schon gekauft.) Welches Wort passt?",
        "choices": [
          {
            "id": "dare",
            "label": "だれ",
            "detail": "dare",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "mada",
            "label": "まだ",
            "detail": "mada",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "itsu",
            "label": "いつ",
            "detail": "itsu",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "mou",
            "label": "もう",
            "detail": "mou"
          }
        ],
        "correct": "mou",
        "cat": "vocab",
        "explanation": "«schon» = もう, meist mit Vergangenheit (〜ました). «noch nicht» wäre まだ.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "もう/まだ",
        "wordGroup": "Alltag"
      },
      {
        "id": "l13-c1",
        "num": "C1",
        "type": "builder_hand",
        "prompt": "Baue und schreibe «ein bisschen, etwas»: chotto",
        "tiles": [
          "ち",
          "ょ",
          "よ",
          "っ",
          "つ",
          "と",
          "し",
          "ゃ"
        ],
        "targetKana": "ちょっと",
        "targetRomaji": "chotto",
        "targetDe": "ein bisschen",
        "cat": "yoon",
        "explanation": "ち + kleines ょ = ちょ, dann kleines っ (Pause) und と.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Alltag"
      },
      {
        "id": "l13-c2",
        "num": "C2",
        "type": "builder_hand",
        "prompt": "Baue und schreibe «teuer, hoch»: takai",
        "tiles": [
          "た",
          "か",
          "い",
          "う",
          "き",
          "だ",
          "が",
          "こ"
        ],
        "targetKana": "たかい",
        "targetRomaji": "takai",
        "targetDe": "teuer, hoch",
        "cat": "iadj",
        "explanation": "たかい – das い am Ende gehört zum い-Adjektiv und fällt nie weg.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Adjektive"
      },
      {
        "id": "l13-d1",
        "num": "D1",
        "type": "freetext",
        "prompt": "Lücke füllen: なごやの アパートは ＿＿＿＿。",
        "promptExtra": "(Nagoya no apaato wa ____. – Die Wohnungen in Nagoya sind billig.) Schreib Adjektiv + です.",
        "placeholder": "Adjektiv + です in Hiragana …",
        "accepted": [
          "やすいです",
          "安いです"
        ],
        "solution": "やすいです",
        "solutionRomaji": "yasui desu",
        "solutionDe": "sind billig",
        "cat": "iadj",
        "explanation": "やすい ist ein い-Adjektiv: Das い bleibt, dann です.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Adjektive"
      },
      {
        "id": "l13-d2",
        "num": "D2",
        "type": "freetext",
        "prompt": "Lücke füllen: どうりょうは ＿＿＿＿。",
        "promptExtra": "(Douryou wa ____. – Meine Kollegen sind freundlich.) Schreib Adjektiv + です.",
        "placeholder": "Adjektiv + です in Hiragana …",
        "accepted": [
          "しんせつです",
          "親切です"
        ],
        "solution": "しんせつです",
        "solutionRomaji": "shinsetsu desu",
        "solutionDe": "sind freundlich",
        "cat": "iadj",
        "explanation": "しんせつ ist ein な-Adjektiv: am Satzende direkt です, ohne な und ohne い.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l13-e1",
        "num": "E1",
        "type": "freetext",
        "prompt": "Übersetze (zwei Sätze): Japanisch ist schwierig. Aber es macht Spaß.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "にほんごは むずかしいです。でも、たのしいです。",
          "にほんごは むずかしいです でも たのしいです",
          "にほんごは むずかしいですが たのしいです",
          "にほんごは むずかしいです。でも、おもしろいです。",
          "日本語は難しいです。でも、楽しいです。",
          "日本語は難しいですが楽しいです"
        ],
        "solution": "にほんごは むずかしいです。でも、たのしいです。",
        "solutionRomaji": "Nihongo wa muzukashii desu. Demo, tanoshii desu.",
        "solutionDe": "Japanisch ist schwierig. Aber es macht Spaß.",
        "cat": "iadj",
        "explanation": "Zwei い-Adjektive mit です, verbunden durch でも am Anfang des zweiten Satzes. Das い bleibt jeweils stehen.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Adjektive"
      },
      {
        "id": "l13-e2",
        "num": "E2",
        "type": "freetext",
        "prompt": "Übersetze: Weil ich in Japan arbeiten möchte, lerne ich jeden Tag Japanisch.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "にほんで はたらきたいですから、まいにち にほんごを べんきょうします。",
          "にほんで はたらきたいから、まいにち にほんごを べんきょうします。",
          "にほんで はたらきたいですから、まいにち にほんごを べんきょうしています。",
          "にほんで はたらきたいから、まいにち にほんごを べんきょうしています。",
          "日本で働きたいですから、毎日日本語を勉強します。",
          "日本で働きたいから、毎日日本語を勉強します。"
        ],
        "solution": "にほんで はたらきたいですから、まいにち にほんごを べんきょうします。",
        "solutionRomaji": "Nihon de hatarakitai desu kara, mainichi nihongo o benkyou shimasu.",
        "solutionDe": "Weil ich in Japan arbeiten möchte, lerne ich jeden Tag Japanisch.",
        "cat": "particle",
        "explanation": "Grund (はたらきたいです) + から、dann die Folge. Ort der Handlung mit で, Objekt mit を.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "でも",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l13-f1",
        "num": "F",
        "type": "freetext",
        "prompt": "Fehler finden: しよくどうで ひるごはんを たべます。",
        "promptExtra": "(Ein Wort ist falsch geschrieben.) Schreib den ganzen Satz richtig.",
        "placeholder": "Der korrigierte Satz in Hiragana …",
        "accepted": [
          "しょくどうで ひるごはんを たべます",
          "食堂で昼ご飯を食べます",
          "食堂で ひるごはんを たべます"
        ],
        "solution": "しょくどうで ひるごはんを たべます。",
        "solutionRomaji": "Shokudou de hirugohan o tabemasu.",
        "solutionDe": "Ich esse in der Kantine zu Mittag.",
        "cat": "yoon",
        "explanation": "Kantine = しょくどう: kleines ょ (sho), nicht よ in voller Größe (shi-yo).",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Essen"
      },
      {
        "id": "l13-g1",
        "num": "G",
        "type": "freeform",
        "prompt": "Freie Antwort (2 Sätze): Schreib über deine Arbeit oder dein Japanischlernen. Erst etwas Schwieriges oder Anstrengendes, dann mit «aber» etwas Positives.",
        "placeholder": "Deine Sätze in Hiragana/Katakana …",
        "required": [
          {
            "label": "«aber» (Satzanfang oder ですが)",
            "any": [
              "でも",
              "ですが",
              "ますが"
            ],
            "hint": "Zweiter Satz beginnt mit でも、 oder du verbindest mit 〜ですが、.",
            "cat": "particle"
          },
          {
            "label": "Satzende mit です oder ます",
            "any": [
              "です",
              "ます"
            ],
            "hint": "Höflich enden: Adjektiv + です oder Verb + ます.",
            "cat": "desu"
          }
        ],
        "solution": "しごとは いそがしいです。でも、まいにち にほんごを べんきょうします。",
        "solutionRomaji": "Shigoto wa isogashii desu. Demo, mainichi nihongo o benkyou shimasu.",
        "solutionDe": "Die Arbeit ist stressig. Aber ich lerne jeden Tag Japanisch.",
        "cat": "particle",
        "explanation": "Jeder sinnvolle Gegensatz mit でも oder ですが zählt. Achte bei い-Adjektiven auf das い vor です.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "でも",
        "wordGroup": "Adjektive"
      },
      {
        "id": "l13-h1",
        "num": "H",
        "type": "freeform",
        "prompt": "Interview: にほんに いったことが ありますか。 (Nihon ni itta koto ga arimasu ka. – Waren Sie schon einmal in Japan?) Schreib deine eigene Antwort in 1–2 Sätzen.",
        "placeholder": "Deine Antwort in Hiragana/Katakana …",
        "required": [
          {
            "label": "Ja oder Nein",
            "any": [
              "はい",
              "いいえ"
            ],
            "hint": "Beginne mit はい (ja) oder いいえ (nein).",
            "cat": "interview"
          },
          {
            "label": "Dein Plan mit いきます / きます",
            "any": [
              "いきます",
              "きます",
              "いきました",
              "きました"
            ],
            "hint": "Sag, wann du nach Japan gehst: Zeit + に + Ort + に いきます.",
            "cat": "interview"
          }
        ],
        "solution": "いいえ、まだ ありません。でも、いちがつに はじめて なごやに いきます。",
        "solutionRomaji": "Iie, mada arimasen. Demo, ichigatsu ni hajimete Nagoya ni ikimasu.",
        "solutionDe": "Nein, noch nicht. Aber im Januar fahre ich zum ersten Mal nach Nagoya.",
        "cat": "interview",
        "explanation": "Kurz antworten (いいえ、まだ ありません), dann mit でも positiv weiter: dein konkreter Plan zeigt Motivation.",
        "tag": "interview",
        "errorType": "Hör-/Leseverständnis",
        "grammar": "Interview",
        "wordGroup": "Interview-Phrasen"
      }
    ]
  },
  {
    "id": "l14",
    "label": "Lektion 14",
    "title": "Lektion 14 – あります und います",
    "reviewTags": [
      "grammar",
      "vocab",
      "kana"
    ],
    "intro": "Es gibt Dinge, und es gibt Lebewesen. Dinge: Ort + に + Ding + が + あります. Menschen und Tiere: Ort + に + が + います. Dazu Wiederholung von で (Ort der Handlung), kleines っ und きょう.",
    "exercises": [
      {
        "id": "l14-a1",
        "num": "A1",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet ねこ (neko)?",
        "choices": [
          {
            "id": "vogel",
            "label": "Vogel",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "katze",
            "label": "Katze"
          },
          {
            "id": "fisch",
            "label": "Fisch",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "pferd",
            "label": "Pferd",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "katze",
        "cat": "vocab",
        "explanation": "ねこ (neko) = Katze. Ein Tier, also später mit います.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Verben"
      },
      {
        "id": "l14-a2",
        "num": "A2",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet かばん (kaban)?",
        "choices": [
          {
            "id": "tisch",
            "label": "Tisch",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "fenster",
            "label": "Fenster",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "tasche",
            "label": "Tasche"
          },
          {
            "id": "stuhl",
            "label": "Stuhl",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "tasche",
        "cat": "vocab",
        "explanation": "かばん (kaban) = Tasche. Ein Ding, also mit あります.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Verben"
      },
      {
        "id": "l14-a3",
        "num": "A3",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet かさ (kasa)?",
        "choices": [
          {
            "id": "schirm",
            "label": "Regenschirm"
          },
          {
            "id": "hut",
            "label": "Hut",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "mantel",
            "label": "Mantel",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "schuh",
            "label": "Schuh",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "schirm",
        "cat": "vocab",
        "explanation": "かさ (kasa) = Regenschirm.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Alltag"
      },
      {
        "id": "l14-a4",
        "num": "A4",
        "type": "mc",
        "tag": "kanji",
        "prompt": "Was bedeutet das Kanji 木?",
        "choices": [
          {
            "id": "wasser",
            "label": "Wasser",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "feuer",
            "label": "Feuer",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "gold",
            "label": "Gold",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "baum",
            "label": "Baum"
          }
        ],
        "correct": "baum",
        "cat": "vocab",
        "explanation": "木 (ki) = Baum. Du siehst es auch in もくようび, dem Donnerstag.",
        "errorType": "Kanji-Lesung",
        "grammar": "Kanji",
        "wordGroup": "Kanji"
      },
      {
        "id": "l14-b1",
        "num": "B1",
        "type": "mc",
        "tag": "grammar",
        "prompt": "へやに つくえが ＿＿。",
        "promptExtra": "(Heya ni tsukue ga ____. – Im Zimmer gibt es einen Tisch.) Welches Verb?",
        "choices": [
          {
            "id": "kau",
            "label": "かいます",
            "detail": "kaimasu",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "aru",
            "label": "あります",
            "detail": "arimasu"
          },
          {
            "id": "nomu",
            "label": "のみます",
            "detail": "nomimasu",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "yomu",
            "label": "よみます",
            "detail": "yomimasu",
            "errorType": "Verbform/Konjugation"
          }
        ],
        "correct": "aru",
        "cat": "masu",
        "explanation": "Tische und andere Dinge: が あります. います wäre für Menschen und Tiere.",
        "errorType": "Verbform/Konjugation",
        "grammar": "あります/います",
        "wordGroup": "Wohnen"
      },
      {
        "id": "l14-b2",
        "num": "B2",
        "type": "mc",
        "tag": "grammar",
        "prompt": "こうえんに こどもが ＿＿。",
        "promptExtra": "(Kouen ni kodomo ga ____. – Im Park sind Kinder.) Welches Verb?",
        "choices": [
          {
            "id": "neru",
            "label": "ねます",
            "detail": "nemasu",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "kuru",
            "label": "きます",
            "detail": "kimasu",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "oku",
            "label": "おきます",
            "detail": "okimasu",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "iru",
            "label": "います",
            "detail": "imasu"
          }
        ],
        "correct": "iru",
        "cat": "masu",
        "explanation": "Kinder sind Lebewesen: が います. Dinge stehen mit あります.",
        "errorType": "Verbform/Konjugation",
        "grammar": "あります/います",
        "wordGroup": "Orte"
      },
      {
        "id": "l14-b3",
        "num": "B3",
        "type": "mc",
        "tag": "grammar",
        "prompt": "わたしは としょかん＿ べんきょうします。",
        "promptExtra": "(Watashi wa toshokan __ benkyou shimasu. – Ich lerne in der Bibliothek.) Welche Partikel? Wiederholung: Ort der Handlung.",
        "choices": [
          {
            "id": "e",
            "label": "へ",
            "detail": "e",
            "errorType": "Partikel"
          },
          {
            "id": "o",
            "label": "を",
            "detail": "o",
            "errorType": "Partikel"
          },
          {
            "id": "de",
            "label": "で",
            "detail": "de"
          },
          {
            "id": "to",
            "label": "と",
            "detail": "to",
            "errorType": "Partikel"
          }
        ],
        "correct": "de",
        "cat": "particle",
        "explanation": "Wo du etwas tust: で. へ/に wäre das Ziel einer Bewegung.",
        "errorType": "Partikel",
        "grammar": "に/で",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l14-c1",
        "num": "C1",
        "type": "builder_hand",
        "tag": "kana",
        "prompt": "Baue und schreibe «Zeitschrift»: zasshi",
        "tiles": [
          "ざ",
          "っ",
          "つ",
          "し",
          "す",
          "じ",
          "や",
          "よ"
        ],
        "targetKana": "ざっし",
        "targetRomaji": "zasshi",
        "targetDe": "Zeitschrift",
        "cat": "sokuon",
        "explanation": "ざっし – kleines っ vor し, kurze Pause. Ein großes つ wäre «tsu».",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines っ",
        "wordGroup": "Alltag"
      },
      {
        "id": "l14-c2",
        "num": "C2",
        "type": "builder_hand",
        "tag": "kana",
        "prompt": "Baue und schreibe «Klassenzimmer»: kyoushitsu",
        "tiles": [
          "き",
          "ょ",
          "よ",
          "う",
          "し",
          "つ",
          "ち",
          "く"
        ],
        "targetKana": "きょうしつ",
        "targetRomaji": "kyoushitsu",
        "targetDe": "Klassenzimmer",
        "cat": "yoon",
        "explanation": "き + kleines ょ + う (langes o) + しつ. Mit großem よ liest man es falsch.",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l14-d1",
        "num": "D1",
        "type": "freetext",
        "tag": "vocab",
        "prompt": "Lücke füllen: まいにち としょかんで ＿＿を よみます。",
        "promptExtra": "(Mainichi toshokan de ____ o yomimasu. – Ich lese jeden Tag in der Bibliothek die Zeitung.)",
        "placeholder": "Das fehlende Wort in Hiragana …",
        "accepted": [
          "しんぶん",
          "新聞"
        ],
        "solution": "しんぶん",
        "solutionRomaji": "shinbun",
        "solutionDe": "Zeitung",
        "cat": "vocab",
        "explanation": "しんぶん (shinbun) = Zeitung. Das を markiert, was du liest.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l14-d2",
        "num": "D2",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Lücke füllen: かのじょは ピアノが ＿＿。",
        "promptExtra": "(Kanojo wa piano ga ____. – Sie kann gut Klavier spielen.) Schreib das Wort mit です.",
        "placeholder": "Wort + です in Hiragana …",
        "accepted": [
          "じょうずです",
          "上手です"
        ],
        "solution": "じょうずです",
        "solutionRomaji": "jouzu desu",
        "solutionDe": "ist gut in",
        "cat": "desu",
        "explanation": "じょうず ist ein な-Wort: direkt です, ohne な und ohne い. が markiert die Fähigkeit.",
        "errorType": "Verbform/Konjugation",
        "grammar": "です",
        "wordGroup": "Alltag"
      },
      {
        "id": "l14-e1",
        "num": "E1",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Übersetze: Im Garten gibt es einen Teich.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "にわに いけが あります",
          "にわにいけがあります",
          "庭に池があります"
        ],
        "solution": "にわに いけが あります。",
        "solutionRomaji": "Niwa ni ike ga arimasu.",
        "solutionDe": "Im Garten gibt es einen Teich.",
        "cat": "masu",
        "explanation": "Ort + に, Ding + が, dann あります. Ein Teich ist kein Lebewesen.",
        "errorType": "Verbform/Konjugation",
        "grammar": "あります/います",
        "wordGroup": "Verben"
      },
      {
        "id": "l14-e2",
        "num": "E2",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Übersetze: Im Auto ist ein Hund.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "くるまに いぬが います",
          "くるまにいぬがいます",
          "車に犬がいます"
        ],
        "solution": "くるまに いぬが います。",
        "solutionRomaji": "Kuruma ni inu ga imasu.",
        "solutionDe": "Im Auto ist ein Hund.",
        "cat": "masu",
        "explanation": "Ein Hund lebt: います, nicht あります. Ort weiter mit に.",
        "errorType": "Verbform/Konjugation",
        "grammar": "あります/います",
        "wordGroup": "Verben"
      },
      {
        "id": "l14-f1",
        "num": "F",
        "type": "freetext",
        "tag": "kana",
        "prompt": "Fehler finden: ここは きつさてんです。",
        "promptExtra": "(Ein Zeichen hat die falsche Größe.) Schreib den ganzen Satz richtig.",
        "placeholder": "Der korrigierte Satz in Hiragana …",
        "accepted": [
          "ここは きっさてんです",
          "ここはきっさてんです"
        ],
        "solution": "ここは きっさてんです。",
        "solutionRomaji": "Koko wa kissaten desu.",
        "solutionDe": "Hier ist ein Café.",
        "cat": "sokuon",
        "explanation": "Café = きっさてん: das っ vor さ muss klein sein. Ein großes つ liest man «tsu».",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines っ",
        "wordGroup": "Alltag"
      },
      {
        "id": "l14-g1",
        "num": "G",
        "type": "freeform",
        "tag": "grammar",
        "prompt": "Freie Antwort (2 Sätze): Beschreibe dein Zimmer. Ein Satz über einen Gegenstand («es gibt» für Dinge), ein Satz über ein Tier oder einen Menschen («es gibt» für Lebewesen).",
        "placeholder": "Deine Sätze in Hiragana/Katakana …",
        "required": [
          {
            "label": "Ding mit あります",
            "any": [
              "があります",
              "あります"
            ],
            "hint": "Für einen Gegenstand: Nomen + が あります.",
            "cat": "masu"
          },
          {
            "label": "Lebewesen mit います",
            "any": [
              "がいます",
              "います"
            ],
            "hint": "Für ein Tier oder einen Menschen: Nomen + が います.",
            "cat": "masu"
          }
        ],
        "solution": "へやに つくえが あります。いぬが います。",
        "solutionRomaji": "Heya ni tsukue ga arimasu. Inu ga imasu.",
        "solutionDe": "Im Zimmer gibt es einen Tisch. Es gibt einen Hund.",
        "cat": "masu",
        "explanation": "Beide Verben zählen, solange Ding und Lebewesen auseinandergehalten sind.",
        "errorType": "Verbform/Konjugation",
        "grammar": "あります/います",
        "wordGroup": "Wohnen"
      },
      {
        "id": "l14-h1",
        "num": "H",
        "type": "freeform",
        "tag": "interview",
        "prompt": "Interview: かぞくは なんにん いますか。 (Kazoku wa nannin imasu ka. – Wie viele Personen hat deine Familie?) Schreib 1–2 Sätze.",
        "placeholder": "Deine Antwort in Hiragana/Katakana …",
        "required": [
          {
            "label": "Zahl oder はい/いいえ",
            "any": [
              "にん",
              "はい",
              "いいえ",
              "ひとり",
              "みんな"
            ],
            "hint": "Nenne eine Zahl mit にん, oder beginne mit はい / いいえ.",
            "cat": "interview"
          },
          {
            "label": "います oder いません",
            "any": [
              "います",
              "いません"
            ],
            "hint": "Personen stehen mit います (verneint: いません).",
            "cat": "interview"
          }
        ],
        "solution": "よにん います。りょうしんが います。",
        "solutionRomaji": "Yonin imasu. Ryoushin ga imasu.",
        "solutionDe": "Wir sind vier. Meine Eltern sind dabei.",
        "cat": "interview",
        "explanation": "Kurz und konkret: Zahl + にん + います. Das reicht im Interview.",
        "errorType": "Hör-/Leseverständnis",
        "grammar": "Interview",
        "wordGroup": "Familie"
      }
    ]
  },
  {
    "id": "l15",
    "label": "Lektion 15",
    "title": "Lektion 15 – すき・きらい und wie oft",
    "reviewTags": [
      "grammar",
      "vocab",
      "kana"
    ],
    "intro": "Was du magst: Nomen + が + すきです / きらいです. Wie oft: よく, ときどき, あまり + Verneinung, ぜんぜん + Verneinung. Dazu Wiederholung von たいです und から, und die Laute ぎゅう・しょう.",
    "exercises": [
      {
        "id": "l15-a1",
        "num": "A1",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet りょうり (ryouri)?",
        "choices": [
          {
            "id": "reise",
            "label": "Reise",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "essen",
            "label": "Essen, Kochen"
          },
          {
            "id": "zimmer",
            "label": "Zimmer",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "arbeit",
            "label": "Arbeit",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "essen",
        "cat": "vocab",
        "explanation": "りょうり (ryouri) = Essen, Kochen. りょうりが すきです = ich mag Kochen / das Essen.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Essen"
      },
      {
        "id": "l15-a2",
        "num": "A2",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet おんがく (ongaku)?",
        "choices": [
          {
            "id": "musik",
            "label": "Musik"
          },
          {
            "id": "film",
            "label": "Film",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "sport",
            "label": "Sport",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "bild",
            "label": "Bild",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "musik",
        "cat": "vocab",
        "explanation": "おんがく (ongaku) = Musik.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Alltag"
      },
      {
        "id": "l15-a3",
        "num": "A3",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet えいが (eiga)?",
        "choices": [
          {
            "id": "theater",
            "label": "Theater",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "lied",
            "label": "Lied",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "foto",
            "label": "Foto",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "film",
            "label": "Film"
          }
        ],
        "correct": "film",
        "cat": "vocab",
        "explanation": "えいが (eiga) = Film. えいがを みます = einen Film sehen.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Verben"
      },
      {
        "id": "l15-a4",
        "num": "A4",
        "type": "mc",
        "tag": "kanji",
        "prompt": "Was bedeutet das Kanji 何?",
        "choices": [
          {
            "id": "wer",
            "label": "wer",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "wann",
            "label": "wann",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "was",
            "label": "was"
          },
          {
            "id": "wo",
            "label": "wo",
            "errorType": "Kanji-Lesung"
          }
        ],
        "correct": "was",
        "cat": "vocab",
        "explanation": "何 (nani / nan) = was. In Fragen oft なに, vor manchen Zählwörtern なん.",
        "errorType": "Kanji-Lesung",
        "grammar": "こ/そ/あ/ど",
        "wordGroup": "Kanji"
      },
      {
        "id": "l15-b1",
        "num": "B1",
        "type": "mc",
        "tag": "grammar",
        "prompt": "わたしは サッカーが ＿＿です。",
        "promptExtra": "(Watashi wa sakkaa ga ____ desu. – Ich mag Fußball.) Welches Wort?",
        "choices": [
          {
            "id": "kirei",
            "label": "きれい",
            "detail": "kirei",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "genki",
            "label": "げんき",
            "detail": "genki",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "suki",
            "label": "すき",
            "detail": "suki"
          },
          {
            "id": "shizuka",
            "label": "しずか",
            "detail": "shizuka",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "suki",
        "cat": "desu",
        "explanation": "mögen = すきです. Das, was du magst, markierst du mit が, nicht mit を.",
        "errorType": "Verbform/Konjugation",
        "grammar": "すき/きらい",
        "wordGroup": "Alltag"
      },
      {
        "id": "l15-b2",
        "num": "B2",
        "type": "mc",
        "tag": "grammar",
        "prompt": "わたしは なっとうが ＿＿です。",
        "promptExtra": "(Watashi wa nattou ga ____ desu. – Ich mag Natto nicht.) Welches Wort?",
        "choices": [
          {
            "id": "yuumei",
            "label": "ゆうめい",
            "detail": "yuumei",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "kirai",
            "label": "きらい",
            "detail": "kirai"
          },
          {
            "id": "benri",
            "label": "べんり",
            "detail": "benri",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "suteki",
            "label": "すてき",
            "detail": "suteki",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "kirai",
        "cat": "desu",
        "explanation": "nicht mögen = きらいです. Auch hier steht が vor dem Wort.",
        "errorType": "Verbform/Konjugation",
        "grammar": "すき/きらい",
        "wordGroup": "Essen"
      },
      {
        "id": "l15-b3",
        "num": "B3",
        "type": "mc",
        "tag": "grammar",
        "prompt": "わたしは あまり おさけを ＿＿。",
        "promptExtra": "(Watashi wa amari osake o ____. – Ich trinke nicht oft Alkohol.) Welche Form?",
        "choices": [
          {
            "id": "masu",
            "label": "のみます",
            "detail": "nomimasu",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "mashita",
            "label": "のみました",
            "detail": "nomimashita",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "tai",
            "label": "のみたい",
            "detail": "nomitai",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "masen",
            "label": "のみません",
            "detail": "nomimasen"
          }
        ],
        "correct": "masen",
        "cat": "masu",
        "explanation": "あまり und ぜんぜん stehen mit der Verneinung: のみません, nicht のみます.",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Essen"
      },
      {
        "id": "l15-c1",
        "num": "C1",
        "type": "builder_hand",
        "tag": "kana",
        "prompt": "Baue und schreibe «Milch»: gyuunyuu",
        "tiles": [
          "ぎ",
          "ゅ",
          "ゆ",
          "う",
          "に",
          "ぬ",
          "ち",
          "じ"
        ],
        "targetKana": "ぎゅうにゅう",
        "targetRomaji": "gyuunyuu",
        "targetDe": "Milch",
        "cat": "yoon",
        "explanation": "ぎ + kleines ゅ + う (langes u), dann にゅう noch einmal. Großes ゆ wäre falsch.",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Essen"
      },
      {
        "id": "l15-c2",
        "num": "C2",
        "type": "builder_hand",
        "tag": "kana",
        "prompt": "Baue und schreibe «Zukunft»: shourai",
        "tiles": [
          "し",
          "ょ",
          "よ",
          "う",
          "ら",
          "い",
          "り",
          "ひ"
        ],
        "targetKana": "しょうらい",
        "targetRomaji": "shourai",
        "targetDe": "Zukunft",
        "cat": "long",
        "explanation": "し + kleines ょ + う (langes o) + らい. しょうらいに = in Zukunft.",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Lange Vokale",
        "wordGroup": "Alltag"
      },
      {
        "id": "l15-d1",
        "num": "D1",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Lücke füllen: わたしは ＿＿ てがみを かきます。",
        "promptExtra": "(Watashi wa ____ tegami o kakimasu. – Ich schreibe oft Briefe.)",
        "placeholder": "Das fehlende Wort in Hiragana …",
        "accepted": [
          "よく"
        ],
        "solution": "よく",
        "solutionRomaji": "yoku",
        "solutionDe": "oft",
        "cat": "vocab",
        "explanation": "よく = oft. Es steht vor dem Objekt. ときどき wäre «manchmal».",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Verben"
      },
      {
        "id": "l15-d2",
        "num": "D2",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Lücke füllen: かのじょは えが ＿＿。",
        "promptExtra": "(Kanojo wa e ga ____. – Sie kann gut zeichnen / ist gut im Zeichnen.) Schreib das Wort mit です.",
        "placeholder": "Wort + です in Hiragana …",
        "accepted": [
          "とくいです",
          "得意です"
        ],
        "solution": "とくいです",
        "solutionRomaji": "tokui desu",
        "solutionDe": "ist gut in",
        "cat": "desu",
        "explanation": "とくいです = ist gut in etwas. Wie すき steht die Sache mit が.",
        "errorType": "Verbform/Konjugation",
        "grammar": "すき/きらい",
        "wordGroup": "Alltag"
      },
      {
        "id": "l15-e1",
        "num": "E1",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Übersetze: Ich gehe manchmal in den Park.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "わたしは ときどき こうえんに いきます",
          "ときどき こうえんに いきます",
          "わたしはときどきこうえんにいきます"
        ],
        "solution": "わたしは ときどき こうえんに いきます。",
        "solutionRomaji": "Watashi wa tokidoki kouen ni ikimasu.",
        "solutionDe": "Ich gehe manchmal in den Park.",
        "cat": "masu",
        "explanation": "ときどき = manchmal, vor dem Ort. Ziel einer Bewegung mit に, Verb いきます.",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Orte"
      },
      {
        "id": "l15-e2",
        "num": "E2",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Übersetze: Weil ich in Japan arbeiten möchte, lerne ich jeden Tag Japanisch.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "にほんで はたらきたいですから、まいにち にほんごを べんきょうします",
          "にほんで はたらきたいから、まいにち にほんごを べんきょうします",
          "にほんで はたらきたいですから、まいにち にほんごを べんきょうしています"
        ],
        "solution": "にほんで はたらきたいですから、まいにち にほんごを べんきょうします。",
        "solutionRomaji": "Nihon de hatarakitai desu kara, mainichi nihongo o benkyou shimasu.",
        "solutionDe": "Weil ich in Japan arbeiten möchte, lerne ich jeden Tag Japanisch.",
        "cat": "particle",
        "explanation": "Wiederholung: Wunsch mit たいです, Grund mit から, Objekt mit を.",
        "errorType": "Partikel",
        "grammar": "に/で",
        "wordGroup": "Verben"
      },
      {
        "id": "l15-f1",
        "num": "F",
        "type": "freetext",
        "tag": "kana",
        "prompt": "Fehler finden: らいしゆう とうきょうに いきます。",
        "promptExtra": "(Ein Zeichen hat die falsche Größe.) Schreib den ganzen Satz richtig.",
        "placeholder": "Der korrigierte Satz in Hiragana …",
        "accepted": [
          "らいしゅう とうきょうに いきます",
          "らいしゅうとうきょうにいきます"
        ],
        "solution": "らいしゅう とうきょうに いきます。",
        "solutionRomaji": "Raishuu Toukyou ni ikimasu.",
        "solutionDe": "Nächste Woche fahre ich nach Tokio.",
        "cat": "yoon",
        "explanation": "nächste Woche = らいしゅう: し + kleines ゅ + う. Großes ゆ liest man «shi-yu».",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Orte"
      },
      {
        "id": "l15-g1",
        "num": "G",
        "type": "freeform",
        "tag": "grammar",
        "prompt": "Freie Antwort (2 Sätze): Was magst du, und wie oft machst du es? Ein Satz mit «mögen» oder «nicht mögen», ein Satz mit oft, manchmal, nicht oft oder gar nicht.",
        "placeholder": "Deine Sätze in Hiragana/Katakana …",
        "required": [
          {
            "label": "すき oder きらい",
            "any": [
              "すき",
              "きらい"
            ],
            "hint": "Sage, was du magst (すきです) oder nicht magst (きらいです), mit が.",
            "cat": "desu"
          },
          {
            "label": "Häufigkeit",
            "any": [
              "よく",
              "ときどき",
              "あまり",
              "ぜんぜん"
            ],
            "hint": "Nenne ein Wort für oft, manchmal, nicht oft oder gar nicht. Nicht oft und gar nicht stehen mit der Verneinung.",
            "cat": "vocab"
          }
        ],
        "solution": "テニスが すきです。よく テニスを します。",
        "solutionRomaji": "Tenisu ga suki desu. Yoku tenisu o shimasu.",
        "solutionDe": "Ich mag Tennis. Ich spiele oft Tennis.",
        "cat": "desu",
        "explanation": "Jeder echte Satz mit すき/きらい und einem Häufigkeitswort zählt.",
        "errorType": "Verbform/Konjugation",
        "grammar": "すき/きらい",
        "wordGroup": "Alltag"
      },
      {
        "id": "l15-h1",
        "num": "H",
        "type": "freeform",
        "tag": "interview",
        "prompt": "Interview: ひまな ときに、なにを しますか。 (Hima na toki ni, nani o shimasu ka. – Was machst du in deiner freien Zeit?) Schreib 1–2 Sätze.",
        "placeholder": "Deine Antwort in Hiragana/Katakana …",
        "required": [
          {
            "label": "Verb in der ます-Form",
            "any": [
              "ます",
              "ません"
            ],
            "hint": "Antworte mit einem höflichen Verb (〜ます).",
            "cat": "masu"
          },
          {
            "label": "Vorliebe oder Häufigkeit",
            "any": [
              "すき",
              "きらい",
              "よく",
              "ときどき",
              "あまり",
              "ぜんぜん"
            ],
            "hint": "Hänge an, was du magst, oder wie oft du es machst.",
            "cat": "interview"
          }
        ],
        "solution": "ときどき ほんを よみます。ほんが すきです。",
        "solutionRomaji": "Tokidoki hon o yomimasu. Hon ga suki desu.",
        "solutionDe": "Ich lese manchmal. Ich mag Bücher.",
        "cat": "interview",
        "explanation": "Im Interview reicht ein konkretes Hobby plus ます. が すきです macht die Antwort persönlich.",
        "errorType": "Hör-/Leseverständnis",
        "grammar": "Interview",
        "wordGroup": "Interview-Phrasen"
      }
    ]
  },
  {
    "id": "l16",
    "label": "Lektion 16",
    "title": "Lektion 16 – Uhrzeit, から〜まで, Wochentage",
    "reviewTags": [
      "grammar",
      "vocab",
      "kana",
      "interview"
    ],
    "intro": "Um wie viel Uhr: Zahl + じ + に. Von … bis …: から … まで. Wochentage enden auf ようび. Dazu zehn Minuten (じゅっぷん), Wiederholung von たいです, und eine Uhrzeit für das Interview.",
    "exercises": [
      {
        "id": "l16-a1",
        "num": "A1",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet あさ (asa)?",
        "choices": [
          {
            "id": "abend",
            "label": "Abend",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "mittag",
            "label": "Mittag",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "morgen",
            "label": "Morgen (Tageszeit)"
          },
          {
            "id": "nacht",
            "label": "Nacht",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "morgen",
        "cat": "vocab",
        "explanation": "あさ (asa) = Morgen als Tageszeit. «Morgen» als nächster Tag ist あした.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Zeit/Tage"
      },
      {
        "id": "l16-a2",
        "num": "A2",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet よる (yoru)?",
        "choices": [
          {
            "id": "nacht",
            "label": "Abend, Nacht"
          },
          {
            "id": "woche",
            "label": "Woche",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "stunde",
            "label": "Stunde",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "jahr",
            "label": "Jahr",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "nacht",
        "cat": "vocab",
        "explanation": "よる (yoru) = Abend, Nacht. よるに = abends / nachts.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Zeit/Tage"
      },
      {
        "id": "l16-a3",
        "num": "A3",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet ひる (hiru)?",
        "choices": [
          {
            "id": "morgen",
            "label": "Morgen",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "mittag",
            "label": "Mittag"
          },
          {
            "id": "pause",
            "label": "Pause",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "mittagessen",
            "label": "Mittagessen",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "mittag",
        "cat": "vocab",
        "explanation": "ひる (hiru) = Mittag, die Tageszeit. Das Mittagessen ist ひるごはん.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Essen"
      },
      {
        "id": "l16-a4",
        "num": "A4",
        "type": "mc",
        "tag": "kanji",
        "prompt": "Was bedeutet das Kanji 時?",
        "choices": [
          {
            "id": "tag",
            "label": "Tag",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "monat",
            "label": "Monat",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "berg",
            "label": "Berg",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "zeit",
            "label": "Zeit, Uhr"
          }
        ],
        "correct": "zeit",
        "cat": "vocab",
        "explanation": "時 (toki / ji) = Zeit, Uhr. In der Uhrzeit liest du es じ: さんじ = 3 Uhr.",
        "errorType": "Kanji-Lesung",
        "grammar": "Kanji",
        "wordGroup": "Kanji"
      },
      {
        "id": "l16-b1",
        "num": "B1",
        "type": "mc",
        "tag": "grammar",
        "prompt": "がっこうは くじ＿ はじまります。",
        "promptExtra": "(Gakkou wa kuji __ hajimarimasu. – Die Schule beginnt um 9 Uhr.) Welche Partikel?",
        "choices": [
          {
            "id": "de",
            "label": "で",
            "detail": "de",
            "errorType": "Partikel"
          },
          {
            "id": "ni",
            "label": "に",
            "detail": "ni"
          },
          {
            "id": "wo",
            "label": "を",
            "detail": "o",
            "errorType": "Partikel"
          },
          {
            "id": "e",
            "label": "へ",
            "detail": "e",
            "errorType": "Partikel"
          }
        ],
        "correct": "ni",
        "cat": "particle",
        "explanation": "Uhrzeit als Zeitpunkt: Zahl + じ + に. くじに = um 9 Uhr.",
        "errorType": "Partikel",
        "grammar": "に/で",
        "wordGroup": "Zeit/Tage"
      },
      {
        "id": "l16-b2",
        "num": "B2",
        "type": "mc",
        "tag": "grammar",
        "prompt": "しごとは はちじ＿ ごじまでです。",
        "promptExtra": "(Shigoto wa hachiji __ goji made desu. – Die Arbeit ist von 8 bis 5.) Welches Wort?",
        "choices": [
          {
            "id": "shika",
            "label": "しか",
            "detail": "shika",
            "errorType": "Partikel"
          },
          {
            "id": "goro",
            "label": "ごろ",
            "detail": "goro",
            "errorType": "Partikel"
          },
          {
            "id": "demo",
            "label": "でも",
            "detail": "demo",
            "errorType": "Partikel"
          },
          {
            "id": "kara",
            "label": "から",
            "detail": "kara"
          }
        ],
        "correct": "kara",
        "cat": "particle",
        "explanation": "von … bis … = から … まで. Hier: はちじから ごじまで.",
        "errorType": "Partikel",
        "grammar": "から/まで",
        "wordGroup": "Zeit/Tage"
      },
      {
        "id": "l16-b3",
        "num": "B3",
        "type": "mc",
        "tag": "kana",
        "prompt": "いま さんじ ＿＿ です。",
        "promptExtra": "(Ima sanji ____ desu. – Es ist zehn nach drei.) Welche Minuten?",
        "choices": [
          {
            "id": "juppun",
            "label": "じゅうふん",
            "detail": "juufun",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "jippun",
            "label": "じっぷん",
            "detail": "jippun",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "juppun2",
            "label": "じゅっぷん",
            "detail": "juppun"
          },
          {
            "id": "juupun",
            "label": "じゅうぷん",
            "detail": "juupun",
            "errorType": "Kana-Schreibung/Verwechslung"
          }
        ],
        "correct": "juppun2",
        "cat": "sokuon",
        "explanation": "10 Minuten = じゅっぷん: じゅう wird zu じゅっ, und ふん wird zu ぷん.",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines っ",
        "wordGroup": "Zeit/Tage"
      },
      {
        "id": "l16-c1",
        "num": "C1",
        "type": "builder_hand",
        "tag": "kana",
        "prompt": "Baue und schreibe «Mittwoch»: suiyoubi",
        "tiles": [
          "す",
          "い",
          "よ",
          "ょ",
          "う",
          "び",
          "み",
          "ひ"
        ],
        "targetKana": "すいようび",
        "targetRomaji": "suiyoubi",
        "targetDe": "Mittwoch",
        "cat": "long",
        "explanation": "すい + よう (よ + う, langes o) + び. Das よ ist groß, das o hält das う lang.",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Lange Vokale",
        "wordGroup": "Zeit/Tage"
      },
      {
        "id": "l16-c2",
        "num": "C2",
        "type": "builder_hand",
        "tag": "kana",
        "prompt": "Baue und schreibe «Wochenende»: shuumatsu",
        "tiles": [
          "し",
          "ゅ",
          "ゆ",
          "う",
          "ま",
          "つ",
          "っ",
          "す"
        ],
        "targetKana": "しゅうまつ",
        "targetRomaji": "shuumatsu",
        "targetDe": "Wochenende",
        "cat": "yoon",
        "explanation": "し + kleines ゅ + う (langes u) + まつ. Nicht しゆう mit großem ゆ.",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Zeit/Tage"
      },
      {
        "id": "l16-d1",
        "num": "D1",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Lücke füllen: まいにち ＿＿に おきます。",
        "promptExtra": "(Mainichi ____ ni okimasu. – Ich stehe jeden Tag um 6 Uhr auf.) Schreib die Uhrzeit.",
        "placeholder": "Die Uhrzeit in Hiragana …",
        "accepted": [
          "ろくじ",
          "六時"
        ],
        "solution": "ろくじ",
        "solutionRomaji": "rokuji",
        "solutionDe": "6 Uhr",
        "cat": "vocab",
        "explanation": "6 Uhr = ろくじ. Der Zeitpunkt に steht schon im Satz.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Zeit/Tage"
      },
      {
        "id": "l16-d2",
        "num": "D2",
        "type": "freetext",
        "tag": "vocab",
        "prompt": "Lücke füllen: ＿＿は しごとが やすみです。",
        "promptExtra": "(____ wa shigoto ga yasumi desu. – Sonntag habe ich frei.)",
        "placeholder": "Der Wochentag in Hiragana …",
        "accepted": [
          "にちようび",
          "日曜日"
        ],
        "solution": "にちようび",
        "solutionRomaji": "nichiyoubi",
        "solutionDe": "Sonntag",
        "cat": "long",
        "explanation": "Sonntag = にちようび. Wie die anderen Tage: よう (langes o) + び.",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Lange Vokale",
        "wordGroup": "Zeit/Tage"
      },
      {
        "id": "l16-e1",
        "num": "E1",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Übersetze: Ich lerne Japanisch von 10 bis 11 Uhr.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "じゅうじから じゅういちじまで にほんごを べんきょうします",
          "じゅうじから じゅういちじまで にほんごを べんきょうしています",
          "十時から十一時まで日本語を勉強します"
        ],
        "solution": "じゅうじから じゅういちじまで にほんごを べんきょうします。",
        "solutionRomaji": "Juuji kara juuichiji made nihongo o benkyou shimasu.",
        "solutionDe": "Ich lerne Japanisch von 10 bis 11 Uhr.",
        "cat": "particle",
        "explanation": "から … まで rahmt die Zeit. Das Objekt にほんご steht mit を.",
        "errorType": "Partikel",
        "grammar": "から/まで",
        "wordGroup": "Zeit/Tage"
      },
      {
        "id": "l16-e2",
        "num": "E2",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Übersetze: Am Donnerstag möchte ich nach Nagoya fahren.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "もくようびに なごやに いきたいです",
          "もくようびに なごやへ いきたいです",
          "木曜日になごやに行きたいです"
        ],
        "solution": "もくようびに なごやに いきたいです。",
        "solutionRomaji": "Mokuyoubi ni Nagoya ni ikitai desu.",
        "solutionDe": "Am Donnerstag möchte ich nach Nagoya fahren.",
        "cat": "masu",
        "explanation": "Wochentag + に, Ziel + に, Wunsch: いきます → いきたいです.",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Zeit/Tage"
      },
      {
        "id": "l16-f1",
        "num": "F",
        "type": "freetext",
        "tag": "kana",
        "prompt": "Fehler finden: かよびは やすみです。",
        "promptExtra": "(Ein Laut ist zu kurz.) Schreib den ganzen Satz richtig.",
        "placeholder": "Der korrigierte Satz in Hiragana …",
        "accepted": [
          "かようびは やすみです",
          "かようびはやすみです"
        ],
        "solution": "かようびは やすみです。",
        "solutionRomaji": "Kayoubi wa yasumi desu.",
        "solutionDe": "Dienstag habe ich frei.",
        "cat": "long",
        "explanation": "Dienstag = かようび. Das o in よう ist lang: よ + う, nicht nur よ.",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Lange Vokale",
        "wordGroup": "Zeit/Tage"
      },
      {
        "id": "l16-g1",
        "num": "G",
        "type": "freeform",
        "tag": "grammar",
        "prompt": "Freie Antwort (2 Sätze): Von wann bis wann arbeitest du, und an welchem Wochentag hast du frei?",
        "placeholder": "Deine Sätze in Hiragana/Katakana …",
        "required": [
          {
            "label": "から und まで",
            "any": [
              "から"
            ],
            "hint": "Rahmen die Zeit: じから … じまで.",
            "cat": "particle",
            "near": [
              {
                "match": [
                  "まで"
                ],
                "cat": "particle",
                "hint": "まで allein reicht nicht: davor steht der Anfang mit から."
              }
            ]
          },
          {
            "label": "まで",
            "any": [
              "まで"
            ],
            "hint": "Das Ende der Zeit markierst du mit まで.",
            "cat": "particle"
          },
          {
            "label": "ein Wochentag",
            "any": [
              "ようび"
            ],
            "hint": "Nenne einen Wochentag. Die Tage enden auf ようび.",
            "cat": "vocab"
          }
        ],
        "solution": "しごとは くじから ごじまでです。にちようびは やすみです。",
        "solutionRomaji": "Shigoto wa kuji kara goji made desu. Nichiyoubi wa yasumi desu.",
        "solutionDe": "Ich arbeite von 9 bis 5. Sonntag habe ich frei.",
        "cat": "particle",
        "explanation": "Ein Satz mit から…まで, ein Satz mit einem ようび. Uhrzeiten in じ.",
        "errorType": "Partikel",
        "grammar": "から/まで",
        "wordGroup": "Zeit/Tage"
      },
      {
        "id": "l16-h1",
        "num": "H",
        "type": "freeform",
        "tag": "interview",
        "prompt": "Interview: まいにち なんじに おきますか。 (Mainichi nanji ni okimasu ka. – Um wie viel Uhr stehst du jeden Tag auf?) Schreib 1–2 Sätze.",
        "placeholder": "Deine Antwort in Hiragana/Katakana …",
        "required": [
          {
            "label": "eine Uhrzeit mit じ",
            "any": [
              "じ"
            ],
            "hint": "Nenne eine Stunde: Zahl + じ, zum Beispiel しちじ.",
            "cat": "interview"
          },
          {
            "label": "おきます oder ein Tagesplan",
            "any": [
              "おきます",
              "ます"
            ],
            "hint": "Antworte mit おきます oder einem anderen ます-Verb.",
            "cat": "interview"
          }
        ],
        "solution": "しちじはんに おきます。それから がっこうに いきます。",
        "solutionRomaji": "Shichiji han ni okimasu. Sorekara gakkou ni ikimasu.",
        "solutionDe": "Ich stehe um halb acht auf. Danach gehe ich zur Schule.",
        "cat": "interview",
        "explanation": "Halb = はん direkt nach じ: しちじはんに = um 7:30. Zeitpunkt mit に.",
        "errorType": "Hör-/Leseverständnis",
        "grammar": "Interview",
        "wordGroup": "Interview-Phrasen"
      }
    ]
  },
{
    "id": "l17",
    "label": "Lektion 17",
    "title": "Lektion 17 – Adjektive: nicht und Vergangenheit",
    "reviewTags": [
      "grammar",
      "vocab",
      "kana"
    ],
    "intro": "い-Adjektive verneinst du mit 〜くないです, in der Vergangenheit mit 〜かったです. な-Adjektive verneinst du mit 〜じゃないです, in der Vergangenheit mit 〜でした. Das い am Ende fällt dabei weg, ein な kommt in diesen Formen nicht dazu. Dazu Wiederholung von です und きのう.",
    "exercises": [
      {
        "id": "l17-a1",
        "num": "A1",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet あつい (atsui)?",
        "choices": [
          {
            "id": "kalt",
            "label": "kalt",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "heiss",
            "label": "heiß"
          },
          {
            "id": "schwer",
            "label": "schwer",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "suess",
            "label": "süß",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "heiss",
        "cat": "vocab",
        "explanation": "あつい (atsui) = heiß. Ein い-Adjektiv: vor です bleibt das い stehen.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Adjektive"
      },
      {
        "id": "l17-a2",
        "num": "A2",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet さむい (samui)?",
        "choices": [
          {
            "id": "warm",
            "label": "warm",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "windig",
            "label": "windig",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "kalt",
            "label": "kalt"
          },
          {
            "id": "heiss",
            "label": "heiß",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "kalt",
        "cat": "vocab",
        "explanation": "さむい (samui) = kalt. Ebenfalls ein い-Adjektiv.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Adjektive"
      },
      {
        "id": "l17-a3",
        "num": "A3",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet にぎやか (nigiyaka)?",
        "choices": [
          {
            "id": "still",
            "label": "still",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "dunkel",
            "label": "dunkel",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "eng",
            "label": "eng",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "belebt",
            "label": "belebt, laut"
          }
        ],
        "correct": "belebt",
        "cat": "vocab",
        "explanation": "にぎやか (nigiyaka) = belebt, laut. Ein な-Adjektiv: am Satzende にぎやかです, ohne な und ohne い.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Adjektive"
      },
      {
        "id": "l17-a4",
        "num": "A4",
        "type": "mc",
        "tag": "kanji",
        "prompt": "Was bedeutet das Kanji 安?",
        "choices": [
          {
            "id": "teuer",
            "label": "teuer",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "neu",
            "label": "neu",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "billig",
            "label": "billig, günstig"
          },
          {
            "id": "alt",
            "label": "alt",
            "errorType": "Kanji-Lesung"
          }
        ],
        "correct": "billig",
        "cat": "vocab",
        "explanation": "安 (yasu / yasu.i) = billig, günstig. In やすい steckt dieses Kanji.",
        "errorType": "Kanji-Lesung",
        "grammar": "Kanji",
        "wordGroup": "Kanji"
      },
      {
        "id": "l17-b1",
        "num": "B1",
        "type": "mc",
        "tag": "grammar",
        "prompt": "ほんは ＿＿です。",
        "promptExtra": "(Hon wa ____ desu. – Das Buch ist nicht teuer.) Welche Form?",
        "choices": [
          {
            "id": "takainai",
            "label": "たかいない",
            "detail": "takainai",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "takakunai",
            "label": "たかくない",
            "detail": "takakunai"
          },
          {
            "id": "takaijanai",
            "label": "たかいじゃない",
            "detail": "takai janai",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "takakumasen",
            "label": "たかくません",
            "detail": "takakumasen",
            "errorType": "Verbform/Konjugation"
          }
        ],
        "correct": "takakunai",
        "cat": "iadj",
        "explanation": "い-Adjektiv verneinen: い fällt weg, dann くない. たかい → たかくないです. Nicht じゃない und nicht ません.",
        "errorType": "Verbform/Konjugation",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Adjektive"
      },
      {
        "id": "l17-b2",
        "num": "B2",
        "type": "mc",
        "tag": "grammar",
        "prompt": "まちは ＿＿です。",
        "promptExtra": "(Machi wa ____ desu. – Die Stadt ist nicht ruhig.) Welche Form?",
        "choices": [
          {
            "id": "shizukakunai",
            "label": "しずかくない",
            "detail": "shizukakunai",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "shizukainai",
            "label": "しずかいない",
            "detail": "shizukainai",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "shizukamasen",
            "label": "しずかません",
            "detail": "shizukamasen",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "shizukajanai",
            "label": "しずかじゃない",
            "detail": "shizuka janai"
          }
        ],
        "correct": "shizukajanai",
        "cat": "iadj",
        "explanation": "な-Adjektiv verneinen: Wort + じゃないです. しずか → しずかじゃないです. くない gehört nur zu い-Adjektiven.",
        "errorType": "Verbform/Konjugation",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Adjektive"
      },
      {
        "id": "l17-b3",
        "num": "B3",
        "type": "mc",
        "tag": "grammar",
        "prompt": "きのうの えいがは ＿＿です。",
        "promptExtra": "(Kinou no eiga wa ____ desu. – Der Film gestern war interessant.) Welche Form?",
        "choices": [
          {
            "id": "omoshiroi-deshita",
            "label": "おもしろいでした",
            "detail": "omoshiroi deshita",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "omoshirokunai",
            "label": "おもしろくない",
            "detail": "omoshirokunai",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "omoshirokatta",
            "label": "おもしろかった",
            "detail": "omoshirokatta"
          },
          {
            "id": "omoshiroi-datta",
            "label": "おもしろいだった",
            "detail": "omoshiroi datta",
            "errorType": "Verbform/Konjugation"
          }
        ],
        "correct": "omoshirokatta",
        "cat": "iadj",
        "explanation": "い-Adjektiv Vergangenheit: い fällt weg, dann かったです. おもしろい → おもしろかったです. Nicht でした direkt am い.",
        "errorType": "Verbform/Konjugation",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Adjektive"
      },
      {
        "id": "l17-c1",
        "num": "C1",
        "type": "builder_hand",
        "tag": "kana",
        "prompt": "Baue und schreibe «warm»: atatakai",
        "tiles": [
          "あ",
          "た",
          "た",
          "か",
          "い",
          "っ",
          "だ",
          "き"
        ],
        "targetKana": "あたたかい",
        "targetRomaji": "atatakai",
        "targetDe": "warm",
        "cat": "sokuon",
        "explanation": "あたたかい (atatakai) = warm. Im Unterricht ohne kleines っ. あったかい ist nur die gesprochene Kurzform.",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines っ",
        "wordGroup": "Adjektive"
      },
      {
        "id": "l17-c2",
        "num": "C2",
        "type": "builder_hand",
        "tag": "kana",
        "prompt": "Baue und schreibe «berühmt»: yuumei",
        "tiles": [
          "ゆ",
          "う",
          "め",
          "い",
          "よ",
          "み",
          "え",
          "ゅ"
        ],
        "targetKana": "ゆうめい",
        "targetRomaji": "yuumei",
        "targetDe": "berühmt",
        "cat": "long",
        "explanation": "ゆうめい (yuumei) = berühmt. Das u ist lang: ゆ + う, nicht よ. Ein な-Adjektiv: ゆうめいです.",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Lange Vokale",
        "wordGroup": "Adjektive"
      },
      {
        "id": "l17-d1",
        "num": "D1",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Lücke füllen: しごとは ＿＿。",
        "promptExtra": "(Shigoto wa ____. – Die Arbeit ist nicht leicht.) Schreib die Verneinung mit です.",
        "placeholder": "Die Form in Hiragana …",
        "accepted": [
          "やさしくないです"
        ],
        "solution": "やさしくないです",
        "solutionRomaji": "yasashikunai desu",
        "solutionDe": "ist nicht leicht",
        "cat": "iadj",
        "explanation": "やさしい → い fällt weg → やさしくないです. じゃない wäre die Verneinung eines な-Adjektivs.",
        "errorType": "Verbform/Konjugation",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Adjektive"
      },
      {
        "id": "l17-d2",
        "num": "D2",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Lücke füllen: せんせいは ＿＿。",
        "promptExtra": "(Sensei wa ____. – Die Lehrkraft war munter.) Schreib die Vergangenheit mit でした.",
        "placeholder": "Die Form in Hiragana …",
        "accepted": [
          "げんきでした"
        ],
        "solution": "げんきでした",
        "solutionRomaji": "genki deshita",
        "solutionDe": "war munter",
        "cat": "iadj",
        "explanation": "げんき ist ein な-Adjektiv. Vergangenheit: げんきでした. かった gehört zum い-Adjektiv.",
        "errorType": "Verbform/Konjugation",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Adjektive"
      },
      {
        "id": "l17-e1",
        "num": "E1",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Übersetze: Das Zimmer ist nicht geräumig.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "へやは ひろくないです",
          "わたしの へやは ひろくないです"
        ],
        "solution": "へやは ひろくないです。",
        "solutionRomaji": "Heya wa hirokunai desu.",
        "solutionDe": "Das Zimmer ist nicht geräumig.",
        "cat": "iadj",
        "explanation": "ひろい → ひろくないです. Das い wird zu く, dann ないです.",
        "errorType": "Verbform/Konjugation",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Wohnen"
      },
      {
        "id": "l17-e2",
        "num": "E2",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Übersetze: Das Essen gestern war lecker.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "きのうの りょうりは おいしかったです",
          "きのう りょうりは おいしかったです"
        ],
        "solution": "きのうの りょうりは おいしかったです。",
        "solutionRomaji": "Kinou no ryouri wa oishikatta desu.",
        "solutionDe": "Das Essen gestern war lecker.",
        "cat": "iadj",
        "explanation": "おいしい → おいしかったです. きのうの + Nomen nennt den Zeitpunkt, Wiederholung aus der Uhrzeit-Lektion.",
        "errorType": "Verbform/Konjugation",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Essen"
      },
      {
        "id": "l17-f1",
        "num": "F",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Fehler finden: テストは むずかしいじゃないです。",
        "promptExtra": "(Die Verneinung passt nicht zur Adjektiv-Art.) Schreib den ganzen Satz richtig.",
        "placeholder": "Der korrigierte Satz in Hiragana …",
        "accepted": [
          "テストは むずかしくないです"
        ],
        "solution": "テストは むずかしくないです。",
        "solutionRomaji": "Tesuto wa muzukashikunai desu.",
        "solutionDe": "Der Test ist nicht schwer.",
        "cat": "iadj",
        "explanation": "むずかしい ist ein い-Adjektiv. Verneinung: むずかしくないです. じゃない steht nach な-Adjektiven.",
        "errorType": "Verbform/Konjugation",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l17-g1",
        "num": "G",
        "type": "freeform",
        "tag": "grammar",
        "prompt": "Freie Antwort (2 Sätze): Beschreibe einen Ort oder einen Tag. Ein Satz mit einem verneinten Adjektiv, ein Satz in der Vergangenheit.",
        "placeholder": "Deine Sätze in Hiragana/Katakana …",
        "required": [
          {
            "label": "Verneinung",
            "any": [
              "くない",
              "じゃない"
            ],
            "hint": "Verneine ein い-Adjektiv mit くないです oder ein な-Adjektiv mit じゃないです.",
            "cat": "iadj"
          },
          {
            "label": "Vergangenheit",
            "any": [
              "かった",
              "でした"
            ],
            "hint": "Vergangenheit: い-Adjektiv 〜かったです, な-Adjektiv 〜でした.",
            "cat": "iadj"
          }
        ],
        "solution": "しごとは むずかしくないです。きのうは あつかったです。",
        "solutionRomaji": "Shigoto wa muzukashikunai desu. Kinou wa atsukatta desu.",
        "solutionDe": "Die Arbeit ist nicht schwer. Gestern war es heiß.",
        "cat": "iadj",
        "explanation": "Ein Satz mit くないです oder じゃないです, ein zweiter mit かったです oder でした.",
        "errorType": "Verbform/Konjugation",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Adjektive"
      },
      {
        "id": "l17-h1",
        "num": "H",
        "type": "freeform",
        "tag": "interview",
        "prompt": "Interview: きのうの てんきは どうでしたか。 (Kinou no tenki wa dou deshita ka. – Wie war das Wetter gestern?) Schreib 1–2 Sätze.",
        "placeholder": "Deine Antwort in Hiragana/Katakana …",
        "required": [
          {
            "label": "Vergangenheit eines Adjektivs",
            "any": [
              "かった",
              "でした"
            ],
            "hint": "Antworte in der Vergangenheit: 〜かったです oder 〜でした.",
            "cat": "interview"
          },
          {
            "label": "です",
            "any": [
              "です"
            ],
            "hint": "Schließe höflich mit です.",
            "cat": "desu"
          }
        ],
        "solution": "さむかったです。でも へやは あたたかかったです。",
        "solutionRomaji": "Samukatta desu. Demo heya wa atatakakatta desu.",
        "solutionDe": "Es war kalt. Aber das Zimmer war warm.",
        "cat": "interview",
        "explanation": "Im Interview reicht ein Adjektiv in der Vergangenheit. でも verbindet einen Gegensatz, wie in Lektion 13.",
        "errorType": "Hör-/Leseverständnis",
        "grammar": "Interview",
        "wordGroup": "Interview-Phrasen"
      }
    ]
  },
  {
    "id": "l18",
    "label": "Lektion 18",
    "title": "Lektion 18 – これ・それ・あれ und この・その・あの",
    "reviewTags": [
      "grammar",
      "vocab",
      "kana"
    ],
    "intro": "Nah bei dir, beim Gegenüber, weiter weg, und die Frage dazu. Das kurze Wort steht allein, das Wort auf の steht vor einem Nomen. Dazu Wiederholung von です und einem い-Adjektiv, und die kleinen Laute ゃ und ょ.",
    "exercises": [
      {
        "id": "l18-a1",
        "num": "A1",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet どれ (dore)?",
        "choices": [
          {
            "id": "dieses",
            "label": "dieses hier",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "wo",
            "label": "wo",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "welches",
            "label": "welches (von mehreren)"
          },
          {
            "id": "jenes",
            "label": "jenes dort",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "welches",
        "cat": "vocab",
        "explanation": "どれ (dore) = welches, wenn kein Nomen direkt folgt. Vor einem Nomen fragst du どの.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "こ/そ/あ/ど",
        "wordGroup": "Alltag"
      },
      {
        "id": "l18-a2",
        "num": "A2",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet どちら (dochira)?",
        "choices": [
          {
            "id": "wann",
            "label": "wann",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "welcher",
            "label": "welcher von beiden; wo (höflich)"
          },
          {
            "id": "wer",
            "label": "wer",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "viele",
            "label": "welches von vielen",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "welcher",
        "cat": "vocab",
        "explanation": "どちら (dochira) = welcher von beiden, oder höflich für wo. どれ fragt aus einer größeren Menge.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "こ/そ/あ/ど",
        "wordGroup": "Alltag"
      },
      {
        "id": "l18-a3",
        "num": "A3",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet かばん (kaban)?",
        "choices": [
          {
            "id": "schirm",
            "label": "Schirm",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "schuh",
            "label": "Schuh",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "hut",
            "label": "Hut",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "tasche",
            "label": "Tasche"
          }
        ],
        "correct": "tasche",
        "cat": "vocab",
        "explanation": "かばん (kaban) = Tasche. Oft mit この oder その: この かばん.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Alltag"
      },
      {
        "id": "l18-a4",
        "num": "A4",
        "type": "mc",
        "tag": "kanji",
        "prompt": "Was bedeutet das Kanji 上?",
        "choices": [
          {
            "id": "unten",
            "label": "unten",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "mitte",
            "label": "Mitte",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "oben",
            "label": "oben, auf"
          },
          {
            "id": "draussen",
            "label": "draußen",
            "errorType": "Kanji-Lesung"
          }
        ],
        "correct": "oben",
        "cat": "vocab",
        "explanation": "上 (ue / a.garu) = oben, auf. うえに = oben auf etwas.",
        "errorType": "Kanji-Lesung",
        "grammar": "Kanji",
        "wordGroup": "Kanji"
      },
      {
        "id": "l18-b1",
        "num": "B1",
        "type": "mc",
        "tag": "grammar",
        "prompt": "＿＿は わたしの かさです。",
        "promptExtra": "(____ wa watashi no kasa desu. – Dieser Schirm hier ist meiner.) Welches Wort, ohne Nomen direkt danach?",
        "choices": [
          {
            "id": "kono",
            "label": "この",
            "detail": "kono",
            "errorType": "Satzstellung"
          },
          {
            "id": "sore",
            "label": "それ",
            "detail": "sore",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "kore",
            "label": "これ",
            "detail": "kore"
          },
          {
            "id": "ano",
            "label": "あの",
            "detail": "ano",
            "errorType": "Satzstellung"
          }
        ],
        "correct": "kore",
        "cat": "vocab",
        "explanation": "Kein Nomen direkt nach dem Zeigewort: これ. この bräuchte ein Nomen gleich dahinter. これ ist nah bei dir.",
        "errorType": "Satzstellung",
        "grammar": "こ/そ/あ/ど",
        "wordGroup": "Alltag"
      },
      {
        "id": "l18-b2",
        "num": "B2",
        "type": "mc",
        "tag": "grammar",
        "prompt": "＿＿ くるまは あたらしいです。",
        "promptExtra": "(____ kuruma wa atarashii desu. – Jenes Auto dort ist neu.) Welches Wort vor dem Nomen?",
        "choices": [
          {
            "id": "are",
            "label": "あれ",
            "detail": "are",
            "errorType": "Satzstellung"
          },
          {
            "id": "kono",
            "label": "この",
            "detail": "kono",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "dono",
            "label": "どの",
            "detail": "dono",
            "errorType": "Satzstellung"
          },
          {
            "id": "ano",
            "label": "あの",
            "detail": "ano"
          }
        ],
        "correct": "ano",
        "cat": "vocab",
        "explanation": "Vor einem Nomen und weiter weg: あの. あれ steht allein und nimmt kein Nomen. この wäre «dieses hier».",
        "errorType": "Satzstellung",
        "grammar": "こ/そ/あ/ど",
        "wordGroup": "Alltag"
      },
      {
        "id": "l18-b3",
        "num": "B3",
        "type": "mc",
        "tag": "grammar",
        "prompt": "きのう ＿＿ えいがを みましたか。",
        "promptExtra": "(Kinou ____ eiga o mimashita ka. – Welchen Film hast du gestern gesehen?) Welches Fragewort vor dem Nomen?",
        "choices": [
          {
            "id": "dore",
            "label": "どれ",
            "detail": "dore",
            "errorType": "Satzstellung"
          },
          {
            "id": "nani",
            "label": "なに",
            "detail": "nani",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "dono",
            "label": "どの",
            "detail": "dono"
          },
          {
            "id": "kono",
            "label": "この",
            "detail": "kono",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "dono",
        "cat": "vocab",
        "explanation": "Fragewort vor einem Nomen: どの. どれ steht ohne Nomen. みました ist die Vergangenheit von みます.",
        "errorType": "Satzstellung",
        "grammar": "こ/そ/あ/ど",
        "wordGroup": "Alltag"
      },
      {
        "id": "l18-c1",
        "num": "C1",
        "type": "builder_hand",
        "tag": "kana",
        "prompt": "Baue und schreibe «Klassenzimmer»: kyoushitsu",
        "tiles": [
          "き",
          "ょ",
          "う",
          "し",
          "つ",
          "よ",
          "ち",
          "す"
        ],
        "targetKana": "きょうしつ",
        "targetRomaji": "kyoushitsu",
        "targetDe": "Klassenzimmer",
        "cat": "yoon",
        "explanation": "きょうしつ (kyoushitsu) = Klassenzimmer. き + kleines ょ + う. Großes よ wäre «ki-yo».",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l18-c2",
        "num": "C2",
        "type": "builder_hand",
        "tag": "kana",
        "prompt": "Baue und schreibe «Foto»: shashin",
        "tiles": [
          "し",
          "ゃ",
          "し",
          "ん",
          "や",
          "ち",
          "じ",
          "ひ"
        ],
        "targetKana": "しゃしん",
        "targetRomaji": "shashin",
        "targetDe": "Foto",
        "cat": "yoon",
        "explanation": "しゃしん (shashin) = Foto. し + kleines ゃ, dann noch einmal し + ん. Nicht ち.",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Alltag"
      },
      {
        "id": "l18-d1",
        "num": "D1",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Lücke füllen: ＿＿は にほんの じどうしゃです。",
        "promptExtra": "(____ wa Nihon no jidousha desu. – Das da bei dir ist ein japanisches Auto.) Schreib das Wort ohne Nomen direkt danach.",
        "placeholder": "Das Wort in Hiragana …",
        "accepted": [
          "それ"
        ],
        "solution": "それ",
        "solutionRomaji": "sore",
        "solutionDe": "das da (bei dir)",
        "cat": "vocab",
        "explanation": "Beim Gegenüber, ohne Nomen direkt danach: それ. その bräuchte das Nomen gleich hinter dem Zeigewort.",
        "errorType": "Satzstellung",
        "grammar": "こ/そ/あ/ど",
        "wordGroup": "Alltag"
      },
      {
        "id": "l18-d2",
        "num": "D2",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Lücke füllen: ＿＿ ひとが トムさんですか。",
        "promptExtra": "(____ hito ga Tomu-san desu ka. – Welche Person ist Tom?) Schreib das Fragewort vor dem Nomen.",
        "placeholder": "Das Wort in Hiragana …",
        "accepted": [
          "どの"
        ],
        "solution": "どの",
        "solutionRomaji": "dono",
        "solutionDe": "welcher",
        "cat": "vocab",
        "explanation": "Vor ひと steht どの. どれ lässt das Nomen weg: どれが トムさんですか。",
        "errorType": "Satzstellung",
        "grammar": "こ/そ/あ/ど",
        "wordGroup": "Alltag"
      },
      {
        "id": "l18-e1",
        "num": "E1",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Übersetze: Welches ist dein Wörterbuch?",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "どれが あなたの じしょですか",
          "あなたの じしょは どれですか"
        ],
        "solution": "どれが あなたの じしょですか。",
        "solutionRomaji": "Dore ga anata no jisho desu ka.",
        "solutionDe": "Welches ist dein Wörterbuch?",
        "cat": "vocab",
        "explanation": "Ohne Nomen direkt nach dem Fragewort: どれ. じしょ = Wörterbuch.",
        "errorType": "Satzstellung",
        "grammar": "こ/そ/あ/ど",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l18-e2",
        "num": "E2",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Übersetze: Jenes Gebäude dort ist groß.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "あの たてものは おおきいです",
          "あの ビルは おおきいです"
        ],
        "solution": "あの たてものは おおきいです。",
        "solutionRomaji": "Ano tatemono wa ookii desu.",
        "solutionDe": "Jenes Gebäude dort ist groß.",
        "cat": "iadj",
        "explanation": "Weiter weg und vor dem Nomen: あの. おおきい ist ein い-Adjektiv, das い bleibt vor です.",
        "errorType": "Satzstellung",
        "grammar": "こ/そ/あ/ど",
        "wordGroup": "Orte"
      },
      {
        "id": "l18-f1",
        "num": "F",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Fehler finden: あれ ほんは おもしろいです。",
        "promptExtra": "(Das Zeigewort passt nicht vor ein Nomen.) Schreib den ganzen Satz richtig.",
        "placeholder": "Der korrigierte Satz in Hiragana …",
        "accepted": [
          "あの ほんは おもしろいです"
        ],
        "solution": "あの ほんは おもしろいです。",
        "solutionRomaji": "Ano hon wa omoshiroi desu.",
        "solutionDe": "Jenes Buch dort ist interessant.",
        "cat": "vocab",
        "explanation": "Vor ほん steht あの, nicht あれ. あれ benutzt du, wenn kein Nomen folgt: あれは おもしろいです。",
        "errorType": "Satzstellung",
        "grammar": "こ/そ/あ/ど",
        "wordGroup": "Alltag"
      },
      {
        "id": "l18-g1",
        "num": "G",
        "type": "freeform",
        "tag": "grammar",
        "prompt": "Freie Antwort (2 Sätze): Zeige auf zwei Dinge. Ein Satz mit einem Zeigewort ohne Nomen direkt danach, ein Satz mit Zeigewort plus Nomen.",
        "placeholder": "Deine Sätze in Hiragana/Katakana …",
        "required": [
          {
            "label": "Zeigewort allein",
            "any": [
              "これ",
              "それ",
              "あれ"
            ],
            "hint": "Ein Ding ohne Nomen direkt danach: これ、それ oder あれ.",
            "cat": "vocab"
          },
          {
            "label": "Zeigewort vor Nomen",
            "any": [
              "この",
              "その",
              "あの"
            ],
            "hint": "Vor einem Nomen: この、その oder あの.",
            "cat": "vocab"
          }
        ],
        "solution": "これは わたしの かさです。あの くるまは あたらしいです。",
        "solutionRomaji": "Kore wa watashi no kasa desu. Ano kuruma wa atarashii desu.",
        "solutionDe": "Das hier ist mein Schirm. Jenes Auto dort ist neu.",
        "cat": "vocab",
        "explanation": "あれ/これ/それ stehen allein, あの/この/その vor dem Nomen. Beides in einem kurzen Text.",
        "errorType": "Satzstellung",
        "grammar": "こ/そ/あ/ど",
        "wordGroup": "Alltag"
      },
      {
        "id": "l18-h1",
        "num": "H",
        "type": "freeform",
        "tag": "interview",
        "prompt": "Interview: それは なんですか。 (Sore wa nan desu ka. – Was ist das da?) Schreib 1–2 Sätze und zeige dabei auf etwas.",
        "placeholder": "Deine Antwort in Hiragana/Katakana …",
        "required": [
          {
            "label": "ein Zeigewort",
            "any": [
              "これ",
              "それ",
              "あれ",
              "この",
              "その",
              "あの"
            ],
            "hint": "Antworte mit これ、それ、あれ oder mit この、その、あの plus Nomen.",
            "cat": "interview"
          },
          {
            "label": "です",
            "any": [
              "です"
            ],
            "hint": "Schließe höflich mit です.",
            "cat": "desu"
          }
        ],
        "solution": "これは わたしの じしょです。にほんの じしょです。",
        "solutionRomaji": "Kore wa watashi no jisho desu. Nihon no jisho desu.",
        "solutionDe": "Das hier ist mein Wörterbuch. Ein japanisches Wörterbuch.",
        "cat": "interview",
        "explanation": "Im Gespräch zeigst du mit これ auf das, was bei dir ist. それは in der Frage meint das beim Gegenüber.",
        "errorType": "Hör-/Leseverständnis",
        "grammar": "Interview",
        "wordGroup": "Interview-Phrasen"
      }
    ]
  },
  {
    "id": "l19",
    "label": "Lektion 19",
    "title": "Lektion 19 – Familie und Zugehörigkeit mit の",
    "reviewTags": [
      "vocab",
      "grammar",
      "interview"
    ],
    "intro": "Die eigene Familie nennst du ohne お und ohne さん. Die Familie anderer Menschen mit さん. Zugehörigkeit mit の, Menschen mit います. Dazu ein Kanji und die Frage nach der Familie im Interview.",
    "exercises": [
      {
        "id": "l19-a1",
        "num": "A1",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet おとうと (otouto)?",
        "choices": [
          {
            "id": "aelterer",
            "label": "älterer Bruder",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "vater",
            "label": "Vater",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "juengerer",
            "label": "jüngerer Bruder"
          },
          {
            "id": "sohn",
            "label": "Sohn",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "juengerer",
        "cat": "vocab",
        "explanation": "おとうと (otouto) = der eigene jüngere Bruder. Über den Bruder von jemand anderem: おとうとさん.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Familie"
      },
      {
        "id": "l19-a2",
        "num": "A2",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet いもうと (imouto)?",
        "choices": [
          {
            "id": "mutter",
            "label": "Mutter",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "aeltere",
            "label": "ältere Schwester",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "tochter",
            "label": "Tochter",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "juengere",
            "label": "jüngere Schwester"
          }
        ],
        "correct": "juengere",
        "cat": "vocab",
        "explanation": "いもうと (imouto) = die eigene jüngere Schwester. Bei jemand anderem: いもうとさん.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Familie"
      },
      {
        "id": "l19-a3",
        "num": "A3",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet りょうしん (ryoushin)?",
        "choices": [
          {
            "id": "geschwister",
            "label": "Geschwister",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "eltern",
            "label": "Eltern"
          },
          {
            "id": "grosseltern",
            "label": "Großeltern",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "verwandte",
            "label": "Verwandte",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "eltern",
        "cat": "vocab",
        "explanation": "りょうしん (ryoushin) = Eltern. Geschwister sind ein anderes Wort.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Familie"
      },
      {
        "id": "l19-a4",
        "num": "A4",
        "type": "mc",
        "tag": "kanji",
        "prompt": "Was bedeutet das Kanji 人?",
        "choices": [
          {
            "id": "kind",
            "label": "Kind",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "name",
            "label": "Name",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "haus",
            "label": "Haus",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "mensch",
            "label": "Mensch, Person"
          }
        ],
        "correct": "mensch",
        "cat": "vocab",
        "explanation": "人 (hito / nin) = Mensch, Person. In なんにん zählst du Menschen mit der Lesung にん.",
        "errorType": "Kanji-Lesung",
        "grammar": "Kanji",
        "wordGroup": "Kanji"
      },
      {
        "id": "l19-b1",
        "num": "B1",
        "type": "mc",
        "tag": "grammar",
        "prompt": "＿＿ あには ドイツに います。",
        "promptExtra": "(____ ani wa Doitsu ni imasu. – Mein älterer Bruder ist in Deutschland.) Welches Wort?",
        "choices": [
          {
            "id": "wa",
            "label": "わたしは",
            "detail": "watashi wa",
            "errorType": "Partikel"
          },
          {
            "id": "ga",
            "label": "わたしが",
            "detail": "watashi ga",
            "errorType": "Partikel"
          },
          {
            "id": "no",
            "label": "わたしの",
            "detail": "watashi no"
          },
          {
            "id": "mo",
            "label": "わたしも",
            "detail": "watashi mo",
            "errorType": "Partikel"
          }
        ],
        "correct": "no",
        "cat": "particle",
        "explanation": "Zugehörigkeit: わたしの あに = mein älterer Bruder. は wäre ein zweites Thema und passt hier nicht.",
        "errorType": "Partikel",
        "grammar": "Wortschatz",
        "wordGroup": "Familie"
      },
      {
        "id": "l19-b2",
        "num": "B2",
        "type": "mc",
        "tag": "vocab",
        "prompt": "おかあさんは ＿＿です。",
        "promptExtra": "(Okaasan wa ____ desu. – Die Mutter ist Ärztin.) Welches Wort?",
        "choices": [
          {
            "id": "gakusei",
            "label": "がくせい",
            "detail": "gakusei",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "sensei",
            "label": "せんせい",
            "detail": "sensei",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "tenin",
            "label": "てんいん",
            "detail": "tenin",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "isha",
            "label": "いしゃ",
            "detail": "isha"
          }
        ],
        "correct": "isha",
        "cat": "desu",
        "explanation": "いしゃ (isha) = Arzt, Ärztin. おかあさん ist die Mutter von jemand anderem, oder wenn du sie ansprichst.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "です",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l19-b3",
        "num": "B3",
        "type": "mc",
        "tag": "grammar",
        "prompt": "ちちは ＿＿で はたらきます。",
        "promptExtra": "(Chichi wa ____ de hatarakimasu. – Mein Vater arbeitet in einer Firma.) Welches Wort?",
        "choices": [
          {
            "id": "gakkou",
            "label": "がっこう",
            "detail": "gakkou",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "uchi",
            "label": "うち",
            "detail": "uchi",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "kaisha",
            "label": "かいしゃ",
            "detail": "kaisha"
          },
          {
            "id": "mise",
            "label": "みせ",
            "detail": "mise",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "kaisha",
        "cat": "particle",
        "explanation": "かいしゃ (kaisha) = Firma. Der Ort einer Handlung steht mit で: かいしゃで はたらきます. Der eigene Vater ist ちち.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "に/で",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l19-c1",
        "num": "C1",
        "type": "builder_hand",
        "tag": "kana",
        "prompt": "Baue und schreibe «Vater (von jemand anderem)»: otousan",
        "tiles": [
          "お",
          "と",
          "う",
          "さ",
          "ん",
          "っ",
          "そ",
          "あ"
        ],
        "targetKana": "おとうさん",
        "targetRomaji": "otousan",
        "targetDe": "Vater (von jemand anderem)",
        "cat": "long",
        "explanation": "おとうさん (otousan) = Vater von jemand anderem. Langes o: と + う. Mit kleinem っ wäre es おっと (Ehemann). Den eigenen Vater nennst du ちち.",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Lange Vokale",
        "wordGroup": "Familie"
      },
      {
        "id": "l19-c2",
        "num": "C2",
        "type": "builder_hand",
        "tag": "kana",
        "prompt": "Baue und schreibe «Geschwister»: kyoudai",
        "tiles": [
          "き",
          "ょ",
          "う",
          "だ",
          "い",
          "よ",
          "ち",
          "た"
        ],
        "targetKana": "きょうだい",
        "targetRomaji": "kyoudai",
        "targetDe": "Geschwister",
        "cat": "yoon",
        "explanation": "きょうだい (kyoudai) = Geschwister. き + kleines ょ + う. Großes よ liest man «ki-yo».",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Familie"
      },
      {
        "id": "l19-d1",
        "num": "D1",
        "type": "freetext",
        "tag": "vocab",
        "prompt": "Lücke füllen: ＿＿は ドイツに います。",
        "promptExtra": "(____ wa Doitsu ni imasu. – Meine Mutter ist in Deutschland.) Schreib das Wort für die eigene Mutter, ohne さん.",
        "placeholder": "Das Wort in Hiragana …",
        "accepted": [
          "はは",
          "母"
        ],
        "solution": "はは",
        "solutionRomaji": "haha",
        "solutionDe": "meine Mutter",
        "cat": "vocab",
        "explanation": "Die eigene Mutter ist はは (haha). おかあさん benutzt du für die Mutter von jemand anderem. はは + は sieht doppelt aus und ist richtig.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Familie"
      },
      {
        "id": "l19-d2",
        "num": "D2",
        "type": "freetext",
        "tag": "vocab",
        "prompt": "Lücke füllen: ＿＿は なごやに います。",
        "promptExtra": "(____ wa Nagoya ni imasu. – Meine ältere Schwester ist in Nagoya.) Schreib das Wort für die eigene ältere Schwester.",
        "placeholder": "Das Wort in Hiragana …",
        "accepted": [
          "あね",
          "姉"
        ],
        "solution": "あね",
        "solutionRomaji": "ane",
        "solutionDe": "meine ältere Schwester",
        "cat": "vocab",
        "explanation": "Die eigene ältere Schwester ist あね (ane). Bei jemand anderem: おねえさん. Menschen mit います.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Familie"
      },
      {
        "id": "l19-e1",
        "num": "E1",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Übersetze: Mein Vater arbeitet in einer Fabrik.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "ちちは こうじょうで はたらきます",
          "父は こうじょうで はたらきます"
        ],
        "solution": "ちちは こうじょうで はたらきます。",
        "solutionRomaji": "Chichi wa koujou de hatarakimasu.",
        "solutionDe": "Mein Vater arbeitet in einer Fabrik.",
        "cat": "masu",
        "explanation": "Der eigene Vater ist ちち. Ort der Handlung: こうじょうで. Wiederholung von で und der ます-Form.",
        "errorType": "Partikel",
        "grammar": "に/で",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l19-e2",
        "num": "E2",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Übersetze: Ich habe einen älteren Bruder.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "あにが います",
          "わたしは あにが います"
        ],
        "solution": "あにが います。",
        "solutionRomaji": "Ani ga imasu.",
        "solutionDe": "Ich habe einen älteren Bruder.",
        "cat": "vocab",
        "explanation": "Ein Mensch, den es gibt: が + います. Der eigene ältere Bruder ist あに, nicht おにいさん.",
        "errorType": "Partikel",
        "grammar": "あります/います",
        "wordGroup": "Familie"
      },
      {
        "id": "l19-f1",
        "num": "F",
        "type": "freetext",
        "tag": "vocab",
        "prompt": "Fehler finden: おとうとさんは がくせいです。",
        "promptExtra": "(Du stellst deinen eigenen Bruder vor. Eine Höflichkeitsendung gehört hier nicht dazu.) Schreib den ganzen Satz richtig.",
        "placeholder": "Der korrigierte Satz in Hiragana …",
        "accepted": [
          "おとうとは がくせいです"
        ],
        "solution": "おとうとは がくせいです。",
        "solutionRomaji": "Otouto wa gakusei desu.",
        "solutionDe": "Mein jüngerer Bruder ist Student.",
        "cat": "vocab",
        "explanation": "Den eigenen jüngeren Bruder nennst du おとうと, ohne さん. おとうとさん ist der Bruder von jemand anderem.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Familie"
      },
      {
        "id": "l19-g1",
        "num": "G",
        "type": "freeform",
        "tag": "grammar",
        "prompt": "Freie Antwort (2 Sätze): Stell zwei Menschen aus deiner eigenen Familie vor. Ein Satz nennt die Person, einer zeigt mit の, wem etwas gehört oder wer gemeint ist.",
        "placeholder": "Deine Sätze in Hiragana/Katakana …",
        "required": [
          {
            "label": "eigenes Familienmitglied",
            "any": [
              "ちち",
              "はは",
              "あに",
              "あね",
              "おとうと",
              "いもうと"
            ],
            "hint": "Nenne jemanden aus der eigenen Familie ohne さん: ちち、はは、あに、あね、おとうと oder いもうと.",
            "cat": "vocab"
          },
          {
            "label": "の",
            "any": [
              "の"
            ],
            "hint": "Verbinde Zugehörigkeit mit の.",
            "cat": "particle"
          }
        ],
        "solution": "あねは なごやに います。あねの しごとは いしゃです。",
        "solutionRomaji": "Ane wa Nagoya ni imasu. Ane no shigoto wa isha desu.",
        "solutionDe": "Meine ältere Schwester ist in Nagoya. Die Arbeit meiner Schwester ist Ärztin.",
        "cat": "particle",
        "explanation": "Eigene Familie ohne さん, Menschen mit います, Zugehörigkeit mit の.",
        "errorType": "Partikel",
        "grammar": "Wortschatz",
        "wordGroup": "Familie"
      },
      {
        "id": "l19-h1",
        "num": "H",
        "type": "freeform",
        "tag": "interview",
        "prompt": "Interview: かぞくを しょうかいしてください。 (Kazoku o shoukai shite kudasai. – Bitte stell deine Familie vor.) Schreib 2–3 Sätze.",
        "placeholder": "Deine Antwort in Hiragana/Katakana …",
        "required": [
          {
            "label": "ein Familienmitglied",
            "any": [
              "ちち",
              "はは",
              "あに",
              "あね",
              "おとうと",
              "いもうと",
              "りょうしん"
            ],
            "hint": "Nenne mindestens ein Familienmitglied, die eigenen ohne さん.",
            "cat": "interview"
          },
          {
            "label": "です oder います",
            "any": [
              "です",
              "います"
            ],
            "hint": "Schließe mit です oder います.",
            "cat": "interview"
          }
        ],
        "solution": "かぞくは よにんです。ちちと ははが います。",
        "solutionRomaji": "Kazoku wa yonin desu. Chichi to haha ga imasu.",
        "solutionDe": "Wir sind vier. Es gibt meinen Vater und meine Mutter.",
        "cat": "interview",
        "explanation": "Vier Personen: よにん, nicht よんにん. と verbindet zwei Menschen, います gilt für beide. さん lässt du bei ちち und はは weg.",
        "errorType": "Hör-/Leseverständnis",
        "grammar": "Interview",
        "wordGroup": "Interview-Phrasen"
      }
    ]
  },
  {
    "id": "l20",
    "label": "Lektion 20",
    "title": "Lektion 20 – あります・います und Ortsangaben",
    "reviewTags": [
      "grammar",
      "vocab",
      "kana",
      "interview"
    ],
    "intro": "Dinge stehen mit あります (arimasu), Menschen und Tiere mit います (imasu). Der Ort bekommt に, die Lage うえ、した、なか、そと、まえ、うしろ、みぎ、ひだり oder ちかく. Dazu Wiederholung von を, kleinem ゃゅょ, einem Lehnwort in Katakana und die Interviewfrage nach dem Wohnort.",
    "exercises": [
      {
        "id": "l20-a1",
        "num": "A1",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet れいぞうこ (reizouko)?",
        "choices": [
          {
            "id": "herd",
            "label": "Herd",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "schrank",
            "label": "Schrank",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "kuehl",
            "label": "Kühlschrank"
          },
          {
            "id": "wasch",
            "label": "Waschmaschine",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "kuehl",
        "cat": "vocab",
        "explanation": "れいぞうこ (reizouko) = Kühlschrank. Ein Ding, also mit あります (arimasu).",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Wohnen"
      },
      {
        "id": "l20-a2",
        "num": "A2",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet ベッド (beddo)?",
        "choices": [
          {
            "id": "sofa",
            "label": "Sofa",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "bett",
            "label": "Bett"
          },
          {
            "id": "stuhl",
            "label": "Stuhl",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "tisch",
            "label": "Tisch",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "bett",
        "cat": "script",
        "explanation": "ベッド (beddo) = Bett. Ein Lehnwort, deshalb Katakana. Ein Ding: ベッドが あります (beddo ga arimasu).",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Wohnen"
      },
      {
        "id": "l20-a3",
        "num": "A3",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet ポスト (posuto)?",
        "choices": [
          {
            "id": "briefkasten",
            "label": "Briefkasten"
          },
          {
            "id": "brief",
            "label": "Brief",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "paket",
            "label": "Paket",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "schalter",
            "label": "Schalter",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "briefkasten",
        "cat": "script",
        "explanation": "ポスト (posuto) = Briefkasten. Wieder ein Lehnwort in Katakana. Ort + に + ポストが あります.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Orte"
      },
      {
        "id": "l20-a4",
        "num": "A4",
        "type": "mc",
        "tag": "kanji",
        "prompt": "Was bedeutet das Kanji 中?",
        "choices": [
          {
            "id": "oben",
            "label": "oben",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "unten",
            "label": "unten",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "mitte",
            "label": "Mitte, innen"
          },
          {
            "id": "aussen",
            "label": "außen",
            "errorType": "Kanji-Lesung"
          }
        ],
        "correct": "mitte",
        "cat": "vocab",
        "explanation": "中 (naka / chuu) = Mitte, innen. はこの なか = in der Schachtel. 上 aus Lektion 18 war «oben».",
        "errorType": "Kanji-Lesung",
        "grammar": "Kanji",
        "wordGroup": "Kanji"
      },
      {
        "id": "l20-b1",
        "num": "B1",
        "type": "mc",
        "tag": "grammar",
        "prompt": "ほんは つくえの ＿＿に あります。",
        "promptExtra": "(Hon wa tsukue no ____ ni arimasu. – Das Buch liegt auf dem Tisch.) Welches Lagewort?",
        "choices": [
          {
            "id": "shita",
            "label": "した",
            "detail": "shita",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "ue",
            "label": "うえ",
            "detail": "ue"
          },
          {
            "id": "soto",
            "label": "そと",
            "detail": "soto",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "mae",
            "label": "まえ",
            "detail": "mae",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "ue",
        "cat": "particle",
        "explanation": "Auf dem Tisch: つくえの うえに (tsukue no ue ni). した wäre darunter. Dinge mit あります (arimasu).",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "あります/います",
        "wordGroup": "Wohnen"
      },
      {
        "id": "l20-b2",
        "num": "B2",
        "type": "mc",
        "tag": "grammar",
        "prompt": "ねこは はこの ＿＿に います。",
        "promptExtra": "(Neko wa hako no ____ ni imasu. – Die Katze ist in der Schachtel.) Welches Lagewort?",
        "choices": [
          {
            "id": "naka",
            "label": "なか",
            "detail": "naka"
          },
          {
            "id": "ue",
            "label": "うえ",
            "detail": "ue",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "migi",
            "label": "みぎ",
            "detail": "migi",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "soto",
            "label": "そと",
            "detail": "soto",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "naka",
        "cat": "particle",
        "explanation": "In der Schachtel: はこの なかに (hako no naka ni). Eine Katze lebt, deshalb います (imasu), nicht あります.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "あります/います",
        "wordGroup": "Wohnen"
      },
      {
        "id": "l20-b3",
        "num": "B3",
        "type": "mc",
        "tag": "grammar",
        "prompt": "ぎんこうは えきの ＿＿に あります。",
        "promptExtra": "(Ginkou wa eki no ____ ni arimasu. – Die Bank ist in der Nähe vom Bahnhof.) Welches Lagewort?",
        "choices": [
          {
            "id": "shita",
            "label": "した",
            "detail": "shita",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "mae",
            "label": "まえ",
            "detail": "mae",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "chikaku",
            "label": "ちかく",
            "detail": "chikaku"
          },
          {
            "id": "naka",
            "label": "なか",
            "detail": "naka",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "chikaku",
        "cat": "vocab",
        "explanation": "In der Nähe: えきの ちかくに (eki no chikaku ni). まえ wäre direkt davor. Eine Bank ist ein Ort, also あります.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "あります/います",
        "wordGroup": "Orte"
      },
      {
        "id": "l20-c1",
        "num": "C1",
        "type": "builder_hand",
        "tag": "kana",
        "prompt": "Baue und schreibe «Krankenhaus»: byouin",
        "tiles": [
          "び",
          "ょ",
          "う",
          "い",
          "ん",
          "よ",
          "ひ",
          "ゆ"
        ],
        "targetKana": "びょういん",
        "targetRomaji": "byouin",
        "targetDe": "Krankenhaus",
        "cat": "yoon",
        "explanation": "びょういん (byouin) = Krankenhaus. び + kleines ょ + う. Großes よ wäre «bi-yo». Langes o durch う.",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Orte"
      },
      {
        "id": "l20-c2",
        "num": "C2",
        "type": "builder_hand",
        "tag": "kana",
        "prompt": "Baue und schreibe «Fernseher»: terebi",
        "tiles": [
          "テ",
          "レ",
          "ビ",
          "デ",
          "ル",
          "ヒ",
          "ミ"
        ],
        "targetKana": "テレビ",
        "targetRomaji": "terebi",
        "targetDe": "Fernseher",
        "cat": "script",
        "explanation": "テレビ (terebi) = Fernseher. Lehnwort in Katakana. Nicht Hiragana, und ビ nicht ヒ.",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Wortschatz",
        "wordGroup": "Wohnen"
      },
      {
        "id": "l20-d1",
        "num": "D1",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Lücke füllen: くるまは いえの ＿＿に あります。",
        "promptExtra": "(Kuruma wa ie no ____ ni arimasu. – Das Auto steht hinter dem Haus.) Schreib das Lagewort.",
        "placeholder": "Das Lagewort in Hiragana …",
        "accepted": [
          "うしろ"
        ],
        "solution": "うしろ",
        "solutionRomaji": "ushiro",
        "solutionDe": "hinten, hinter",
        "cat": "vocab",
        "explanation": "Hinter dem Haus: いえの うしろに (ie no ushiro ni). まえ wäre davor. Ein Auto ist ein Ding: あります.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "あります/います",
        "wordGroup": "Wohnen"
      },
      {
        "id": "l20-d2",
        "num": "D2",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Lücke füllen: ゆうびんきょくは ぎんこうの ＿＿に あります。",
        "promptExtra": "(Yuubinkyoku wa ginkou no ____ ni arimasu. – Die Post ist links von der Bank.) Schreib das Lagewort.",
        "placeholder": "Das Lagewort in Hiragana …",
        "accepted": [
          "ひだり"
        ],
        "solution": "ひだり",
        "solutionRomaji": "hidari",
        "solutionDe": "links",
        "cat": "vocab",
        "explanation": "Links von der Bank: ぎんこうの ひだりに (ginkou no hidari ni). Rechts wäre みぎ.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "あります/います",
        "wordGroup": "Orte"
      },
      {
        "id": "l20-e1",
        "num": "E1",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Übersetze: Auf dem Tisch lese ich das Buch.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "つくえの うえで ほんを よみます",
          "わたしは つくえの うえで ほんを よみます"
        ],
        "solution": "つくえの うえで ほんを よみます。",
        "solutionRomaji": "Tsukue no ue de hon o yomimasu.",
        "solutionDe": "Auf dem Tisch lese ich das Buch.",
        "cat": "wo",
        "explanation": "Ort der Handlung: うえで + で. Das Objekt ほん bekommt を (o), nicht お. Wiederholung der Partikel を.",
        "errorType": "Partikel",
        "grammar": "を",
        "wordGroup": "Wohnen"
      },
      {
        "id": "l20-e2",
        "num": "E2",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Übersetze: Unter dem Stuhl ist eine Katze.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "いすの したに ねこが います",
          "ねこは いすの したに います"
        ],
        "solution": "いすの したに ねこが います。",
        "solutionRomaji": "Isu no shita ni neko ga imasu.",
        "solutionDe": "Unter dem Stuhl ist eine Katze.",
        "cat": "masu",
        "explanation": "Lage: いすの したに. Eine Katze lebt: います (imasu). あります wäre für Dinge.",
        "errorType": "Verbform/Konjugation",
        "grammar": "あります/います",
        "wordGroup": "Wohnen"
      },
      {
        "id": "l20-f1",
        "num": "F",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Fehler finden: こうえんに こどもが あります。",
        "promptExtra": "(Das Verb passt nicht zum Lebewesen.) Schreib den ganzen Satz richtig.",
        "placeholder": "Der korrigierte Satz in Hiragana …",
        "accepted": [
          "こうえんに こどもが います"
        ],
        "solution": "こうえんに こどもが います。",
        "solutionRomaji": "Kouen ni kodomo ga imasu.",
        "solutionDe": "Im Park sind Kinder.",
        "cat": "masu",
        "explanation": "Kinder sind Menschen: います (imasu). あります gilt für Dinge. Der Ort bleibt こうえんに.",
        "errorType": "Verbform/Konjugation",
        "grammar": "あります/います",
        "wordGroup": "Orte"
      },
      {
        "id": "l20-g1",
        "num": "G",
        "type": "freeform",
        "tag": "grammar",
        "prompt": "Freie Antwort (2 Sätze): Beschreibe dein Zimmer oder deine Straße. Ein Satz über ein Ding, ein Satz über einen Menschen oder ein Tier. Nenne in einem Satz auch die Lage.",
        "placeholder": "Deine Sätze in Hiragana/Katakana …",
        "required": [
          {
            "label": "Ding mit あります",
            "any": [
              "があります",
              "あります"
            ],
            "hint": "Für einen Gegenstand: Nomen + が あります (ga arimasu).",
            "cat": "masu"
          },
          {
            "label": "Lebewesen mit います",
            "any": [
              "がいます",
              "います"
            ],
            "hint": "Für einen Menschen oder ein Tier: Nomen + が います (ga imasu).",
            "cat": "masu"
          },
          {
            "label": "ein Lagewort",
            "any": [
              "うえ",
              "した",
              "なか",
              "そと",
              "まえ",
              "うしろ",
              "みぎ",
              "ひだり",
              "ちかく"
            ],
            "hint": "Nenne die Lage, zum Beispiel うえ (ue), なか (naka) oder ちかく (chikaku).",
            "cat": "vocab"
          }
        ],
        "solution": "つくえの うえに ほんが あります。いぬが います。",
        "solutionRomaji": "Tsukue no ue ni hon ga arimasu. Inu ga imasu.",
        "solutionDe": "Auf dem Tisch liegt ein Buch. Es gibt einen Hund.",
        "cat": "masu",
        "explanation": "Ding mit あります, Lebewesen mit います, Lage mit の + Lagewort + に.",
        "errorType": "Verbform/Konjugation",
        "grammar": "あります/います",
        "wordGroup": "Wohnen"
      },
      {
        "id": "l20-h1",
        "num": "H",
        "type": "freeform",
        "tag": "interview",
        "prompt": "Interview: にほんで どこに すみますか。 (Nihon de doko ni sumimasu ka. – Wo wirst du in Japan wohnen?) Schreib 1–2 Sätze und beschreibe den Ort.",
        "placeholder": "Deine Antwort in Hiragana/Katakana …",
        "required": [
          {
            "label": "Wohnort mit に すみます",
            "any": [
              "にすみます",
              "に すみます"
            ],
            "hint": "Wohnort + に すみます (ni sumimasu). Nicht で bei すみます.",
            "cat": "interview",
            "near": [
              {
                "match": [
                  "ですみます",
                  "で すみます"
                ],
                "cat": "particle",
                "hint": "Bei すみます steht der Wohnort mit に, nicht mit で."
              }
            ]
          },
          {
            "label": "Ort oder Lage",
            "any": [
              "なごや",
              "とうきょう",
              "おおさか",
              "アパート",
              "りょう",
              "ちかく",
              "えき"
            ],
            "hint": "Nenne eine Stadt oder eine Lage, zum Beispiel なごや (Nagoya) oder えきの ちかく (eki no chikaku).",
            "cat": "interview"
          }
        ],
        "solution": "なごやに すみます。アパートは えきの ちかくに あります。",
        "solutionRomaji": "Nagoya ni sumimasu. Apaato wa eki no chikaku ni arimasu.",
        "solutionDe": "Ich wohne in Nagoya. Die Wohnung ist in der Nähe vom Bahnhof.",
        "cat": "interview",
        "explanation": "Wohnort mit に すみます. Die Wohnung ist ein Ding: あります. Lage: えきの ちかくに.",
        "errorType": "Hör-/Leseverständnis",
        "grammar": "Interview",
        "wordGroup": "Interview-Phrasen"
      }
    ]
  },
  {
    "id": "l21",
    "label": "Lektion 21",
    "title": "Lektion 21 – Vorlieben, Fähigkeiten und Gradwörter",
    "reviewTags": [
      "grammar",
      "vocab",
      "kana",
      "interview"
    ],
    "intro": "Was du magst oder kannst, markierst du mit が: すきです、きらいです、じょうずです、へたです. Wie stark: とても, すこし, und あまり nur zusammen mit der Verneinung. Dazu い- und な-Adjektive, Kanji 大, ein Lehnwort, kleines ゃゅょ und das Interview zu Hobbys.",
    "exercises": [
      {
        "id": "l21-a1",
        "num": "A1",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet どくしょ (dokusho)?",
        "choices": [
          {
            "id": "arbeit",
            "label": "Arbeit",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "lesen",
            "label": "Lesen (als Hobby)"
          },
          {
            "id": "reise",
            "label": "Reise",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "schule",
            "label": "Schule",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "lesen",
        "cat": "vocab",
        "explanation": "どくしょ (dokusho) = Lesen als Hobby. どくしょが すきです = ich lese gern.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Alltag"
      },
      {
        "id": "l21-a2",
        "num": "A2",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet りょこう (ryokou)?",
        "choices": [
          {
            "id": "reise",
            "label": "Reise"
          },
          {
            "id": "ausflug",
            "label": "Spaziergang",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "urlaub",
            "label": "Pause",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "fahrt",
            "label": "Fahrkarte",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "reise",
        "cat": "yoon",
        "explanation": "りょこう (ryokou) = Reise. り + kleines ょ, dann langes o: こ + う.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Alltag"
      },
      {
        "id": "l21-a3",
        "num": "A3",
        "type": "mc",
        "tag": "kana",
        "prompt": "Wie schreibt man «Sport» richtig?",
        "choices": [
          {
            "id": "hira",
            "label": "すぽおつ",
            "detail": "supootsu",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "short",
            "label": "スポツ",
            "detail": "supotsu",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "ok",
            "label": "スポーツ",
            "detail": "supootsu"
          },
          {
            "id": "tsu",
            "label": "スポーツウ",
            "detail": "supootsuu",
            "errorType": "Kana-Schreibung/Verwechslung"
          }
        ],
        "correct": "ok",
        "cat": "script",
        "explanation": "スポーツ (supootsu) = Sport. Lehnwort in Katakana, langer Vokal mit ー, am Ende kleines ツ.",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Lange Vokale",
        "wordGroup": "Alltag"
      },
      {
        "id": "l21-a4",
        "num": "A4",
        "type": "mc",
        "tag": "kanji",
        "prompt": "Was bedeutet das Kanji 大?",
        "choices": [
          {
            "id": "klein",
            "label": "klein",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "neu",
            "label": "neu",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "gross",
            "label": "groß"
          },
          {
            "id": "alt",
            "label": "alt",
            "errorType": "Kanji-Lesung"
          }
        ],
        "correct": "gross",
        "cat": "vocab",
        "explanation": "大 (oo / dai) = groß. In おおきい steckt dieses Kanji. Ein い-Adjektiv.",
        "errorType": "Kanji-Lesung",
        "grammar": "Kanji",
        "wordGroup": "Kanji"
      },
      {
        "id": "l21-b1",
        "num": "B1",
        "type": "mc",
        "tag": "grammar",
        "prompt": "わたしは テニス＿ すきです。",
        "promptExtra": "(Watashi wa tenisu __ suki desu. – Ich mag Tennis.) Welche Partikel?",
        "choices": [
          {
            "id": "o",
            "label": "を",
            "detail": "o",
            "errorType": "Partikel"
          },
          {
            "id": "wa",
            "label": "は",
            "detail": "wa",
            "errorType": "Partikel"
          },
          {
            "id": "ga",
            "label": "が",
            "detail": "ga"
          },
          {
            "id": "ni",
            "label": "に",
            "detail": "ni",
            "errorType": "Partikel"
          }
        ],
        "correct": "ga",
        "cat": "particle",
        "explanation": "Was du magst, steht mit が: テニスが すきです (tenisu ga suki desu). を wäre das Objekt eines Verbs.",
        "errorType": "Partikel",
        "grammar": "すき/きらい",
        "wordGroup": "Alltag"
      },
      {
        "id": "l21-b2",
        "num": "B2",
        "type": "mc",
        "tag": "grammar",
        "prompt": "あねは ピアノが ＿＿です。",
        "promptExtra": "(Ane wa piano ga ____ desu. – Meine ältere Schwester kann gut Klavier spielen.) Welches Wort?",
        "choices": [
          {
            "id": "heta",
            "label": "へた",
            "detail": "heta",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "suki",
            "label": "すき",
            "detail": "suki",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "jouzu",
            "label": "じょうず",
            "detail": "jouzu"
          },
          {
            "id": "kirai",
            "label": "きらい",
            "detail": "kirai",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "jouzu",
        "cat": "desu",
        "explanation": "Gut können: じょうずです (jouzu desu). へた ist das Gegenteil. Die Fähigkeit steht mit が. じょうず ist ein な-Wort: direkt です.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "すき/きらい",
        "wordGroup": "Alltag"
      },
      {
        "id": "l21-b3",
        "num": "B3",
        "type": "mc",
        "tag": "grammar",
        "prompt": "この へやは ＿＿です。",
        "promptExtra": "(Kono heya wa ____ desu. – Dieses Zimmer ist ruhig.) Welche Form? Wiederholung: い- oder な-Adjektiv.",
        "choices": [
          {
            "id": "shizukai",
            "label": "しずかい",
            "detail": "shizukai",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "shizukana",
            "label": "しずかな",
            "detail": "shizuka na",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "shizuka",
            "label": "しずか",
            "detail": "shizuka"
          },
          {
            "id": "shizukaku",
            "label": "しずかく",
            "detail": "shizukaku",
            "errorType": "Verbform/Konjugation"
          }
        ],
        "correct": "shizuka",
        "cat": "iadj",
        "explanation": "しずか ist ein な-Adjektiv. Am Satzende: しずかです, ohne な und ohne い. な steht nur vor einem Nomen: しずかな へや.",
        "errorType": "Verbform/Konjugation",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Adjektive"
      },
      {
        "id": "l21-c1",
        "num": "C1",
        "type": "builder_hand",
        "tag": "kana",
        "prompt": "Baue und schreibe «ein bisschen»: chotto",
        "tiles": [
          "ち",
          "ょ",
          "っ",
          "と",
          "よ",
          "つ",
          "し",
          "て"
        ],
        "targetKana": "ちょっと",
        "targetRomaji": "chotto",
        "targetDe": "ein bisschen",
        "cat": "yoon",
        "explanation": "ちょっと (chotto) = ein bisschen. ち + kleines ょ, dann kleines っ. Großes よ oder großes つ wäre falsch.",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Alltag"
      },
      {
        "id": "l21-c2",
        "num": "C2",
        "type": "builder_hand",
        "tag": "kana",
        "prompt": "Baue und schreibe «Saft»: juusu",
        "tiles": [
          "ジ",
          "ュ",
          "ー",
          "ス",
          "ユ",
          "シ",
          "ズ"
        ],
        "targetKana": "ジュース",
        "targetRomaji": "juusu",
        "targetDe": "Saft",
        "cat": "script",
        "explanation": "ジュース (juusu) = Saft. Katakana, kleines ュ, langer Vokal mit ー. Großes ユ wäre «ji-yu».",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Essen"
      },
      {
        "id": "l21-d1",
        "num": "D1",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Lücke füllen: この えいがは ＿＿ おもしろいです。",
        "promptExtra": "(Kono eiga wa ____ omoshiroi desu. – Dieser Film ist sehr interessant.) Schreib das Gradwort.",
        "placeholder": "Das Gradwort in Hiragana …",
        "accepted": [
          "とても"
        ],
        "solution": "とても",
        "solutionRomaji": "totemo",
        "solutionDe": "sehr",
        "cat": "vocab",
        "explanation": "とても (totemo) = sehr. Es steht vor dem Adjektiv. おもしろい bleibt ein い-Adjektiv, das い bleibt vor です.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Adjektive"
      },
      {
        "id": "l21-d2",
        "num": "D2",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Lücke füllen: わたしは うたが ＿＿。",
        "promptExtra": "(Watashi wa uta ga ____. – Ich kann nicht gut singen.) Schreib das Wort mit です.",
        "placeholder": "Wort + です in Hiragana …",
        "accepted": [
          "へたです"
        ],
        "solution": "へたです",
        "solutionRomaji": "heta desu",
        "solutionDe": "bin schlecht darin",
        "cat": "desu",
        "explanation": "Schlecht können: へたです (heta desu). Wie じょうず steht die Sache mit が. へた ist ein な-Wort.",
        "errorType": "Verbform/Konjugation",
        "grammar": "すき/きらい",
        "wordGroup": "Alltag"
      },
      {
        "id": "l21-e1",
        "num": "E1",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Übersetze: Ich mag japanisches Essen sehr.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "わたしは にほんの りょうりが とても すきです",
          "にほんの りょうりが とても すきです"
        ],
        "solution": "わたしは にほんの りょうりが とても すきです。",
        "solutionRomaji": "Watashi wa Nihon no ryouri ga totemo suki desu.",
        "solutionDe": "Ich mag japanisches Essen sehr.",
        "cat": "desu",
        "explanation": "mögen: が すきです. とても steht direkt vor すき. Nicht を bei すき.",
        "errorType": "Partikel",
        "grammar": "すき/きらい",
        "wordGroup": "Essen"
      },
      {
        "id": "l21-e2",
        "num": "E2",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Übersetze: Ich trinke nicht oft Kaffee.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "わたしは あまり コーヒーを のみません",
          "あまり コーヒーを のみません"
        ],
        "solution": "わたしは あまり コーヒーを のみません。",
        "solutionRomaji": "Watashi wa amari koohii o nomimasen.",
        "solutionDe": "Ich trinke nicht oft Kaffee.",
        "cat": "masu",
        "explanation": "Nicht oft: あまり + Verneinung. のみません, nicht のみます. Das Objekt コーヒー bekommt を.",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Essen"
      },
      {
        "id": "l21-f1",
        "num": "F",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Fehler finden: わたしは あまり おちゃを のみます。",
        "promptExtra": "(あまり braucht die passende Verbform.) Schreib den ganzen Satz richtig.",
        "placeholder": "Der korrigierte Satz in Hiragana …",
        "accepted": [
          "わたしは あまり おちゃを のみません"
        ],
        "solution": "わたしは あまり おちゃを のみません。",
        "solutionRomaji": "Watashi wa amari ocha o nomimasen.",
        "solutionDe": "Ich trinke nicht oft Tee.",
        "cat": "masu",
        "explanation": "あまり steht mit der Verneinung: のみません (nomimasen). のみます wäre «ich trinke».",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Essen"
      },
      {
        "id": "l21-g1",
        "num": "G",
        "type": "freeform",
        "tag": "grammar",
        "prompt": "Freie Antwort (2 Sätze): Was magst du, und wobei bist du gut oder schwach? Ein Satz mit mögen oder nicht mögen, ein Satz mit gut können oder schlecht können. Nutze in einem Satz ein Gradwort.",
        "placeholder": "Deine Sätze in Hiragana/Katakana …",
        "required": [
          {
            "label": "すき oder きらい",
            "any": [
              "すき",
              "きらい"
            ],
            "hint": "Sage, was du magst (すきです) oder nicht magst (きらいです), mit が.",
            "cat": "desu"
          },
          {
            "label": "じょうず oder へた",
            "any": [
              "じょうず",
              "へた"
            ],
            "hint": "Sage, wobei du gut bist (じょうずです) oder schwach (へたです), mit が.",
            "cat": "desu"
          },
          {
            "label": "Gradwort",
            "any": [
              "とても",
              "すこし",
              "あまり"
            ],
            "hint": "Nutze とても (totemo), すこし (sukoshi) oder あまり (amari). あまり steht mit der Verneinung.",
            "cat": "vocab"
          }
        ],
        "solution": "おんがくが とても すきです。ピアノが すこし へたです。",
        "solutionRomaji": "Ongaku ga totemo suki desu. Piano ga sukoshi heta desu.",
        "solutionDe": "Ich mag Musik sehr. Klavier kann ich ein bisschen schlecht.",
        "cat": "desu",
        "explanation": "Vorliebe und Fähigkeit mit が. とても und すこし stehen vor dem Wort. あまり nur mit Verneinung.",
        "errorType": "Verbform/Konjugation",
        "grammar": "すき/きらい",
        "wordGroup": "Alltag"
      },
      {
        "id": "l21-h1",
        "num": "H",
        "type": "freeform",
        "tag": "interview",
        "prompt": "Interview: しゅみは なんですか。 (Shumi wa nan desu ka. – Was ist dein Hobby?) Schreib 1–2 Sätze. Sag, was du magst und wie gut du darin bist.",
        "placeholder": "Deine Antwort in Hiragana/Katakana …",
        "required": [
          {
            "label": "すき oder きらい",
            "any": [
              "すき",
              "きらい"
            ],
            "hint": "Sag, was du magst: Nomen + が すきです (ga suki desu).",
            "cat": "interview"
          },
          {
            "label": "Fähigkeit oder Gradwort",
            "any": [
              "じょうず",
              "へた",
              "とても",
              "すこし",
              "あまり"
            ],
            "hint": "Hänge an, wie gut du bist, oder wie stark: じょうず, へた, とても, すこし oder あまり.",
            "cat": "interview"
          }
        ],
        "solution": "どくしょが すきです。にほんの ほんが とても すきです。",
        "solutionRomaji": "Dokusho ga suki desu. Nihon no hon ga totemo suki desu.",
        "solutionDe": "Ich mag Lesen. Japanische Bücher mag ich sehr.",
        "cat": "interview",
        "explanation": "Im Interview reicht ein Hobby plus が すきです. とても macht die Vorliebe stärker.",
        "errorType": "Hör-/Leseverständnis",
        "grammar": "Interview",
        "wordGroup": "Interview-Phrasen"
      }
    ]
  },
  {
    "id": "l22",
    "label": "Lektion 22",
    "title": "Lektion 22 – て-Form und 〜てください",
    "reviewTags": [
      "grammar",
      "kana",
      "vocab",
      "interview"
    ],
    "intro": "Die て-Form: Gruppe 1 nach der Endung, Gruppe 2 る wird zu て, Gruppe 3 する→して und くる→きて. Ausnahme: いく wird いって. Höflich bitten: 〜てください. Zwei Handlungen kannst du mit て verbinden. Dazu Kanji 行, kleines っ, die Partikel を und das Interview mit してください.",
    "exercises": [
      {
        "id": "l22-a1",
        "num": "A1",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet のみます (nomimasu)?",
        "choices": [
          {
            "id": "essen",
            "label": "essen",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "trinken",
            "label": "trinken"
          },
          {
            "id": "lesen",
            "label": "lesen",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "kaufen",
            "label": "kaufen",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "trinken",
        "cat": "masu",
        "explanation": "のみます (nomimasu) = trinken. Gruppe 1: のむ → のんで.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "ます-Form",
        "wordGroup": "Verben"
      },
      {
        "id": "l22-a2",
        "num": "A2",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet まちます (machimasu)?",
        "choices": [
          {
            "id": "warten",
            "label": "warten"
          },
          {
            "id": "gehen",
            "label": "gehen",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "kommen",
            "label": "kommen",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "stehen",
            "label": "stehen",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "warten",
        "cat": "masu",
        "explanation": "まちます (machimasu) = warten. Gruppe 1: まつ → まって, mit kleinem っ.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "ます-Form",
        "wordGroup": "Verben"
      },
      {
        "id": "l22-a3",
        "num": "A3",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet はなします (hanashimasu)?",
        "choices": [
          {
            "id": "hoeren",
            "label": "hören",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "schreiben",
            "label": "schreiben",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "sprechen",
            "label": "sprechen"
          },
          {
            "id": "lesen",
            "label": "lesen",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "sprechen",
        "cat": "masu",
        "explanation": "はなします (hanashimasu) = sprechen. Gruppe 1: はなす → はなして.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "ます-Form",
        "wordGroup": "Verben"
      },
      {
        "id": "l22-a4",
        "num": "A4",
        "type": "mc",
        "tag": "kanji",
        "prompt": "Was bedeutet das Kanji 行?",
        "choices": [
          {
            "id": "kommen",
            "label": "kommen",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "sehen",
            "label": "sehen",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "gehen",
            "label": "gehen"
          },
          {
            "id": "essen",
            "label": "essen",
            "errorType": "Kanji-Lesung"
          }
        ],
        "correct": "gehen",
        "cat": "vocab",
        "explanation": "行 (i.ku / kou) = gehen. いきます = ich gehe. Die て-Form ist unregelmäßig: いって.",
        "errorType": "Kanji-Lesung",
        "grammar": "Kanji",
        "wordGroup": "Kanji"
      },
      {
        "id": "l22-b1",
        "num": "B1",
        "type": "mc",
        "tag": "grammar",
        "prompt": "のむ → ＿＿",
        "promptExtra": "(Nomu → ____. Gruppe 1, Endung む.) Welche て-Form?",
        "choices": [
          {
            "id": "nomite",
            "label": "のみて",
            "detail": "nomite",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "nomute",
            "label": "のむて",
            "detail": "nomute",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "nonde",
            "label": "のんで",
            "detail": "nonde"
          },
          {
            "id": "nomimasu",
            "label": "のみます",
            "detail": "nomimasu",
            "errorType": "Verbform/Konjugation"
          }
        ],
        "correct": "nonde",
        "cat": "masu",
        "explanation": "む, ぶ, ぬ werden zu んで: のむ → のんで (nonde). Nicht のみて und nicht die ます-Form.",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Verben"
      },
      {
        "id": "l22-b2",
        "num": "B2",
        "type": "mc",
        "tag": "grammar",
        "prompt": "たべる → ＿＿",
        "promptExtra": "(Taberu → ____. Gruppe 2.) Welche て-Form?",
        "choices": [
          {
            "id": "tabette",
            "label": "たべって",
            "detail": "tabette",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "tabete",
            "label": "たべて",
            "detail": "tabete"
          },
          {
            "id": "taberute",
            "label": "たべるて",
            "detail": "taberute",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "tabende",
            "label": "たべんで",
            "detail": "tabende",
            "errorType": "Verbform/Konjugation"
          }
        ],
        "correct": "tabete",
        "cat": "masu",
        "explanation": "Gruppe 2: る fällt weg, dann て. たべる → たべて (tabete). Die Gruppe-1-Regel mit って gilt hier nicht.",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Verben"
      },
      {
        "id": "l22-b3",
        "num": "B3",
        "type": "mc",
        "tag": "grammar",
        "prompt": "いく → ＿＿",
        "promptExtra": "(Iku → ____. Die Ausnahme bei Gruppe 1.) Welche て-Form?",
        "choices": [
          {
            "id": "ikite",
            "label": "いきて",
            "detail": "ikite",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "iku",
            "label": "いくて",
            "detail": "ikute",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "itte",
            "label": "いって",
            "detail": "itte"
          },
          {
            "id": "ikimasu",
            "label": "いきます",
            "detail": "ikimasu",
            "errorType": "Verbform/Konjugation"
          }
        ],
        "correct": "itte",
        "cat": "sokuon",
        "explanation": "いく ist die Ausnahme: いって (itte), nicht いきて. Das kleine っ ist Pflicht. きます bleibt regelmäßig きて.",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Verben"
      },
      {
        "id": "l22-c1",
        "num": "C1",
        "type": "builder_hand",
        "tag": "kana",
        "prompt": "Baue und schreibe die て-Form von «warten»: matte",
        "tiles": [
          "ま",
          "っ",
          "て",
          "つ",
          "た",
          "ち",
          "で"
        ],
        "targetKana": "まって",
        "targetRomaji": "matte",
        "targetDe": "warten (て-Form)",
        "cat": "sokuon",
        "explanation": "まつ → まって (matte). つ wird zu kleinem っ + て. Ein großes つ wäre «ma-tsu-te».",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines っ",
        "wordGroup": "Verben"
      },
      {
        "id": "l22-c2",
        "num": "C2",
        "type": "builder_hand",
        "tag": "kana",
        "prompt": "Baue und schreibe «Hausaufgaben»: shukudai",
        "tiles": [
          "し",
          "ゅ",
          "く",
          "だ",
          "い",
          "ゆ",
          "す",
          "ち"
        ],
        "targetKana": "しゅくだい",
        "targetRomaji": "shukudai",
        "targetDe": "Hausaufgaben",
        "cat": "yoon",
        "explanation": "しゅくだい (shukudai) = Hausaufgaben. し + kleines ゅ. Großes ゆ wäre «shi-yu».",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l22-d1",
        "num": "D1",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Lücke füllen: なまえを ＿＿ください。",
        "promptExtra": "(Namae o ____ kudasai. – Bitte schreib deinen Namen.) Schreib die て-Form von かく.",
        "placeholder": "Die て-Form in Hiragana …",
        "accepted": [
          "かいて"
        ],
        "solution": "かいて",
        "solutionRomaji": "kaite",
        "solutionDe": "schreiben (て-Form)",
        "cat": "masu",
        "explanation": "かく → かいて (kaite). く wird zu いて. Das Objekt なまえ steht mit を.",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Verben"
      },
      {
        "id": "l22-d2",
        "num": "D2",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Lücke füllen: この ほんを ＿＿ください。",
        "promptExtra": "(Kono hon o ____ kudasai. – Bitte lies dieses Buch.) Schreib die て-Form von よむ.",
        "placeholder": "Die て-Form in Hiragana …",
        "accepted": [
          "よんで"
        ],
        "solution": "よんで",
        "solutionRomaji": "yonde",
        "solutionDe": "lesen (て-Form)",
        "cat": "masu",
        "explanation": "よむ → よんで (yonde). む wird zu んで, wie bei のむ. Wiederholung: Objekt mit を.",
        "errorType": "Verbform/Konjugation",
        "grammar": "を",
        "wordGroup": "Verben"
      },
      {
        "id": "l22-e1",
        "num": "E1",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Übersetze: Bitte warte hier.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "ここで まってください",
          "ここに まってください"
        ],
        "solution": "ここで まってください。",
        "solutionRomaji": "Koko de matte kudasai.",
        "solutionDe": "Bitte warte hier.",
        "cat": "masu",
        "explanation": "Höfliche Bitte: て-Form + ください. まつ → まってください (matte kudasai). ここ ist der Ort.",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Verben"
      },
      {
        "id": "l22-e2",
        "num": "E2",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Übersetze: Ich lerne Japanisch und möchte arbeiten.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "にほんごを べんきょうして、はたらきたいです",
          "にほんごを べんきょうして はたらきたいです"
        ],
        "solution": "にほんごを べんきょうして、はたらきたいです。",
        "solutionRomaji": "Nihongo o benkyou shite, hatarakitai desu.",
        "solutionDe": "Ich lerne Japanisch und möchte arbeiten.",
        "cat": "masu",
        "explanation": "Zwei Handlungen verbinden: べんきょうする → べんきょうして, dann der zweite Satz. を vor べんきょう, Wunsch mit たいです.",
        "errorType": "Verbform/Konjugation",
        "grammar": "〜たい",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l22-f1",
        "num": "F",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Fehler finden: あした がっこうに いくてください。",
        "promptExtra": "(Die て-Form von いく ist unregelmäßig.) Schreib den ganzen Satz richtig.",
        "placeholder": "Der korrigierte Satz in Hiragana …",
        "accepted": [
          "あした がっこうに いってください"
        ],
        "solution": "あした がっこうに いってください。",
        "solutionRomaji": "Ashita gakkou ni itte kudasai.",
        "solutionDe": "Bitte geh morgen zur Schule.",
        "cat": "sokuon",
        "explanation": "いく → いって, nicht いくて und nicht いきて. Bitte: いってください (itte kudasai).",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Verben"
      },
      {
        "id": "l22-g1",
        "num": "G",
        "type": "freeform",
        "tag": "grammar",
        "prompt": "Freie Antwort (2 Sätze): Bitte jemanden höflich um zwei Dinge. Beide Sätze mit der て-Form und ください.",
        "placeholder": "Deine Sätze in Hiragana/Katakana …",
        "required": [
          {
            "label": "erste Bitte mit てください",
            "any": [
              "てください",
              "でください"
            ],
            "hint": "Höfliche Bitte: て-Form + ください (kudasai), zum Beispiel みてください.",
            "cat": "masu"
          },
          {
            "label": "zweite て-Form oder ください",
            "any": [
              "てください",
              "でください",
              "して",
              "みて",
              "きて",
              "まって",
              "いって"
            ],
            "hint": "Schreib eine zweite Bitte, wieder mit て-Form und ください.",
            "cat": "masu"
          }
        ],
        "solution": "ここに なまえを かいてください。ゆっくり はなしてください。",
        "solutionRomaji": "Koko ni namae o kaite kudasai. Yukkuri hanashite kudasai.",
        "solutionDe": "Bitte schreib hier deinen Namen. Bitte sprich langsam.",
        "cat": "masu",
        "explanation": "Jede höfliche Bitte endet auf てください oder でください. かく → かいて, はなす → はなして.",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Verben"
      },
      {
        "id": "l22-h1",
        "num": "H",
        "type": "freeform",
        "tag": "interview",
        "prompt": "Interview: じこしょうかいを してください。 (Jiko shoukai o shite kudasai. – Bitte stell dich vor.) Schreib 2–3 Sätze. Die Bitte selbst musst du nicht wiederholen.",
        "placeholder": "Deine Antwort in Hiragana/Katakana …",
        "required": [
          {
            "label": "Name oder Herkunft",
            "any": [
              "わたしは",
              "です",
              "からきました",
              "から きました"
            ],
            "hint": "Stell dich vor: わたしは … です, oder nenne die Herkunft mit から きました.",
            "cat": "interview"
          },
          {
            "label": "です oder ます",
            "any": [
              "です",
              "ます"
            ],
            "hint": "Schließe höflich mit です oder einem Verb auf ます.",
            "cat": "desu"
          }
        ],
        "solution": "はじめまして。わたしは トビアスです。ドイツから きました。",
        "solutionRomaji": "Hajimemashite. Watashi wa Tobiasu desu. Doitsu kara kimashita.",
        "solutionDe": "Freut mich. Ich bin Tobias. Ich komme aus Deutschland.",
        "cat": "interview",
        "explanation": "してください ist die höfliche Bitte. Du antwortest mit der Selbstvorstellung, nicht indem du die Bitte wiederholst.",
        "errorType": "Hör-/Leseverständnis",
        "grammar": "Interview",
        "wordGroup": "Interview-Phrasen"
      }
    ]
  },
  {
    "id": "l23",
    "label": "Lektion 23",
    "title": "Lektion 23 – 〜ています: gerade tun und Zustand",
    "reviewTags": [
      "grammar",
      "vocab",
      "kana",
      "interview"
    ],
    "intro": "て-Form + います heißt: gerade etwas tun (いま よんでいます) oder ein Zustand (けっこんしています, しっています). Dabei wiederholst du die て-Form von Gruppe 2 und する und な-Adjektive wie すき und じょうず ohne い und ohne くない. Dazu Kanji 見, Familienwortschatz, eine Katakana-Wiederholung und die Interviewfrage nach dem Wohnort.",
    "exercises": [
      {
        "id": "l23-a1",
        "num": "A1",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet けっこんしています (kekkon shite imasu)?",
        "choices": [
          {
            "id": "ledig",
            "label": "ledig",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "verh",
            "label": "verheiratet sein"
          },
          {
            "id": "feiern",
            "label": "feiern",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "bald",
            "label": "bald heiraten",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "verh",
        "cat": "masu",
        "explanation": "けっこんしています (kekkon shite imasu) = verheiratet sein. けっこんする ist die Handlung «heiraten», 〜ています beschreibt den Zustand danach.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "ます-Form",
        "wordGroup": "Familie"
      },
      {
        "id": "l23-a2",
        "num": "A2",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet りょうしん (ryoushin)?",
        "choices": [
          {
            "id": "geschwister",
            "label": "Geschwister",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "eltern",
            "label": "Eltern"
          },
          {
            "id": "grosseltern",
            "label": "Großeltern",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "kinder",
            "label": "Kinder",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "eltern",
        "cat": "vocab",
        "explanation": "りょうしん (ryoushin) = Eltern. Geschwister heißen きょうだい (kyoudai), die Großeltern そふぼ (sofubo).",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Familie"
      },
      {
        "id": "l23-a3",
        "num": "A3",
        "type": "mc",
        "tag": "kana",
        "prompt": "«Fernseher» auf Japanisch – welche Schreibweise ist richtig?",
        "choices": [
          {
            "id": "hira",
            "label": "てれび",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "terubi",
            "label": "テルビ",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "ok",
            "label": "テレビ"
          },
          {
            "id": "terebii",
            "label": "テレビイ",
            "errorType": "Kana-Schreibung/Verwechslung"
          }
        ],
        "correct": "ok",
        "cat": "script",
        "explanation": "テレビ (terebi) = Fernseher. Katakana, weil es ein Lehnwort ist. Die dritte Silbe ist ビ (bi) mit zwei Strichen, nicht ヒ (hi).",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Wortschatz",
        "wordGroup": "Wohnen"
      },
      {
        "id": "l23-a4",
        "num": "A4",
        "type": "mc",
        "tag": "kanji",
        "prompt": "Was bedeutet das Kanji 見?",
        "choices": [
          {
            "id": "hoeren",
            "label": "hören",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "gehen",
            "label": "gehen",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "sehen",
            "label": "sehen"
          },
          {
            "id": "lesen",
            "label": "lesen",
            "errorType": "Kanji-Lesung"
          }
        ],
        "correct": "sehen",
        "cat": "vocab",
        "explanation": "見 (mi.ru / ken) = sehen. みます (mimasu) = sehen. て-Form: みる → みて, denn みる ist Gruppe 2.",
        "errorType": "Kanji-Lesung",
        "grammar": "Kanji",
        "wordGroup": "Kanji"
      },
      {
        "id": "l23-b1",
        "num": "B1",
        "type": "mc",
        "tag": "grammar",
        "prompt": "いま パンを ＿＿ います。",
        "promptExtra": "(Ima pan o ____ imasu. – Ich esse gerade Brot.) Welche て-Form von たべる (Gruppe 2) passt?",
        "choices": [
          {
            "id": "tabette",
            "label": "たべって",
            "detail": "tabette",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "tabete",
            "label": "たべて",
            "detail": "tabete"
          },
          {
            "id": "taberute",
            "label": "たべるて",
            "detail": "taberute",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "tabende",
            "label": "たべんで",
            "detail": "tabende",
            "errorType": "Verbform/Konjugation"
          }
        ],
        "correct": "tabete",
        "cat": "masu",
        "explanation": "Gruppe 2: る fällt weg, dann て. たべる → たべて (tabete). Das kleine っ gehört nur zu Gruppe 1 (Endung う, つ, る). Mit います: たべています (tabete imasu) = gerade essen.",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Verben"
      },
      {
        "id": "l23-b2",
        "num": "B2",
        "type": "mc",
        "tag": "grammar",
        "prompt": "いま にほんごを ＿＿ います。",
        "promptExtra": "(Ima nihongo o ____ imasu. – Ich lerne gerade Japanisch.) Welche て-Form von べんきょうする (Gruppe 3) passt?",
        "choices": [
          {
            "id": "shitte",
            "label": "べんきょうしって",
            "detail": "benkyou shitte",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "surute",
            "label": "べんきょうするて",
            "detail": "benkyou surute",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "shite",
            "label": "べんきょうして",
            "detail": "benkyou shite"
          },
          {
            "id": "sutte",
            "label": "べんきょうすって",
            "detail": "benkyou sutte",
            "errorType": "Verbform/Konjugation"
          }
        ],
        "correct": "shite",
        "cat": "masu",
        "explanation": "Gruppe 3: する → して (shite), ohne kleines っ. べんきょうして います (benkyou shite imasu) = gerade lernen.",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l23-b3",
        "num": "B3",
        "type": "mc",
        "tag": "grammar",
        "prompt": "わたしは スポーツが ＿＿です。",
        "promptExtra": "(Watashi wa supootsu ga ____ desu. – Ich mag Sport sehr.) Welche Form?",
        "choices": [
          {
            "id": "daisuki",
            "label": "だいすき"
          },
          {
            "id": "daisukii",
            "label": "だいすきい",
            "detail": "daisukii",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "daisukina",
            "label": "だいすきな",
            "detail": "daisukina",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "daisukiku",
            "label": "だいすきく",
            "detail": "daisukiku",
            "errorType": "Verbform/Konjugation"
          }
        ],
        "correct": "daisuki",
        "cat": "desu",
        "explanation": "だいすき (daisuki) = sehr mögen. Es ist ein な-Wort wie すき: だいすきです (daisuki desu), ohne い am Ende. Das い am Ende haben nur い-Adjektive wie おおきい (ookii).",
        "errorType": "Verbform/Konjugation",
        "grammar": "すき/きらい",
        "wordGroup": "Alltag"
      },
      {
        "id": "l23-c1",
        "num": "C1",
        "type": "builder_hand",
        "tag": "kana",
        "prompt": "Baue und schreibe die て-Form von «arbeiten»: hataraite",
        "tiles": [
          "は",
          "た",
          "ら",
          "い",
          "て",
          "き",
          "っ",
          "り"
        ],
        "targetKana": "はたらいて",
        "targetRomaji": "hataraite",
        "targetDe": "arbeiten (て-Form)",
        "cat": "masu",
        "explanation": "はたらく → はたらいて (hataraite). く wird zu いて, wie bei かく → かいて (kaku → kaite). Kein kleines っ und kein き. Mit います: はたらいています (hataraite imasu) = gerade arbeiten.",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "l23-c2",
        "num": "C2",
        "type": "builder_hand",
        "tag": "kana",
        "prompt": "Baue und schreibe die て-Form von «kaufen»: katte",
        "tiles": [
          "か",
          "っ",
          "て",
          "つ",
          "い",
          "た"
        ],
        "targetKana": "かって",
        "targetRomaji": "katte",
        "targetDe": "kaufen (て-Form)",
        "cat": "sokuon",
        "explanation": "かう → かって (katte). う wird zu kleinem っ + て. Das っ ist klein; ein großes つ wäre «ka-tsu-te». Mit います: かっています (katte imasu) = gerade kaufen.",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines っ",
        "wordGroup": "Verben"
      },
      {
        "id": "l23-d1",
        "num": "D1",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Lücke füllen: いま あねは てがみを ＿＿。",
        "promptExtra": "(Ima ane wa tegami o ____. – Meine ältere Schwester schreibt gerade einen Brief.) Schreib かきます in der 〜ています-Form.",
        "placeholder": "Die 〜ています-Form in Hiragana …",
        "accepted": [
          "かいています",
          "かいて います"
        ],
        "solution": "かいています",
        "solutionRomaji": "kaite imasu",
        "solutionDe": "schreibt gerade",
        "cat": "masu",
        "explanation": "Gerade etwas tun: て-Form + います. かく → かいて + います = かいています (kaite imasu). あね (ane) ist die eigene ältere Schwester, das Objekt てがみ steht mit を.",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Familie"
      },
      {
        "id": "l23-d2",
        "num": "D2",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Lücke füllen: わたしの おとうとは ピアノが ＿＿。",
        "promptExtra": "(Watashi no otouto wa piano ga ____. – Mein jüngerer Bruder kann nicht gut Klavier spielen.) Schreib die Verneinung von じょうずです.",
        "placeholder": "Die verneinte Form in Hiragana …",
        "accepted": [
          "じょうずじゃないです",
          "じょうずじゃありません",
          "じょうずではありません",
          "じょうずではないです"
        ],
        "solution": "じょうずじゃないです",
        "solutionRomaji": "jouzu ja nai desu",
        "solutionDe": "kann nicht gut",
        "cat": "iadj",
        "explanation": "じょうず (jouzu) ist ein な-Wort: Verneinung mit じゃないです oder じゃありません, also じょうずじゃないです (jouzu ja nai desu). くない gehört nur zu い-Adjektiven. おとうと (otouto) ist der eigene jüngere Bruder.",
        "errorType": "Verbform/Konjugation",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Familie"
      },
      {
        "id": "l23-e1",
        "num": "E1",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Übersetze: Ich wohne jetzt in Steinheim.",
        "placeholder": "Deine Antwort in Hiragana/Katakana …",
        "accepted": [
          "いま シュタインハイムに すんでいます",
          "いま シュタインハイムに すんで います",
          "わたしは いま シュタインハイムに すんでいます",
          "いま しゅたいんはいむに すんでいます"
        ],
        "solution": "いま シュタインハイムに すんでいます。",
        "solutionRomaji": "Ima Shutainhaimu ni sunde imasu.",
        "solutionDe": "Ich wohne jetzt in Steinheim.",
        "cat": "masu",
        "explanation": "すむ → すんで + います: すんでいます (sunde imasu) = wohnen. Der Wohnort steht mit に, nicht mit で.",
        "errorType": "Partikel",
        "grammar": "に/で",
        "wordGroup": "Wohnen"
      },
      {
        "id": "l23-e2",
        "num": "E2",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Übersetze: Dieses Zimmer ist nicht ruhig.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "この へやは しずかじゃないです",
          "この へやは しずかじゃありません",
          "この へやは しずかではありません"
        ],
        "solution": "この へやは しずかじゃないです。",
        "solutionRomaji": "Kono heya wa shizuka ja nai desu.",
        "solutionDe": "Dieses Zimmer ist nicht ruhig.",
        "cat": "iadj",
        "explanation": "しずか (shizuka) ist ein な-Adjektiv: しずかじゃないです (shizuka ja nai desu) oder しずかじゃありません (shizuka ja arimasen). Nicht しずかくない. Vor dem Nomen steht この (kono).",
        "errorType": "Verbform/Konjugation",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Wohnen"
      },
      {
        "id": "l23-f1",
        "num": "F",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Fehler finden: いま ばんごはんを たべって います。",
        "promptExtra": "(たべる ist Gruppe 2.) Schreib den ganzen Satz richtig.",
        "placeholder": "Der korrigierte Satz in Hiragana …",
        "accepted": [
          "いま ばんごはんを たべています",
          "いま ばんごはんを たべて います"
        ],
        "solution": "いま ばんごはんを たべています。",
        "solutionRomaji": "Ima bangohan o tabete imasu.",
        "solutionDe": "Ich esse gerade Abendessen.",
        "cat": "masu",
        "explanation": "たべる → たべて (tabete), nicht たべって. Also たべています (tabete imasu). ばんごはん (bangohan) = Abendessen.",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Essen"
      },
      {
        "id": "l23-g1",
        "num": "G",
        "type": "freeform",
        "tag": "grammar",
        "prompt": "Freie Antwort (2 Sätze): Was machst du gerade, und wo wohnst du? Ein Satz mit 〜ています für eine Handlung gerade jetzt, ein Satz mit すんでいます.",
        "placeholder": "Deine Antwort in Hiragana/Katakana …",
        "required": [
          {
            "label": "Handlung gerade jetzt mit 〜ています",
            "any": [
              "べんきょうしています",
              "べんきょうして います",
              "よんでいます",
              "よんで います",
              "みています",
              "み ています",
              "きいています",
              "きいて います",
              "つくっています",
              "つくって います",
              "かいています",
              "かいて います",
              "はたらいています",
              "はたらいて います",
              "たべています",
              "たべて います",
              "のんでいます",
              "のんで います",
              "しています",
              "して います",
              "あるいています",
              "あるいて います",
              "はしっています",
              "およいでいます",
              "まっています",
              "はなしています"
            ],
            "hint": "て-Form + います, zum Beispiel よんでいます (yonde imasu) = gerade lesen.",
            "cat": "masu"
          },
          {
            "label": "Wohnort mit すんでいます",
            "any": [
              "すんでいます",
              "すんで います"
            ],
            "hint": "Wohnen als Zustand: すむ → すんで + います.",
            "cat": "masu",
            "near": [
              {
                "match": [
                  "すみます"
                ],
                "cat": "masu",
                "hint": "Für den Zustand «wohnen» nimmst du すんでいます (sunde imasu), nicht すみます."
              }
            ]
          }
        ],
        "solution": "いま にほんごを べんきょうしています。シュタインハイムに すんでいます。",
        "solutionRomaji": "Ima nihongo o benkyou shite imasu. Shutainhaimu ni sunde imasu.",
        "solutionDe": "Ich lerne gerade Japanisch. Ich wohne in Steinheim.",
        "cat": "masu",
        "explanation": "〜ています für die Handlung gerade jetzt und für den Zustand «wohnen». べんきょうする → べんきょうして. Der Wohnort steht mit に.",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Wohnen"
      },
      {
        "id": "l23-h1",
        "num": "H",
        "type": "freeform",
        "tag": "interview",
        "prompt": "Interview: いま どこに すんでいますか。 (Ima doko ni sunde imasu ka. – Wo wohnst du jetzt?) Schreib 1–2 Sätze und sag auch, wo du in Japan wohnen wirst.",
        "placeholder": "Deine Antwort in Hiragana/Katakana …",
        "required": [
          {
            "label": "Wohnort mit に すんでいます",
            "any": [
              "にすんでいます",
              "に すんでいます"
            ],
            "hint": "Wohnort + に すんでいます (ni sunde imasu).",
            "cat": "particle",
            "near": [
              {
                "match": [
                  "ですんでいます",
                  "で すんでいます",
                  "にすみます",
                  "に すみます"
                ],
                "cat": "particle",
                "hint": "Der Wohnort steht mit に. Für «wohne jetzt» passt すんでいます (sunde imasu)."
              }
            ]
          },
          {
            "label": "Zukunft in Japan mit に すみます oder に すみたいです",
            "any": [
              "にすみます",
              "に すみます",
              "にすみたいです",
              "に すみたいです"
            ],
            "hint": "Für später: Stadt + に すみます (ni sumimasu) oder に すみたいです (ni sumitai desu).",
            "cat": "interview",
            "near": [
              {
                "match": [
                  "ですみます",
                  "で すみます"
                ],
                "cat": "particle",
                "hint": "Auch bei すみます steht der Wohnort mit に, nicht mit で."
              }
            ]
          }
        ],
        "solution": "いま シュタインハイムに すんでいます。いちがつから なごやに すみます。",
        "solutionRomaji": "Ima Shutainhaimu ni sunde imasu. Ichigatsu kara Nagoya ni sumimasu.",
        "solutionDe": "Ich wohne jetzt in Steinheim. Ab Januar wohne ich in Nagoya.",
        "cat": "interview",
        "explanation": "Jetzt: Ort + に すんでいます. Später: Ort + に すみます oder に すみたいです. In beiden Fällen steht der Ort mit に.",
        "errorType": "Hör-/Leseverständnis",
        "grammar": "Interview",
        "wordGroup": "Interview-Phrasen"
      }
    ]
  },
  {
    "id": "l24",
    "label": "Lektion 24",
    "title": "Lektion 24 – ない-Form und 〜ないでください",
    "reviewTags": [
      "grammar",
      "vocab",
      "kana",
      "interview"
    ],
    "intro": "Die ない-Form ist die schlichte Verneinung: Gruppe 1 Endung wird zur あ-Reihe + ない (かう → かわない), Gruppe 2 る → ない, Gruppe 3 する → しない, くる → こない. Damit bittest du höflich, etwas nicht zu tun: 〜ないでください, im Gegensatz zu 〜てください. Dazu wiederholst du die Verneinung von な-Adjektiven, あまり mit Verneinung, Familienwörter und Kanji 食.",
    "exercises": [
      {
        "id": "l24-a1",
        "num": "A1",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet たべもの (tabemono)?",
        "choices": [
          {
            "id": "trinken",
            "label": "Getränk",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "essen",
            "label": "Essen, Lebensmittel"
          },
          {
            "id": "laden",
            "label": "Restaurant",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "frueh",
            "label": "Frühstück",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "essen",
        "cat": "vocab",
        "explanation": "たべもの (tabemono) = Essen, Lebensmittel. たべる (taberu) = essen, もの (mono) = Ding. Getränk heißt のみもの (nomimono).",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Essen"
      },
      {
        "id": "l24-a2",
        "num": "A2",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet いもうと (imouto)?",
        "choices": [
          {
            "id": "aeltere",
            "label": "ältere Schwester",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "juengere",
            "label": "jüngere Schwester"
          },
          {
            "id": "bruder",
            "label": "jüngerer Bruder",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "mutter",
            "label": "Mutter",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "juengere",
        "cat": "vocab",
        "explanation": "いもうと (imouto) = die eigene jüngere Schwester. Die eigene ältere Schwester ist あね (ane).",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Familie"
      },
      {
        "id": "l24-a3",
        "num": "A3",
        "type": "mc",
        "tag": "kana",
        "prompt": "«Kamera» auf Japanisch – welche Schreibweise ist richtig?",
        "choices": [
          {
            "id": "kamera",
            "label": "カメラ"
          },
          {
            "id": "gamera",
            "label": "ガメラ",
            "detail": "gamera",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "hira",
            "label": "かめら",
            "detail": "kamera",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "kameta",
            "label": "カメテ",
            "detail": "kamete",
            "errorType": "Kana-Schreibung/Verwechslung"
          }
        ],
        "correct": "kamera",
        "cat": "script",
        "explanation": "カメラ (kamera) = Kamera. Lehnwort in Katakana. カ ohne Striche, nicht ガ.",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Wortschatz",
        "wordGroup": "Alltag"
      },
      {
        "id": "l24-a4",
        "num": "A4",
        "type": "mc",
        "tag": "kanji",
        "prompt": "Was bedeutet das Kanji 食?",
        "choices": [
          {
            "id": "trinken",
            "label": "trinken",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "sehen",
            "label": "sehen",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "kaufen",
            "label": "kaufen",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "essen",
            "label": "essen"
          }
        ],
        "correct": "essen",
        "cat": "vocab",
        "explanation": "食 (ta.beru / shoku) = essen. たべます (tabemasu) = essen. ない-Form: たべる → たべない (tabenai).",
        "errorType": "Kanji-Lesung",
        "grammar": "Kanji",
        "wordGroup": "Kanji"
      },
      {
        "id": "l24-b1",
        "num": "B1",
        "type": "mc",
        "tag": "grammar",
        "prompt": "のむ → ＿＿",
        "promptExtra": "Welche ない-Form? のむ (nomu) ist Gruppe 1.",
        "choices": [
          {
            "id": "nomanai",
            "label": "のまない",
            "detail": "nomanai"
          },
          {
            "id": "nomunai",
            "label": "のむない",
            "detail": "nomunai",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "nominai",
            "label": "のみない",
            "detail": "nominai",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "nomenai",
            "label": "のめない",
            "detail": "nomenai",
            "errorType": "Verbform/Konjugation"
          }
        ],
        "correct": "nomanai",
        "cat": "masu",
        "explanation": "Gruppe 1: Die Endung geht in die あ-Reihe, dann ない. む → ま: のむ → のまない (nomanai). Nicht die ます-Form のみ….",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Verben"
      },
      {
        "id": "l24-b2",
        "num": "B2",
        "type": "mc",
        "tag": "grammar",
        "prompt": "くる → ＿＿",
        "promptExtra": "Welche ない-Form? くる (kuru) ist Gruppe 3.",
        "choices": [
          {
            "id": "kurunai",
            "label": "くるない",
            "detail": "kurunai",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "kinai",
            "label": "きない",
            "detail": "kinai",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "konai",
            "label": "こない",
            "detail": "konai"
          },
          {
            "id": "kunai",
            "label": "くない",
            "detail": "kunai",
            "errorType": "Verbform/Konjugation"
          }
        ],
        "correct": "konai",
        "cat": "masu",
        "explanation": "くる ist unregelmäßig: こない (konai). Achtung: Die て-Form ist きて (kite), die ない-Form aber こない.",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Verben"
      },
      {
        "id": "l24-b3",
        "num": "B3",
        "type": "mc",
        "tag": "grammar",
        "prompt": "この みせは ＿＿です。",
        "promptExtra": "(Kono mise wa ____ desu. – Dieser Laden ist nicht berühmt.) Welche Form? ゆうめい (yuumei) ist ein な-Adjektiv.",
        "choices": [
          {
            "id": "yuumeikunai",
            "label": "ゆうめいくない",
            "detail": "yuumei kunai",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "yuumeijanai",
            "label": "ゆうめいじゃない",
            "detail": "yuumei ja nai"
          },
          {
            "id": "yuumeinai",
            "label": "ゆうめいない",
            "detail": "yuumei nai",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "yuumeijanaii",
            "label": "ゆうめいじゃないい",
            "detail": "yuumei ja nai i",
            "errorType": "Verbform/Konjugation"
          }
        ],
        "correct": "yuumeijanai",
        "cat": "iadj",
        "explanation": "な-Adjektiv verneinen: ゆうめいじゃないです (yuumei ja nai desu). くない gehört nur zu い-Adjektiven wie やすい → やすくない (yasui → yasukunai).",
        "errorType": "Verbform/Konjugation",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Adjektive"
      },
      {
        "id": "l24-c1",
        "num": "C1",
        "type": "builder_hand",
        "tag": "kana",
        "prompt": "Baue und schreibe die ない-Form von «gehen»: ikanai",
        "tiles": [
          "い",
          "か",
          "な",
          "い",
          "き",
          "く",
          "の"
        ],
        "targetKana": "いかない",
        "targetRomaji": "ikanai",
        "targetDe": "gehen (ない-Form)",
        "cat": "masu",
        "explanation": "いく → いかない (ikanai). く wird zu か + ない. いきます ist die ます-Form und passt hier nicht.",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Verben"
      },
      {
        "id": "l24-c2",
        "num": "C2",
        "type": "builder_hand",
        "tag": "kana",
        "prompt": "Baue und schreibe die ない-Form von «lernen (する)»: shinai",
        "tiles": [
          "し",
          "な",
          "い",
          "す",
          "っ",
          "ち"
        ],
        "targetKana": "しない",
        "targetRomaji": "shinai",
        "targetDe": "tun, lernen (ない-Form)",
        "cat": "masu",
        "explanation": "する → しない (shinai). Gruppe 3. Daraus wird べんきょうしない (benkyou shinai) = nicht lernen.",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l24-d1",
        "num": "D1",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Lücke füllen: ここで しゃしんを ＿＿でください。",
        "promptExtra": "(Koko de shashin o ____ de kudasai. – Bitte mach hier keine Fotos.) Schreib die ない-Form von とる.",
        "placeholder": "Die ない-Form in Hiragana …",
        "accepted": [
          "とらない"
        ],
        "solution": "とらない",
        "solutionRomaji": "toranai",
        "solutionDe": "nehmen, machen (ない-Form)",
        "cat": "masu",
        "explanation": "Verbot höflich: ない-Form + でください. とる → とらない (toranai), Gruppe 1: る → ら + ない. しゃしんを とる = fotografieren.",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Alltag"
      },
      {
        "id": "l24-d2",
        "num": "D2",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Lücke füllen: この パソコンは ＿＿。",
        "promptExtra": "(Kono pasokon wa ____. – Dieser Computer ist nicht praktisch.) Schreib die Verneinung von べんり mit です. べんり (benri) ist ein な-Adjektiv.",
        "placeholder": "Die verneinte Form in Hiragana …",
        "accepted": [
          "べんりじゃないです",
          "べんりじゃありません",
          "べんりではありません",
          "べんりではないです"
        ],
        "solution": "べんりじゃないです",
        "solutionRomaji": "benri ja nai desu",
        "solutionDe": "ist nicht praktisch",
        "cat": "iadj",
        "explanation": "べんり (benri) = praktisch, ein な-Adjektiv: べんりじゃないです (benri ja nai desu) oder べんりじゃありません (benri ja arimasen). Nicht べんりくない.",
        "errorType": "Verbform/Konjugation",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Alltag"
      },
      {
        "id": "l24-e1",
        "num": "E1",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Übersetze: Bitte vergiss das nicht.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "それを わすれないでください",
          "それを わすれないで ください"
        ],
        "solution": "それを わすれないでください。",
        "solutionRomaji": "Sore o wasurenaide kudasai.",
        "solutionDe": "Bitte vergiss das nicht.",
        "cat": "masu",
        "explanation": "わすれる (wasureru) ist Gruppe 2: る → ない, also わすれないでください (wasurenaide kudasai). それ (sore) = das da, Objekt mit を.",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Alltag"
      },
      {
        "id": "l24-e2",
        "num": "E2",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Übersetze: Ich esse nicht oft Fisch.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "わたしは あまり さかなを たべません",
          "あまり さかなを たべません",
          "わたしは さかなを あまり たべません",
          "さかなを あまり たべません"
        ],
        "solution": "わたしは あまり さかなを たべません。",
        "solutionRomaji": "Watashi wa amari sakana o tabemasen.",
        "solutionDe": "Ich esse nicht oft Fisch.",
        "cat": "masu",
        "explanation": "あまり (amari) heißt «nicht oft / nicht sehr» und braucht die Verneinung: たべません (tabemasen). あまり kann vor dem Objekt stehen oder direkt vor dem Verb: さかなを あまり たべません ist auch richtig. さかな (sakana) = Fisch.",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Essen"
      },
      {
        "id": "l24-f1",
        "num": "F",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Fehler finden: あした がっこうに こないでください。ねてください。",
        "promptExtra": "(Der Lehrer sagt: Bitte komm morgen zur Schule. Ruh dich aus. Nur der erste Satz ist falsch.) Schreib beide Sätze richtig.",
        "placeholder": "Die korrigierten Sätze in Hiragana …",
        "accepted": [
          "あした がっこうに きてください。ねてください",
          "あした がっこうに きてください ねてください"
        ],
        "solution": "あした がっこうに きてください。ねてください。",
        "solutionRomaji": "Ashita gakkou ni kite kudasai. Nete kudasai.",
        "solutionDe": "Bitte komm morgen zur Schule. Ruh dich aus.",
        "cat": "masu",
        "explanation": "Bitte tun: て-Form + ください, also きてください (kite kudasai). こないでください (konaide kudasai) wäre «bitte komm nicht». ねる → ねて (neru → nete), Gruppe 2.",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l24-g1",
        "num": "G",
        "type": "freeform",
        "tag": "grammar",
        "prompt": "Freie Antwort (2 Sätze): Gib jemandem eine höfliche Bitte und ein höfliches Verbot. Ein Satz mit 〜てください, ein Satz mit 〜ないでください.",
        "placeholder": "Deine Antwort in Hiragana/Katakana …",
        "required": [
          {
            "label": "Verbot mit ないでください",
            "any": [
              "ないでください",
              "ないで ください"
            ],
            "hint": "Bitte nicht tun: ない-Form + でください.",
            "cat": "masu"
          },
          {
            "label": "Bitte mit てください",
            "any": [
              "てください",
              "んでください"
            ],
            "hint": "Bitte tun: て-Form + ください, zum Beispiel みてください (mite kudasai) よんでください (yonde kudasai) oder かいてください (kaite kudasai).",
            "cat": "masu"
          }
        ],
        "solution": "ゆっくり はなしてください。ここで たばこを すわないでください。",
        "solutionRomaji": "Yukkuri hanashite kudasai. Koko de tabako o suwanaide kudasai.",
        "solutionDe": "Bitte sprich langsam. Bitte rauch hier nicht.",
        "cat": "masu",
        "explanation": "てください = bitte tu …, ないでください = bitte tu … nicht. はなす → はなして, すう → すわない (Gruppe 1: う → わ + ない).",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Alltag"
      },
      {
        "id": "l24-h1",
        "num": "H",
        "type": "freeform",
        "tag": "interview",
        "prompt": "Interview: すきな りょうりは なんですか。 (Suki na ryouri wa nan desu ka. – Welches Essen magst du gern?) Schreib 1–2 Sätze. Sag auch, was du nicht gern isst.",
        "placeholder": "Deine Antwort in Hiragana/Katakana …",
        "required": [
          {
            "label": "Was du gern isst, mit が すきです",
            "any": [
              "がすきです",
              "が すきです",
              "がだいすきです",
              "が だいすきです"
            ],
            "hint": "Essen + が すきです (ga suki desu).",
            "cat": "particle",
            "near": [
              {
                "match": [
                  "をすきです",
                  "を すきです"
                ],
                "cat": "particle",
                "hint": "Bei すき steht die Sache mit が, nicht mit を."
              }
            ]
          },
          {
            "label": "Was du nicht gern isst: きらい oder あまり + Verneinung",
            "any": [
              "きらい",
              "あまり"
            ],
            "hint": "Sag, was du nicht magst: が きらいです (ga kirai desu), oder あまり + Verneinung.",
            "cat": "desu"
          }
        ],
        "solution": "カレーが すきです。なっとうは あまり すきじゃありません。",
        "solutionRomaji": "Karee ga suki desu. Nattou wa amari suki ja arimasen.",
        "solutionDe": "Ich mag Curry. Natto mag ich nicht besonders.",
        "cat": "interview",
        "explanation": "Gern essen: が すきです. Nicht gern: が きらいです oder あまり + すきじゃないです / すきじゃありません. すき ist ein な-Wort, also ohne くない.",
        "errorType": "Hör-/Leseverständnis",
        "grammar": "Interview",
        "wordGroup": "Interview-Phrasen"
      }
    ]
  },
  {
    "id": "l25",
    "label": "Lektion 25",
    "title": "Lektion 25 – Einladungen: 〜ましょう und 〜ませんか",
    "reviewTags": [
      "grammar",
      "vocab",
      "interview",
      "kanji"
    ],
    "intro": "Jemanden einladen: 〜ませんか (möchtest du …?) und 〜ましょう (lass uns …). Beide kommen an den ます-Stamm. Dazu wiederholst du じょうず und へた mit einem Verb (のが), Lagewörter mit の (つくえの した), みぎ und ちかく, die Zeigewörter この・その・あの und Kanji 飲.",
    "exercises": [
      {
        "id": "l25-a1",
        "num": "A1",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet みぎ (migi)?",
        "choices": [
          {
            "id": "links",
            "label": "links",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "rechts",
            "label": "rechts"
          },
          {
            "id": "vorne",
            "label": "vorne",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "hinten",
            "label": "hinten",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "rechts",
        "cat": "vocab",
        "explanation": "みぎ (migi) = rechts. Links ist ひだり (hidari). Rechts von der Bank: ぎんこうの みぎ (ginkou no migi).",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Orte"
      },
      {
        "id": "l25-a2",
        "num": "A2",
        "type": "mc",
        "tag": "vocab",
        "prompt": "Was bedeutet ちかく (chikaku)?",
        "choices": [
          {
            "id": "naehe",
            "label": "in der Nähe"
          },
          {
            "id": "mitte",
            "label": "in der Mitte",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "draussen",
            "label": "draußen",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "oben",
            "label": "oben",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "naehe",
        "cat": "vocab",
        "explanation": "ちかく (chikaku) = in der Nähe. In der Nähe vom Bahnhof: えきの ちかく (eki no chikaku).",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "あります/います",
        "wordGroup": "Orte"
      },
      {
        "id": "l25-a3",
        "num": "A3",
        "type": "mc",
        "tag": "kana",
        "prompt": "«Radio» auf Japanisch – welche Schreibweise ist richtig?",
        "choices": [
          {
            "id": "rajio-hira",
            "label": "らじお",
            "detail": "rajio",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "razio",
            "label": "ラジヲ",
            "detail": "rajiwo",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "ok",
            "label": "ラジオ"
          },
          {
            "id": "rashiio",
            "label": "ラシオ",
            "detail": "rashio",
            "errorType": "Kana-Schreibung/Verwechslung"
          }
        ],
        "correct": "ok",
        "cat": "script",
        "explanation": "ラジオ (rajio) = Radio. Lehnwort in Katakana, mit ジ (ji).",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Wortschatz",
        "wordGroup": "Wohnen"
      },
      {
        "id": "l25-a4",
        "num": "A4",
        "type": "mc",
        "tag": "kanji",
        "prompt": "Was bedeutet das Kanji 飲?",
        "choices": [
          {
            "id": "essen",
            "label": "essen",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "trinken",
            "label": "trinken"
          },
          {
            "id": "kaufen",
            "label": "kaufen",
            "errorType": "Kanji-Lesung"
          },
          {
            "id": "sehen",
            "label": "sehen",
            "errorType": "Kanji-Lesung"
          }
        ],
        "correct": "trinken",
        "cat": "vocab",
        "explanation": "飲 (no.mu / in) = trinken. のみます (nomimasu) = trinken. 食 aus Lektion 24 war «essen».",
        "errorType": "Kanji-Lesung",
        "grammar": "Kanji",
        "wordGroup": "Kanji"
      },
      {
        "id": "l25-b1",
        "num": "B1",
        "type": "mc",
        "tag": "grammar",
        "prompt": "いっしょに ひるごはんを ＿＿。",
        "promptExtra": "(Issho ni hirugohan o ____. – Lass uns zusammen zu Mittag essen.) Welche Form?",
        "choices": [
          {
            "id": "tabemashou",
            "label": "たべましょう",
            "detail": "tabemashou"
          },
          {
            "id": "tabemashita",
            "label": "たべました",
            "detail": "tabemashita",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "tabetai",
            "label": "たべたいです",
            "detail": "tabetai desu",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "tabemasen",
            "label": "たべません",
            "detail": "tabemasen",
            "errorType": "Verbform/Konjugation"
          }
        ],
        "correct": "tabemashou",
        "cat": "masu",
        "explanation": "Lass uns …: ます-Stamm + ましょう. たべます → たべましょう (tabemashou). ました ist Vergangenheit, たいです ein eigener Wunsch.",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Essen"
      },
      {
        "id": "l25-b2",
        "num": "B2",
        "type": "mc",
        "tag": "grammar",
        "prompt": "あした いっしょに えいがを ＿＿。",
        "promptExtra": "(Ashita issho ni eiga o ____. – Möchtest du morgen zusammen einen Film sehen?) Welche Form lädt ein?",
        "choices": [
          {
            "id": "mimasenka",
            "label": "みませんか",
            "detail": "mimasen ka"
          },
          {
            "id": "mimashita",
            "label": "みましたか",
            "detail": "mimashita ka",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "mimasen",
            "label": "みません",
            "detail": "mimasen",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "mite",
            "label": "みてください",
            "detail": "mite kudasai",
            "errorType": "Verbform/Konjugation"
          }
        ],
        "correct": "mimasenka",
        "cat": "masu",
        "explanation": "Einladung als Frage: ます-Stamm + ませんか. みます → みませんか (mimasen ka) = möchtest du sehen? Ohne か ist みません nur «ich sehe nicht».",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Alltag"
      },
      {
        "id": "l25-b3",
        "num": "B3",
        "type": "mc",
        "tag": "grammar",
        "prompt": "わたしの へや＿ テレビが あります。",
        "promptExtra": "(Watashi no heya ____ terebi ga arimasu. – In meinem Zimmer gibt es einen Fernseher.) Welche Partikel?",
        "choices": [
          {
            "id": "de",
            "label": "で",
            "detail": "de",
            "errorType": "Partikel"
          },
          {
            "id": "ni",
            "label": "に",
            "detail": "ni"
          },
          {
            "id": "wo",
            "label": "を",
            "detail": "o",
            "errorType": "Partikel"
          },
          {
            "id": "e",
            "label": "へ",
            "detail": "e",
            "errorType": "Partikel"
          }
        ],
        "correct": "ni",
        "cat": "particle",
        "explanation": "Wo etwas ist oder existiert, steht der Ort mit に: へやに テレビが あります (heya ni terebi ga arimasu). で steht beim Ort einer Handlung: へやで テレビを みます (heya de terebi o mimasu) = im Zimmer fernsehen.",
        "errorType": "Partikel",
        "grammar": "に/で",
        "wordGroup": "Wohnen"
      },
      {
        "id": "l25-c1",
        "num": "C1",
        "type": "builder_hand",
        "tag": "grammar",
        "prompt": "Baue den Satz: «Unter dem Tisch ist eine Katze.»",
        "tiles": [
          "つ",
          "く",
          "え",
          "の",
          "し",
          "た",
          "に",
          "ね",
          "こ",
          "が",
          "い",
          "ま",
          "す",
          "で"
        ],
        "targetKana": "つくえのしたにねこがいます",
        "targetRomaji": "Tsukue no shita ni neko ga imasu.",
        "targetDe": "Unter dem Tisch ist eine Katze.",
        "cat": "particle",
        "explanation": "Zwischen dem Bezugsort und dem Lagewort steht の: つくえの したに (tsukue no shita ni) = unter dem Tisch. Ohne の geht es nicht. Eine Katze lebt, also います (imasu).",
        "errorType": "Partikel",
        "grammar": "あります/います",
        "wordGroup": "Wohnen"
      },
      {
        "id": "l25-c2",
        "num": "C2",
        "type": "builder_hand",
        "tag": "kana",
        "prompt": "Baue und schreibe «Reise»: ryokou",
        "tiles": [
          "り",
          "ょ",
          "こ",
          "う",
          "よ",
          "ゆ",
          "き"
        ],
        "targetKana": "りょこう",
        "targetRomaji": "ryokou",
        "targetDe": "Reise",
        "cat": "yoon",
        "explanation": "りょこう (ryokou) = Reise. り + kleines ょ, dann langes こう. Mein Hobby ist Reisen: わたしの しゅみは りょこうです (watashi no shumi wa ryokou desu).",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Alltag"
      },
      {
        "id": "l25-d1",
        "num": "D1",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Lücke füllen: わたしは にほんごを はなす＿ へたです。",
        "promptExtra": "(Watashi wa nihongo o hanasu ____ heta desu. – Ich kann nicht gut Japanisch sprechen.) Schreib die fehlenden zwei Zeichen.",
        "placeholder": "Die fehlenden Zeichen in Hiragana …",
        "accepted": [
          "のが"
        ],
        "solution": "のが",
        "solutionRomaji": "no ga",
        "solutionDe": "(Nominalisierung + が)",
        "cat": "particle",
        "explanation": "Ein Verb wird mit の zum Nomen: はなすの = das Sprechen. Danach steht が, weil へた und じょうず mit が stehen: はなすのが へたです (hanasu no ga heta desu).",
        "errorType": "Partikel",
        "grammar": "すき/きらい",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "l25-d2",
        "num": "D2",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Lücke füllen: ＿＿ とけいは たかいです。",
        "promptExtra": "(____ tokei wa takai desu. – Die Uhr dort drüben (bei dir) ist teuer.) Welches Zeigewort passt vor das Nomen? Es geht um etwas bei deinem Gegenüber.",
        "placeholder": "Das Zeigewort in Hiragana …",
        "accepted": [
          "その"
        ],
        "solution": "その",
        "solutionRomaji": "sono",
        "solutionDe": "diese(r/s) da (bei dir)",
        "cat": "chishi",
        "explanation": "Vor einem Nomen steht この・その・あの, nicht これ・それ・あれ. Bei deinem Gegenüber: その とけい (sono tokei). Allein hieße es それは (sore wa).",
        "errorType": "Satzstellung",
        "grammar": "こ/そ/あ/ど",
        "wordGroup": "Alltag"
      },
      {
        "id": "l25-e1",
        "num": "E1",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Übersetze: Lass uns am Sonntag zusammen in den Park gehen.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "にちようびに いっしょに こうえんに いきましょう",
          "にちようびに いっしょに こうえんへ いきましょう"
        ],
        "solution": "にちようびに いっしょに こうえんに いきましょう。",
        "solutionRomaji": "Nichiyoubi ni issho ni kouen ni ikimashou.",
        "solutionDe": "Lass uns am Sonntag zusammen in den Park gehen.",
        "cat": "masu",
        "explanation": "いきましょう (ikimashou) = lass uns gehen. Wochentag mit に, Ziel mit に oder へ, いっしょに (issho ni) = zusammen.",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Zeit/Tage"
      },
      {
        "id": "l25-e2",
        "num": "E2",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Übersetze: Meine ältere Schwester kann gut schwimmen.",
        "placeholder": "Deine Antwort in Hiragana …",
        "accepted": [
          "あねは およぐのが じょうずです",
          "わたしの あねは およぐのが じょうずです"
        ],
        "solution": "あねは およぐのが じょうずです。",
        "solutionRomaji": "Ane wa oyogu no ga jouzu desu.",
        "solutionDe": "Meine ältere Schwester kann gut schwimmen.",
        "cat": "particle",
        "explanation": "およぐ (oyogu) = schwimmen. Verb + のが + じょうずです: およぐのが じょうずです (oyogu no ga jouzu desu). あね (ane) ist die eigene ältere Schwester.",
        "errorType": "Partikel",
        "grammar": "すき/きらい",
        "wordGroup": "Familie"
      },
      {
        "id": "l25-f1",
        "num": "F",
        "type": "freetext",
        "tag": "grammar",
        "prompt": "Fehler finden: ゆうびんきょくは ぎんこうの ひだりに あります。",
        "promptExtra": "(Yuubinkyoku wa ginkou no hidari ni arimasu. – Die Post ist links von der Bank.) Auf dem Foto ist die Post aber rechts von der Bank. Schreib den ganzen Satz richtig.",
        "placeholder": "Der korrigierte Satz in Hiragana …",
        "accepted": [
          "ゆうびんきょくは ぎんこうの みぎに あります"
        ],
        "solution": "ゆうびんきょくは ぎんこうの みぎに あります。",
        "solutionRomaji": "Yuubinkyoku wa ginkou no migi ni arimasu.",
        "solutionDe": "Die Post ist rechts von der Bank.",
        "cat": "vocab",
        "explanation": "Rechts ist みぎ (migi), links ist ひだり (hidari). ぎんこうの みぎに (ginkou no migi ni) = rechts von der Bank. Die Post ist ein Gebäude: あります.",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "あります/います",
        "wordGroup": "Orte"
      },
      {
        "id": "l25-g1",
        "num": "G",
        "type": "freeform",
        "tag": "grammar",
        "prompt": "Freie Antwort (2 Sätze): Lade einen Freund oder eine Freundin für das Wochenende ein. Ein Satz mit 〜ませんか, ein Satz mit 〜ましょう.",
        "placeholder": "Deine Antwort in Hiragana/Katakana …",
        "required": [
          {
            "label": "Einladung mit ませんか",
            "any": [
              "ませんか"
            ],
            "hint": "Einladen als Frage: ます-Stamm + ませんか.",
            "cat": "masu"
          },
          {
            "label": "Vorschlag mit ましょう",
            "any": [
              "ましょう"
            ],
            "hint": "Lass uns …: ます-Stamm + ましょう.",
            "cat": "masu"
          }
        ],
        "solution": "しゅうまつ いっしょに こうえんへ いきませんか。そこで おべんとうを たべましょう。",
        "solutionRomaji": "Shuumatsu issho ni kouen e ikimasen ka. Soko de obentou o tabemashou.",
        "solutionDe": "Möchtest du am Wochenende zusammen in den Park gehen? Lass uns dort ein Bentou essen.",
        "cat": "masu",
        "explanation": "ませんか fragt höflich, ましょう schlägt gemeinsam vor. Beide an den ます-Stamm: いきませんか, たべましょう.",
        "errorType": "Verbform/Konjugation",
        "grammar": "ます-Form",
        "wordGroup": "Alltag"
      },
      {
        "id": "l25-h1",
        "num": "H",
        "type": "freeform",
        "tag": "interview",
        "prompt": "Interview: しゅみは なんですか。 (Shumi wa nan desu ka. – Was ist dein Hobby?) Schreib 1–2 Sätze mit deinem Hobby. Benutze dabei das Wort für «Reise» richtig.",
        "placeholder": "Deine Antwort in Hiragana/Katakana …",
        "required": [
          {
            "label": "Hobby genannt",
            "any": [
              "しゅみ",
              "すき"
            ],
            "hint": "Nenne dein Hobby, zum Beispiel mit しゅみは … です oder … が すきです.",
            "cat": "interview"
          },
          {
            "label": "«Reise» richtig geschrieben",
            "any": [
              "りょこう"
            ],
            "hint": "Reise schreibt man mit kleinem ょ und langem こう.",
            "cat": "yoon",
            "near": [
              {
                "match": [
                  "りょうこ",
                  "りようこう",
                  "りょこ",
                  "りよこう"
                ],
                "cat": "yoon",
                "hint": "Achte auf die Schreibung von «Reise»: kleines ょ, am Ende う."
              }
            ]
          }
        ],
        "solution": "わたしの しゅみは りょこうです。にほんで いろいろな ところへ いきたいです。",
        "solutionRomaji": "Watashi no shumi wa ryokou desu. Nihon de iroiro na tokoro e ikitai desu.",
        "solutionDe": "Mein Hobby ist Reisen. Ich möchte in Japan an verschiedene Orte fahren.",
        "cat": "interview",
        "explanation": "Hobby: しゅみは … です. りょこう (ryokou) = Reise, mit kleinem ょ und langem こう.",
        "errorType": "Hör-/Leseverständnis",
        "grammar": "Interview",
        "wordGroup": "Interview-Phrasen"
      }
    ]
  },
  {
    "id": "drill",
    "label": "Schwachstellen",
    "title": "Schwachstellen-Drill",
    "reviewTags": [
      "kana",
      "grammar",
      "vocab"
    ],
    "intro": "Gezielte Übungen zu deinen bekannten Fehlern: kleines ゃゅょ, lange Vokale, ち/し, を, い- vs な-Adjektive, は = wa.",
    "exercises": [
      {
        "id": "d1",
        "num": "1",
        "type": "mc",
        "prompt": "Tokio richtig schreiben:",
        "choices": [
          {
            "id": "ok",
            "label": "とうきょう",
            "detail": "toukyou"
          },
          {
            "id": "big",
            "label": "とうきよ",
            "detail": "toukiyo",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "short",
            "label": "とうきょ",
            "detail": "toukyo",
            "errorType": "Kana-Schreibung/Verwechslung"
          }
        ],
        "correct": "ok",
        "cat": "yoon",
        "explanation": "とうきょう – kleines ょ und langes o als う am Ende.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Orte"
      },
      {
        "id": "d2",
        "num": "2",
        "type": "mc",
        "prompt": "Ersparnisse richtig schreiben:",
        "choices": [
          {
            "id": "ok",
            "label": "ちょきん",
            "detail": "chokin"
          },
          {
            "id": "big",
            "label": "ちよきん",
            "detail": "chiyokin",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "shi",
            "label": "しょきん",
            "detail": "shokin",
            "errorType": "Kana-Schreibung/Verwechslung"
          }
        ],
        "correct": "ok",
        "cat": "chishi",
        "explanation": "ちょきん – ち + kleines ょ («tscho»).",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "ち/し",
        "wordGroup": "Alltag"
      },
      {
        "id": "d3",
        "num": "3",
        "type": "mc",
        "prompt": "«groß» als い-Adjektiv:",
        "choices": [
          {
            "id": "ok",
            "label": "おおきい",
            "detail": "ookii"
          },
          {
            "id": "short",
            "label": "おおき",
            "detail": "ooki",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "na",
            "label": "おおきいな",
            "detail": "ookii na",
            "errorType": "Verbform/Konjugation"
          }
        ],
        "correct": "ok",
        "cat": "iadj",
        "explanation": "おおきい – langes o + End-い. Nie な hinter い-Adjektiven.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Adjektive"
      },
      {
        "id": "d4-v2",
        "num": "D4",
        "type": "mc",
        "prompt": "Fahrkarte (kippu) – welche Schreibweise?",
        "choices": [
          {
            "id": "kippu",
            "label": "きっぷ",
            "detail": "kippu"
          },
          {
            "id": "kipu",
            "label": "きぷ",
            "detail": "kipu",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "kitsupu",
            "label": "きつぷ",
            "detail": "kitsupu",
            "errorType": "Kana-Schreibung/Verwechslung"
          }
        ],
        "correct": "kippu",
        "cat": "sokuon",
        "explanation": "きっぷ (kippu): kleines っ vor ぷ – kurze Pause.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines っ",
        "wordGroup": "Alltag"
      },
      {
        "id": "d5",
        "num": "5",
        "type": "mc",
        "prompt": "Was bedeutet にほんごがっこう (nihongo gakkou)?",
        "choices": [
          {
            "id": "ok",
            "label": "Japanisch-Sprachschule"
          },
          {
            "id": "lehre",
            "label": "Japanisch-Lehre (Ausbildung)",
            "errorType": "Bedeutung/Vokabel"
          },
          {
            "id": "lehrer",
            "label": "Japanischlehrer",
            "errorType": "Bedeutung/Vokabel"
          }
        ],
        "correct": "ok",
        "cat": "vocab",
        "explanation": "がっこう = Schule, also にほんごがっこう = Japanisch-Sprachschule. Lehrer ist せんせい.",
        "tag": "vocab",
        "errorType": "Bedeutung/Vokabel",
        "grammar": "Wortschatz",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "d6",
        "num": "6",
        "type": "mc",
        "prompt": "にほんご＿べんきょうしています。 Welche Partikel?",
        "choices": [
          {
            "id": "o",
            "label": "を",
            "detail": "o"
          },
          {
            "id": "wa",
            "label": "は",
            "detail": "wa",
            "errorType": "Partikel"
          },
          {
            "id": "no",
            "label": "の",
            "detail": "no",
            "errorType": "Partikel"
          },
          {
            "id": "ga",
            "label": "が",
            "detail": "ga",
            "errorType": "Partikel"
          }
        ],
        "correct": "o",
        "cat": "wo",
        "explanation": "にほんごを べんきょうしています – を nicht weglassen.",
        "tag": "grammar",
        "errorType": "Partikel",
        "grammar": "を",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "d7",
        "num": "7",
        "type": "mc",
        "prompt": "Zug (densha) richtig schreiben:",
        "choices": [
          {
            "id": "big",
            "label": "でんしや",
            "detail": "denshiya",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "chi",
            "label": "でんちゃ",
            "detail": "dencha",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "ok",
            "label": "でんしゃ",
            "detail": "densha"
          }
        ],
        "correct": "ok",
        "cat": "yoon",
        "explanation": "でんしゃ – し + kleines ゃ = «scha». Mit großem や wird es falsch gelesen.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Verkehr"
      },
      {
        "id": "d8",
        "num": "8",
        "type": "mc",
        "prompt": "Fabrik (koujou) richtig schreiben:",
        "choices": [
          {
            "id": "short",
            "label": "こじょう",
            "detail": "kojou",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "big",
            "label": "こうじよう",
            "detail": "koujiyou",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "ok",
            "label": "こうじょう",
            "detail": "koujou"
          }
        ],
        "correct": "ok",
        "cat": "long",
        "explanation": "こうじょう – zwei lange o (こう, じょう) und ein kleines ょ.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Lange Vokale",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "d9-v2",
        "num": "D9",
        "type": "builder",
        "prompt": "Baue «Reise» mit den Kacheln: ryokou",
        "tiles": [
          "り",
          "ょ",
          "よ",
          "こ",
          "う",
          "お",
          "ゃ",
          "ろ"
        ],
        "targetKana": "りょこう",
        "targetRomaji": "ryokou",
        "targetDe": "Reise",
        "cat": "yoon",
        "explanation": "りょ (り + kleines ょ) + こ + う (langes o).",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Alltag"
      },
      {
        "id": "d10-v2",
        "num": "D10",
        "type": "builder_hand",
        "prompt": "Baue und schreibe «Hausaufgabe»: shukudai",
        "tiles": [
          "し",
          "ゅ",
          "ゆ",
          "く",
          "だ",
          "い",
          "す",
          "た"
        ],
        "targetKana": "しゅくだい",
        "targetRomaji": "shukudai",
        "targetDe": "Hausaufgabe",
        "cat": "yoon",
        "explanation": "しゅ (し + kleines ゅ) + く + だ + い.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Schule/Lernen"
      },
      {
        "id": "d11",
        "num": "11",
        "type": "builder_hand",
        "prompt": "Baue und schreibe «schwierig»: muzukashii",
        "tiles": [
          "む",
          "ず",
          "か",
          "し",
          "い",
          "す",
          "つ",
          "ち"
        ],
        "targetKana": "むずかしい",
        "targetRomaji": "muzukashii",
        "targetDe": "schwierig",
        "cat": "iadj",
        "explanation": "むずかしい – das End-い des い-Adjektivs nie weglassen.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Adjektive"
      },
      {
        "id": "d12",
        "num": "12",
        "type": "mc",
        "prompt": "Krankenhaus richtig schreiben:",
        "choices": [
          {
            "id": "big",
            "label": "びよういん",
            "detail": "biyouin",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "ok",
            "label": "びょういん",
            "detail": "byouin"
          },
          {
            "id": "short",
            "label": "びょいん",
            "detail": "byoin",
            "errorType": "Kana-Schreibung/Verwechslung"
          }
        ],
        "correct": "ok",
        "cat": "yoon",
        "explanation": "びょういん – kleines ょ und langes o. Achtung: びよういん (großes よ) heißt Friseursalon!",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Alltag"
      },
      {
        "id": "d13",
        "num": "13",
        "type": "mc",
        "prompt": "Kantine (shokudou) richtig schreiben:",
        "choices": [
          {
            "id": "big",
            "label": "しよくどう",
            "detail": "shiyokudou",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "short",
            "label": "しょくど",
            "detail": "shokudo",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "ok",
            "label": "しょくどう",
            "detail": "shokudou"
          }
        ],
        "correct": "ok",
        "cat": "yoon",
        "explanation": "しょくどう – kleines ょ und langes o am Ende (どう).",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Essen"
      },
      {
        "id": "d14",
        "num": "14",
        "type": "mc",
        "prompt": "Kollege (douryou) richtig schreiben:",
        "choices": [
          {
            "id": "big",
            "label": "どうりよう",
            "detail": "douriyou",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "ok",
            "label": "どうりょう",
            "detail": "douryou"
          },
          {
            "id": "short",
            "label": "どりょう",
            "detail": "doryou",
            "errorType": "Kana-Schreibung/Verwechslung"
          }
        ],
        "correct": "ok",
        "cat": "yoon",
        "explanation": "どうりょう – zwei lange o (どう, りょう) und ein kleines ょ.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Beruf/Arbeit"
      },
      {
        "id": "d15",
        "num": "15",
        "type": "mc",
        "prompt": "«interessant» richtig schreiben:",
        "choices": [
          {
            "id": "drop",
            "label": "おもしろ",
            "detail": "omoshiro",
            "errorType": "Verbform/Konjugation"
          },
          {
            "id": "ok",
            "label": "おもしろい",
            "detail": "omoshiroi"
          },
          {
            "id": "long",
            "label": "おもしろうい",
            "detail": "omoshiroui",
            "errorType": "Verbform/Konjugation"
          }
        ],
        "correct": "ok",
        "cat": "iadj",
        "explanation": "おもしろい – das い am Ende gehört zum い-Adjektiv und fällt nie weg.",
        "tag": "grammar",
        "errorType": "Verbform/Konjugation",
        "grammar": "Adjektiv-Flexion",
        "wordGroup": "Adjektive"
      },
      {
        "id": "d16",
        "num": "16",
        "type": "mc",
        "prompt": "Wochenende richtig schreiben:",
        "choices": [
          {
            "id": "big",
            "label": "しゆうまつ",
            "detail": "shiyuumatsu",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "short",
            "label": "しゅまつ",
            "detail": "shumatsu",
            "errorType": "Kana-Schreibung/Verwechslung"
          },
          {
            "id": "ok",
            "label": "しゅうまつ",
            "detail": "shuumatsu"
          }
        ],
        "correct": "ok",
        "cat": "yoon",
        "explanation": "しゅうまつ: kleines ゅ (shu) und danach う für das lange u.",
        "tag": "kana",
        "errorType": "Kana-Schreibung/Verwechslung",
        "grammar": "Kleines ゃゅょ",
        "wordGroup": "Zeit/Tage"
      }
    ]
  },
  {
    "id": "interview",
    "label": "Interview",
    "title": "Interview: Selbstvorstellung",
    "reviewTags": [
      "interview",
      "grammar"
    ],
    "intro": "Schreibe die sechs Sätze der Selbstvorstellung aus dem Kopf. «Prüfen» zeigt dir, welche Sätze schon drin sind und welche fehlen.",
    "exercises": [
      {
        "id": "int-1",
        "num": "1",
        "type": "freeform",
        "prompt": "じこしょうかいを してください。 (Jiko shoukai o shite kudasai.) – Bitte stell dich vor. Schreibe Satz 1–6.",
        "placeholder": "Deine sechs Sätze aus dem Kopf …",
        "required": [
          {
            "label": "Satz 1: Begrüßung",
            "any": [
              "はじめまして"
            ],
            "hint": "Beginne mit はじめまして (hajimemashite) – «Freut mich».",
            "cat": "interview"
          },
          {
            "label": "Satz 2: わたしは …",
            "any": [
              "わたしは",
              "私は"
            ],
            "hint": "Stell dich mit わたしは … です vor (watashi wa … desu).",
            "cat": "interview",
            "near": [
              {
                "match": [
                  "わたしわ"
                ],
                "cat": "wa",
                "hint": "Die Partikel «wa» schreibt man は: わたしは, nicht わたしわ."
              },
              {
                "match": [
                  "わたし"
                ],
                "cat": "particle",
                "hint": "Nach わたし fehlt die Partikel は (wa): わたしは …"
              }
            ]
          },
          {
            "label": "Satz 2: Name in Katakana",
            "any": [
              "トビアス"
            ],
            "hint": "Dein Name in Katakana: トビアス (Tobiasu).",
            "cat": "interview",
            "near": [
              {
                "match": [
                  "とびあす",
                  "トビアズ",
                  "tobiasu",
                  "tobias"
                ],
                "cat": "script",
                "hint": "Namen aus dem Ausland schreibt man in Katakana: トビアス."
              }
            ]
          },
          {
            "label": "Satz 3: ドイツから きました",
            "any": [
              "ドイツからきました",
              "ドイツから来ました"
            ],
            "hint": "Herkunft: ドイツから きました (Doitsu kara kimashita).",
            "cat": "interview",
            "near": [
              {
                "match": [
                  "どいつからきました"
                ],
                "cat": "script",
                "hint": "Ländernamen schreibt man in Katakana: ドイツ."
              },
              {
                "match": [
                  "ドイツから",
                  "どいつから"
                ],
                "cat": "interview",
                "hint": "Das Verb fehlt oder stimmt nicht: ドイツから きました."
              }
            ]
          },
          {
            "label": "Satz 4: Alter mit さい",
            "any": [
              "さいです",
              "歳です"
            ],
            "hint": "Alter: 34さいです (sanjuuyon-sai desu).",
            "cat": "interview",
            "near": [
              {
                "match": [
                  "さい",
                  "歳"
                ],
                "cat": "desu",
                "hint": "Beim Alter fehlt です am Ende: 34さいです."
              }
            ]
          },
          {
            "label": "Satz 5: しごとは …",
            "any": [
              "しごとは",
              "仕事は"
            ],
            "hint": "Beruf: しごとは シーエヌシーの きかいこうです.",
            "cat": "interview",
            "near": [
              {
                "match": [
                  "しごとわ"
                ],
                "cat": "wa",
                "hint": "Die Partikel «wa» schreibt man は: しごとは, nicht しごとわ."
              },
              {
                "match": [
                  "しごと"
                ],
                "cat": "particle",
                "hint": "Nach しごと fehlt die Partikel は (wa): しごとは …"
              }
            ]
          },
          {
            "label": "Satz 6: …を べんきょうしています",
            "any": [
              "をべんきょう",
              "を勉強"
            ],
            "hint": "Satz 6: にほんごを べんきょうしています (Nihongo o benkyou shite imasu).",
            "cat": "interview",
            "near": [
              {
                "match": [
                  "おべんきょう"
                ],
                "cat": "wo",
                "hint": "Die Objekt-Partikel schreibt man を, nicht お: にほんごを べんきょうしています."
              },
              {
                "match": [
                  "べんきょう"
                ],
                "cat": "wo",
                "hint": "を fehlt vor べんきょう: にほんごを べんきょうしています."
              }
            ]
          }
        ],
        "solution": "はじめまして。わたしは トビアスです。ドイツから きました。34さいです。しごとは シーエヌシーの きかいこうです。にほんごを べんきょうしています。",
        "solutionRomaji": "Hajimemashite. Watashi wa Tobiasu desu. Doitsu kara kimashita. Sanjuuyon-sai desu. Shigoto wa shii-enu-shii no kikaikou desu. Nihongo o benkyou shite imasu.",
        "solutionDe": "Freut mich. Ich bin Tobias. Ich komme aus Deutschland. Ich bin 34. Ich bin CNC-Maschinenarbeiter. Ich lerne Japanisch.",
        "cat": "interview",
        "explanation": "Achte auf は = wa, を vor べんきょう, und Katakana bei Tobias / Deutschland / CNC.",
        "tag": "interview",
        "errorType": "Hör-/Leseverständnis",
        "grammar": "Interview",
        "wordGroup": "Interview-Phrasen"
      }
    ]
  }
];
});
