# Scripts

Maintenance scripts for the study guide. Run them from the repository root.

| Script | What it does | Changes files |
|--------|--------------|---------------|
| `check_links.py` | Checks every relative link and heading anchor in the tracked Markdown files. Exits with 1 if one does not resolve. Runs in CI. | No |
| `check_external_links.py` | Checks that external links resolve (default: `docs/REFERENCES.md`) and reports redirects. Runs monthly in CI. | No |
| `validate_mermaid.py` | Looks for common Mermaid syntax problems in the `DIAGRAMS.md` files (quoted subgraph names, unescaped `<` and `>`, mismatched quotes, `style` in sequence diagrams, floating nodes). Exits with 1 if it finds any. | No |
| `fix_diagram_rendering.py` | Repairs malformed node brackets and escaped `<br/>` tags in the `DIAGRAMS.md` files. | Yes |
| `add_disclaimers.py` | Adds the "original practice questions, not exam questions" note to every `PRACTICE-QUESTIONS.md` that lacks it. | Yes |
| `site_test.mjs` | Checks the English and Vietnamese guides, internal navigation, totals and Mermaid syntax. | No |
| `count_stats.py` | Counts modules, questions, diagrams and guide files. | No |
| `simulator_smoke_test.js` | Loads the simulator in jsdom and runs a full exam, the weak-area mode and a domain quiz. Needs `npm ci --ignore-scripts`. | No |

The simulator question bank is built by `simulator/build_questions.py`.

## Usage

```bash
python3 scripts/check_links.py
python3 scripts/check_external_links.py docs/REFERENCES.md
npm ci --ignore-scripts
npm test
```

Use Node.js 24 for the tests. The optional Python Mermaid linter also flags disconnected nodes such as standalone diagram annotations. Review those warnings separately from the Mermaid parser results.

Review `git diff` after running a script that changes files.
