import { Router } from 'express';
import PersonaldashboardController from '../controllers/PersonaldashboardController';

const router = Router();

router.get('/', PersonaldashboardController.getAll);
router.get('/:id', PersonaldashboardController.getById);
router.post('/', PersonaldashboardController.create);
router.put('/:id', PersonaldashboardController.update);
router.delete('/:id', PersonaldashboardController.delete);

export default router;
