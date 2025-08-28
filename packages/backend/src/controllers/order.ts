export async function getOrderCount(req: Request, res: Response) {
  const count = await prisma.order.count();
  res.json({ count });
}
import { Request, Response } from 'express';
import prisma from '../utils/prismaClient';

export async function listOrders(req: Request, res: Response) {
  const orders = await prisma.order.findMany({ include: { items: true } });
  res.json(orders);
}

export async function createOrder(req: Request, res: Response) {
  const { customerId, carModelId, deliveryDate, totalQty, items } = req.body;
  // items: [{ productId, quantity }]
  const orderNo = `ORD-${Date.now()}`;
  const order = await prisma.order.create({
    data: {
      orderNo,
      customerId: Number(customerId),
      carModelId: carModelId ? Number(carModelId) : null,
      deliveryDate: deliveryDate ? new Date(deliveryDate) : null,
      totalQty: Number(totalQty),
      status: 'PENDING',
      items: {
        create: Array.isArray(items)
          ? items.map((item: any) => ({
              productId: Number(item.productId),
              quantity: Number(item.quantity)
            }))
          : []
      }
    },
    include: { items: true }
  });
  // TODO: 自动生成生产任务
  res.json(order);
}

export async function getOrderDetail(req: Request, res: Response) {
  const id = Number(req.params.id);
  const order = await prisma.order.findUnique({
    where: { id },
    include: { items: true }
  });
  res.json(order);
}

export async function updateOrder(req: Request, res: Response) {
  const id = Number(req.params.id);
  const { status, deliveryDate, totalQty } = req.body;
  const order = await prisma.order.update({
    where: { id },
    data: { status, deliveryDate, totalQty }
  });
  res.json(order);
}

export async function deleteOrder(req: Request, res: Response) {
  const id = Number(req.params.id);
  await prisma.order.delete({ where: { id } });
  res.json({ success: true });
}
