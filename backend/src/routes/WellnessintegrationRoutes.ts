import { Router } from 'express';
import WellnessintegrationController from '../controllers/WellnessintegrationController';

const router = Router();

router.get('/', WellnessintegrationController.getAll);
router.get('/:id', WellnessintegrationController.getById);
router.post('/', WellnessintegrationController.create);
router.put('/:id', WellnessintegrationController.update);
router.delete('/:id', WellnessintegrationController.delete);

export default router;
