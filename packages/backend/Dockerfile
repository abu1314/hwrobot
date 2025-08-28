FROM node:18

WORKDIR /app

COPY . .

RUN corepack enable && corepack prepare pnpm@8.6.12 --activate
RUN pnpm install --no-frozen-lockfile
RUN pnpm prisma generate
RUN pnpm run build

EXPOSE 4000

CMD ["pnpm", "run", "start"]
# CMD ["pnpm", "run", "preview"]