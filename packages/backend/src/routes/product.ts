import { Router, Request, Response } from 'express';
import * as productController from '../controllers/product';

const router: ReturnType<typeof Router> = Router();

router.get('/', (req: Request, res: Response) => productController.listProducts(req, res));
router.get('/count', (req: Request, res: Response) => productController.getProductCount(req, res));
router.post('/', (req: Request, res: Response) => productController.createProduct(req, res));
router.put('/:id', (req: Request, res: Response) => productController.updateProduct(req, res));
router.delete('/:id', (req: Request, res: Response) => productController.deleteProduct(req, res));

export default router;
