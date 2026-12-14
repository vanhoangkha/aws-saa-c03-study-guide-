# AWS Certified Solutions Architect – Associate (SAA-C03) Study Guide

[![Pull request checks](https://github.com/vanhoangkha/aws-saa-c03-study-guide-/actions/workflows/checks.yml/badge.svg)](https://github.com/vanhoangkha/aws-saa-c03-study-guide-/actions/workflows/checks.yml)
[![Pages](https://github.com/vanhoangkha/aws-saa-c03-study-guide-/actions/workflows/pages.yml/badge.svg)](https://github.com/vanhoangkha/aws-saa-c03-study-guide-/actions/workflows/pages.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Learn to choose an AWS architecture under real constraints. Across 14 modules, compare designs, trace request paths through 217 diagrams and test your decisions against 314 practice questions.

[Open the study site](https://vanhoangkha.github.io/aws-saa-c03-study-guide-/) &middot; [Start a practice exam](https://vanhoangkha.github.io/aws-saa-c03-study-guide-/simulator/) &middot; [Browse all modules](#modules) &middot; [Review the exam format](#the-exam)

## Where to start

[First session guide](https://vanhoangkha.github.io/aws-saa-c03-study-guide-/#start-here) · [Hướng dẫn tiếng Việt](https://vanhoangkha.github.io/aws-saa-c03-study-guide-/?lang=vi#start-here)

Start with **Quick practice**. After each answer, select **Check answer** to see the explanation and AWS references. Use **Save & exit** to pause your work and **Resume** in the same browser profile. Only one unfinished session is saved. **Export backup** transfers completed results and review history to another browser through **Import backup**. Finish your current session before switching devices.

| Your goal | First session | Next step |
|---|---|---|
| Build a foundation | Read [AWS Fundamentals](01-AWS-Fundamentals/README.md) and draw the relationship between Regions and Availability Zones. | Follow the [eight-week plan](#eight-week-plan). |
| Find gaps in your AWS experience | Choose **Quick practice** in the [simulator](https://vanhoangkha.github.io/aws-saa-c03-study-guide-/simulator/) for 20 untimed questions. | Open **Weak-area drill** after submitting. Review the module behind each missed decision. |
| Practise exam pacing | Set aside 130 minutes for **Full exam simulation**. Flag questions you are unsure about. | Review both mistakes and lucky guesses. Use the [reference card](exam-reviews/quick-reference/ULTRA-QUICK-REFERENCE-CARD.md) for a final pass. |

### How to review a question

Suppose two EC2 instances in different Availability Zones need to edit files in the same shared directory. The important requirement is concurrent access to a file system. A [Regional Amazon EFS file system](https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html) supports that pattern. If each instance only needs its own low-latency block device, [Amazon EBS](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes.html) becomes a candidate instead.

For each missed question, write down the requirement that decided your answer. Then change one constraint and explain whether your choice still holds. Try this with the [storage diagrams](04-Storage/DIAGRAMS.md) and [storage questions](04-Storage/PRACTICE-QUESTIONS.md).

## The exam

AWS lists **65 questions in 130 minutes** and a **USD 150** exam fee. Questions can require one or several answers. AWS scores 50 questions and leaves 15 unscored without identifying them, so answer every question.

| Exam domain | Share of scored content | Where to practise |
|---|---:|---|
| Design secure architectures | 30% | [IAM](02-IAM/README.md), [Security](07-Security/README.md) |
| Design resilient architectures | 26% | [Architecture patterns](12-Architecture-Patterns/README.md), [Application integration](08-Application-Integration/README.md) |
| Design high-performing architectures | 24% | [Compute](03-Compute/README.md), [Storage](04-Storage/README.md), [Databases](05-Database/README.md) |
| Design cost-optimized architectures | 20% | [Cost optimization](13-Cost-Optimization/README.md) |

**How to interpret your score.** AWS requires an overall scaled score of **720** on a 100 to 1,000 scale. The simulator randomly draws 65 questions, counts every answer and uses **72%** as a practice target. Its topic mix can vary. A practice percentage cannot predict your AWS scaled score. Use your browser's saved history to identify recurring mistakes.

See the [AWS certification overview](https://aws.amazon.com/certification/certified-solutions-architect-associate/) for scheduling and pricing, and the [official SAA-C03 exam guide](https://docs.aws.amazon.com/pdfs/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.pdf) for scoring and domain weights.

## Modules

Choose **Ultra** for a short refresher, **Fast** for a condensed lesson or **Full** for a detailed explanation. Use the diagrams to trace the design before opening the questions.

| # | Module | Ultra-fast | Fast | Full | Diagrams | Questions |
|---|--------|-----------|------|------|----------|-----------|
| 01 | AWS Fundamentals | [Ultra](01-AWS-Fundamentals/ULTRA-FAST-LEARN.md) | [Fast](01-AWS-Fundamentals/FAST-LEARN.md) | [Full](01-AWS-Fundamentals/README.md) | [Diagrams](01-AWS-Fundamentals/DIAGRAMS.md) | [Questions](01-AWS-Fundamentals/PRACTICE-QUESTIONS.md) |
| 02 | IAM | [Ultra](02-IAM/ULTRA-FAST-LEARN.md) | [Fast](02-IAM/FAST-LEARN.md) | [Full](02-IAM/README.md) | [Diagrams](02-IAM/DIAGRAMS.md) | [Questions](02-IAM/PRACTICE-QUESTIONS.md) |
| 03 | Compute (EC2, Lambda, containers) | [Ultra](03-Compute/ULTRA-FAST-LEARN.md) | [Fast](03-Compute/FAST-LEARN.md) | [Full](03-Compute/README.md) | [Diagrams](03-Compute/DIAGRAMS.md) | [Questions](03-Compute/PRACTICE-QUESTIONS.md) |
| 04 | Storage (S3, EBS, EFS) | [Ultra](04-Storage/ULTRA-FAST-LEARN.md) | [Fast](04-Storage/FAST-LEARN.md) | [Full](04-Storage/README.md) | [Diagrams](04-Storage/DIAGRAMS.md) | [Questions](04-Storage/PRACTICE-QUESTIONS.md) |
| 05 | Databases | [Ultra](05-Database/ULTRA-FAST-LEARN.md) | [Fast](05-Database/FAST-LEARN.md) | [Full](05-Database/README.md) | [Diagrams](05-Database/DIAGRAMS.md) | [Questions](05-Database/PRACTICE-QUESTIONS.md) |
| 06 | Networking (VPC) | [Ultra](06-Networking/ULTRA-FAST-LEARN.md) | [Fast](06-Networking/FAST-LEARN.md) | [Full](06-Networking/README.md) | [Diagrams](06-Networking/DIAGRAMS.md) | [Questions](06-Networking/PRACTICE-QUESTIONS.md) |
| 07 | Security | [Ultra](07-Security/ULTRA-FAST-LEARN.md) | [Fast](07-Security/FAST-LEARN.md) | [Full](07-Security/README.md) | [Diagrams](07-Security/DIAGRAMS.md) | [Questions](07-Security/PRACTICE-QUESTIONS.md) |
| 08 | Application Integration | [Ultra](08-Application-Integration/ULTRA-FAST-LEARN.md) | [Fast](08-Application-Integration/FAST-LEARN.md) | [Full](08-Application-Integration/README.md) | [Diagrams](08-Application-Integration/DIAGRAMS.md) | [Questions](08-Application-Integration/PRACTICE-QUESTIONS.md) |
| 09 | Monitoring | [Ultra](09-Monitoring/ULTRA-FAST-LEARN.md) | [Fast](09-Monitoring/FAST-LEARN.md) | [Full](09-Monitoring/README.md) | [Diagrams](09-Monitoring/DIAGRAMS.md) | [Questions](09-Monitoring/PRACTICE-QUESTIONS.md) |
| 10 | Migration and Transfer | [Ultra](10-Migration/ULTRA-FAST-LEARN.md) | [Fast](10-Migration/FAST-LEARN.md) | [Full](10-Migration/README.md) | [Diagrams](10-Migration/DIAGRAMS.md) | [Questions](10-Migration/PRACTICE-QUESTIONS.md) |
| 11 | Analytics | [Ultra](11-Analytics/ULTRA-FAST-LEARN.md) | [Fast](11-Analytics/FAST-LEARN.md) | [Full](11-Analytics/README.md) | [Diagrams](11-Analytics/DIAGRAMS.md) | [Questions](11-Analytics/PRACTICE-QUESTIONS.md) |
| 12 | Architecture Patterns | [Ultra](12-Architecture-Patterns/ULTRA-FAST-LEARN.md) | [Fast](12-Architecture-Patterns/FAST-LEARN.md) | [Full](12-Architecture-Patterns/README.md) | [Diagrams](12-Architecture-Patterns/DIAGRAMS.md) | [Questions](12-Architecture-Patterns/PRACTICE-QUESTIONS.md) |
| 13 | Cost Optimization | [Ultra](13-Cost-Optimization/ULTRA-FAST-LEARN.md) | [Fast](13-Cost-Optimization/FAST-LEARN.md) | [Full](13-Cost-Optimization/README.md) | [Diagrams](13-Cost-Optimization/DIAGRAMS.md) | [Questions](13-Cost-Optimization/PRACTICE-QUESTIONS.md) |
| 14 | Practice and Exam Prep | [Ultra](14-Practice/ULTRA-FAST-LEARN.md) | [Fast](14-Practice/FAST-LEARN.md) | [Full](14-Practice/README.md) | – | [Questions](14-Practice/PRACTICE-QUESTIONS.md) |

The modules hold about 217 Mermaid diagrams and 314 practice questions with explanations. Module 11 also has [notes on the AWS ML services](11-Analytics/AWS-ML-SERVICES-NOTES.md).

## Eight-week plan

| Week | Focus | Check your understanding |
|---|---|---|
| 1 | Fundamentals and IAM | Explain how a workload can access an S3 bucket without storing long-lived keys. |
| 2 | Compute and scaling | Sketch how to replace an unhealthy instance while continuing to serve traffic. |
| 3 | Storage and databases | Choose storage for a shared directory, an object archive and a transactional application. |
| 4 | Networking | Trace a request from a public load balancer to a private application tier. |
| 5 | Security and application integration | Show where to enforce permissions and how to handle a failed message. |
| 6 | Monitoring, migration and analytics | Plan a migration and identify the metrics that would trigger a rollback. |
| 7 | Architecture patterns and cost | Compare two designs against the same recovery objectives and budget. |
| 8 | Timed practice | Complete a mock exam, review your mistakes and repeat the weakest topics. |

For a longer schedule, see the [study roadmap](docs/study-guides/STUDY-ROADMAP.md).

## Study and exam tips

- Budget about two minutes per question on average. Flag decisions that need a second look.
- Identify the binding constraint before comparing services. A question about minimum operational effort can have a different answer from one about minimum cost.
- Keep a [study log](exam-reviews/STUDY-PROGRESS-TRACKER.md). Revisit missed questions after a few days and explain why each alternative fails.

## Other material

| Document | Time | Contents |
|----------|------|----------|
| [Ultra-fast index](docs/study-guides/ULTRA-FAST-LEARNING-INDEX.md) | 3-4 h | Links to every ultra-fast summary |
| [Fast-learn guide](docs/study-guides/FAST-LEARN-GUIDE.md) | 11-14 h | Condensed notes with decision trees |
| [Diagram index](docs/reference/DIAGRAMS-INDEX.md) | 2-3 h | Every diagram, by module |
| [Quick study notes](docs/study-guides/QUICK-STUDY-NOTES.md) | 1-2 h | Mnemonics and shortcuts |
| [Flashcards](docs/study-guides/FLASHCARDS.md) | 30-60 min | Question-and-answer cards |
| [Quick reference](docs/reference/QUICK-REFERENCE.md) | 15 min | Service lookup table |
| [Architecture pattern sheet](docs/reference/SAA-ARCHITECTURE-PATTERN-MASTER-SHEET.md) | 30 min | Common scenario-to-architecture mappings |
| [Study roadmap](docs/study-guides/STUDY-ROADMAP.md) | – | The eight-week plan in detail |
| [In-scope services](docs/reference/IN-SCOPE-SERVICES.md) | – | Every service on the exam guide's in-scope list: what it does, the scenario cue, and the module that covers it |
| [References](docs/REFERENCES.md) | – | Official AWS sources by module: exam guide, Well-Architected, decision guides, whitepapers, FAQs |

External notes: the [AWS SAA-C02 Study Guide](https://github.com/keenanromain/AWS-SAA-C02-Study-Guide) by Keenan Romain, mirrored as [rdurelli/AWS-SAA-C03-Study-Guide](https://github.com/rdurelli/AWS-SAA-C03-Study-Guide). It is included as a git submodule in [external/aws-saa-c02-study-guide](external/aws-saa-c02-study-guide), which links to that repository rather than copying it. Its content belongs to its authors and carries no license. It was written for the previous exam version (SAA-C02), so check anything that may have changed against the current AWS documentation. To download it with this repository:

```bash
git clone --recurse-submodules https://github.com/vanhoangkha/aws-saa-c03-study-guide-.git
# or, in an existing clone
git submodule update --init
```

## Practice test reviews

[exam-reviews/](exam-reviews/README.md) analyses seven [Whizlabs](https://www.whizlabs.com/) practice tests taken in March 2026:

| Test | Score | Practice rating |
|------|-------|--------|
| [1](exam-reviews/complete-reviews/Practice-Test-1-Review.md) | 34/65 (52%) | Fail |
| [2](exam-reviews/complete-reviews/Practice-Test-2-Review.md) | 49/65 (75%) | Borderline |
| [3](exam-reviews/complete-reviews/Practice-Test-3-Review.md) | 52/65 (80%) | Pass |
| [4](exam-reviews/complete-reviews/Practice-Test-4-Review.md) | 49/65 (75%) | Borderline |
| [5](exam-reviews/complete-reviews/Practice-Test-5-Review.md) | 42/65 (65%) | Fail |
| [6](exam-reviews/complete-reviews/Practice-Test-6-Review.md) | 52/65 (80%) | Pass |
| [7](exam-reviews/complete-reviews/Practice-Test-7-Review.md) | 48/65 (74%) | Borderline |

These ratings describe one learner’s practice sessions. The learner answered 326 of 455 questions correctly (71.65%). Each review breaks the score down by domain, explains every missed question, and lists the topics to revisit.

The [65 reinforcement questions](exam-reviews/REINFORCEMENT-QUESTIONS-ALL-TESTS.md) are new questions written around those misses, with explanations, CLI and code examples. Answer them without looking, score yourself in the [tracker](exam-reviews/STUDY-PROGRESS-TRACKER.md), and retake them after a day and after a week.

## Repository layout

```
01-AWS-Fundamentals/ … 14-Practice/
    ULTRA-FAST-LEARN.md      15-minute summary
    FAST-LEARN.md            60-minute notes
    README.md                full module
    DIAGRAMS.md              Mermaid diagrams
    PRACTICE-QUESTIONS.md    questions with explanations
exam-reviews/                practice test reviews and exam-day cards
docs/
    REFERENCES.md            official AWS sources by module
    study-guides/            ultra-fast and fast indexes, flashcards, roadmap
    reference/               in-scope services, quick reference, diagram index, visual guide
    exam-analysis/           topic coverage against the exam guide
simulator/                   exam simulator (static page + question bank)
external/                    SAA-C02 study guide (git submodule, not part of this repository)
scripts/                     link and Mermaid checks, simulator smoke test
index.html                   study site
```

All 314 questions link to AWS reading material in the answer review. A reference can cover the service or feature discussed without validating every detail of the scenario.

The simulator's question bank, `simulator/questions.js`, is generated from the modules' `PRACTICE-QUESTIONS.md` files by `simulator/build_questions.py`.

## Run locally

The study site and simulator use static files. To preview them, run this command from the repository root and open [the local site](http://127.0.0.1:8000/).

```bash
python -m http.server 8000 --bind 127.0.0.1
```

The simulator stores progress in the browser for the current site. Export completed results before moving between the local preview and GitHub Pages. See the [maintenance scripts](scripts/README.md) for the test commands.

## Contributing

Corrections and additions are welcome. Fork the repository, make your change on a branch, and open a pull request against `master`. [CONTRIBUTING.md](CONTRIBUTING.md) covers the content rules, and [CONTRIBUTORS.md](CONTRIBUTORS.md) lists the people who have helped. To report an error, [open an issue](../../issues/new/choose); security problems go through [SECURITY.md](SECURITY.md). [CHANGELOG.md](CHANGELOG.md) records what changed between releases.

## License and disclaimers

MIT. See [LICENSE](LICENSE) and [NOTICE](NOTICE) for attribution of the original guide.

This guide is written by the community and is not affiliated with, endorsed by or sponsored by Amazon Web Services. AWS and related marks belong to Amazon.com, Inc. or its affiliates.

The content is original or based on public AWS documentation. It contains no real exam questions and no material copied from paid courses or books, in line with the [AWS Certification Program Agreement](https://aws.amazon.com/certification/certification-agreement/). See [CONTENT-POLICY.md](CONTENT-POLICY.md).

The notes are for study only and come with no guarantee of passing. When something here disagrees with the [AWS documentation](https://docs.aws.amazon.com/) or the [official exam guide](https://aws.amazon.com/certification/certified-solutions-architect-associate/), trust the official source.
