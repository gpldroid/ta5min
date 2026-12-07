# Ta5min — Interactive Learning Cards

Ta5min is a responsive, multilingual flashcard application built with plain HTML, CSS, and JavaScript. It requires no framework, package manager, build step, or backend.

## Features

- Arabic, English, and French interface with automatic RTL/LTR layout.
- Responsive 3D flashcards with optional image and emoji fallback.
- Categories, instant search, focus mode, keyboard navigation, and shuffle.
- Browser speech synthesis with per-card speech language and adjustable rate.
- Mastered / needs-review tracking and progress statistics.
- Create, edit, and delete cards.
- JSON import/export with schema checks, duplicate-ID checks, and a 2 MB import limit.
- Local storage persistence and migration from the original `interactive_flip_cards_v2` key.
- Light and dark themes; reduced-motion support.
- User-provided card content is rendered through DOM text nodes rather than interpolated HTML.

## Run locally

Serve the repository root over HTTP (ES modules require an HTTP origin):

```bash
python3 -m http.server 4173
```

Open <http://localhost:4173>.

## Project structure

```text
.
├── index.html
├── README.md
└── assets
    ├── css
    │   └── styles.css
    └── js
        ├── app.js
        ├── 00-translations.js
        ├── 01-seed-cards.js
        ├── 02-state.js
        ├── 03-core.js
        ├── 04-filters.js
        ├── 05-render.js
        ├── 06-speech.js
        ├── 07-editor.js
        ├── 08-import-export.js
        └── 09-events.js
```

## Data and privacy

- Cards are stored in the current browser profile under `ta5min_cards_v3`.
- Preferences are stored under `ta5min_settings_v1`.
- Legacy cards are migrated from `interactive_flip_cards_v2` on first load.
- This frontend-only version does not synchronize data between devices or send card content to a server.

## Deployment

The site is static and can be deployed from the repository root with GitHub Pages or any static hosting provider. No environment variables or server process are required.