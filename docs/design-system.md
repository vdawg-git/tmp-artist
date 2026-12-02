# Bühne frei · kleines Designsystem

Eine ruhige Bühne für laute, leise und ungewöhnliche Acts. Alle Oberflächen sprechen Deutsch. Die Suche bleibt Werkzeug; Bilder und Namen tragen die Geschichte. Das System baut auf den bereits installierten **shadcn/ui Base-UI-Primitives** auf, nicht auf einem zweiten Komponentenbaukasten.

## Grundlagen

- **Farben:** `background` ist warmes Papier, `card` etwas heller, `foreground` dunkle Tinte. `primary` ist ein kräftiges Vermilion für Hauptaktionen und kleine Signale; `accent` ist dessen helle Fläche. `muted-foreground` bleibt auch auf dem Papier gut lesbar. Alle Farben und Sidebar-Ableitungen liegen als OKLCH-Variablen in `src/styles.css` und speisen Tailwinds `bg-*`/`text-*`-Klassen.
- **Schrift:** Space Grotesk Variable bleibt die Schrift für Fließtext, Formulare und Meta (`font-sans`/`font-heading`). Die editoriale Stimme für Hero, Marke und Profilüberschriften ist `font-display`, gespeist aus `--display-font`: lokale System-Serif mit Georgia-Fallback, ohne Netzabhängigkeit. Serif sparsam einsetzen; kleine Bedienelemente bleiben Grotesk. Skala: 12px Meta, 14–16px Text, 20–28px Abschnitts- und Profilnamen, responsiv bis 76px im Hero.
- **Raum:** 4px als kleinste Einheit; üblich sind 8/12/16/24/32px. Die Seitenbreite beträgt höchstens 1440px. `--page-gutter` liefert beidseitig denselben Innenabstand (mindestens 16px), auch bei offenem Chat. Kein negativer Rand und keine feste mobile Inhaltsbreite.
- **Form:** Basisradius `0.875rem`, Artist-Karte `1rem`, großzügige Dialog-Rundung. Dünne Linien statt vieler Schatten; ein dezenter Schatten nur als Lift für Katalogkarten. Interaktion ist nicht allein durch Farbe erkennbar.

## Bewegung und Seitenrahmen

- `--motion-fast` (160ms) steht für Feedback am Bedienelement und das kurze Öffnen/Schließen des Profil-Dialogs (Deckkraft plus 2 % Skalierung); `--motion-surface` (280ms) für den Übergang zwischen Liste und Chat. `--motion-ease` ist die gemeinsame ausklingende Kurve. Überblendung und Breitenwechsel sind ein zusammengehöriger Übergang, nicht Animation pro Suchtreffer. Nur Katalogkarten dürfen sanft anheben und ihren Pfeil bewegen; **kompakte Karussellkarten bleiben auch bei Hover ruhig**.
- Bewegungen sind optional: `prefers-reduced-motion` setzt Dauern auf null und schaltet Scroll-Animation ab. Tastaturfokus bleibt sichtbar und die Chatfläche bleibt beim Schließen im DOM, damit das Gespräch erhalten bleibt.
- Der mobile Filter ist ein Base-UI-`Sheet` von unten: fester Kopf und Ergebnisaktion, eigener scrollbarer Mittelteil mit höchstens 88dvh Gesamtfläche und Safe-Area-Abstand am Fuß. Nur der Inhalt scrollt; die Aktion bleibt auch bei kurzer Bildschirmhöhe erreichbar.
- Desktop-Chat und Katalog teilen sich den verfügbaren Raum durch einen fließenden Breitenwechsel statt einen harten Layoutsprung. „Alle X Treffer ansehen“ aus einem historischen Chat-Turn setzt dessen gespeicherte Kriterien wieder in die URL, ehe es die Liste zeigt und den Ergebnis-Titel fokussiert.

## Bausteine und Wiederverwendung

- `ArtistCard({ artist, onOpen, compact? })` zeigt **dieselben Artist-Daten** als bildbetonte Grid-Karte oder kompakte Chat-Vorschau. Das Bild hat ein Verhältnis von 3:2; darunter folgen Serif-Name, kurze Beschreibung, transparente Genre-Badges mit feiner Kontur und schmale Faktenzeile. Kein „Symbolfoto“-Overlay verdeckt das Bild; der Alternativtext benennt es wahrheitsgemäß als Stimmungsbild. Die ganze Karte ist ein einzelner Tastatur-fokussierbarer Button; keine verschachtelten Buttons. `compact` verwendet kleinere Schrift und Innenabstände, lässt die Stadt aus der Vorschau weg und bleibt ohne Hover-Bewegung; Inhalt und Öffnungsverhalten stammen weiterhin aus demselben Katalog.
- `ArtistDetail({ artist, open, onOpenChange, onReturnToCatalog })` zeigt die gleiche Biografie und Fakten aus beiden Einstiegen. Desktop verwendet einen Base-UI-Dialog, Mobile ein bildschirmfüllendes Base-UI-Sheet. Der aufrufende Screen behält die Herkunft (Chat oder Liste); normales Schließen kehrt dorthin zurück. Die feste Aktion „Zurück zum Katalog“ schließt dagegen auch den Chat und führt zu den bereits gefilterten Ergebnissen. Das Modal übernimmt Fokusführung und Escape-Verhalten. Beide Formen erhalten zugängliche Titel und Beschreibung.
- Für weitere Oberflächen zuerst bestehende shadcn-`Button`, `Badge`, `Card`, `Input`, `Sheet`, `Separator`, `Skeleton` und `Dialog` verwenden. Primäraktionen in `primary`, sekundäre Aktionen als `outline` oder `secondary`; Status immer auch im Wortlaut zeigen. Bilder nutzen lokale `/images/…`-Pfade aus dem Katalog. Stimmungsbilder stehen **nicht** für ein reales Porträt der erfundenen Acts.

## Grenzen

Light Mode reicht für den Prototyp. Keine künstliche Buchungsaktion oder versteckte Suchkriterien. Die Detailansicht ist kein eigener URL-Pfad; die URL bleibt Eigentümerin der Suchparameter. Ein Bildausfall darf die Karte nicht unbedienbar machen.
