import { Router } from 'express';
import { 
  getAllPublishedTA, 
  getTAById, 
  incrementDownload,
  getCategories
} from '../controllers/ta.controller';

const router = Router();

// Public routes
router.get('/', getAllPublishedTA);
router.get('/categories', getCategories);
router.get('/:id', getTAById);
router.post('/:id/download', incrementDownload);

export default router;
