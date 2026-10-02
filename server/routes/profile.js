import { Router } from 'express';
import { updateProfile } from '../controllers/profileController.js';
import auth from '../middleware/auth.js';

const router = Router();

router.put('/', auth, updateProfile);

export default router;
