// prisma.config.ts
import * as path from "path"
import { defineConfig } from "@prisma/config"

export default defineConfig({
  schema: path.join("prisma", "schema.prisma"),
  migrations: {
    path: path.join("prisma", "migrations"),
    seed: "tsx prisma/seed.ts" // 如果你有 seed 脚本
  }
})
