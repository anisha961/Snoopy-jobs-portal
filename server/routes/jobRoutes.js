import express from 'express';
import { getJobs, getJobById, createJob, getMyJobs, updateJob, deleteJob } from '../controllers/jobController.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();
router.get('/', getJobs);
router.get('/my-jobs', protect, authorizeRoles('Recruiter'), getMyJobs);
router.get('/:id', getJobById);
router.post('/', protect, authorizeRoles('Recruiter'), createJob);
router.put('/:id', protect, authorizeRoles('Recruiter', 'Admin'), updateJob);
router.delete('/:id', protect, authorizeRoles('Recruiter', 'Admin'), deleteJob);

export default router;