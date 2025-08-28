import { Router, Request, Response } from 'express';
import * as customerController from '../controllers/customer';

const router: ReturnType<typeof Router> = Router();

router.get('/', (req: Request, res: Response) => customerController.listCustomers(req, res));
router.get('/count', (req: Request, res: Response) => customerController.getCustomerCount(req, res));
router.post('/', (req: Request, res: Response) => customerController.createCustomer(req, res));
router.put('/:id', (req: Request, res: Response) => customerController.updateCustomer(req, res));
router.delete('/:id', (req: Request, res: Response) => customerController.deleteCustomer(req, res));

export default router;
