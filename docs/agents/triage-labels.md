# Triage Labels

The skills speak in terms of five canonical triage roles. This file maps those roles to the actual label strings used in this repo's issue tracker.

| Label in mattpocock/skills | Label in our tracker | Meaning                                  |
| -------------------------- | -------------------- | ---------------------------------------- |
| `needs-triage`             | `cl:triage`          | Maintainer needs to evaluate this issue  |
| `needs-info`               | `cl:needs-human`     | Waiting on reporter for more information |
| `ready-for-agent`          | `cl:ready-for-agent` | Fully specified, ready for an AFK agent  |
| `ready-for-human`          | `cl:needs-human`     | Requires human implementation            |
| `wontfix`                  | `wontfix`            | Will not be actioned                     |

When a skill mentions a role (e.g. "apply the AFK-ready triage label"), use the corresponding label string from this table.

`cl:needs-human` covers both `needs-info` and `ready-for-human`: the comment that applies it names the question for the reporter or the work only a person can do.

Edit the "Label in our tracker" column to match whatever vocabulary you actually use.
