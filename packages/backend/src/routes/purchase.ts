import { Router, Request, Response } from 'express';
import * as purchaseController from '../controllers/purchase';

const router: ReturnType<typeof Router> = Router();

router.get('/', (req: Request, res: Response) => purchaseController.listPurchases(req, res));
router.post('/', (req: Request, res: Response) => purchaseController.createPurchase(req, res));
router.put('/:id', (req: Request, res: Response) => purchaseController.updatePurchase(req, res));
router.delete('/:id', (req: Request, res: Response) => purchaseController.deletePurchase(req, res));

export default router;
