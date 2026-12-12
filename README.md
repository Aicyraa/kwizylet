# PEMBEDS Study Quiz

A minimal, mobile-friendly, Gizmo-style study quiz built with React, Vite, TypeScript, and Tailwind CSS v4 for **PEMBEDS (Weeks 1–6)**, with an integrated Google Gemini AI tutor via a Vercel Serverless Function (`/api/chat`).

## Features
- **45 pre-loaded high-yield questions** across Weeks 1–6 (Robotics, Arduino Board, Embedded Systems, 7-Segment Display, HC-SR04 Ultrasonic Sensor & LEDs)
- **3 Answer Formats**: Multiple Choice, Identification (fuzzy typo-tolerant matching), and Enumeration (order-insensitive, duplicate-safe)
- **Gizmo Study Flow**: Instant feedback, *"I was right"* override, automatic spaced retry for missed cards, and `localStorage` progress persistence
- **Custom Cards**: Create, edit, and delete your own cards saved in `localStorage`
- **AI Tutor Drawer**: Context-aware Gemini (`gemini-2.5-flash`, medium thinking mode) helper via `/api/chat`

## Local Development

```bash
npm install
cp .env.example .env.local
# Add your GEMINI_API_KEY in .env.local
npm run dev
```

## Deploying to Vercel

1. Push this project to GitHub (if pushing the parent `PEMBEDS` folder, set **Root Directory** to `quiz-app` in Vercel).
2. In Vercel **Project Settings → Environment Variables**, add:
   - `GEMINI_API_KEY` = your Google Gemini API key
   - `GEMINI_MODEL` = `gemini-2.5-flash` (optional)
3. Deploy — Vercel automatically builds the Vite frontend and serves `api/chat.ts` at `/api/chat`.
