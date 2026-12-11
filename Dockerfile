FROM node:22-alpine

WORKDIR /app

COPY package.json package-lock.json ./
COPY prisma/schema.prisma prisma/
RUN npm ci

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["sh", "-c", "npx prisma migrate deploy && npm run start"]
