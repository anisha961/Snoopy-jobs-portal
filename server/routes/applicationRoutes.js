import express from 'express';
import { applyToJob, getMyApplications, getJobApplicants, updateApplicationStatus } from '../controllers/applicationController.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();
router.post('/:jobId', protect, authorizeRoles('Candidate'), applyToJob);
router.get('/my', protect, authorizeRoles('Candidate'), getMyApplications);
router.get('/job/:jobId', protect, authorizeRoles('Recruiter'), getJobApplicants);
router.put('/:id/status', protect, authorizeRoles('Recruiter'), updateApplicationStatus);

export default router;