import { Router, Request, Response } from 'express';
import * as processController from '../controllers/process';

const router: ReturnType<typeof Router> = Router();

router.get('/', (req: Request, res: Response) => processController.listProcesses(req, res));
router.post('/', (req: Request, res: Response) => processController.createProcess(req, res));
router.put('/:id', (req: Request, res: Response) => processController.updateProcess(req, res));
router.delete('/:id', (req: Request, res: Response) => processController.deleteProcess(req, res));

export default router;
