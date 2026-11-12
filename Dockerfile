FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
RUN apk add --no-cache python3 py3-pip && python3 -m venv /opt/seed-world
# Supply the provider-confirmed SDK version or wheel URL at build time.
# Leave empty to keep Seed World disabled until the distribution is available.
ARG SEED_WORLD_PYTHON_PACKAGE=""
RUN if [ -n "$SEED_WORLD_PYTHON_PACKAGE" ]; then /opt/seed-world/bin/pip install --no-cache-dir "$SEED_WORLD_PYTHON_PACKAGE"; fi
ENV SEED_WORLD_PYTHON=/opt/seed-world/bin/python
COPY server ./server
COPY src/config ./src/config
COPY src/dialogue-text.js ./src/dialogue-text.js
RUN node --input-type=module -e "await import('./server/index.js')"
USER node
EXPOSE 3000
CMD ["npm", "start"]
