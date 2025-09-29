import { Router } from 'express';
import { register, login } from '../controllers/authController';
import { requireAuth } from '../middleware/auth';

const router = Router();
router.post('/register', register);
router.post('/login', login);
router.post('/', requireAuth);
router.put('/:id', requireAuth);
router.delete('/:id', requireAuth);

export default router;
