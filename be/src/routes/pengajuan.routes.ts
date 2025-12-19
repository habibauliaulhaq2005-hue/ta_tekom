import { Router } from 'express';
import { 
  createPengajuan, 
  getUserPengajuan, 
  getPengajuanById, 
  updatePengajuan, 
  deletePengajuan 
} from '../controllers/pengajuan.controller';
import { authenticate } from '../middleware/auth';
import upload from '../config/multer';

const router = Router();

// All routes require authentication
router.use(authenticate);

router.post('/', upload.single('file'), createPengajuan);
router.get('/', getUserPengajuan);
router.get('/:id', getPengajuanById);
router.put('/:id', updatePengajuan);
router.delete('/:id', deletePengajuan);

export default router;
