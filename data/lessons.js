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
            "label": "Lehre (Ausbildung)"
          },
          {
            "id": "fahrkarte",
            "label": "Fahrkarte"
          },
          {
            "id": "lehrer",
            "label": "Lehrer"
          }
        ],
        "correct": "schule",
        "cat": "vocab",
        "explanation": "がっこう (gakkou) = Schule. Die Lehre (Ausbildung) ist ein anderes Wort.",
        "tag": "vocab"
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
            "label": "Briefmarke"
          },
          {
            "id": "zeitschrift",
            "label": "Zeitschrift"
          },
          {
            "id": "ausgang",
            "label": "Ausgang"
          }
        ],
        "correct": "fahrkarte",
        "cat": "vocab",
        "explanation": "きっぷ (kippu) = Fahrkarte. Das kleine っ macht eine kurze Pause vor ぷ.",
        "tag": "vocab"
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
            "label": "Schule"
          },
          {
            "id": "unterricht",
            "label": "Unterricht"
          },
          {
            "id": "fabrik",
            "label": "Fabrik"
          }
        ],
        "correct": "lehrer",
        "cat": "vocab",
        "explanation": "せんせい (sensei) = Lehrer, Lehrerin.",
        "tag": "vocab"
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
            "label": "Tokio"
          },
          {
            "id": "letztesjahr",
            "label": "letztes Jahr"
          },
          {
            "id": "gross",
            "label": "groß"
          }
        ],
        "correct": "heute",
        "cat": "vocab",
        "explanation": "きょう (kyou) = heute. Tokio ist とうきょう (toukyou).",
        "tag": "vocab"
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
            "label": "きて"
          },
          {
            "id": "kitsute",
            "label": "きつて"
          }
        ],
        "correct": "kitte",
        "cat": "sokuon",
        "explanation": "きって (kitte) = Briefmarke: kleines っ vor て. Mit großem つ (きつて) wäre es falsch.",
        "tag": "kana"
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
            "label": "ますぐ"
          },
          {
            "id": "matsusugu",
            "label": "まつすぐ"
          }
        ],
        "correct": "massugu",
        "cat": "sokuon",
        "explanation": "まっすぐ (massugu): kleines っ vor す – kurze Pause.",
        "tag": "kana"
      },
      {
        "id": "l5-c1",
        "num": "C1",
        "type": "mc",
        "prompt": "Welcher Vokal ist in とうきょう (Tokio) lang?",
        "choices": [
          {
            "id": "a",
            "label": "langes a"
          },
          {
            "id": "i",
            "label": "langes i"
          },
          {
            "id": "u",
            "label": "langes u"
          },
          {
            "id": "e",
            "label": "langes e"
          },
          {
            "id": "o",
            "label": "langes o"
          }
        ],
        "correct": "o",
        "cat": "long",
        "explanation": "とうきょう (toukyou): zweimal langes o, beide Male als う geschrieben (とう + きょう).",
        "tag": "kana"
      },
      {
        "id": "l5-c2",
        "num": "C2",
        "type": "mc",
        "prompt": "Welcher Vokal ist in おおさか (Osaka) lang?",
        "choices": [
          {
            "id": "a",
            "label": "langes a"
          },
          {
            "id": "i",
            "label": "langes i"
          },
          {
            "id": "u",
            "label": "langes u"
          },
          {
            "id": "e",
            "label": "langes e"
          },
          {
            "id": "o",
            "label": "langes o"
          }
        ],
        "correct": "o",
        "cat": "long",
        "explanation": "おおさか (oosaka): das erste o ist lang, hier ausnahmsweise als おお geschrieben.",
        "tag": "kana"
      },
      {
        "id": "l5-c3-v2",
        "num": "C3",
        "type": "mc",
        "prompt": "Welcher Vokal ist in ちいさい (klein) lang?",
        "choices": [
          {
            "id": "a",
            "label": "langes a"
          },
          {
            "id": "i",
            "label": "langes i"
          },
          {
            "id": "u",
            "label": "langes u"
          },
          {
            "id": "e",
            "label": "langes e"
          },
          {
            "id": "o",
            "label": "langes o"
          }
        ],
        "correct": "i",
        "cat": "long",
        "explanation": "ちいさい (chiisai): langes i, geschrieben als ちい.",
        "tag": "kana"
      },
      {
        "id": "l5-c4",
        "num": "C4",
        "type": "mc",
        "prompt": "Welcher Vokal ist in こうじょう (Fabrik) lang?",
        "choices": [
          {
            "id": "a",
            "label": "langes a"
          },
          {
            "id": "i",
            "label": "langes i"
          },
          {
            "id": "u",
            "label": "langes u"
          },
          {
            "id": "e",
            "label": "langes e"
          },
          {
            "id": "o",
            "label": "langes o"
          }
        ],
        "correct": "o",
        "cat": "long",
        "explanation": "こうじょう (koujou): zwei lange o, beide als う geschrieben (こう + じょう).",
        "tag": "kana"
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
        "tag": "grammar"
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
        "tag": "kana"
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
        "tag": "grammar"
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
        "tag": "kana"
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
        "tag": "kana"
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
        "tag": "kana"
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
        "tag": "grammar"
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
        "tag": "kana"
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
        "tag": "kana"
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
        "tag": "kana"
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
            "label": "Schule"
          },
          {
            "id": "lehrer",
            "label": "Lehrer"
          },
          {
            "id": "foto",
            "label": "Foto"
          }
        ],
        "correct": "hausaufgabe",
        "cat": "vocab",
        "explanation": "しゅくだい (shukudai) = Hausaufgabe.",
        "tag": "vocab"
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
            "label": "Klassenzimmer"
          },
          {
            "id": "reise",
            "label": "Reise"
          },
          {
            "id": "kochen",
            "label": "Kochen / Gericht"
          }
        ],
        "correct": "krankenhaus",
        "cat": "vocab",
        "explanation": "びょういん (byouin) = Krankenhaus.",
        "tag": "vocab"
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
            "label": "hundert"
          },
          {
            "id": "unterricht",
            "label": "Unterricht"
          },
          {
            "id": "gast",
            "label": "Gast / Kunde"
          }
        ],
        "correct": "reise",
        "cat": "vocab",
        "explanation": "りょこう (ryokou) = Reise.",
        "tag": "vocab"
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
            "label": "heute"
          },
          {
            "id": "foto",
            "label": "Foto"
          },
          {
            "id": "schule",
            "label": "Schule"
          }
        ],
        "correct": "hundert",
        "cat": "vocab",
        "explanation": "ひゃく (hyaku) = hundert.",
        "tag": "vocab"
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
        "tag": "kana"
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
        "tag": "kana"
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
        "tag": "kana"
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
        "tag": "kana"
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
            "detail": "shokin"
          },
          {
            "id": "chiyo",
            "label": "ちよきん",
            "detail": "chiyokin"
          }
        ],
        "correct": "cho",
        "cat": "chishi",
        "explanation": "ちょきん (chokin) – kleines ょ und ち, nicht し.",
        "tag": "kana"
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
            "detail": "chokudou"
          },
          {
            "id": "shiyo",
            "label": "しよくどう",
            "detail": "shiyokudou"
          }
        ],
        "correct": "sho",
        "cat": "yoon",
        "explanation": "しょくどう (shokudou) = Kantine – しょ mit kleinem ょ.",
        "tag": "kana"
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
            "detail": "gakkou"
          },
          {
            "id": "sensei",
            "label": "せんせい",
            "detail": "sensei"
          },
          {
            "id": "densha",
            "label": "でんしゃ",
            "detail": "densha"
          }
        ],
        "correct": "jugyou",
        "cat": "vocab",
        "explanation": "じゅぎょう (jugyou) = Unterricht: kleines ゅ, kleines ょ und langes o.",
        "tag": "vocab"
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
        "tag": "kana"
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
        "tag": "kana"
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
        "tag": "kana"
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
            "detail": "wa"
          },
          {
            "id": "no",
            "label": "の",
            "detail": "no"
          },
          {
            "id": "ni",
            "label": "に",
            "detail": "ni"
          }
        ],
        "correct": "o",
        "cat": "wo",
        "explanation": "を (gesprochen «o») markiert das Objekt: しゃしんを とります.",
        "tag": "grammar"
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
            "detail": "wa"
          },
          {
            "id": "no",
            "label": "の",
            "detail": "no"
          },
          {
            "id": "de",
            "label": "で",
            "detail": "de"
          }
        ],
        "correct": "wo",
        "cat": "wo",
        "explanation": "Das Objekt bekommt を: にほんごを べんきょうします.",
        "tag": "grammar"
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
        "tag": "grammar"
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
            "label": "aufstehen"
          },
          {
            "id": "essen",
            "label": "essen"
          },
          {
            "id": "trinken",
            "label": "trinken"
          }
        ],
        "correct": "schlafen",
        "cat": "vocab",
        "explanation": "ねます (nemasu) = schlafen, ins Bett gehen.",
        "tag": "vocab"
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
            "label": "schlafen"
          },
          {
            "id": "trinken",
            "label": "trinken"
          },
          {
            "id": "arbeiten",
            "label": "arbeiten"
          }
        ],
        "correct": "ausruhen",
        "cat": "vocab",
        "explanation": "やすみます (yasumimasu) = sich ausruhen, Pause machen, frei haben.",
        "tag": "vocab"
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
            "label": "aufstehen"
          },
          {
            "id": "arbeiten",
            "label": "arbeiten"
          },
          {
            "id": "lernen",
            "label": "lernen"
          }
        ],
        "correct": "heim",
        "cat": "vocab",
        "explanation": "かえります (kaerimasu) = nach Hause gehen, zurückkehren.",
        "tag": "vocab"
      },
      {
        "id": "l7-a4",
        "num": "A4",
        "type": "mc",
        "prompt": "Was bedeutet がっこう (gakkou)?",
        "choices": [
          {
            "id": "lehre",
            "label": "Lehre (Ausbildung)"
          },
          {
            "id": "fabrik",
            "label": "Fabrik"
          },
          {
            "id": "schule",
            "label": "Schule"
          },
          {
            "id": "kantine",
            "label": "Kantine"
          }
        ],
        "correct": "schule",
        "cat": "vocab",
        "explanation": "がっこう (gakkou) = Schule. Nicht Lehre! Die Sprachschule heißt にほんごがっこう.",
        "tag": "vocab"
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
            "detail": "masu"
          },
          {
            "id": "masen",
            "label": "ません",
            "detail": "masen"
          },
          {
            "id": "mashita",
            "label": "ました",
            "detail": "mashita"
          },
          {
            "id": "masendeshita",
            "label": "ませんでした",
            "detail": "masen deshita"
          }
        ],
        "correct": "mashita",
        "cat": "masu",
        "explanation": "Vergangenheit, bejaht: 〜ました. きのう はたらきました.",
        "tag": "grammar"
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
            "detail": "masu"
          },
          {
            "id": "masen",
            "label": "ません",
            "detail": "masen"
          },
          {
            "id": "mashita",
            "label": "ました",
            "detail": "mashita"
          },
          {
            "id": "masendeshita",
            "label": "ませんでした",
            "detail": "masen deshita"
          }
        ],
        "correct": "masen",
        "cat": "masu",
        "explanation": "Zukunft und Gegenwart sind dieselbe Form. Verneint: 〜ません. あした はたらきません.",
        "tag": "grammar"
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
            "detail": "masu"
          },
          {
            "id": "masen",
            "label": "ません",
            "detail": "masen"
          },
          {
            "id": "mashita",
            "label": "ました",
            "detail": "mashita"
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
        "tag": "grammar"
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
            "detail": "masen"
          },
          {
            "id": "mashita",
            "label": "ました",
            "detail": "mashita"
          },
          {
            "id": "masendeshita",
            "label": "ませんでした",
            "detail": "masen deshita"
          }
        ],
        "correct": "masu",
        "cat": "masu",
        "explanation": "Gewohnheit (jeden Tag) steht in der Gegenwartsform: 〜ます. まいにち ろくじに おきます.",
        "tag": "grammar"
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
        "tag": "kana"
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
        "tag": "kana"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "interview"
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
            "label": "Flughafen"
          },
          {
            "id": "zug",
            "label": "Zug"
          },
          {
            "id": "fahrrad",
            "label": "Fahrrad"
          }
        ],
        "correct": "flugzeug",
        "cat": "vocab",
        "explanation": "ひこうき (hikouki) = Flugzeug.",
        "tag": "vocab"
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
            "label": "Bus"
          },
          {
            "id": "firma",
            "label": "Firma"
          },
          {
            "id": "zuhause",
            "label": "Zuhause"
          }
        ],
        "correct": "bahnhof",
        "cat": "vocab",
        "explanation": "えき (eki) = Bahnhof. なごやえき = Bahnhof Nagoya.",
        "tag": "vocab"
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
            "label": "mit dem Auto"
          },
          {
            "id": "zug",
            "label": "mit dem Zug"
          },
          {
            "id": "rad",
            "label": "mit dem Fahrrad"
          }
        ],
        "correct": "fuss",
        "cat": "vocab",
        "explanation": "あるいて (aruite) = zu Fuß. Ohne で: あるいて いきます.",
        "tag": "vocab"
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
            "detail": "nihongo sensei"
          },
          {
            "id": "koujou",
            "label": "にほんごこうじょう",
            "detail": "nihongo koujou"
          },
          {
            "id": "shukudai",
            "label": "にほんごしゅくだい",
            "detail": "nihongo shukudai"
          }
        ],
        "correct": "ok",
        "cat": "vocab",
        "explanation": "がっこう = Schule (nicht Lehre!), also にほんごがっこう = Japanisch-Sprachschule.",
        "tag": "vocab"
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
            "detail": "o"
          },
          {
            "id": "de",
            "label": "で",
            "detail": "de"
          },
          {
            "id": "ga",
            "label": "が",
            "detail": "ga"
          }
        ],
        "correct": "e",
        "cat": "particle",
        "explanation": "Ziel einer Bewegung: へ (gesprochen «e») oder に. なごやへ いきます.",
        "tag": "grammar"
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
            "detail": "ni"
          },
          {
            "id": "wo",
            "label": "を",
            "detail": "o"
          },
          {
            "id": "wa",
            "label": "は",
            "detail": "wa"
          }
        ],
        "correct": "de",
        "cat": "particle",
        "explanation": "Verkehrsmittel + で: でんしゃで (mit dem Zug). Nicht を!",
        "tag": "grammar"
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
            "detail": "o"
          },
          {
            "id": "de",
            "label": "で",
            "detail": "de"
          },
          {
            "id": "no",
            "label": "の",
            "detail": "no"
          }
        ],
        "correct": "ni",
        "cat": "particle",
        "explanation": "Ziel einer Bewegung → に (oder へ).",
        "tag": "grammar"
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
            "detail": "kukou"
          },
          {
            "id": "ok",
            "label": "くうこう",
            "detail": "kuukou"
          },
          {
            "id": "short2",
            "label": "くうこ",
            "detail": "kuuko"
          }
        ],
        "correct": "ok",
        "cat": "long",
        "explanation": "くうこう – zwei lange Vokale: くう (langes u) und こう (langes o).",
        "tag": "kana"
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
        "tag": "kana"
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
        "tag": "kana"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "interview"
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
            "label": "Film"
          },
          {
            "id": "tv",
            "label": "Fernseher"
          },
          {
            "id": "buch",
            "label": "Buch"
          }
        ],
        "correct": "zeitung",
        "cat": "vocab",
        "explanation": "しんぶん (shinbun) = Zeitung.",
        "tag": "vocab"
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
            "label": "lesen"
          },
          {
            "id": "sehen",
            "label": "sehen"
          },
          {
            "id": "gehen",
            "label": "gehen"
          }
        ],
        "correct": "kaufen",
        "cat": "vocab",
        "explanation": "かいます (kaimasu) = kaufen.",
        "tag": "vocab"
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
            "detail": "suupaa"
          },
          {
            "id": "short",
            "label": "スパー",
            "detail": "supaa"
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
        "tag": "kana"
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
            "label": "Fabrik"
          },
          {
            "id": "flughafen",
            "label": "Flughafen"
          },
          {
            "id": "schule",
            "label": "Schule"
          }
        ],
        "correct": "park",
        "cat": "vocab",
        "explanation": "こうえん (kouen) = Park, mit langem o.",
        "tag": "vocab"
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
            "detail": "ni"
          },
          {
            "id": "wo",
            "label": "を",
            "detail": "o"
          },
          {
            "id": "no",
            "label": "の",
            "detail": "no"
          }
        ],
        "correct": "de",
        "cat": "particle",
        "explanation": "Im Restaurant passiert etwas (essen) → Ort + で.",
        "tag": "grammar"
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
            "detail": "de"
          },
          {
            "id": "wo",
            "label": "を",
            "detail": "o"
          },
          {
            "id": "wa",
            "label": "は",
            "detail": "wa"
          }
        ],
        "correct": "ni",
        "cat": "particle",
        "explanation": "Ziel einer Bewegung → に (oder へ).",
        "tag": "grammar"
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
            "detail": "ni"
          },
          {
            "id": "e",
            "label": "へ",
            "detail": "e"
          },
          {
            "id": "ga",
            "label": "が",
            "detail": "ga"
          }
        ],
        "correct": "de",
        "cat": "particle",
        "explanation": "Fernsehen ist eine Tätigkeit an einem Ort → うちで. (うちに nur mit Bewegung: うちに かえります.)",
        "tag": "grammar"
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
            "detail": "de"
          },
          {
            "id": "wo",
            "label": "を",
            "detail": "o"
          },
          {
            "id": "ga",
            "label": "が",
            "detail": "ga"
          }
        ],
        "correct": "ni",
        "cat": "particle",
        "explanation": "Nach Hause zurückkehren = Ziel → うちに かえります.",
        "tag": "grammar"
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
            "detail": "kukou"
          },
          {
            "id": "kuukou",
            "label": "くうこう",
            "detail": "kuukou"
          },
          {
            "id": "kuuko",
            "label": "くうこ",
            "detail": "kuuko"
          }
        ],
        "correct": "kuukou",
        "cat": "long",
        "explanation": "くうこう (kuukou): zwei lange Vokale – くう und こう.",
        "tag": "kana"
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
        "tag": "kana"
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
        "tag": "kana"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "interview"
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
            "label": "sprechen"
          },
          {
            "id": "arbeiten",
            "label": "arbeiten"
          },
          {
            "id": "schlafen",
            "label": "schlafen"
          }
        ],
        "correct": "zeit",
        "cat": "vocab",
        "explanation": "あそびます (asobimasu) = Zeit verbringen, spielen, sich vergnügen.",
        "tag": "vocab"
      },
      {
        "id": "l10-a2",
        "num": "A2",
        "type": "mc",
        "prompt": "Was bedeutet いっしょに (issho ni)?",
        "choices": [
          {
            "id": "allein",
            "label": "allein"
          },
          {
            "id": "zusammen",
            "label": "zusammen"
          },
          {
            "id": "jeden-tag",
            "label": "jeden Tag"
          },
          {
            "id": "morgen",
            "label": "morgen"
          }
        ],
        "correct": "zusammen",
        "cat": "vocab",
        "explanation": "いっしょに (issho ni) = zusammen. Allein = ひとりで.",
        "tag": "vocab"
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
            "detail": "riyokou"
          },
          {
            "id": "ryoko",
            "label": "りょこ",
            "detail": "ryoko"
          }
        ],
        "correct": "ryokou",
        "cat": "yoon",
        "explanation": "りょこう (ryokou): kleines ょ und langes o am Ende.",
        "tag": "kana"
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
            "label": "Frühstück"
          },
          {
            "id": "abend",
            "label": "Abendessen"
          },
          {
            "id": "kantine",
            "label": "Kantine"
          }
        ],
        "correct": "mittag",
        "cat": "vocab",
        "explanation": "ひるごはん (hirugohan) = Mittagessen.",
        "tag": "vocab"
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
            "detail": "de"
          },
          {
            "id": "to",
            "label": "と",
            "detail": "to"
          },
          {
            "id": "ni",
            "label": "に",
            "detail": "ni"
          },
          {
            "id": "o",
            "label": "を",
            "detail": "o"
          }
        ],
        "correct": "to",
        "cat": "particle",
        "explanation": "Person, mit der du etwas tust → と: ともだちと えいがを みます.",
        "tag": "grammar"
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
            "detail": "ni"
          },
          {
            "id": "to",
            "label": "と",
            "detail": "to"
          },
          {
            "id": "de",
            "label": "で",
            "detail": "de"
          },
          {
            "id": "e",
            "label": "へ",
            "detail": "e"
          }
        ],
        "correct": "de",
        "cat": "particle",
        "explanation": "Zu Hause passiert etwas (fernsehen) → Ort + で.",
        "tag": "grammar"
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
            "detail": "to"
          },
          {
            "id": "de",
            "label": "で",
            "detail": "de"
          },
          {
            "id": "ni",
            "label": "に",
            "detail": "ni"
          },
          {
            "id": "wa",
            "label": "は",
            "detail": "wa"
          }
        ],
        "correct": "de",
        "cat": "particle",
        "explanation": "«Allein» ist eine feste Verbindung: ひとりで. Mit と bräuchtest du eine zweite Person.",
        "tag": "grammar"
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
            "detail": "de"
          },
          {
            "id": "to",
            "label": "と",
            "detail": "to"
          },
          {
            "id": "ni",
            "label": "に",
            "detail": "ni"
          },
          {
            "id": "o",
            "label": "を",
            "detail": "o"
          }
        ],
        "correct": "ni",
        "cat": "particle",
        "explanation": "Bewegung zu einem Ziel → に (oder へ). で nur, wenn du dort etwas tust.",
        "tag": "grammar"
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
        "tag": "kana"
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
        "tag": "kana"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "interview"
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
            "label": "Zukunft"
          },
          {
            "id": "firma",
            "label": "Firma"
          },
          {
            "id": "reise",
            "label": "Reise"
          }
        ],
        "correct": "traum",
        "cat": "vocab",
        "explanation": "ゆめ (yume) = Traum.",
        "tag": "vocab"
      },
      {
        "id": "l11-a2",
        "num": "A2",
        "type": "mc",
        "prompt": "Was bedeutet ぶひん (buhin)?",
        "choices": [
          {
            "id": "maschine",
            "label": "Maschine"
          },
          {
            "id": "firma",
            "label": "Firma"
          },
          {
            "id": "bauteil",
            "label": "Bauteil"
          },
          {
            "id": "kantine",
            "label": "Kantine"
          }
        ],
        "correct": "bauteil",
        "cat": "vocab",
        "explanation": "ぶひん (buhin) = Bauteil, Werkstück. ぶひんを つくります = Bauteile herstellen.",
        "tag": "vocab"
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
            "detail": "kaishiya"
          },
          {
            "id": "ok",
            "label": "かいしゃ",
            "detail": "kaisha"
          },
          {
            "id": "short",
            "label": "かしゃ",
            "detail": "kasha"
          }
        ],
        "correct": "ok",
        "cat": "yoon",
        "explanation": "かいしゃ – das ゃ ist klein (しゃ = sha).",
        "tag": "kana"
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
            "detail": "shorai"
          },
          {
            "id": "big",
            "label": "しようらい",
            "detail": "shiyourai"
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
        "tag": "kana"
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
            "detail": "masu"
          },
          {
            "id": "tai",
            "label": "たいです",
            "detail": "tai desu"
          },
          {
            "id": "mashita",
            "label": "ました",
            "detail": "mashita"
          },
          {
            "id": "masen",
            "label": "ません",
            "detail": "masen"
          }
        ],
        "correct": "tai",
        "cat": "masu",
        "explanation": "Wunsch: Verbstamm + たいです. はたらきます → はたらき → はたらきたいです.",
        "tag": "grammar"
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
            "detail": "nihongo o benkyou shimasu tai desu"
          },
          {
            "id": "taishimasu",
            "label": "にほんごを べんきょうたいします",
            "detail": "nihongo o benkyou tai shimasu"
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
        "tag": "grammar"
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
            "detail": "de"
          },
          {
            "id": "to",
            "label": "と",
            "detail": "to"
          },
          {
            "id": "ni",
            "label": "に",
            "detail": "ni"
          },
          {
            "id": "kara",
            "label": "から",
            "detail": "kara"
          }
        ],
        "correct": "ni",
        "cat": "particle",
        "explanation": "Ziel der Bewegung (hinauf) → に: ふじさんに のぼります.",
        "tag": "grammar"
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
            "detail": "de"
          },
          {
            "id": "ni",
            "label": "に",
            "detail": "ni"
          },
          {
            "id": "o",
            "label": "を",
            "detail": "o"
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
        "tag": "grammar"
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
        "tag": "kana"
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
        "tag": "kana"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "interview"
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
            "label": "Technik, Technologie"
          },
          {
            "id": "maschine",
            "label": "Maschine"
          },
          {
            "id": "firma",
            "label": "Firma"
          }
        ],
        "correct": "kultur",
        "cat": "vocab",
        "explanation": "ぶんか (bunka) = Kultur.",
        "tag": "vocab"
      },
      {
        "id": "l12-a2-v2",
        "num": "A2",
        "type": "mc",
        "prompt": "Was bedeutet なぜ (naze)?",
        "choices": [
          {
            "id": "wo",
            "label": "wo"
          },
          {
            "id": "warum",
            "label": "warum"
          },
          {
            "id": "wann",
            "label": "wann"
          },
          {
            "id": "wer",
            "label": "wer"
          }
        ],
        "correct": "warum",
        "cat": "vocab",
        "explanation": "なぜ (naze) = warum – etwas förmlicher als どうして, oft im Interview.",
        "tag": "vocab"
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
            "label": "Kultur"
          },
          {
            "id": "technik",
            "label": "Technik, Technologie"
          },
          {
            "id": "firma",
            "label": "Firma"
          }
        ],
        "correct": "maschine",
        "cat": "vocab",
        "explanation": "きかい (kikai) = Maschine.",
        "tag": "vocab"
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
            "detail": "Shigoto wa muzukashi desu"
          },
          {
            "id": "muzukashii",
            "label": "しごとは むずかしいです",
            "detail": "Shigoto wa muzukashii desu"
          },
          {
            "id": "muzukashiina",
            "label": "しごとは むずかしいなです",
            "detail": "Shigoto wa muzukashii na desu"
          }
        ],
        "correct": "muzukashii",
        "cat": "iadj",
        "explanation": "むずかしい ist ein い-Adjektiv: Das い bleibt vor です, und es kommt kein な dazu.",
        "tag": "grammar"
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
            "detail": "Nihon wa anzen-i desu"
          },
          {
            "id": "na",
            "label": "にほんは あんぜんなです",
            "detail": "Nihon wa anzen na desu"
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
        "tag": "grammar"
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
            "detail": "Nihongo o benkyou shimasu kara, Nihon de hatarakitai desu"
          },
          {
            "id": "ok",
            "label": "にほんで はたらきたいですから、にほんごを べんきょうします",
            "detail": "Nihon de hatarakitai desu kara, nihongo o benkyou shimasu"
          },
          {
            "id": "front",
            "label": "から にほんで はたらきたいです、にほんごを べんきょうします",
            "detail": "Kara Nihon de hatarakitai desu, nihongo o benkyou shimasu"
          }
        ],
        "correct": "ok",
        "cat": "particle",
        "explanation": "Der Grund steht vorne und から kommt direkt dahinter: Grund + から、Folge.",
        "tag": "grammar"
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
            "detail": "de kara"
          },
          {
            "id": "karadesu",
            "label": "からです",
            "detail": "kara desu"
          },
          {
            "id": "todesu",
            "label": "とです",
            "detail": "to desu"
          },
          {
            "id": "nidesu",
            "label": "にです",
            "detail": "ni desu"
          }
        ],
        "correct": "karadesu",
        "cat": "particle",
        "explanation": "Antwort auf どうして: Grund + からです. たいからです ist ein fester Block.",
        "tag": "grammar"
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
            "detail": "ni"
          },
          {
            "id": "to",
            "label": "と",
            "detail": "to"
          },
          {
            "id": "de",
            "label": "で",
            "detail": "de"
          },
          {
            "id": "wo",
            "label": "を",
            "detail": "o"
          }
        ],
        "correct": "de",
        "cat": "particle",
        "explanation": "In der Fabrik passiert etwas (herstellen) → Ort + で.",
        "tag": "grammar"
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
        "tag": "kana"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "interview"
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
            "label": "zusammen"
          },
          {
            "id": "immer",
            "label": "immer"
          },
          {
            "id": "viel",
            "label": "viel, viele"
          },
          {
            "id": "allein",
            "label": "allein"
          }
        ],
        "correct": "viel",
        "cat": "vocab",
        "explanation": "たくさん (takusan) = viel, viele.",
        "tag": "vocab"
      },
      {
        "id": "l13-a2",
        "num": "A2",
        "type": "mc",
        "prompt": "Was bedeutet いそがしい (isogashii)?",
        "choices": [
          {
            "id": "teuer",
            "label": "teuer"
          },
          {
            "id": "billig",
            "label": "billig"
          },
          {
            "id": "schwierig",
            "label": "schwierig"
          },
          {
            "id": "busy",
            "label": "beschäftigt, viel zu tun"
          }
        ],
        "correct": "busy",
        "cat": "vocab",
        "explanation": "いそがしい (isogashii) = beschäftigt. Ein い-Adjektiv: いそがしいです.",
        "tag": "vocab"
      },
      {
        "id": "l13-a3",
        "num": "A3",
        "type": "mc",
        "prompt": "Was bedeutet はじめて (hajimete)?",
        "choices": [
          {
            "id": "morgen",
            "label": "morgen"
          },
          {
            "id": "first",
            "label": "zum ersten Mal"
          },
          {
            "id": "jedentag",
            "label": "jeden Tag"
          },
          {
            "id": "wochenende",
            "label": "am Wochenende"
          }
        ],
        "correct": "first",
        "cat": "vocab",
        "explanation": "はじめて (hajimete) = zum ersten Mal. Kennst du aus はじめまして.",
        "tag": "vocab"
      },
      {
        "id": "l13-a4",
        "num": "A4",
        "type": "mc",
        "prompt": "Was bedeutet いちがつ (ichigatsu)?",
        "choices": [
          {
            "id": "montag",
            "label": "Montag"
          },
          {
            "id": "einmonat",
            "label": "ein Monat"
          },
          {
            "id": "juli",
            "label": "Juli"
          },
          {
            "id": "januar",
            "label": "Januar"
          }
        ],
        "correct": "januar",
        "cat": "vocab",
        "explanation": "いち (1) + がつ (Monat) = Januar. Ein Monat lang heißt dagegen いっかげつ.",
        "tag": "vocab"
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
            "detail": "to"
          },
          {
            "id": "demo",
            "label": "でも",
            "detail": "demo"
          },
          {
            "id": "e",
            "label": "へ",
            "detail": "e"
          },
          {
            "id": "wo",
            "label": "を",
            "detail": "o"
          }
        ],
        "correct": "demo",
        "cat": "particle",
        "explanation": "«Aber» am Anfang des zweiten Satzes: Satz。でも、Satz。",
        "tag": "grammar"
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
            "detail": "no"
          },
          {
            "id": "e",
            "label": "へ",
            "detail": "e"
          },
          {
            "id": "kara",
            "label": "から",
            "detail": "kara"
          },
          {
            "id": "wo",
            "label": "を",
            "detail": "o"
          }
        ],
        "correct": "kara",
        "cat": "particle",
        "explanation": "Wiederholung Lektion 12: Grund + から、Folge.",
        "tag": "grammar"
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
            "detail": "dare"
          },
          {
            "id": "mada",
            "label": "まだ",
            "detail": "mada"
          },
          {
            "id": "itsu",
            "label": "いつ",
            "detail": "itsu"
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
        "tag": "vocab"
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
        "tag": "kana"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "grammar"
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
        "tag": "kana"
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
        "tag": "grammar"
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
        "tag": "interview"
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
            "label": "Vogel"
          },
          {
            "id": "katze",
            "label": "Katze"
          },
          {
            "id": "fisch",
            "label": "Fisch"
          },
          {
            "id": "pferd",
            "label": "Pferd"
          }
        ],
        "correct": "katze",
        "cat": "vocab",
        "explanation": "ねこ (neko) = Katze. Ein Tier, also später mit います."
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
            "label": "Tisch"
          },
          {
            "id": "fenster",
            "label": "Fenster"
          },
          {
            "id": "tasche",
            "label": "Tasche"
          },
          {
            "id": "stuhl",
            "label": "Stuhl"
          }
        ],
        "correct": "tasche",
        "cat": "vocab",
        "explanation": "かばん (kaban) = Tasche. Ein Ding, also mit あります."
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
            "label": "Hut"
          },
          {
            "id": "mantel",
            "label": "Mantel"
          },
          {
            "id": "schuh",
            "label": "Schuh"
          }
        ],
        "correct": "schirm",
        "cat": "vocab",
        "explanation": "かさ (kasa) = Regenschirm."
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
            "label": "Wasser"
          },
          {
            "id": "feuer",
            "label": "Feuer"
          },
          {
            "id": "gold",
            "label": "Gold"
          },
          {
            "id": "baum",
            "label": "Baum"
          }
        ],
        "correct": "baum",
        "cat": "vocab",
        "explanation": "木 (ki) = Baum. Du siehst es auch in もくようび, dem Donnerstag."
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
            "detail": "kaimasu"
          },
          {
            "id": "aru",
            "label": "あります",
            "detail": "arimasu"
          },
          {
            "id": "nomu",
            "label": "のみます",
            "detail": "nomimasu"
          },
          {
            "id": "yomu",
            "label": "よみます",
            "detail": "yomimasu"
          }
        ],
        "correct": "aru",
        "cat": "masu",
        "explanation": "Tische und andere Dinge: が あります. います wäre für Menschen und Tiere."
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
            "detail": "nemasu"
          },
          {
            "id": "kuru",
            "label": "きます",
            "detail": "kimasu"
          },
          {
            "id": "oku",
            "label": "おきます",
            "detail": "okimasu"
          },
          {
            "id": "iru",
            "label": "います",
            "detail": "imasu"
          }
        ],
        "correct": "iru",
        "cat": "masu",
        "explanation": "Kinder sind Lebewesen: が います. Dinge stehen mit あります."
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
            "detail": "e"
          },
          {
            "id": "o",
            "label": "を",
            "detail": "o"
          },
          {
            "id": "de",
            "label": "で",
            "detail": "de"
          },
          {
            "id": "to",
            "label": "と",
            "detail": "to"
          }
        ],
        "correct": "de",
        "cat": "particle",
        "explanation": "Wo du etwas tust: で. へ/に wäre das Ziel einer Bewegung."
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
        "explanation": "ざっし – kleines っ vor し, kurze Pause. Ein großes つ wäre «tsu»."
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
        "explanation": "き + kleines ょ + う (langes o) + しつ. Mit großem よ liest man es falsch."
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
        "explanation": "しんぶん (shinbun) = Zeitung. Das を markiert, was du liest."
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
        "explanation": "じょうず ist ein な-Wort: direkt です, ohne な und ohne い. が markiert die Fähigkeit."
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
        "explanation": "Ort + に, Ding + が, dann あります. Ein Teich ist kein Lebewesen."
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
        "explanation": "Ein Hund lebt: います, nicht あります. Ort weiter mit に."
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
        "explanation": "Café = きっさてん: das っ vor さ muss klein sein. Ein großes つ liest man «tsu»."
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
        "explanation": "Beide Verben zählen, solange Ding und Lebewesen auseinandergehalten sind."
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
        "explanation": "Kurz und konkret: Zahl + にん + います. Das reicht im Interview."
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
            "label": "Reise"
          },
          {
            "id": "essen",
            "label": "Essen, Kochen"
          },
          {
            "id": "zimmer",
            "label": "Zimmer"
          },
          {
            "id": "arbeit",
            "label": "Arbeit"
          }
        ],
        "correct": "essen",
        "cat": "vocab",
        "explanation": "りょうり (ryouri) = Essen, Kochen. りょうりが すきです = ich mag Kochen / das Essen."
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
            "label": "Film"
          },
          {
            "id": "sport",
            "label": "Sport"
          },
          {
            "id": "bild",
            "label": "Bild"
          }
        ],
        "correct": "musik",
        "cat": "vocab",
        "explanation": "おんがく (ongaku) = Musik."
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
            "label": "Theater"
          },
          {
            "id": "lied",
            "label": "Lied"
          },
          {
            "id": "foto",
            "label": "Foto"
          },
          {
            "id": "film",
            "label": "Film"
          }
        ],
        "correct": "film",
        "cat": "vocab",
        "explanation": "えいが (eiga) = Film. えいがを みます = einen Film sehen."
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
            "label": "wer"
          },
          {
            "id": "wann",
            "label": "wann"
          },
          {
            "id": "was",
            "label": "was"
          },
          {
            "id": "wo",
            "label": "wo"
          }
        ],
        "correct": "was",
        "cat": "vocab",
        "explanation": "何 (nani / nan) = was. In Fragen oft なに, vor manchen Zählwörtern なん."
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
            "detail": "kirei"
          },
          {
            "id": "genki",
            "label": "げんき",
            "detail": "genki"
          },
          {
            "id": "suki",
            "label": "すき",
            "detail": "suki"
          },
          {
            "id": "shizuka",
            "label": "しずか",
            "detail": "shizuka"
          }
        ],
        "correct": "suki",
        "cat": "desu",
        "explanation": "mögen = すきです. Das, was du magst, markierst du mit が, nicht mit を."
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
            "detail": "yuumei"
          },
          {
            "id": "kirai",
            "label": "きらい",
            "detail": "kirai"
          },
          {
            "id": "benri",
            "label": "べんり",
            "detail": "benri"
          },
          {
            "id": "suteki",
            "label": "すてき",
            "detail": "suteki"
          }
        ],
        "correct": "kirai",
        "cat": "desu",
        "explanation": "nicht mögen = きらいです. Auch hier steht が vor dem Wort."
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
            "detail": "nomimasu"
          },
          {
            "id": "mashita",
            "label": "のみました",
            "detail": "nomimashita"
          },
          {
            "id": "tai",
            "label": "のみたい",
            "detail": "nomitai"
          },
          {
            "id": "masen",
            "label": "のみません",
            "detail": "nomimasen"
          }
        ],
        "correct": "masen",
        "cat": "masu",
        "explanation": "あまり und ぜんぜん stehen mit der Verneinung: のみません, nicht のみます."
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
        "explanation": "ぎ + kleines ゅ + う (langes u), dann にゅう noch einmal. Großes ゆ wäre falsch."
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
        "explanation": "し + kleines ょ + う (langes o) + らい. しょうらいに = in Zukunft."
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
        "explanation": "よく = oft. Es steht vor dem Objekt. ときどき wäre «manchmal»."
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
        "explanation": "とくいです = ist gut in etwas. Wie すき steht die Sache mit が."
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
        "explanation": "ときどき = manchmal, vor dem Ort. Ziel einer Bewegung mit に, Verb いきます."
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
        "explanation": "Wiederholung: Wunsch mit たいです, Grund mit から, Objekt mit を."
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
        "explanation": "nächste Woche = らいしゅう: し + kleines ゅ + う. Großes ゆ liest man «shi-yu»."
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
        "explanation": "Jeder echte Satz mit すき/きらい und einem Häufigkeitswort zählt."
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
        "explanation": "Im Interview reicht ein konkretes Hobby plus ます. が すきです macht die Antwort persönlich."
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
            "label": "Abend"
          },
          {
            "id": "mittag",
            "label": "Mittag"
          },
          {
            "id": "morgen",
            "label": "Morgen (Tageszeit)"
          },
          {
            "id": "nacht",
            "label": "Nacht"
          }
        ],
        "correct": "morgen",
        "cat": "vocab",
        "explanation": "あさ (asa) = Morgen als Tageszeit. «Morgen» als nächster Tag ist あした."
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
            "label": "Woche"
          },
          {
            "id": "stunde",
            "label": "Stunde"
          },
          {
            "id": "jahr",
            "label": "Jahr"
          }
        ],
        "correct": "nacht",
        "cat": "vocab",
        "explanation": "よる (yoru) = Abend, Nacht. よるに = abends / nachts."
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
            "label": "Morgen"
          },
          {
            "id": "mittag",
            "label": "Mittag"
          },
          {
            "id": "pause",
            "label": "Pause"
          },
          {
            "id": "mittagessen",
            "label": "Mittagessen"
          }
        ],
        "correct": "mittag",
        "cat": "vocab",
        "explanation": "ひる (hiru) = Mittag, die Tageszeit. Das Mittagessen ist ひるごはん."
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
            "label": "Tag"
          },
          {
            "id": "monat",
            "label": "Monat"
          },
          {
            "id": "berg",
            "label": "Berg"
          },
          {
            "id": "zeit",
            "label": "Zeit, Uhr"
          }
        ],
        "correct": "zeit",
        "cat": "vocab",
        "explanation": "時 (toki / ji) = Zeit, Uhr. In der Uhrzeit liest du es じ: さんじ = 3 Uhr."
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
            "detail": "de"
          },
          {
            "id": "ni",
            "label": "に",
            "detail": "ni"
          },
          {
            "id": "wo",
            "label": "を",
            "detail": "o"
          },
          {
            "id": "e",
            "label": "へ",
            "detail": "e"
          }
        ],
        "correct": "ni",
        "cat": "particle",
        "explanation": "Uhrzeit als Zeitpunkt: Zahl + じ + に. くじに = um 9 Uhr."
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
            "detail": "shika"
          },
          {
            "id": "goro",
            "label": "ごろ",
            "detail": "goro"
          },
          {
            "id": "demo",
            "label": "でも",
            "detail": "demo"
          },
          {
            "id": "kara",
            "label": "から",
            "detail": "kara"
          }
        ],
        "correct": "kara",
        "cat": "particle",
        "explanation": "von … bis … = から … まで. Hier: はちじから ごじまで."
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
            "detail": "juufun"
          },
          {
            "id": "jippun",
            "label": "じっぷん",
            "detail": "jippun"
          },
          {
            "id": "juppun2",
            "label": "じゅっぷん",
            "detail": "juppun"
          },
          {
            "id": "juupun",
            "label": "じゅうぷん",
            "detail": "juupun"
          }
        ],
        "correct": "juppun2",
        "cat": "sokuon",
        "explanation": "10 Minuten = じゅっぷん: じゅう wird zu じゅっ, und ふん wird zu ぷん."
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
        "explanation": "すい + よう (よ + う, langes o) + び. Das よ ist groß, das o hält das う lang."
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
        "explanation": "し + kleines ゅ + う (langes u) + まつ. Nicht しゆう mit großem ゆ."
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
        "explanation": "6 Uhr = ろくじ. Der Zeitpunkt に steht schon im Satz."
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
        "explanation": "Sonntag = にちようび. Wie die anderen Tage: よう (langes o) + び."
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
        "explanation": "から … まで rahmt die Zeit. Das Objekt にほんご steht mit を."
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
        "explanation": "Wochentag + に, Ziel + に, Wunsch: いきます → いきたいです."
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
        "explanation": "Dienstag = かようび. Das o in よう ist lang: よ + う, nicht nur よ."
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
        "explanation": "Ein Satz mit から…まで, ein Satz mit einem ようび. Uhrzeiten in じ."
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
        "explanation": "Halb = はん direkt nach じ: しちじはんに = um 7:30. Zeitpunkt mit に."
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
            "detail": "toukiyo"
          },
          {
            "id": "short",
            "label": "とうきょ",
            "detail": "toukyo"
          }
        ],
        "correct": "ok",
        "cat": "yoon",
        "explanation": "とうきょう – kleines ょ und langes o als う am Ende.",
        "tag": "kana"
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
            "detail": "chiyokin"
          },
          {
            "id": "shi",
            "label": "しょきん",
            "detail": "shokin"
          }
        ],
        "correct": "ok",
        "cat": "chishi",
        "explanation": "ちょきん – ち + kleines ょ («tscho»).",
        "tag": "kana"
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
            "detail": "ooki"
          },
          {
            "id": "na",
            "label": "おおきいな",
            "detail": "ookii na"
          }
        ],
        "correct": "ok",
        "cat": "iadj",
        "explanation": "おおきい – langes o + End-い. Nie な hinter い-Adjektiven.",
        "tag": "grammar"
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
            "detail": "kipu"
          },
          {
            "id": "kitsupu",
            "label": "きつぷ",
            "detail": "kitsupu"
          }
        ],
        "correct": "kippu",
        "cat": "sokuon",
        "explanation": "きっぷ (kippu): kleines っ vor ぷ – kurze Pause.",
        "tag": "kana"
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
            "label": "Japanisch-Lehre (Ausbildung)"
          },
          {
            "id": "lehrer",
            "label": "Japanischlehrer"
          }
        ],
        "correct": "ok",
        "cat": "vocab",
        "explanation": "がっこう = Schule, also にほんごがっこう = Japanisch-Sprachschule. Lehrer ist せんせい.",
        "tag": "vocab"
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
            "detail": "wa"
          },
          {
            "id": "no",
            "label": "の",
            "detail": "no"
          },
          {
            "id": "ga",
            "label": "が",
            "detail": "ga"
          }
        ],
        "correct": "o",
        "cat": "wo",
        "explanation": "にほんごを べんきょうしています – を nicht weglassen.",
        "tag": "grammar"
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
            "detail": "denshiya"
          },
          {
            "id": "chi",
            "label": "でんちゃ",
            "detail": "dencha"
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
        "tag": "kana"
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
            "detail": "kojou"
          },
          {
            "id": "big",
            "label": "こうじよう",
            "detail": "koujiyou"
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
        "tag": "kana"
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
        "tag": "kana"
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
        "tag": "kana"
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
        "tag": "grammar"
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
            "detail": "biyouin"
          },
          {
            "id": "ok",
            "label": "びょういん",
            "detail": "byouin"
          },
          {
            "id": "short",
            "label": "びょいん",
            "detail": "byoin"
          }
        ],
        "correct": "ok",
        "cat": "yoon",
        "explanation": "びょういん – kleines ょ und langes o. Achtung: びよういん (großes よ) heißt Friseursalon!",
        "tag": "kana"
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
            "detail": "shiyokudou"
          },
          {
            "id": "short",
            "label": "しょくど",
            "detail": "shokudo"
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
        "tag": "kana"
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
            "detail": "douriyou"
          },
          {
            "id": "ok",
            "label": "どうりょう",
            "detail": "douryou"
          },
          {
            "id": "short",
            "label": "どりょう",
            "detail": "doryou"
          }
        ],
        "correct": "ok",
        "cat": "yoon",
        "explanation": "どうりょう – zwei lange o (どう, りょう) und ein kleines ょ.",
        "tag": "kana"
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
            "detail": "omoshiro"
          },
          {
            "id": "ok",
            "label": "おもしろい",
            "detail": "omoshiroi"
          },
          {
            "id": "long",
            "label": "おもしろうい",
            "detail": "omoshiroui"
          }
        ],
        "correct": "ok",
        "cat": "iadj",
        "explanation": "おもしろい – das い am Ende gehört zum い-Adjektiv und fällt nie weg.",
        "tag": "grammar"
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
            "detail": "shiyuumatsu"
          },
          {
            "id": "short",
            "label": "しゅまつ",
            "detail": "shumatsu"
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
        "tag": "kana"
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
        "tag": "interview"
      }
    ]
  }
];
});
