import express from 'express';
import {
  getCandidateProfile, updateCandidateProfile,
  getMyCompany, upsertCompany,
  getNotifications, markNotificationsRead,
  getAdminOverview, toggleUserStatus
} from '../controllers/profileController.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';
import { uploadResume } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.get('/candidate', protect, authorizeRoles('Candidate'), getCandidateProfile);
router.put('/candidate', protect, authorizeRoles('Candidate'), uploadResume.single('resume'), updateCandidateProfile);

router.get('/company', protect, authorizeRoles('Recruiter'), getMyCompany);
router.put('/company', protect, authorizeRoles('Recruiter'), upsertCompany);

router.get('/notifications', protect, getNotifications);
router.put('/notifications/read', protect, markNotificationsRead);

router.get('/admin/overview', protect, authorizeRoles('Admin'), getAdminOverview);
router.put('/admin/users/:id/toggle', protect, authorizeRoles('Admin'), toggleUserStatus);

export default router;