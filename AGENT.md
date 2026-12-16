# Agent Instructions (`quiz-app`)

This file defines the required rules for preparing study materials, generating `.docx` reviewers, using the Graphify knowledge graph, and adding new subjects to this quiz app.

---

## 1. Study Material & Reviewer Rules

### Source Discovery (`/home/jee/Work/school/` / `./school/`)
- **Always read all related school files inside `/home/jee/Work/school/`** (or `./school/` if local copies exist) before generating quiz questions or reviewer documents for a subject.
- Current subject folders in `/home/jee/Work/school/`:
  - `PEMBEDS` (Embedded Systems & Robotics)
  - `DATAMA` (Database Management)
  - `MOBPROG` (Mobile Programming)
  - `WEBPROG` (Web Programming)
  - `CLOUD` (Cloud Computing)
- Supported source formats include PDFs, PowerPoint slides (`.pptx`), Word docs (`.docx`), notes, and images.

### Rule 1 — Simple Words, Full Meaning
- Write all quiz questions, choices, hints, explanations, and reviewer notes using **simple, plain, everyday words** whenever possible.
- **Never strip away the real meaning**: keep exact technical terms, definitions, commands, formulas, acronyms, and distinctions required for exams, and explain them clearly in simple language.
- **Evenly distribute `correctIndex` across `0–3`** when writing multiple-choice questions (never put all correct answers at index `0`).

### Rule 2 — One Black-and-White 2-Column `.docx` Reviewer per Subject
- Create **one `.docx` file per subject** saved at `/home/jee/Work/school/reviewers/<SUBJECT>_Reviewer.docx` (e.g., `/home/jee/Work/school/reviewers/PEMBEDS_Reviewer.docx`, `/home/jee/Work/school/reviewers/DATAMA_Reviewer.docx`, `/home/jee/Work/school/reviewers/MOBPROG_Reviewer.docx`, `/home/jee/Work/school/reviewers/WEBPROG_Reviewer.docx`, `/home/jee/Work/school/reviewers/CLOUD_Reviewer.docx`).
- **Format & Layout** (see [opersyst_Notes.pdf](opersyst_Notes.pdf) at the repository root for the exact visual example):
  - Enclose each topic/lesson in a **bordered 2-column table box**:
    - **Top row**: merged across both columns, bold centered topic title.
    - **Body row**: 2 equal-width columns separated by a thin black vertical divider inside a thin black outer border.
  - Inside each column:
    - Underlined or bold sub-headings for each sub-topic.
    - Compact numbered lists (`1.`, `2.`, `3.`) and bullet points (`•`, `-`).
    - Compact 2-column mini-tables for commands, syntax, or key-value pairs where helpful.
  - Use clean serif typography (Times New Roman, ~10–11pt) with tight paragraph spacing so pages are dense and print-friendly.
  - Generate `.docx` files using `uv run --with python-docx python3 <script.py>` (keep temporary generator scripts in scratch/outside the repo so the project tree stays clean).
- **Strictly Black & White — NO Highlighting Yet**:
  - Use **black text on a white background only**.
  - Do **not** apply text highlighters, colored fills, or pastel shading in the `.docx` file so the student can highlight manually later.

### Parallel Execution Rule
- For independent tasks that do not touch the same files (for example: authoring quiz data for one subject, generating a `.docx` reviewer for another subject, or simplifying an existing question bank), **spawn parallel subagents** in the same turn for faster execution.

---

## 2. Using Graphify (`graphify-out/`)

This repository has a Graphify knowledge graph in `graphify-out/`.

- **Query the graph first** for codebase or architecture questions when `graphify-out/graph.json` exists:
  - `graphify query "<question>"` (BFS context) or `graphify query "<question>" --dfs` (trace a path)
  - `graphify path "<NodeA>" "<NodeB>"` (shortest path between two concepts/symbols)
  - `graphify explain "<Concept>"` (plain-language explanation of a node and its neighbors)
- Read `graphify-out/GRAPH_REPORT.md` when you need a high-level overview of communities, god nodes, and cross-module bridges.
- **Keep the graph up to date**:
  - After modifying code files, run `graphify update .` (AST-only, fast, no LLM cost).
  - If documentation, notes, or images also changed, run `/graphify --update`.

---

## 3. Adding a New Subject to the Quiz App

1. Read all source files for the subject inside `./school/<subject>/`.
2. Create `src/data/subjects/<subject>.ts` exporting a `SubjectMeta` object (`id`, `code`, `name`, `shortName`, `description`, `decks`, `questions`).
   - Give every question a unique `id` prefixed with the subject/topic (e.g., `os-w1-q1`) and set `subjectId` to the subject's `id`.
   - Include a `{ id: 'custom', shortLabel: 'Custom', label: 'Custom Cards' }` deck if custom cards should be assignable to a dedicated custom deck, or any topic/week decks ending with `custom`.
3. Register the new `SubjectMeta` in `src/data/subjects/index.ts` inside `SUBJECTS`.
   - The sidebar, header, custom card editor, and AI Tutor automatically pick up every subject in `SUBJECTS`.
4. Verify with `npm run build` and run `graphify update .`.
