import { Request, Response } from 'express';
import prisma from '../utils/prismaClient';

export async function listProcesses(req: Request, res: Response) {
  const processes = await prisma.process.findMany();
  res.json(processes);
}

export async function createProcess(req: Request, res: Response) {
  const { name } = req.body;
  const process = await prisma.process.create({
    data: { name }
  });
  res.json(process);
}

export async function updateProcess(req: Request, res: Response) {
  const id = Number(req.params.id);
  const { name } = req.body;
  const process = await prisma.process.update({
    where: { id },
    data: { name }
  });
  res.json(process);
}

export async function deleteProcess(req: Request, res: Response) {
  const id = Number(req.params.id);
  await prisma.process.delete({ where: { id } });
  res.json({ success: true });
}
