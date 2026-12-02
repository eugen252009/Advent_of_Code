# Advent of Code 2026

## Struktur

```text
days/day-XX/
├── README.md       # Aufgabe, falls vorhanden
├── input           # gemeinsamer persönlicher Input, gitignored
├── example.txt     # Beispielinput, falls vorhanden
├── js/            # JavaScript und TypeScript
└── c/             # C-Lösungen und Tests
utils/<sprache>/    # gemeinsame Helfer
```

Alternative Ansätze liegen im Sprachordner, zusätzliche Aufgabenfassungen unter `notes/`.

## Einrichtung prüfen

`make doctor` prüft Node.js, die Go-Mindestversion aus `fetchPuzzles/go.mod` und die lokale Datei `cookie`. Führe den Befehl im Jahres-Worktree aus. Der Cookie-Wert wird weder ausgegeben noch online geprüft.

## Download

Für Downloads brauchst du Go ab 1.26, Git und GNU Make. `make next_year` braucht Node.js und Git. Im Branch-Hauptverzeichnis eine lokale `cookie`-Datei mit dem Wert des AoC-Cookies `session` anlegen (`session=` ist optional):

```sh
make fetch                 # heutiger AoC-Tag (1.–25. Dezember, UTC−5)
make fetch 03
make fetch all             # nur abgeschlossene Jahre
make next_year             # neuen Jahres-Worktree vorbereiten
```

Ohne Tagesangabe lädt `make fetch` nur vom 1. bis 25. Dezember im aktuellen AoC-Jahr. Für ältere Aufgaben gib den Tag ausdrücklich an.

Downloads überschreiben `README.md` und `input` des jeweiligen Tages. Cookies und persönliche Inputs niemals committen.

## Lösungen ausführen

`make js` und `make js test` starten `node --test` im Repo-Hauptverzeichnis. Verwende Node.js ab 22.18 für `.ts`-Dateien ohne zusätzliche Flags. Leg Tests als `*.test.js` oder `*.test.ts` unter `days/day-XX/js/` ab.

Ein eigenständiges Programm kannst du direkt mit `node days/day-XX/js/dayXX.js` starten. Für Module mit dem Einstiegspunkt `dayXX.js` steht auch `node scripts/run-js.mjs 03` (oder `all`) bereit. Dieser Runner übergibt den Tagesinput an die exportierten Funktionen:

```js
export function part1(input) {
  return input.split("\n").length;
}
```

`part2(input)` funktioniert genauso; ein Default-Export wie `export default { part1, part2 }` wird ebenfalls unterstützt. Falls du den Input direkt im Modul brauchst:

```js
import { readInput } from "../../../bootstrap.js";

const input = readInput(import.meta.url);
```

### C

| Befehl | Verhalten |
| --- | --- |
| `make c [DAY=03]` | Kompiliert und startet `c/main.c` oder die einzelnen `c/part*.c`. Ohne `DAY` gilt der Tag aus `bootstrap.js`. |
| `make c test [DAY=03]` | Kompiliert und startet jede eigenständige `c/test*.c` mit eigenem `main()`. Ohne `DAY` werden alle Tage durchsucht. |

C-Lösungen starten im Sprachordner und erhalten `../input` als Argument. C benötigt einen Compiler (`CC`, Standard `cc`).

Downloader-Tests ohne echte AoC-Anfragen: `make -C fetchPuzzles test`.
