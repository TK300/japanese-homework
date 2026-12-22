# Japanisch-Hausaufgaben

Statische Übungsseite für JLPT N5 und die Selbstvorstellung im Sprachschul-Interview. Oberflächensprache ist Deutsch. Japanisch steht als Kana, Romaji und Deutsch.

Alles läuft im Browser: kein Server, kein Build. Antworten, Prüfungen und die Auswertung landen sofort in `localStorage` (`jp-hw-v2`) und überstehen Neuladen, Schließen und ein Update der Seite. Der Schlüssel bleibt `jp-hw-v2`. Eine neue Lektion bekommt keinen neuen Schlüssel und keine neue Version, die den alten Stand verwirft. Eine JSON-Datei unter **Fortschritt → Sicherung** ist die zusätzliche Kopie, daneben hält der Browser selbst die letzten Stände und bietet **Wiederherstellen**.

Die Seite bleibt ohne Konto voll nutzbar. Unter **Anmelden** bzw. **Fortschritt → Konto** kann man sich mit E-Mail und Passwort anmelden. Dann liegt derselbe Stand in Cloud Firestore unter `users/{uid}` und kommt auf einem anderen Gerät oder in einem Browser zurück, der `localStorage` beim Schließen löscht. Lokaler und Cloud-Stand werden zusammengeführt: leere Seiten überschreiben keinen reicheren Fortschritt, Antworten und der Fehlerpool bleiben erhalten.

## Lokal öffnen

```bash
python3 -m http.server 41773
```

