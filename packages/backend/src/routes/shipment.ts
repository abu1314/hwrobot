import { Router, Request, Response } from 'express';
import * as shipmentController from '../controllers/shipment';

const router: ReturnType<typeof Router> = Router();

router.get('/', (req: Request, res: Response) => shipmentController.listShipments(req, res));
router.post('/', (req: Request, res: Response) => shipmentController.createShipment(req, res));
router.put('/:id', (req: Request, res: Response) => shipmentController.updateShipment(req, res));
router.delete('/:id', (req: Request, res: Response) => shipmentController.deleteShipment(req, res));

export default router;
