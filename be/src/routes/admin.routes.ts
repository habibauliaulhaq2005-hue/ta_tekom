import { Router } from 'express';
import { 
  getAllPendingPengajuan, 
  approvePengajuan, 
  rejectPengajuan,
  getAllUsers,
  getStatistics,
  deleteUser,
  deletePublishedTA
} from '../controllers/admin.controller';
import { authenticate } from '../middleware/auth';
import { requireAdmin } from '../middleware/roleCheck';

const router = Router();

// All routes require authentication and admin role
router.use(authenticate);
router.use(requireAdmin);

router.get('/pengajuan', getAllPendingPengajuan);
router.put('/pengajuan/:id/approve', approvePengajuan);
router.put('/pengajuan/:id/reject', rejectPengajuan);
router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);
router.get('/statistics', getStatistics);
router.delete('/ta/:id', deletePublishedTA);

export default router;
