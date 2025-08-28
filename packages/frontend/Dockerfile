FROM node:18

WORKDIR /app

COPY . .

RUN corepack enable && corepack prepare pnpm@8.6.12 --activate
RUN pnpm install --prod=false
RUN pnpm run build

EXPOSE 5173

CMD ["pnpm", "run", "preview", "--", "--host", "0.0.0.0", "--port", "5173"]
