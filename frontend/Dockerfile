# Drei Stufen: "bau" und "betrieb" für den Server (docker-compose.prod.yml, target: betrieb);
# die letzte Stufe ist die Entwicklung (docker-compose.yml, ohne target).

# Webseite bauen
FROM node:22-bookworm-slim AS bau
WORKDIR /srv/frontend
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

# Betrieb: statische Dateien mit nginx (die Einstellungen liefert deploy/web.conf.template als Volume)
FROM nginx:1.27-alpine AS betrieb
COPY --from=bau /srv/frontend/dist /usr/share/nginx/html

# Entwicklung (Standard ohne target)
FROM node:22-bookworm-slim

WORKDIR /srv/frontend
COPY package.json package-lock.json ./
RUN npm ci
COPY . .

EXPOSE 5173
CMD ["npm", "run", "dev"]
