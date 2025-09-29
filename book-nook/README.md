This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

nd (Express + MongoDB + JWT). They include setup, environment, scripts, Docker usage, and troubleshooting.

---------------------------------------------------------------------------
BookNook Frontend (Next.js App Router)
A Next.js App Router frontend for product management with:

Product list (search, filter, pagination), create, edit, delete

Authentication (login/register), JWT stored in HttpOnly cookie

Auth guard via middleware to protect routes

Clean loaders (loading.tsx) for fast UI feedback

Tailwind CSS styling and accessible forms

Tech
Next.js (App Router, Route Handlers)

TypeScript

Tailwind CSS

JWT via HttpOnly cookie proxy to backend

React Hook Form for forms (register, product modal)

React Suspense + loading.tsx

Requirements
Node.js 18+

Backend API up on http://localhost:5000 (or change env accordingly)

MongoDB (via backend container or local)

Environment
Create .env.local at next-app/:

text
NEXT_PUBLIC_API_URL=http://localhost:5000
When running via Docker Compose provided for the full app, this will be injected as http://server:5000 automatically.

Scripts
From next-app/:

Development:
npm run dev

Build:
npm run build

Start (production):
npm start

Lint:
npm run lint

Project Structure
app/

page.tsx (Landing)

products/page.tsx (Products)

login/page.tsx (Login)

register/page.tsx (Register)

api/ (Route Handlers that proxy to backend and attach Authorization from cookies)

auth/login/route.ts

auth/logout/route.ts

products/route.ts

products/[id]/route.ts

loading.tsx (global)

products/loading.tsx

login/loading.tsx

register/loading.tsx

components/

Navbar.tsx

ProductCard.tsx

ProductForm.tsx

lib/

api.ts (API helper and Product types)

types.ts (optional: shared unions like Category)

Auth Flow
Login and Register pages submit to internal route handlers (app/api/auth/*).

Login handler sets HttpOnly cookie accessToken.

UI calls internal app/api/products* routes, which read the cookie and attach Authorization: Bearer <token> to the backend API requests.

Middleware at project root restricts protected pages (e.g., /products) when not authenticated, and redirects to /login.

Running with Docker (frontend only)
A production Dockerfile is provided at next-app/Dockerfile. To run just the frontend container:

text
docker build -t booknook-next ./next-app
docker run -p 3000:3000 --env NEXT_PUBLIC_API_URL=http://localhost:5000 booknook-next
For running the whole stack (Next + API + MongoDB), use the docker-compose.yml at the repo root and run:

text
docker compose up -d --build
Then visit http://localhost:3000.

Troubleshooting
405 Method Not Allowed on /api/products: ensure app/api/products/route.ts exports a GET function and you aren’t intercepting /api via middleware.

Missing or invalid Authorization header: confirm the login route sets an HttpOnly cookie, the proxy route reads it, and forwards Authorization.

Loaders not appearing: ensure loading.tsx files exist alongside the relevant page.tsx and that navigation is hitting that segment.