import { Router } from 'express';
import { getProfile, updateProfile, updatePassword, updateAvatar } from '../controllers/user.controller';
import { authenticate } from '../middleware/auth';

const router = Router();

// All routes require authentication
router.use(authenticate);

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.put('/password', updatePassword);
router.put('/avatar', updateAvatar);

export default router;
