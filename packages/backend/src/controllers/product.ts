export async function getProductCount(req: Request, res: Response) {
  const count = await prisma.product.count();
  res.json({ count });
}
import { Request, Response } from 'express';
import prisma from '../utils/prismaClient';

export async function listProducts(req: Request, res: Response) {
  const products = await prisma.product.findMany();
  res.json(products);
}

export async function createProduct(req: Request, res: Response) {
  const { name, sku, description, unit } = req.body;
  const product = await prisma.product.create({
    data: { name, sku, description, unit }
  });
  res.json(product);
}

export async function updateProduct(req: Request, res: Response) {
  const id = Number(req.params.id);
  const { name, sku, description, unit } = req.body;
  const product = await prisma.product.update({
    where: { id },
    data: { name, sku, description, unit }
  });
  res.json(product);
}

export async function deleteProduct(req: Request, res: Response) {
  const id = Number(req.params.id);
  await prisma.product.delete({ where: { id } });
  res.json({ success: true });
}
