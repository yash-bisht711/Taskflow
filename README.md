# TaskFlow Todo

TaskFlow is a simple personal todo app. Sign in, add tasks, edit them, mark them done, search and filter the list, and remove tasks.

## Run locally

1. Install Node.js 20.19+ or 22.12+ and create a MongoDB Atlas database.
2. Copy `server/.env.example` to `server/.env`; set `MONGODB_URI` and a long random `JWT_SECRET`.
3. Copy `client/.env.example` to `client/.env`. The Vite development server proxies API requests to port 5000.
4. Backend: `cd server; npm install; npm run dev`
5. Frontend: `cd client; npm install; npm run dev`
6. Open http://localhost:5173

For a deployed frontend and API on different origins, set `CLIENT_URL` to the frontend origin on the API. Set `CORS_ORIGINS` to any additional comma-separated origins. Set the frontend's `VITE_API_URL` to the deployed API base URL ending in `/api`. Credentialed requests require explicit origins; `*` is not supported.

## Concepts used

- JavaScript closures, hoisting, callbacks, memoization, and effect cleanup.
- React hooks, the DOM and Virtual DOM, rendering, cached data, pagination, and infinite scrolling.
- Node.js, Express middleware, rate limiting, and GET/POST/PUT/PATCH/DELETE API routes.
- JWT authentication and authorization with HttpOnly cookies.
- MongoDB/Mongoose models, filtered queries, and aggregation.

API: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`; `GET/POST /api/tasks`, `GET/PUT/PATCH/DELETE /api/tasks/:id`, and `GET /api/tasks/stats`.

File uploads have been removed to keep the app focused on todos. Keep secrets out of Git. Use HTTPS and secure cookies in production.
