import { Router, Request, Response } from 'express';
import * as qualityCheckController from '../controllers/qualityCheck';

const router: ReturnType<typeof Router> = Router();

router.get('/', (req: Request, res: Response) => qualityCheckController.listQualityChecks(req, res));
router.post('/', (req: Request, res: Response) => qualityCheckController.createQualityCheck(req, res));
router.put('/:id', (req: Request, res: Response) => qualityCheckController.updateQualityCheck(req, res));
router.delete('/:id', (req: Request, res: Response) => qualityCheckController.deleteQualityCheck(req, res));

export default router;