Dann [http://127.0.0.1:41773](http://127.0.0.1:41773) im Browser öffnen. Ein direktes `index.html` per Doppelklick geht in Edge und Chrome meistens auch; ein kleiner lokaler Server ist verlässlicher, und der Offline-Cache (Service Worker) braucht `http`.

Prüfung der Inhalte:

```bash
node scripts/audit.js
node scripts/srs-test.js
node scripts/storage-test.js
node scripts/merge-test.js
```

## GitHub Pages

1. Das Repository auf GitHub legen (oder es dort anlegen).
2. **Settings → Pages → Build and deployment → Deploy from a branch**.
3. Branch: der Branch mit dieser Seite. Ordner: **`/ (root)`**.
4. Speichern. Die Seite liegt danach unter `https://<user>.github.io/<repo>/`.

Es gibt keinen Build-Schritt. `.nojekyll` liegt im Root, damit GitHub die Dateien nicht durch Jekyll filtert. Alle Pfade sind relativ, die Seite funktioniert also auch als Projektseite in einem Unterordner.

Nach dem ersten Laden hält der Service Worker die Seite offline vor. Ein neues Deployment kommt beim nächsten Online-Besuch an. Dabei wird `localStorage` nicht geleert. Cookies oder Website-Daten zu löschen, damit die neue Version erscheint, löscht auch den Fortschritt; ein normales Neuladen reicht.

## Fortschritt

- **Offen**: noch nichts eingetragen.
- **Angefangen**: mindestens eine Antwort, ein Häkchen oder ein Stiftstrich.
- **Fertig**: jede Aufgabe der Lektion hat einen Stand (richtig, fast richtig oder falsch). «Lektion auswerten» setzt den Stand für alle noch offenen Aufgaben.
- **Nächste Lektion** öffnet die erste nummerierte Lektion, die noch nicht fertig ist. Danach kommen Drill und Interview.
- Stehen weniger als zwei nummerierte Lektionen offen, zeigt die Übersicht **Bald neue Lektionen**.

«Lektion zurücksetzen» löscht nach Rückfrage nur diese Lektion. Der Fehlerpool bleibt.

Ein Update darf gespeicherten Fortschritt nicht löschen. Das prüft `node scripts/storage-test.js`: alter Stand plus der aktuelle Speichercode, nichts davon geht verloren. Konkret:

- Der Schlüssel heißt weiter `jp-hw-v2`. Ihn nicht auf `v3` oder einen anderen Namen setzen, und `localStorage.clear` nicht aufrufen.
- Ein Stand mit unbekanntem `v` wird übernommen und danach als Version 2 weitergeschrieben. Der ursprüngliche Text bleibt in der automatischen Sicherung und kann über **Wiederherstellen** zurückgeholt werden.
- Eine Datei, die sich nicht lesen lässt, bleibt bytegenau unter `jp-hw-v2` liegen. Neue Antworten landen daneben, die unlesbare Sicherung kann heruntergeladen werden.
- Aufgaben- und Lektions-Ids, die die aktuelle `data/lessons.js` nicht kennt, bleiben in der Sicherung. Eine neue Lektion hängt nur Objekte an. Bestehende Ids werden nicht umbenannt und nicht gelöscht.
- Bevor ein Speichern den bisherigen Stand verkleinert (Zurücksetzen, Import, Wiederherstellen), legt die Seite eine automatische Sicherung an. Ein Speichern beim Öffnen, das weniger Antworten hätte als der gespeicherte Stand, wird verworfen.

## Fehlerpool (Wiederholung)

Jede falsch oder nur fast richtig beantwortete Aufgabe kommt in den Pool, mit Lektion, Aufgaben-Id, Kategorie (`cat`), `tag`, Fehlertyp (`errorType`), Grammatikpunkt (`grammar`), Wortgruppe (`wordGroup`), Fehlerzahl und Fälligkeit. Leere Aufgaben, die erst die Auswertung auf 0 setzt, kommen nicht hinein. Alte Speicherstände ohne diese Felder bleiben erhalten; die Seite ergänzt die Felder aus den Aufgaben und zählt schon bewertete Versuche einmal nach.

- Fällig ist sie am nächsten Kalendertag, nicht am Tag des Fehlers.
- Jede Lektion zeigt oben **Wiederholung deiner Fehler**: bis zu fünf fällige Aufgaben aus früheren Lektionen, aufgefüllt mit weiteren Aufgaben aus den schwächsten Grammatikpunkten, Wortgruppen und Fehlertypen. Der Drill nimmt bis zu zehn und sortiert seine eigenen Übungen nach denselben Schwachstellen.
- Wenn es ohne Verrat geht, dreht die Wiederholung die Richtung um (Bedeutung → Kana oder Kana → Bedeutung) und mischt die Optionen neu. Sonst kommt dieselbe Aufgabe neu gemischt. Eine Karte, deren Antwort in derselben Ansicht schon sichtbar wäre, wird ausgelassen.
- Zwei richtige Antworten an verschiedenen Tagen, und nicht am Tag des letzten Fehlers, nehmen die Aufgabe aus dem Pool. Ein erneuter Fehler setzt diesen Zähler auf null. Zweimal am selben Tag zählt nur einmal.
- Die Wiederholung zählt nicht in den Punktestand der Lektion.

Die Übersicht zeigt die Poolgröße, wie viele Aufgaben heute fällig sind, die Fehlerauswertung nach Fehlertyp, Grammatikpunkt und Wortgruppe (Anzahl, Fehlerquote, sortierbar, die drei schwächsten Bereiche markiert) und die falsch beantworteten Aufgaben mit «Nochmal üben».

## Lektion anhängen

Nur `data/lessons.js` anfassen. `js/` nicht ändern. Neue Lektion als Objekt ins Array setzen, bei den nummerierten Lektionen vor `"drill"`. Danach `node scripts/audit.js` und `node scripts/storage-test.js` ausführen. Ids, die schon benutzt werden, nie ändern und nie wiederverwenden: der gespeicherte Fortschritt hängt daran. Der Speicherschlüssel bleibt `jp-hw-v2`, auch wenn Felder dazukommen. Der Speichercode übernimmt alte Stände und lässt Ids, die er nicht kennt, unangetastet.

```js
{
  id: "l17",
  label: "Lektion 17",
  title: "Lektion 17 – kurzer Titel",
  reviewTags: ["grammar", "vocab"],
  intro: "Ein Satz, was die Lektion übt und was sie wiederholt.",
  exercises: [
    {
      id: "l17-a1",
      num: "A1",
      type: "mc",
      tag: "vocab",
      errorType: "Bedeutung/Vokabel",
      grammar: "Wortschatz",
      wordGroup: "Alltag",
      prompt: "Was bedeutet あたらしい (atarashii)?",
      choices: [
        { id: "alt", label: "alt", errorType: "Bedeutung/Vokabel" },
        { id: "neu", label: "neu" }
      ],
      correct: "neu",
      cat: "vocab",
      explanation: "あたらしい (atarashii) = neu. Ein い-Adjektiv."
    }
  ]
}
```

`reviewTags` sagt, welche Fehler die Lektion bevorzugt wiederholt: `vocab`, `grammar`, `kana`, `kanji`, `interview`. Dieselben Werte sind als `tag` an jeder Aufgabe erlaubt. `tag` ist die Zuordnung, `cat` die feinere Fehlerkategorie (siehe unten). Fehlt `tag`, fällt die Aufgabe durch das Audit.

Jede Aufgabe braucht zusätzlich:

- `errorType`: `Partikel`, `Kana-Schreibung/Verwechslung`, `Kanji-Lesung`, `Verbform/Konjugation`, `Satzstellung`, `Bedeutung/Vokabel` oder `Hör-/Leseverständnis`.
- `grammar`: ein Grammatikpunkt, zum Beispiel `は vs が`, `に/で`, `ます-Form`, `〜たい`, `Adjektiv-Flexion`, `こ/そ/あ/ど`, `Kleines っ`, `Lange Vokale`, `あります/います`, `すき/きらい`, `から/まで`, `Wortschatz`, `Interview`, `Kanji`. Die vollständige Liste steht in `js/content-rules.js` (`GRAMMARS`).
- `wordGroup`: eine Wortgruppe, zum Beispiel `Zahlen`, `Zeit/Tage`, `Familie`, `Essen`, `Orte`, `Verben`, `Adjektive`, `Interview-Phrasen`. Die vollständige Liste steht in `WORD_GROUPS`.

Bei Multiple Choice bekommt jede falsche Option `errorType`: welcher Irrtum dieser Klick ist. Die richtige Option trägt kein `errorType`.

### Aufgabentypen

| `type` | Pflichtfelder | Prüfung |
| --- | --- | --- |
| `mc` | `choices[].id`, `choices[].label`, `correct` | Antippen prüft sofort. `detail` nur Romaji. |
| `builder` | `tiles`, `targetKana` | Kana antippen, dann «Prüfen». |
| `builder_hand` | wie `builder`, plus Schreibfeld | Kana-Teil plus Selbstkontrolle der Schrift. |
| `handwriting` | `targetKana` | Stiftfeld, «Lösung zeigen», dann ok / nicht ok. |
| `freetext` | `accepted` (Liste) | Freitext. `solution`, `solutionRomaji`, `solutionDe` nach dem Prüfen. |
| `freeform` | `required[]` mit `label`, `any`, `hint`, `cat` | Freie Antwort. Bausteine in `any` müssen vorkommen. `near` für halbe Punkte. |

Weitere Felder: `promptExtra`, `placeholder`, `targetRomaji`, `targetDe`, `solutionRomaji`, `solutionDe`, `cat`.

`cat` ist eine dieser Kategorien: `yoon`, `sokuon`, `long`, `chishi`, `wo`, `wa`, `iadj`, `desu`, `narau`, `script`, `particle`, `vocab`, `hand`, `interview`, `masu`, `other`.

Optionen und Kacheln mischt die Seite fest verdrahtet aus Lektions-Id und Aufgaben-Id. Die richtige Position wandert, dieselbe Position kommt nicht dreimal hintereinander, und die Kacheln beginnen nicht mit den ersten zwei Zeichen der Antwort. Gespeichert wird die Choice-Id oder der gebaute Text, nie die Position.

## Inhaltsregeln

Gilt in jeder Lektion, das Audit prüft sie:

- Die Antwort steht nicht in `placeholder`, `promptExtra` oder `choice.detail`. `detail` ist nur die Lesung in Romaji.
- Ein Inhaltswort (Kana, mindestens drei Zeichen, keine reine Grammatikendung wie ます oder です) ist in der Lektion nur an einer Aufgabe die Antwort und taucht in keiner anderen Aufgabe in Prompt, Zusatz, Platzhalter oder Option auf.
- Die vollständige Lösung steht in keiner anderen Aufgabe im sichtbaren Text.
- `required.hint` erscheint erst nach «Prüfen» und darf die ganze Musterlösung nicht enthalten.
- Keine doppelten Lektions- oder Aufgaben-Ids, keine doppelte Aufgabennummer in einer Lektion.
- Nach dem Mischen kein festes Positionsmuster.

Grammatikendungen (ます, です, たいです, …) dürfen in Beispielsätzen wiederkehren. Ein Wort, nach dessen Bedeutung gefragt wird, darf in derselben Lektion nicht noch einmal als Schreibaufgabe auftauchen.

## Was aus der alten Canvas-Seite nicht 1:1 übernommen ist

Die alte Seite lief in `grok/canvas` (Page, Button, Segmented, …). Die Bausteine gibt es hier nicht; Verhalten und Inhalt sind nachgebaut. Der Speichercode ist durch die JSON-Sicherung ersetzt. Stiftstriche lagen im Speichercode absichtlich nicht, in `localStorage` und in der JSON-Datei schon.
