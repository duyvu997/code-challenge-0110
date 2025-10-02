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

## Postman Collection (Import Guide)

- Collection file: `problem5/api-docs.postman_collection.json`
- Steps to import:
  1. Start the server: `npm run dev` (listens on `http://localhost:3000`)
  2. Open Postman and click `Import` (top-left)
  3. Choose `File` and select `problem5/api-docs.postman_collection.json`
  4. Click `Import` to add the collection to your workspace
  5. (Optional) Create an Environment with variables:
     - `baseUrl`: `http://localhost:3000`
     - `resourceId`: for testing `GET/PUT/DELETE /resources/:id`
  6. For requests requiring a body, switch to the `Body` tab and use `JSON` format
  7. Send requests (e.g., `GET /resources`, `POST /resources`), verify responses

- Auth:
  - This sample API does not require auth. If you add auth later, configure it in the `Authorization` tab (e.g., Bearer Token) or via environment variables.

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
