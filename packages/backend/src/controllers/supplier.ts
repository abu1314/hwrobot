export async function getSupplierCount(req: Request, res: Response) {
  const count = await prisma.supplier.count();
  res.json({ count });
}
import { Request, Response } from 'express';
import prisma from '../utils/prismaClient';

export async function listSuppliers(req: Request, res: Response) {
  const suppliers = await prisma.supplier.findMany();
  res.json(suppliers);
}

export async function createSupplier(req: Request, res: Response) {
  const { name, contact, phone, address } = req.body;
  const supplier = await prisma.supplier.create({
    data: { name, contact, phone, address }
  });
  res.json(supplier);
}

export async function updateSupplier(req: Request, res: Response) {
  const id = Number(req.params.id);
  const { name, contact, phone, address } = req.body;
  const supplier = await prisma.supplier.update({
    where: { id },
    data: { name, contact, phone, address }
  });
  res.json(supplier);
}

export async function deleteSupplier(req: Request, res: Response) {
  const id = Number(req.params.id);
  await prisma.supplier.delete({ where: { id } });
  res.json({ success: true });
}
