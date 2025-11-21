# TinyLink Frontend

This is the frontend for TinyLink, built using React, Vite, and plain CSS.

## Features

- Dashboard to add, list, and delete short links
- Stats page for each short link (click stats, last clicked time)
- Copy short URL button (uses backend URL)
- Form validation, error and loading states
- Responsive and clean UI

## Tech Stack

- React
- Vite (dev and build)
- Plain CSS
- Fetch API (no Axios/Tailwind/PostCSS)

## Setup & Usage

### 1. Clone repo and install dependencies


### 2. Configure environment variables

Copy `.env.example` to `.env`:

For deployment, set these to your server/hosted API.

### 3. Run the frontend app

npm run dev

By default, app runs at `http://localhost:5173`

### 4. Usage

- Access dashboard at `/`
- Add new links and view stats
- Use Copy button to get redirect URL (`VITE_SHORT_BASE/{code}`)
- Deletion removes the link and disables the short URL

### 5. API/Backend Integration

- Ensure the backend server is running and accessible
- CORS must be enabled on backend

### 6. Responsive Design

- CSS is used for layout, table, forms, and buttons
- The interface adapts for desktop and mobile

## Deployment

- Deploy frontend to Vercel, Netlify, or any static host
- Set env variables for live backend before build/deploy

## License

MIT

