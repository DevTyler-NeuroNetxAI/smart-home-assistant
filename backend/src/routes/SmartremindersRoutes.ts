import { Router } from 'express';
import SmartremindersController from '../controllers/SmartremindersController';

const router = Router();

router.get('/', SmartremindersController.getAll);
router.get('/:id', SmartremindersController.getById);
router.post('/', SmartremindersController.create);
router.put('/:id', SmartremindersController.update);
router.delete('/:id', SmartremindersController.delete);

export default router;
