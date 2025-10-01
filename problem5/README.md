# Express + TypeScript + SQLite (CRUD example)

This project demonstrates a simple CRUD REST API using Express (TypeScript) and SQLite (using `better-sqlite3`).

## Requirements

- Node.js 18+ recommended
- npm

## Install

```bash
npm install
```
## Run in development

This project uses ts-node-dev for a fast development loop:

```bash
npm run dev
```
The server will start at http://localhost:3000.

## Build & Run (production)

```bash
npm run build
npm start
```

## API Endpoints

- **GET** `/resources` - Get all resources
- **POST** `/resources` - Create a new resource
- **GET** `/resources/:id` - Get a resource by ID
- **PUT** `/resources/:id` - Update a resource by ID
- **DELETE** `/resources/:id` - Delete a resource by ID

## Persistence
- SQLite DB file is stored in the data/ directory as data/app.db.

- The table resources is created automatically on startup if missing.

### Notes / Improvements

- This example uses synchronous DB access via better-sqlite3 for simplicity.

- For production you may:

    - Add validation (e.g. using zod or joi).

    - Add transactions or more robust migration tooling.

    - Add tests (Jest / Supertest).

    - Add paginated responses and metadata.
