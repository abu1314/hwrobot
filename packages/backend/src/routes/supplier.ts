import { Router, Request, Response } from 'express';
import * as supplierController from '../controllers/supplier';

const router: ReturnType<typeof Router> = Router();

router.get('/', (req: Request, res: Response) => supplierController.listSuppliers(req, res));
router.get('/count', (req: Request, res: Response) => supplierController.getSupplierCount(req, res));
router.post('/', (req: Request, res: Response) => supplierController.createSupplier(req, res));
router.put('/:id', (req: Request, res: Response) => supplierController.updateSupplier(req, res));
router.delete('/:id', (req: Request, res: Response) => supplierController.deleteSupplier(req, res));

export default router;
