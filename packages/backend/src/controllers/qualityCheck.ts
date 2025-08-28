import { Request, Response } from 'express';
import prisma from '../utils/prismaClient';

export async function listQualityChecks(req: Request, res: Response) {
  const qualityChecks = await prisma.qualityCheck.findMany();
  res.json(qualityChecks);
}

export async function createQualityCheck(req: Request, res: Response) {
  const { productionTaskId, result, checkedById, checkedAt, notes } = req.body;
  const qualityCheck = await prisma.qualityCheck.create({
    data: { productionTaskId, result, checkedById, checkedAt, notes }
  });
  res.json(qualityCheck);
}

export async function updateQualityCheck(req: Request, res: Response) {
  const id = Number(req.params.id);
  const { result, checkedById, checkedAt, notes } = req.body;
  const qualityCheck = await prisma.qualityCheck.update({
    where: { id },
    data: { result, checkedById, checkedAt, notes }
  });
  res.json(qualityCheck);
}

export async function deleteQualityCheck(req: Request, res: Response) {
  const id = Number(req.params.id);
  await prisma.qualityCheck.delete({ where: { id } });
  res.json({ success: true });
}
