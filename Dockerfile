# ─────────────────────────────────────────────────────────────────────────────
# Stage 1: build de Next.js
# ─────────────────────────────────────────────────────────────────────────────
FROM node:20.15.0 AS builder
WORKDIR /app
 
# 1) Instala dependencias
COPY package.json package-lock.json ./
RUN npm ci
 
# 2) Copia el resto y compila
COPY . .
RUN npm run build
 
# ─────────────────────────────────────────────────────────────────────────────
# Stage 2: runtime standalone de Next.js
# ─────────────────────────────────────────────────────────────────────────────
FROM node:20.15.0 AS runtime
WORKDIR /app
 
# Solo necesita el servidor standalone + estáticos
ENV NODE_ENV=production
ARG PORT=3000
 
# Copia el resultado de la build
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static   ./.next/static
COPY --from=builder /app/public         ./public
 
# Exponemos el puerto 3000
EXPOSE $PORT
 
# Arranca el servidor standalone
CMD ["node", "server.js"]