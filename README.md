Run locally without Docker:
Prerequisites: Node.js 18+ and a running MongoDB instance (local or remote).

Backend setup (server/):

Create server/.env with:

PORT=5000

MONGODB_URI=mongodb://localhost:27017/productsdb

JWT_SECRET=super_long_random_value

JWT_EXPIRES_IN=15m

Install dependencies: npm install.

Start in development or production:

Dev: npm run dev (ensure your dev script runs ts-node/nodemon correctly).

Prod: npm run build && npm start (runs node dist/index.js using compiled TS output).

Verify health: http://localhost:5000/health should respond with OK JSON.

Frontend setup (book-nook/):

Create book-nook/.env.local with:

NEXT_PUBLIC_API_URL=http://localhost:5000

Install dependencies: npm install.

Development server: npm run dev then open http://localhost:3000.

Production build: npm run build && npm start for a local production run.

Login/auth flow locally:

Navigate to /register to create a user, then to /login to sign in; the Next.js route handler sets an HttpOnly cookie, and internal proxy routes attach Authorization to the Express API.

Protected routes like product creation/update call /api/products on the Next app, which forwards the Authorization header to the backend

------------------OR-----------------------------------------------------------------------------------

BookNook Monorepo
A full-stack product management app:

Frontend: Next.js App Router

Backend: Express + MongoDB + JWT

Docker Compose to run Server and DB

Quick Start
Run -->
docker compose up -d --build


API: http://localhost:5000/health

Run -->
npm run dev

App: http://localhost:3000


Development (without Docker)
Backend:

cd server

Create .env

npm run dev (or build + start)

Frontend:

cd book-nook

Create .env.local

npm run dev

Notes
Authentication uses JWT in an HttpOnly cookie set by Next.js route handlers; protected operations are proxied to the API with the Authorization header attached.

If any environment differs (ports, URLs), update .env/.env.local and docker-compose.yml accordingly.