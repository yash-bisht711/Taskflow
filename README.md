# TaskFlow

TaskFlow is a small full-stack task management app. It includes registration and login, personal task lists, status and priority filters, search, progress statistics, and optional image attachments.

## Run locally

1. Install Node.js 20.19+ or 22.12+ and create a MongoDB Atlas database.
2. Copy `server/.env.example` to `server/.env`; set `MONGODB_URI` and a long random `JWT_SECRET`.
3. Copy `client/.env.example` to `client/.env`. The Vite development server proxies API and upload requests to port 5000.
4. Backend: `cd server; npm install; npm run dev`
5. Frontend: `cd client; npm install; npm run dev`
6. Open http://localhost:5173

For a deployed frontend and API on different origins, set `CLIENT_URL` to the frontend origin on the API. Set `CORS_ORIGINS` to any additional comma-separated origins. Set the frontend's `VITE_API_URL` to the deployed API base URL ending in `/api`. Credentialed requests require explicit origins; `*` is not supported.

## Concepts in the app

- React components, hooks, debounced search, and memoized progress in `client/src`.
- REST routes and middleware, JWT HttpOnly-cookie authentication, and password hashing in `server/src`.
- MongoDB/Mongoose task and user models, query filtering, pagination, and aggregation statistics.
- Multer image uploads and responsive styling.

API: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`; `GET/POST /api/tasks`, `GET/PATCH/DELETE /api/tasks/:id`, `GET /api/tasks/stats`, `POST /api/tasks/:id/image`.

Local uploads are for development. Use cloud object storage for production. Keep secrets out of Git. Use HTTPS and secure cookies in production.
