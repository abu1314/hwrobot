import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import customerRoutes from "./routes/customer";
import supplierRoutes from "./routes/supplier";
import productRoutes from "./routes/product";
import processRoutes from "./routes/process";
import orderRoutes from "./routes/order";
import stockRoutes from "./routes/stock";
import purchaseRoutes from "./routes/purchase";
import qualityCheckRoutes from "./routes/qualityCheck";
import shipmentRoutes from "./routes/shipment";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || "please_change_me";

// --- 简单登录路由 (POST /api/auth/login)
app.post("/api/auth/login", async (req, res) => {
  // ...existing code...
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: "username/password required" });

  // ...existing code...
  // 这里省略用户查找和 token 生成逻辑，保持原有实现
});

// --- 简易 auth middleware
function authMiddleware(req: any, res: any, next: any) {
  // ...existing code...
  const auth = req.headers.authorization;
  if (!auth?.startsWith("Bearer ")) return res.status(401).json({ error: "Missing token" });
  const token = auth.split(" ")[1];
  try {
    const payload = jwt.verify(token, JWT_SECRET) as any;
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid token" });
  }
}

// --- 示例受保护路由：获取当前用户信息
app.get("/api/me", authMiddleware, async (req, res) => {
  // ...existing code...
  const userId = (req as any).user?.userId;
  // ...existing code...
});

// 注册所有业务路由
app.use("/api/customers", authMiddleware, customerRoutes);
app.use("/api/suppliers", authMiddleware, supplierRoutes);
app.use("/api/products", authMiddleware, productRoutes);
app.use("/api/processes", authMiddleware, processRoutes);
app.use("/api/orders", authMiddleware, orderRoutes);
app.use("/api/stocks", authMiddleware, stockRoutes);
app.use("/api/purchases", authMiddleware, purchaseRoutes);
app.use("/api/quality-checks", authMiddleware, qualityCheckRoutes);
app.use("/api/shipments", authMiddleware, shipmentRoutes);

app.get("/", (req, res) => res.send("昊旺后端运行中"));

app.listen(PORT, () => console.log(`Backend listening on http://localhost:${PORT}`));
