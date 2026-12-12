<h1 align="center">
  <img src="public/favicon.svg" alt="Kwizylet logo mark" width="56" align="absmiddle">
  &nbsp;Kwizylet
</h1>

<h4 align="center">Quiz five subjects. Drill weak cards. Ask an AI tutor.</h4>

<p align="center">
  A <b>multi-subject study quiz app</b> for <i>students preparing across five technical courses</i>. Kwizylet pairs instant fuzzy-graded flashcards and spaced retry queues with a context-aware Gemini tutor served via <code>/api/chat</code> and offline-friendly <code>localStorage</code> persistence. You get focused active recall on desktop or mobile without leaving your notes.
</p>
<p align="center"><sub>5 subjects · 203 pre-loaded cards · Local-first progress · Gemini AI tutor</sub></p>

<p align="center">
  <img alt="TypeScript 5.8" src="https://img.shields.io/badge/TypeScript-5.8-555555?style=for-the-badge&logo=typescript&logoColor=white&labelColor=3178C6">
  <img alt="React 19.3" src="https://img.shields.io/badge/React-19.3-555555?style=for-the-badge&logo=react&logoColor=black&labelColor=61DAFB">
  <img alt="Tailwind CSS 4.3" src="https://img.shields.io/badge/Tailwind_CSS-4.3-555555?style=for-the-badge&logo=tailwindcss&logoColor=white&labelColor=06B6D4">
  <img alt="Vite 6.4" src="https://img.shields.io/badge/Vite-6.4-555555?style=for-the-badge&logo=vite&logoColor=white&labelColor=646CFF">
</p>

<p align="center">
  <img src="docs/assets/preview.png" alt="Kwizylet study quiz showing the five-subject sidebar, question card, progress rail, and card config button" width="90%">
</p>
<p align="center"><sub><i>Desktop study view with the five-subject sidebar, index-card prompt, progress rail, and floating controls.</i></sub></p>

### What problem does it solve?

Reading static PDFs and slide decks hides what you actually forget until exam day. Students juggling multiple technical subjects need fast active recall across multiple-choice, identification, and enumeration formats rather than passive re-reading. Kwizylet turns course notes into spaced-retry decks with typo-tolerant grading, study-note modals, and an AI tutor that knows the exact card on screen.

### Features

- **Multi-subject banks**<br>Switch between PEMBEDS (51), DATAMA (34), MOBPROG (36), WEBPROG (40), and CLOUD (42) in `src/data/subjects/`.
- **Three question formats**<br>Practice multiple-choice, fuzzy-matched identification, and order-insensitive enumeration via `src/utils/grading.ts`.
- **Spaced retry loop**<br>Re-queues missed cards three positions ahead and supports an `I was right` override in `src/App.tsx`.
- **Context-aware AI tutor**<br>Streams hints, simple explanations, and memory tricks through `POST /api/chat` with active question context.
- **Custom card studio**<br>Create, edit, and delete subject-scoped custom flashcards saved locally in `CardEditorModal.tsx`.
- **Card config and notes**<br>Filter formats, shuffle decks, toggle sound, and open ruled-paper explanations in `CardConfigModal.tsx` and `NoteModal.tsx`.
- **Audio and confetti**<br>Plays Web Audio chimes for answers in `src/utils/sounds.ts` and launches canvas confetti on deck completion.

### Usage

Start the local Vite dev server (which also mounts the `/api/chat` middleware) and open the printed URL:

```bash
npm run dev
```

#### Keyboard shortcuts

| Key | Action | Default scope |
|---|---|---|
| `←` / `→` | Move to previous or next card | Main deck view |
| `1` – `4` | Select multiple-choice option A–D | Unchecked MC card |
| `Enter` | Advance to the next card | Checked card |
| `Esc` | Close open drawer or modal | Any open overlay |

### Environment and configuration

Copy the example environment file and add your Google Gemini API key for the AI tutor:

