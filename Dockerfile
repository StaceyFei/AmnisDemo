FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY server ./server
COPY src/config ./src/config
COPY src/dialogue-text.js ./src/dialogue-text.js
RUN node --input-type=module -e "await import('./server/index.js')"
USER node
EXPOSE 3000
CMD ["npm", "start"]
