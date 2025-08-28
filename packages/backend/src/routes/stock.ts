import { Router, Request, Response } from 'express';
import * as stockController from '../controllers/stock';

const router: ReturnType<typeof Router> = Router();

router.get('/', (req: Request, res: Response) => stockController.listStocks(req, res));
router.post('/in', (req: Request, res: Response) => stockController.stockIn(req, res));
router.post('/out', (req: Request, res: Response) => stockController.stockOut(req, res));
router.post('/move', (req: Request, res: Response) => stockController.stockMove(req, res));

export default router;
