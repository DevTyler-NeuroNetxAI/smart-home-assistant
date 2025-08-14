import { Router } from 'express';
import HabittrackingController from '../controllers/HabittrackingController';

const router = Router();

router.get('/', HabittrackingController.getAll);
router.get('/:id', HabittrackingController.getById);
router.post('/', HabittrackingController.create);
router.put('/:id', HabittrackingController.update);
router.delete('/:id', HabittrackingController.delete);

export default router;
