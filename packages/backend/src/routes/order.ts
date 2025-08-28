import { Router, Request, Response } from 'express';
import * as orderController from '../controllers/order';

const router: ReturnType<typeof Router> = Router();

router.get('/', (req: Request, res: Response) => orderController.listOrders(req, res));
router.get('/count', (req: Request, res: Response) => orderController.getOrderCount(req, res));
router.post('/', (req: Request, res: Response) => orderController.createOrder(req, res));
router.get('/:id', (req: Request, res: Response) => orderController.getOrderDetail(req, res));
router.put('/:id', (req: Request, res: Response) => orderController.updateOrder(req, res));
router.delete('/:id', (req: Request, res: Response) => orderController.deleteOrder(req, res));

export default router;
