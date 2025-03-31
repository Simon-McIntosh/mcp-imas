FROM node:22.12-alpine AS release

COPY dist /app/dist
COPY package.json /app/package.json
COPY package-lock.json /app/package-lock.json

ENV NODE_ENV=production

WORKDIR /app

RUN npm ci --ignore-scripts --omit-dev

ENTRYPOINT ["node", "dist/index.js"]