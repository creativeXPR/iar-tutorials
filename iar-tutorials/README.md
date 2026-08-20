# IAR Tutorials

A React app for browsing interactive programming tutorials, asking questions inline, and managing content as an admin — built with React Router, Firebase Auth, and Firestore.

## Features

- **Home** — a carousel of published tutorials
- **Tutorial pages** — chapter-by-chapter lessons with markdown content, syntax-highlighted code blocks, and a sandboxed live HTML/CSS/JS visual per chapter
- **Inquiries** — a per-tutorial chat panel where learners can ask questions and get replies in real time
- **Admin** — create/edit/delete tutorials and chapters with a live preview, and reply to learner inquiries from an inbox-style view
- **Auth** — email/password and Google sign-in, with an admin role stored in Firestore

## Tech stack

- React 19 + Vite
- React Router DOM
- Firebase (Auth + Firestore)
- `marked` + `highlight.js` for markdown/code rendering, sanitized with DOMPurify

## Getting started

```bash
npm install
npm run dev
```

The app expects a Firebase project already configured in `src/firebase/config.js`. See `firestore.rules` and `firestore.indexes.json` for the expected Firestore setup, and `content/react-tutorial-chapters.md` for ready-to-paste sample tutorial content.

## Deploying

```bash
npm run build
firebase deploy --only hosting:iar-tutorials
```

See `firebase.json` / `.firebaserc` for the Hosting target configuration.
