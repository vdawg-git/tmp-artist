## Starten

[Bun](https://bun.sh/) wird benötigt. Der Server muss unter Bun laufen, weil SQLite über `bun:sqlite` angebunden ist.

`.env.example` als `.env` kopieren und eigenen API-Key angeben.

```bash
bun install
bun run db:seed       # nur beim ersten mal
bun run dev           # http://localhost:3000
```

## Storybook (Komponentenübersicht)

`bun storybook`

## Entscheidungen

- ShadCn als Grundlage für das Designsystem. Gute Komponenten, APIs, sehr flexibel und AI kann gut mit denene arbeiten
- Semantic-Search im Suchfeld, damit die AI etwas mehr tut als nur checkboxen auszuwählen
- Da Prototype: Einfach SQLite mit Vibecoded Vector-Search
- Da der Nutzer eine gezielte Suche für sein Event startet, klazzifiziere ich das "Aktives Suchen", wo er schon eine gute Vorstellung hat von dem was er will (im Gegensatz zu explorativen Suche, wie bei AirBnb wo das oft nicht der Fall ist). Demenstsprechend werden die Inline-Ergebnisse begrenzt und bei Vielen wird auf die Liste verwiesen, wo der Nutzer in zukünftigen Iterationen weiter mit den Daten arbeiten kann, wie zum Beispiel erstellen von Listen, Favoriten, Exporte, etc.
- Ich habe etwas mehr Beispiel Künslter hinzugefügt um das testen für mich leichter zu machen
