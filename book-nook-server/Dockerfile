# ---- Builder stage: installs dev deps and compiles TS ----
FROM node:20-alpine AS builder
WORKDIR /app

# Install dev + prod deps to get tsc
COPY package.json package-lock.json* pnpm-lock.yaml* yarn.lock* ./
RUN if [ -f package-lock.json ]; then npm ci; \
    elif [ -f pnpm-lock.yaml ]; then corepack enable && pnpm i --frozen-lockfile; \
    elif [ -f yarn.lock ]; then yarn install --frozen-lockfile; \
    else npm i; fi

# Copy source and build
COPY . .
# Ensure tsconfig.json has "outDir": "dist"
RUN npm run build

# ---- Runtime stage: only prod deps + compiled JS ----
FROM node:20-alpine AS runner
ENV NODE_ENV=production
WORKDIR /app

# Install only production deps
COPY package.json package-lock.json* pnpm-lock.yaml* yarn.lock* ./
RUN if [ -f package-lock.json ]; then npm ci --omit=dev; \
    elif [ -f pnpm-lock.yaml ]; then corepack enable && pnpm i --frozen-lockfile --prod; \
    elif [ -f yarn.lock ]; then yarn install --production --frozen-lockfile; \
    else npm i --omit=dev; fi

# Copy compiled output from builder
COPY --from=builder /app/dist ./dist

# If needed, copy any runtime assets (e.g., package.json version, migrations)
# COPY --from=builder /app/package.json ./package.json

EXPOSE 5000
CMD ["node", "dist/index.js"]
