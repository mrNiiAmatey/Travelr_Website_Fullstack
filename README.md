# Travlr Getaways

A full-stack MEAN travel-booking site built for CS-465 (Full Stack Development).

It has three parts:

| Part | Folder | What it does | URL (local) |
|------|--------|--------------|-------------|
| Customer site | `app_server/`, `public/` | Express + Handlebars pages. The **Travel** page lists trips live from the database. | http://localhost:3000 |
| REST API | `app_api/` | Express + Mongoose API for trips, plus JWT login/registration. | http://localhost:3000/api |
| Admin app | `app_admin/` | Angular single-page app for staff to log in, add trips and edit trips. | http://localhost:4200 |

## Prerequisites

- Node.js 18 or newer
- MongoDB running locally (or reachable via `DB_HOST`)

## Getting started

1. Install the server's packages:

   ```bash
   npm install
   ```

2. Create your `.env` file from the example and set a real `JWT_SECRET`:

   ```bash
   cp .env.example .env
   ```

3. Load the sample trips into MongoDB:

   ```bash
   npm run seed
   ```

4. Start the server (customer site + API on port 3000):

   ```bash
   npm start
   ```

5. In a second terminal, start the admin app (port 4200):

   ```bash
   cd app_admin && npm install && npm start
   ```

### Creating an admin login

There's no sign-up screen in the admin app, so create a user with the API once:

```bash
curl -X POST http://localhost:3000/api/register -H "Content-Type: application/json" -d '{"name":"Admin","email":"admin@example.com","password":"choose-a-password"}'
```

Then log in at http://localhost:4200/login with that email and password.

## API

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/trips` | – | List all trips |
| GET | `/api/trips/:tripCode` | – | Get one trip (returned as a one-item array) |
| POST | `/api/trips` | Bearer token | Add a trip |
| PUT | `/api/trips/:tripCode` | Bearer token | Update a trip |
| POST | `/api/register` | – | Create a user, returns `{ token }` |
| POST | `/api/login` | – | Log in, returns `{ token }` |

Errors come back as JSON: `{ "message": "..." }` with a matching status code (400, 401, 404, 409, 500).

## Environment variables

See [`.env.example`](.env.example).

| Name | Default | Purpose |
|------|---------|---------|
| `JWT_SECRET` | *(required)* | Signs login tokens |
| `DB_HOST` | `127.0.0.1` | MongoDB host (database `travlr`) |
| `PORT` | `3000` | Express port |
| `ADMIN_ORIGIN` | `http://localhost:4200` | Origin allowed to call the API (CORS) |

## Scripts

| Where | Command | Does |
|-------|---------|------|
| root | `npm start` | Run the server |
| root | `npm run dev` | Run the server and restart on file changes |
| root | `npm run seed` | Replace all trips with `data/trips.json` |
| `app_admin` | `npm start` | Run the admin app |
| `app_admin` | `npm test` | Run the admin app's unit tests |
| `app_admin` | `npm run build` | Production build of the admin app |
