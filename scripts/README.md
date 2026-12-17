# Maintenance and tests

Run commands from the repository root using Python 3.12 and Node.js 24.

| Task | Command |
|---|---|
| Count questions, diagrams and module files | `python3 scripts/count_stats.py` |
| Check internal Markdown links and anchors | `python3 scripts/check_links.py` |
| Check external references over the network | `python3 scripts/check_external_links.py docs/REFERENCES.md` |
| Rebuild the question bank after editing a module | `python3 simulator/build_questions.py` |
| Install test dependencies | `npm ci --ignore-scripts` |
| Run the tests | `npm test` |

The generator writes `simulator/questions.js`. Review its diff and commit it with the corresponding Markdown changes.

## Test coverage

- [Site tests](../tests/site.test.mjs) check bilingual navigation, local links, content totals and Mermaid syntax.
- [Simulator tests](../tests/simulator.test.js) check answer references, scoring, saved sessions, review revisions and topic drills.

Cloudflare Workers Builds deploys the [static files](build-site.mjs) and [Worker](cloudflare-worker.mjs)
together. The [release workflow](../.github/workflows/cloudflare.yml) verifies the live commit and file hashes.
