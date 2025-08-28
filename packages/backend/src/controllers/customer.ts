export async function getCustomerCount(req: Request, res: Response) {
  const count = await prisma.customer.count();
  res.json({ count });
}
import { Request, Response } from 'express';
import prisma from '../utils/prismaClient';

export async function listCustomers(req: Request, res: Response) {
  const customers = await prisma.customer.findMany();
  res.json(customers);
}

export async function createCustomer(req: Request, res: Response) {
  const { name, contact, phone, address } = req.body;
  const customer = await prisma.customer.create({
    data: { name, contact, phone, address }
  });
  res.json(customer);
}

export async function updateCustomer(req: Request, res: Response) {
  const id = Number(req.params.id);
  const { name, contact, phone, address } = req.body;
  const customer = await prisma.customer.update({
    where: { id },
    data: { name, contact, phone, address }
  });
  res.json(customer);
}

export async function deleteCustomer(req: Request, res: Response) {
  const id = Number(req.params.id);
  await prisma.customer.delete({ where: { id } });
  res.json({ success: true });
}
