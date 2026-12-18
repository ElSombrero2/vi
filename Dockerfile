FROM node:trixie-slim

WORKDIR /opt/app

COPY . .
RUN npm ci

RUN npm run build

CMD ["npm", "start"]