import { Request, Response } from 'express';
import prisma from '../utils/prismaClient';

export async function listShipments(req: Request, res: Response) {
  const shipments = await prisma.shipment.findMany({ include: { items: true } });
  res.json(shipments);
}

export async function createShipment(req: Request, res: Response) {
  const { shipmentNo, orderId, shipmentDate, status, items } = req.body;
  // items: [{ productId, quantity }]
  const shipment = await prisma.shipment.create({
    data: {
      shipmentNo,
      orderId,
      shipmentDate,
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
  res.json(shipment);
}

export async function updateShipment(req: Request, res: Response) {
  const id = Number(req.params.id);
  const { status, shipmentDate } = req.body;
  const shipment = await prisma.shipment.update({
    where: { id },
    data: { status, shipmentDate }
  });
  res.json(shipment);
}

export async function deleteShipment(req: Request, res: Response) {
  const id = Number(req.params.id);
  await prisma.shipment.delete({ where: { id } });
  res.json({ success: true });
}
