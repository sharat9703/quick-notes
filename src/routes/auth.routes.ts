import { Router } from 'express';
import { mockLogin } from '../controllers/auth.controller';

const router = Router();

router.post('/mock-login', mockLogin);

export default router;
