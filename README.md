# AI Interview

AI Interview is a full-stack TypeScript application for starting technical interview sessions from a candidate's public GitHub profile. The backend accepts a GitHub profile URL, fetches repository metadata from the GitHub API, and stores the pre-interview record in PostgreSQL through Prisma.

The project is organized as a Bun-powered monorepo with separate frontend, backend, and shared configuration packages.

## Features

- Candidate intake form for GitHub profile submission
- Backend API for creating pre-interview records
- GitHub repository metadata collection
- PostgreSQL persistence with Prisma
- React frontend built with Bun, Tailwind CSS, Radix UI primitives, and shadcn-style components
- Turborepo task orchestration for development and builds

## Tech Stack

- **Runtime and package manager:** Bun
- **Monorepo tooling:** Turborepo
- **Frontend:** React 19, React Router, Tailwind CSS, Radix UI, Sonner
- **Backend:** Express, Prisma, PostgreSQL, Axios, CORS
- **Language:** TypeScript

## Repository Structure

```text
.
├── apps
│   ├── backend          # Express API, Prisma schema, migrations, GitHub scraping
│   └── frontend         # React application and UI components
├── packages
│   ├── eslint-config     # Shared ESLint configuration
│   ├── typescript-config # Shared TypeScript configuration
│   └── ui                # Shared React UI primitives
├── package.json         # Root workspace scripts
├── turbo.json           # Turborepo task pipeline
└── bun.lock
```

## Prerequisites

- Node.js 18 or newer
- Bun 1.3.11 or newer
- PostgreSQL database

## Getting Started

Install dependencies from the repository root:

```sh
bun install
```

Create `apps/backend/.env` with a PostgreSQL connection string:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
```

Generate the Prisma client and run migrations:

```sh
bun --filter backend db:generate
bun --filter backend db:migrate
```

Start the development servers:

```sh
bun run dev
```

By default:

- Backend API runs on `http://localhost:3001`
- Frontend development server is started by the frontend Bun app

## Available Scripts

Run these commands from the repository root:

```sh
bun run dev          # Start all development tasks through Turborepo
bun run build        # Build all apps and packages
bun run lint         # Run lint tasks where configured
bun run check-types  # Run TypeScript checks where configured
bun run format       # Format TypeScript, TSX, and Markdown files
```

Backend-specific commands:

```sh
bun --filter backend dev          # Start the API server with hot reload
bun --filter backend db:generate  # Generate the Prisma client
bun --filter backend db:migrate   # Apply local database migrations
bun --filter backend db:studio    # Open Prisma Studio
```

Frontend-specific commands:

```sh
bun --filter bun-react-template dev    # Start the frontend development server
bun --filter bun-react-template build  # Build the frontend
```

## API

### Create Pre-Interview

```http
POST /api/v1/pre-interview
Content-Type: application/json
```

Request body:

```json
{
  "github": "https://github.com/example-user"
}
```

Successful response:

```json
{
  "id": "interview-record-id"
}
```

The backend extracts the GitHub username, fetches public repository metadata, and creates an `Interview` record with status `pre`.

## Database

The Prisma schema currently defines:

- `Interview`: stores GitHub metadata, interview status, score, and related messages
- `Message`: stores conversation messages for an interview
- `InterviewStatus`: `pre`, `Inprogress`, `Done`
- `MessageType`: `User`, `Assistant`

The Prisma client is generated into `apps/backend/generated/prisma`.

## Development Notes

- The frontend currently points to `http://localhost:3001` through `apps/frontend/src/lib/config.ts`.
- The interview and result screens are scaffolded and ready for implementation.
- The backend currently relies on public GitHub API endpoints and does not require a GitHub token for basic repository metadata.

## License

No license has been specified yet.