```bash
cp .env.example .env.local
```

#### Variables

| Variable | Required | Description | Example |
|---|---:|---|---|
| `GEMINI_API_KEY` | Yes | Google Gemini API key used by `api/chat.ts` | `AIza...` |
| `GEMINI_MODEL` | No | Gemini model name override (falls back on 404) | `gemini-3.5-flash-lite` |

#### Configuration files

Local development loads `.env` and `.env.local` via `loadEnv` in `vite.config.ts`. Production deployments on Vercel read environment variables from Project Settings and route non-API paths to `index.html` using `vercel.json`.

### API reference

The AI tutor drawer communicates with a single serverless endpoint implemented in `api/chat.ts` (and mirrored locally by `localApiChatPlugin` in `vite.config.ts`).

#### `POST /api/chat`

Sends up to the 12 most recent conversation turns plus optional active card context to Google Gemini and returns a formatted study reply.

```json
{
  "messages": [
    { "role": "user", "text": "Explain simply" }
  ],
  "questionContext": {
    "subjectLabel": "PEMBEDS (Embedded Systems & Robotics)",
    "deckLabel": "Wk 1",
    "type": "multiple-choice",
    "prompt": "What is the difference between a Robot and Robotics?",
    "isAnswered": false
  }
}
```

```json
{
  "reply": "A robot is the physical machine itself, while robotics is the field of designing and using robots."
}
```

#### Errors

| Status | Meaning |
|---:|---|
| `400` | Invalid JSON body or missing user chat message |
| `405` | Non-POST HTTP method sent to `/api/chat` |
| `500` | Unexpected server or network failure calling Gemini |
| `502` | Gemini returned an empty candidate response |
| `503` | `GEMINI_API_KEY` is missing on the server |

### Architecture

```mermaid
flowchart LR
  User["Student Browser"] --> App["App.tsx + DeckSidebar"]
  App --> Subjects["src/data/subjects/* (5 Subjects)"]
  App --> Grading["src/utils/grading.ts (Fuzzy Match)"]
  App --> Storage["src/utils/storage.ts"]
  Storage --> LocalDB[("localStorage")]
  App --> Tutor["AiTutorDrawer.tsx"]
  Tutor -->|"POST /api/chat"| Handler["api/chat.ts (handleChatRequest)"]
  Handler -->|"x-goog-api-key"| Gemini["Google Gemini API"]
  Handler -->|"JSON reply"| Tutor
```

<sub>Client state, fuzzy grading, and custom cards run locally in React with `localStorage`, while `AiTutorDrawer` calls `api/chat.ts` to query Google Gemini.</sub>

### Project structure

```text
quiz-app/  # project root
├── .agents/         # Agent workspace rules and workflows
│   ├── rules/       # Graphify usage rules for agents
│   └── workflows/   # Graphify workflow definitions
├── api/             # Vercel serverless Gemini chat handler
├── docs/            # Documentation assets
│   └── assets/      # README preview screenshot
├── public/          # Static favicon and SVG mark
├── reviewers/       # Two-column black-and-white .docx reviewers
├── src/             # React quiz application source
│   ├── components/  # Quiz cards, modals, sidebar, and AI drawer
│   ├── data/        # Subject banks and question datasets
│   ├── types/       # TypeScript interfaces for quizzes and prefs
│   └── utils/       # Fuzzy grading, localStorage, and Web Audio
├── README.md
├── package.json
├── tsconfig.json
└── vite.config.ts
```

### Getting started

#### Prerequisites

- Node.js 20+ and npm (or pnpm)
- A Google Gemini API key (optional if studying offline without the AI tutor)

#### Clone and run

```bash
git clone https://github.com/Aicyraa/kwizylet.git
cd kwizylet
npm install
npm run dev
```

#### Run the tests

No automated tests yet. Run a type-check and production bundle check with:

```bash
npm run build
```

### License

No license file has been added yet. All rights reserved until a license is specified.
