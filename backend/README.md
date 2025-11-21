# TinyLink Backend

This is the backend API for the TinyLink URL shortener, built with Node.js, Express, Sequelize, and Postgres.

## Features

- REST API for creating, listing, getting stats, and deleting short links
- Handles redirection and click statistics
- Health check endpoint for monitoring
- CORS enabled for local and deployed React apps
- Deployed easily on Railway, Render, or similar platforms

## Tech Stack

- Node.js
- Express
- Sequelize ORM
- Postgres (Neon recommended for free DB)

## Setup & Usage

### 1. Clone repo and install dependencies


### 2. Set up environment variables

Copy `.env.example` to `.env` and fill in your database info:


### 3. Enable CORS (already included)

CORS middleware is enabled in `app.js` so React frontend can connect.

### 4. Start the server

node server.js


By default, backend runs on `http://localhost:5000`

### 5. API Endpoints

| Method | Path                     | Description            |
|--------|--------------------------|------------------------|
| POST   | `/api/links`             | Create new link        |
| GET    | `/api/links`             | List all links         |
| GET    | `/api/links/:code`       | Get stats for a link   |
| DELETE | `/api/links/:code`       | Delete link            |
| GET    | `/:code`                 | Redirect (302/404)     |
| GET    | `/healthz`               | Health check           |

### 6. How Short Links Work

- Visit `/:code` (e.g. `/abc12345`) to be redirected to the target URL
- Clicks and last clicked timestamps update on each redirect

### 7. Deleting a Link

- Hit DELETE `/api/links/:code` via frontend or curl/request
- After deletion, `/:code` returns 404 until recreated

### 8. Migrate and Sync Database

On first run, Sequelize syncs the DB automatically.  
Make sure your database URL is correct and accessible.

## Deployment

- Deploy backend to Railway, Render, etc.
- Ensure environment variables are set
- Use Neon.tech or similar for free Postgres DB

## License

MIT

