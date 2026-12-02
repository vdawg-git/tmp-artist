# Issue tracker: Beans

Issues live as Markdown beans in `.beans/`, configured by `.beans.yml`. Use the `beans` CLI rather than GitHub Issues or `.scratch/` files. Run `beans <command> --help` when a command's flags are unclear.

## Finding and publishing work

- Find issues: `beans list --json`; narrow with `--search`, `--tag`, `--status`, or `--type`.
- Read a full issue: `beans show --json <id>`.
- Create: `beans create --json "Title" --type task --body "Description" --tag needs-triage`. Use `--type bug` for defects or `--type feature` for enhancements where appropriate.
- Update a bean: `beans update --json <id> ...`. Append a brief, triage note, or comment using `--body-append` (use `-` to read multiline text from stdin). Read the existing body before appending so prior decisions are not lost. Begin triage-written notes with the disclaimer required by the triage skill.
- Validate configuration and links with `beans check`.

## Triage and progress

The triage state and category are **tags**, mapped in `docs/agents/triage-labels.md`. Beans' native status (`todo`, `in-progress`, `draft`, `completed`, `scrapped`) records work progress, not the triage role. On a role change, remove the old state-role tag with `--remove-tag` and add the new one with `--tag` in the same `beans update` call. For a rejected issue, also set the native status to `scrapped`; for completed work, set it to `completed`.

Beans has no threaded comments or pull-request issue surface. Treat appended body sections as dated notes when conversation history matters. Use a bean ID, not a GitHub `#number`, when a skill asks for a ticket. If a skill requires an operation Beans cannot represent, surface that gap rather than pretending it happened.
