# Triage roles in Beans

The triage skill's canonical roles map to Beans tags:

| Role | Beans tag | Meaning |
| --- | --- | --- |
| `needs-triage` | `needs-triage` | Maintainer needs to evaluate |
| `needs-info` | `needs-info` | Waiting on reporter |
| `ready-for-agent` | `ready-for-agent` | Specified enough for an agent |
| `ready-for-human` | `ready-for-human` | Needs a human decision or implementation |
| `wontfix` | `wontfix` | Will not be actioned |

Category roles also map to tags: `bug` → `bug`; `enhancement` → `enhancement`. A triaged bean has exactly one state-role tag and one category-role tag. A new, untriaged bean may lack both. Remove old role tags when applying new ones; never use Beans' native status as a substitute for these tags. Beans' `type` is orthogonal to the category tag.
