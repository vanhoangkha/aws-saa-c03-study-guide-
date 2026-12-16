# Contributing

Corrections, new questions, diagrams and clearer explanations are all welcome. Everyone taking part is expected to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Reporting a problem

Open an issue with the "Content error" form. Say which file and section is wrong, what it says now, what it should say, and link the AWS documentation that backs the correction.

For new topics or larger changes, use the "Content request" form first so the scope can be agreed before you write it.

## Making a change

1. Fork the repository and create a branch, for example `fix/s3-object-lock-retention`.
2. Edit the files. Follow the content and style rules below.
3. For diagram edits, use Mermaid fenced blocks in the module's `DIAGRAMS.md`. The site test parses each diagram.
4. Include at least one official AWS link in each explanation using `[AWS 1](https://docs.aws.amazon.com/...)`. When changing a question or its options or correct answer, append `<!-- revision: 2 -->` to the question heading or increment its existing revision. This keeps previous attempts from being graded against different questions.

   If you changed a `PRACTICE-QUESTIONS.md`, rebuild the simulator's question bank and commit `simulator/questions.js` with it:
   ```bash
   python3 simulator/build_questions.py
   ```
5. Check that links and heading anchors still resolve:
   ```bash
   python3 scripts/check_links.py
   ```
   Run the site and simulator tests with Node.js 24 using `npm ci --ignore-scripts` and `npm test`. CI also checks that the generated question bank matches the Markdown sources.
6. Commit, push and open a pull request against `master`. Fill in the template and link any related issue.

Pull requests are reviewed for technical accuracy, relevance to SAA-C03, consistency with the existing material, and originality. Expect a first review within a week.

## Content rules

- Write original material. Do not copy real exam questions, brain dumps, or text from paid courses and books. See [CONTENT-POLICY.md](CONTENT-POLICY.md).
- Back technical claims with AWS documentation, and link it where a reader might want to check.
- Stay within what SAA-C03 tests. Deep implementation detail belongs in the AWS docs, not here.
- Practice questions need four options (or more for multiple response), the answer, and an explanation of why each wrong option is wrong. In `14-Practice/PRACTICE-QUESTIONS.md`, mark the right option by ending its line with `(correct)`; the simulator build reads that marker.

## Style

- Plain, direct English. State the fact; skip the build-up, the hype and the encouragement.
- No emoji or pictographic icons, in prose, headings, tables or diagrams. Use words: Yes/No in tables, "Correct"/"Wrong" in answer lists.
- Use the official service name on first mention ("Amazon S3"), the short name after ("S3"). Define acronyms on first use.
- `code` formatting for CLI commands, API names and parameters.
- Hyphens for bullet lists, two-space indents for sub-items. Fenced code blocks with a language tag.
- Mermaid for architecture diagrams. Keep node labels short.

A full module (`README.md`) follows this outline:

```markdown
# Module XX: Topic

## Overview
## Key Services
## 1. First service
### What it is
### Key features
### Use cases
### Exam tips
## Summary
## Hands-on practice
```

## Commit messages

```
Type: short summary in the imperative (50 characters or less)

Why the change was needed and what it does, wrapped at 72 characters.

Fixes #123
```

Types: `Add`, `Fix`, `Update`, `Refactor`, `Docs`, `Style`.

## License

By contributing you agree that your work is released under the [MIT License](LICENSE).

## Publishing the site

Run `npm ci --ignore-scripts`, `npm test` and `npm run build` with Node.js 24.
Only the files listed in `scripts/build-site.mjs` enter `dist/`. Keep that directory disposable.

Pull requests run the checks. On master, GitHub Actions publishes the checked site to GitHub Pages.
The Cloudflare Worker at [saa.cloudsecop.net](https://saa.cloudsecop.net/) reads the public Pages origin and caches successful responses for 60 seconds.
The final job compares each public file with the checked commit using SHA-256 and checks the source header.
If the zone returns HTTP 403 to a hosted runner, CI warns and checks the same file on the workers.dev endpoint. Check the custom domain in a browser when this happens.
Run `node scripts/verify-release.mjs` locally after deployment to repeat this check.
Revert the offending commit on master to roll back a site release.

The edge module and fallback snapshot have a separate release cycle.
For edge changes, deploy `scripts/cloudflare-worker.mjs` to the existing Worker
`aws-saa-c03-study-guide` with `dist/` bound as `ASSETS` and the Worker running first.
Refresh the snapshot during that deployment. During an origin outage it can serve an older release.
No Cloudflare credentials are needed by GitHub Actions.
