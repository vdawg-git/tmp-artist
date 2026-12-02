# Artist discovery — product and implementation spec

## Goal and scope

Build a working German-language React/TypeScript prototype for event organisers to discover 10–15 fictional artists through a conventional search and an AI chat. The two paths operate on the **same catalogue, URL-backed search parameters, and artist cards**. Aim for a credible, small, testable 2–3-hour take-home prototype, not a production booking platform.

The artist listing is the working landing surface. **Open decision:** confirm with the brief's authors whether this listing alone counts as the requested _Übersichtsseite_, or whether a distinct overview page is required. Do not silently settle this by adding a dashboard.

## User experience

### Catalogue and cards

- Persist 10–15 invented artists in SQLite via Drizzle; maintain a reproducible seed sourced from `artists.json`. Artists have stable IDs, name, `genres: string[]`, city, lineup (`Solo`, `Duo`, `Band`), short card description, and fuller detail text. Include varied genre/city/lineup combinations so filters and chat have meaningful results and empty states.
- The seed script downloads Unsplash image assets into `public/` only if they are absent, then seeds the database; repeat runs are safe. Prefer performance or atmospheric photographs; avoid implying that a pictured real person is the fictional artist. Record image sources/attribution in the README or a nearby asset manifest as appropriate.
- A single reusable artist-card component renders in both the listing and chat results. Cards show the image, name, genres, city, lineup, and short description; they open the same detail experience from either surface.
- Detail view: larger image, fuller fictional bio, key facts, and a clear return action. Desktop uses a dialog; mobile uses a full-height view and returns to the surface from which the card was opened. No simulated price, availability, contact, or booking action.

### Ordinary search and listing

- Above a responsive artist-card grid, offer a live text search and an explicit **“Mit KI suchen”** button. Ordinary text search covers names, all genres, city, and descriptions; case-insensitive matching is sufficient. No vector index for this catalogue.
- Provide genre (multi-select), city, and lineup filters. Any selected genre can match an artist; genre selection is OR within that filter, then AND with city, lineup, and text query. Provide clear-all/reset. Show result count and an intelligible empty state with a reset action.
- URL search parameters are the authoritative search state: query, selected genres, city, and lineup. Loading or sharing a URL restores the same visible controls and results. Validate/normalize unknown parameters rather than letting malformed URLs break the page. Manual typing may replace history entries to avoid one entry per keystroke.
- Desktop: filters above the grid; when chat opens, the grid remains usable in a narrower left column while a right chat column is visible. Mobile: keep text search and AI entry visible; put genre/city/lineup controls in a bottom-opening filter sheet with a fixed header and result action, with active filter chips and result count above a single-column grid. Wider screens use a multi-column grid.

### AI chat

- A desktop right sidebar and mobile fullscreen chat share the same search. Its message input stays anchored at the bottom, and the UI states plainly that AI changes visible criteria but does not create artist listings. The empty chat offers brief guidance and two or three clickable example requests; no fabricated prior conversation.
- The server calls OpenAI via TanStack AI. `OPENAI_API_KEY` and `OPENAI_MODEL` are **server-only** environment variables; provide a safe example env file and document setup. Do not expose keys in client code or URL parameters. If config is missing, show a useful chat error without changing the search.
- The model interprets natural language into a validated **visible search state** (text query, genre(s), city, lineup), or asks one concise clarifying question when a useful search cannot be inferred. Constrain structured output or tool-call arguments to the available catalogue genre/city values, then validate them again on the server; a tool call alone is not a trust boundary. Give it the finite catalogue/filter vocabulary and descriptions where needed; it must not fabricate artists, choose hidden artist IDs, or promise semantic/vector retrieval that the visible search cannot reproduce. The app—not the model—filters the catalogue and renders the cards and count.
- A fresh request replaces the old criteria; a contextual follow-up such as “nur Duos” refines the current criteria. Send the current state and the preceding state/change provenance to the model so it can recognise edits the organiser made manually since its prior update. The **current URL state** wins over old chat text. On each manual edit, append a quiet event to the chat transcript; prior assistant messages remain historical records.
- Pending chat search shows a loading state (including a preview placeholder). On success, update URL parameters and visible filter controls immediately; the assistant briefly names the applied criteria and count, shows a **“Suche aktualisiert”** marker and a horizontally scrollable preview of at most four matching shared artist cards. When there are more than four matches, **“Alle X Treffer ansehen”** returns to the list with that specific historical turn's saved criteria and count. When zero match, explain that and offer a way to relax or reset the search. If the model asks for clarification or fails, preserve the current parameters/cards and show no success marker; errors allow retry.
- Mobile chat shows a **“Zur Ergebnisliste”** action returning to the filtered listing. Closing/reopening chat within the page keeps the conversation; reload need not restore messages. Ignore/discard a stale AI response if a newer request or manual edit has changed the search while it was pending.

## Design system and accessibility

- Use the existing shadcn/ui primitives as a foundation, with a small documented set of shared colour, typography, spacing, radius, and card styles. German interface copy throughout. Warm off-white canvas, dark ink, one vivid accent, restrained borders, ample artist imagery; light theme suffices.
- Ensure controls have labels, meaningful button text, keyboard access, visible focus, and proper dialog/sheet behavior. Pending, empty, and error states should be perceivable without relying on colour alone. Keep mobile fullscreen chat usable with the on-screen keyboard and safe-area insets.

## State and architecture boundaries

- The backend interface and catalogue/search data contracts were approved in human decision ticket `tmp-artist-7t72` and implemented under `src/contracts/` and `src/server/`. The chat and listing share the same validated URL-backed criteria.
- Search parameters live in the URL (TanStack Router); SQLite is the artist catalogue source of truth, and shared search contracts must make list and chat previews derive from the same server-backed results. Transient chat messages/open state stay in local UI state, and privileged OpenAI calls stay in `src/server/`. Follow `AGENTS.md`: `src/server/wrapper/` is the client-importable server-function seam; keep secrets and provider imports out of routes and isomorphic modules. No Redux or second global search store.
- Treat model output as untrusted: validate the structured response and normalize to allowed filters before committing a URL update. The assistant's prose cannot be the source of truth for search results. The catalogue and filtering function serve both listing and chat previews.

## Verification and hand-off

- Run the existing catalogue/seed tests and manually check filtering (multi-genre OR; cross-filter AND; text matches descriptions; zero matches), URL reload, chat refinement vs fresh search, manual edits passed to AI, clarification/failure preserving results, stale responses, and shared card rendering. Do not write new frontend tests for this time-boxed prototype, per the owner's later instruction. An optional real-key smoke check must not leak the key.
- Check desktop and mobile layouts, keyboard interaction, build/typecheck/lint, and absence of secrets in tracked files. README: setup and env vars, what was chosen, what was deliberately omitted (e.g. vector search, booking, chat persistence), and any remaining overview-page decision. Commit source and AI-tooling files used for the submission.

## Open question

- **Overview page:** Does the searchable listing satisfy _Übersichtsseite_, or is a separate page expected? The owner will ask the brief's authors later. Implement the usable listing now; defer any extra page and final claim of brief completeness until answered.
