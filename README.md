# TaskFlow MERN Todo App

## Setup
1. Install Node.js 20.19+ or 22.12+ and create a MongoDB Atlas database.
2. Copy `server/.env.example` to `server/.env`; set MONGODB_URI and JWT_SECRET.
3. Copy `client/.env.example` to `client/.env`.
4. Backend: `cd server; npm install; npm run dev`
5. Frontend: `cd client; npm install; npm run dev`
6. Open http://localhost:5173

Features: JWT HttpOnly-cookie authentication, bcrypt password hashing, user-scoped task CRUD, search/filter/sort/pagination, Multer image uploads, MongoDB aggregation stats, React hooks, debounced search and responsive UI.

API: POST /api/auth/register, POST /api/auth/login, POST /api/auth/logout, GET /api/auth/me; GET/POST /api/tasks, GET/PATCH/DELETE /api/tasks/:id, GET /api/tasks/stats, POST /api/tasks/:id/image.

Learning map: closures/debounce in client/src/hooks/useDebounce.js; hoisting in client/src/utils/formatDate.js; callbacks in event handlers; memoization via useMemo in Dashboard; useEffect cleanup in debounce; middleware in server/src/app.js and server/src/middleware; REST methods in routes/controllers; JWT/cookies in auth controller; Multer in upload middleware; Mongoose models; query/pagination in task controller; aggregation in stats; caching utility in client/src/services/cache.js.

Local uploads are for development. Use cloud object storage for production. Keep secrets out of Git. Use HTTPS and secure cookies in production.
