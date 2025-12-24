import { Router } from 'express';
import { verifyToken, requireAdmin } from '../middleware/auth';

const router = Router();

// Protected admin test route
router.get('/', verifyToken, requireAdmin, (req, res) => {
  res.json({ message: 'Admin route accessible' });
});

export default router;
