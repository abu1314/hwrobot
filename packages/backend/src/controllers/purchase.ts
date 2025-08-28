import { Request, Response } from 'express';
import prisma from '../utils/prismaClient';

export async function listPurchases(req: Request, res: Response) {
  const purchases = await prisma.purchaseOrder.findMany({ include: { items: true } });
  res.json(purchases);
}

export async function createPurchase(req: Request, res: Response) {
  const { purchaseNo, supplierId, status, items } = req.body;
  // items: [{ productId, quantity }]
  const purchase = await prisma.purchaseOrder.create({
    data: {
      purchaseNo,
      supplierId,
      status,
      items: {
        create: items.map((item: any) => ({
          productId: item.productId,
          quantity: item.quantity
        }))
      }
    },
    include: { items: true }
  });
  res.json(purchase);
}

export async function updatePurchase(req: Request, res: Response) {
  const id = Number(req.params.id);
  const { status } = req.body;
  const purchase = await prisma.purchaseOrder.update({
    where: { id },
    data: { status }
  });
  res.json(purchase);
}

export async function deletePurchase(req: Request, res: Response) {
  const id = Number(req.params.id);
  await prisma.purchaseOrder.delete({ where: { id } });
  res.json({ success: true });
}
