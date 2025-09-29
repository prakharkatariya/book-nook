BookNook Backend (Express + MongoDB + JWT)
An Express API that provides:

Products CRUD (create, read, update, delete) in MongoDB

JWT authentication (register, login)

Protected routes (POST/PUT/DELETE products) via auth middleware

Rate limiting

Optional clustering via Node cluster

Tech
Node.js + Express

TypeScript (compiled to JS for production)

MongoDB (Mongoose)

jsonwebtoken for JWT auth

bcryptjs for password hashing

express-rate-limit for basic throttling

Requirements
Node.js 18+

MongoDB 6/7/8 (local or Docker)

.env configuration

Environment
Create .env in server/:

text
PORT=5000
MONGODB_URI=mongodb://admin:securePassword123@localhost:27017/productsdb?authSource=admin
JWT_SECRET=super_long_random_value
JWT_EXPIRES_IN=15m
When running with Docker Compose, MONGODB_URI should be:

text
mongodb://admin:securePassword123@mongo:27017/productsdb?authSource=admin
Scripts
From server/:

Development (adjust if using ts-node/nodemon):
npm run dev

Build TypeScript to dist:
npm run build

Start (production, compiled):
npm start

Start with clustering (production, compiled):
npm run start:cluster

Notes:

For production, prefer “build” and “start” to run node dist/index.js.

Cluster entry typically runs node dist/cluster.js.

API Routes
Auth

POST /api/auth/register: { username, email, password }
Stores bcrypt hash (server-side). If client hashes first (SHA-256), the server still bcrypts the received value.

POST /api/auth/login: { username, password }
Verifies against stored bcrypt hash and returns { token, user } in JSON; Next.js frontend sets HttpOnly cookie via its route handler.

Products

GET /api/products?search=&category=&minPrice=&maxPrice=&page=&limit=

GET /api/products/:id

POST /api/products (protected: Authorization header required)

PUT /api/products/:id (protected)

DELETE /api/products/:id (protected)

Authorization header format:
Authorization: Bearer <JWT>

Rate Limiting
General limiter applied globally.

Stricter limiter for write routes (POST/PUT/DELETE).

Clustering
Optional cluster script runs one worker per CPU and restarts on crash.

For development simplicity, run without clustering; for production, use the cluster start script or a process manager.

Running with Docker (backend only)
Use the Dockerfile at server/Dockerfile:

text
docker build -t booknook-api ./server
docker run -p 5000:5000 \
  -e PORT=5000 \
  -e MONGODB_URI="mongodb://admin:securePassword123@host.docker.internal:27017/productsdb?authSource=admin" \
  -e JWT_SECRET="super_long_random_value" \
  -e JWT_EXPIRES_IN="15m" \
  booknook-api
If running MongoDB as a container, point MONGODB_URI at the container name (e.g., mongo) within a compose network.