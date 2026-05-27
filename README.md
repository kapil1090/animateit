# Professional Animation Studio

A world-class, browser-based manual animation platform inspired by Animaker.

## Features

- **Professional Character System**: Modular characters with procedural animations (breathing, blinking, talking).
- **60 FPS Animation Engine**: Smooth property interpolation between keyframes.
- **Multi-Track Timeline**: Precise control over elements and keyframes.
- **Scene Management**: Multi-scene project architecture with thumbnail previews.
- **Project Persistence**: Backend API for saving/loading projects with MongoDB.
- **Undo/Redo History**: Sophisticated state management with deep history.
- **Audio Syncing**: Real-time audio playback synced with the animation timeline.

## Tech Stack

- **Frontend**: React, Vite, Konva.js, Zustand, Tailwind CSS, Lucide Icons.
- **Backend**: Node.js, Express, MongoDB, Mongoose, JWT.

## Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   # Client
   cd client && npm install

   # Server
   cd server && npm install
   ```
3. Set up environment variables:
   - Create `server/.env` based on `server/.env.example`.
4. Start the development servers:
   ```bash
   # Start Server (Terminal 1)
   cd server && npm run dev

   # Start Client (Terminal 2)
   cd client && npm run dev
   ```

## Key Components

- `client/src/store/useEditorStore.ts`: Global state management and history.
- `client/src/hooks/useAnimationEngine.ts`: Core interpolation logic.
- `client/src/components/character/ProfessionalCharacter.tsx`: Rigging and procedural visuals.
- `server/src/models/Project.ts`: Database schema for animation projects.
