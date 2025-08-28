import { Request, Response } from 'express';
import prisma from '../utils/prismaClient';

export async function listStocks(req: Request, res: Response) {
  const stocks = await prisma.stockItem.findMany({ include: { warehouse: true, product: true } });
  res.json(stocks);
}

export async function stockIn(req: Request, res: Response) {
  const { productId, quantity, warehouseId } = req.body;
  // 入库逻辑
  let stockItem = await prisma.stockItem.findFirst({ where: { productId, warehouseId } });
  if (!stockItem) {
    stockItem = await prisma.stockItem.create({ data: { productId, warehouseId, quantity } });
  } else {
    stockItem = await prisma.stockItem.update({ where: { id: stockItem.id }, data: { quantity: { increment: quantity } } });
  }
  await prisma.stockTransaction.create({ data: { stockItemId: stockItem.id, change: quantity, type: 'IN' } });
  res.json(stockItem);
}

export async function stockOut(req: Request, res: Response) {
  const { productId, quantity, warehouseId } = req.body;
  let stockItem = await prisma.stockItem.findFirst({ where: { productId, warehouseId } });
  if (!stockItem || stockItem.quantity < quantity) {
    return res.status(400).json({ error: '库存不足' });
  }
  stockItem = await prisma.stockItem.update({ where: { id: stockItem.id }, data: { quantity: { decrement: quantity } } });
  await prisma.stockTransaction.create({ data: { stockItemId: stockItem.id, change: -quantity, type: 'OUT' } });
  res.json(stockItem);
}

export async function stockMove(req: Request, res: Response) {
  const { productId, fromWarehouseId, toWarehouseId, quantity } = req.body;
  const fromItem = await prisma.stockItem.findFirst({ where: { productId, warehouseId: fromWarehouseId } });
  if (!fromItem || fromItem.quantity < quantity) {
    return res.status(400).json({ error: '源仓库库存不足' });
  }
  let toItem = await prisma.stockItem.findFirst({ where: { productId, warehouseId: toWarehouseId } });
  if (!toItem) {
    toItem = await prisma.stockItem.create({ data: { productId, warehouseId: toWarehouseId, quantity: 0 } });
  }
  await prisma.$transaction([
    prisma.stockItem.update({ where: { id: fromItem.id }, data: { quantity: { decrement: quantity } } }),
    prisma.stockItem.update({ where: { id: toItem.id }, data: { quantity: { increment: quantity } } }),
    prisma.stockTransaction.create({ data: { stockItemId: fromItem.id, change: -quantity, type: 'TRANSFER' } }),
    prisma.stockTransaction.create({ data: { stockItemId: toItem.id, change: quantity, type: 'TRANSFER' } })
  ]);
  res.json({ success: true });
}
