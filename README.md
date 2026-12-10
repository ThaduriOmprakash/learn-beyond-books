# Learn Beyond Books — Frontend Prototype

A responsive Next.js prototype for an India-first visual learning platform for Classes 6–10.

## Requirements

- Node.js 20.9 or newer
- npm
- VS Code (recommended)

## Run locally

1. Extract the ZIP file.
2. Open the extracted `learn-beyond-books` folder in VS Code.
3. Open the terminal in that folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open http://localhost:3000

To view the site on your phone, connect your phone and laptop to the same Wi-Fi, run:

```bash
npm run dev -- --hostname 0.0.0.0
```

Then open `http://YOUR-LAPTOP-IP:3000` on your phone. Use your laptop's local IPv4 address in place of `YOUR-LAPTOP-IP`.

## Build check

```bash
npm run build
```

## Project structure

```text
learn-beyond-books/
├── app/
│   ├── globals.css       # Responsive design system and styles
│   ├── layout.tsx        # Root layout and metadata
│   └── page.tsx          # Interactive student dashboard prototype
├── public/               # Static assets
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
└── tsconfig.json
```

## What works in this prototype

- Responsive desktop and mobile layout
- Sidebar navigation and mobile menu
- Subject filters
- Language selector UI
- Lesson cards and progress indicators
- Demo dialogs for features planned for later milestones

## What is not connected yet

- Real authentication
- Database or saved student progress
- AI APIs or voice
- Real curriculum content
- Actual whiteboard or 3D simulations
- Payments

Do not add private API keys to frontend code. Future API keys must be stored in server-side environment variables.
