import { Request, Response, NextFunction } from 'express';

// 扩展 Express 的 Request 类型以包含 user 属性
declare global {
  namespace Express {
    interface User {
      role: string;
      // 可以根据需要添加更多属性
    }
    interface Request {
      user?: User;
    }
  }
}

export function requireRole(roles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user; // 假设已通过 JWT 解析出 user
    if (!user || !roles.includes(user.role)) {
      return res.status(403).json({ error: '无权限' });
    }
    next();
  };
}
