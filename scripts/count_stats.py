"""Report counts from module files without hard-coded totals."""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]


def main():
    modules = sorted(ROOT.glob("[0-9][0-9]-*/PRACTICE-QUESTIONS.md"))
    if not modules:
        raise SystemExit("No practice modules found")
    questions = diagrams = 0
    for path in modules:
        count = len(re.findall(r"^#{3,4} Question \d+", path.read_text(encoding="utf8"), re.M))
        diagram_file = path.with_name("DIAGRAMS.md")
        text = diagram_file.read_text(encoding="utf8") if diagram_file.exists() else ""
        charts = len(re.findall(r"^\s*```mermaid\s*$", text, re.M))
        questions += count
        diagrams += charts
        print(f"{path.parent.name:32} {count:3} questions  {charts:3} diagrams")
    print(f"{len(modules)} modules, {questions} questions, {diagrams} diagrams")
    for filename in ("README.md", "FAST-LEARN.md", "ULTRA-FAST-LEARN.md"):
        print(f"{filename}: {sum(p.with_name(filename).is_file() for p in modules)} files")


if __name__ == "__main__":
    main()
