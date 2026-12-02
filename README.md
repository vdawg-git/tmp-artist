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
