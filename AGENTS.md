## Commands

- Install (Python 3.12 or later): `python3 -m venv .venv && .venv/bin/pip install -r requirements.txt`, then the hash-locked dev tools `.venv/bin/pip install --only-binary :all: --require-hashes -r requirements-dev.txt`. Firmware tools: the same with `requirements-pio.txt`.
- Tests: `.venv/bin/pytest --cov` (coverage floor `fail_under` in `pyproject.toml`; `tests/test_cad.py` needs OpenSCAD and skips itself without it). Built site: build it under `/autolever/` (`.venv/bin/mkdocs build --strict -d /tmp/www/autolever`), serve `/tmp/www` on port 8000 and run `.venv/bin/python tests/check_guide.py http://127.0.0.1:8000/autolever` (Playwright Chromium), as the `check` job of `.github/workflows/ci.yml` does.
- Lint and types: `.venv/bin/ruff check .`, `.venv/bin/basedpyright --pythonpath .venv/bin/python`.
- Guide data: `.venv/bin/python main.py` regenerates `data/buildguide.json` from `data/*.yaml`; commit both.
- Site: `.venv/bin/mkdocs build --strict`; preview with `.venv/bin/mkdocs serve`.
- Firmware: `../.venv/bin/pio run -e stamplc -e bench` in `firmware/`.
- Workflows: actionlint and zizmor, as the `workflows` job of `.github/workflows/ci.yml` runs them.
- Changed-files check, the local form of the CI jobs `check` and `lint-python`: `.venv/bin/ruff check . && .venv/bin/basedpyright --pythonpath .venv/bin/python && .venv/bin/pytest --cov && .venv/bin/python main.py && git diff --exit-code HEAD -- data/buildguide.json && .venv/bin/mkdocs build --strict`; add the firmware build when `firmware/` changed.
- Every push to `main` deploys the build guide site (`.github/workflows/pages.yml`, no path filter): that deploy is part of a normal reviewed merge.
- Never run `pio run -t upload`: it flashes a connected controller ([flashing steps](docs/index.md)).

<!-- cedarloom start -->
- Before changing this repository, working on its issues or pull requests, or researching two or more items: load `cl-workflow:workflow` when the cl-workflow plugin is installed, except `/cl-workflow:lite`, whose gate loads it.
- The risk class of a change sets the workflow depth, the review loop and the model; the workflow skill holds the mapping. Repo rules in `AGENTS.md` names what is critical or elevated here beyond the generic classes.
- Open questions go, with your recommendations, where the task brief sends them, else into one issue per task in the issue tracker the project names, else the report. Only while the user allows terminal questions, ask with the question tool (Claude Code: `AskUserQuestion`) instead: one decision per question, related ones in one call.
- Before every push, after your last edit: run the changed-files check that Commands names. Never use `--no-verify`.
- main stays releasable. A red main is fixed before anything else merges.
- Name in one line of the report what you left out as speculative.
- A new dependency needs recent releases and a size that fits, and the pull request names it and why; a few own lines beat one.
- Code your change writes keeps the repository's layers (imports point down, never up), clear module boundaries and interfaces, one source of truth, and names and structure a reader follows without the history. Code that gets a test takes the time, randomness and I/O it uses as parameters.
- Dead code or a structural problem found outside the task becomes, only where the task brief allows issues, an issue whose text holds "maintenance pass", in the tracker the project names unless an open issue there already names it; otherwise a line in the report.
- Tests follow the Tests section of `AGENTS.md`.
- UI code follows the styleguide and tokens that Pointers links: use a token wherever one covers the role.
- Every change considers the targets under Every change considers. Before changing an area with a footgun doc, read that doc.
<!-- cedarloom end -->

## Repo rules

- Critical: the firmware (`firmware/`), the wiring and tubing data (`data/`) and the safety text. A wrong change can move the press lever unexpectedly or mislead a builder.

## Tests

- Coverage stays at or above the `fail_under` floor of `pyproject.toml`.

## Every change considers

- The firmware environments `stamplc` (the controller) and `bench` of `firmware/platformio.ini`.
- The build guide site (`mkdocs.yml`, pages in `docs/`) with its wiring and tubing boards, and `data/buildguide.json` in step with `data/*.yaml`.
- The printable parts in `cad/`.

## Pointers

- `docs/agents/`: domain docs, issue tracker, triage labels and the bots (`bots.md`). The site build excludes this folder (`exclude_docs` in `mkdocs.yml`).
- Commit subjects and pull request titles follow [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) (`.github/workflows/pr-title.yml`).
