import CandidateProfile from '../models/CandidateProfile.js';
import Company from '../models/Company.js';
import Notification from '../models/Notification.js';
import User from '../models/User.js';
import Job from '../models/Job.js';

export const getCandidateProfile = async (req, res) => {
  const profile = await CandidateProfile.findOne({ userId: req.user._id }).populate('userId', 'name email');
  res.json(profile);
};

export const updateCandidateProfile = async (req, res) => {
  try {
    const updates = { ...req.body };
    if (typeof updates.skills === 'string') {
      updates.skills = updates.skills.split(',').map((s) => s.trim()).filter(Boolean);
    }
    if (req.file) {
      updates.resumeUrl = `/uploads/${req.file.filename}`;
    }

    const profile = await CandidateProfile.findOneAndUpdate(
      { userId: req.user._id },
      updates,
      { new: true, upsert: true }
    );
    res.json(profile);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getMyCompany = async (req, res) => {
  const company = await Company.findOne({ ownerId: req.user._id });
  res.json(company);
};

export const upsertCompany = async (req, res) => {
  try {
    const company = await Company.findOneAndUpdate(
      { ownerId: req.user._id },
      { ...req.body, ownerId: req.user._id },
      { new: true, upsert: true }
    );
    res.json(company);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getNotifications = async (req, res) => {
  const notes = await Notification.find({ userId: req.user._id }).sort({ createdAt: -1 });
  res.json(notes);
};

export const markNotificationsRead = async (req, res) => {
  await Notification.updateMany({ userId: req.user._id, readAt: null }, { readAt: new Date() });
  res.json({ message: 'All notifications marked as read' });
};

export const getAdminOverview = async (req, res) => {
  const users = await User.find().select('-passwordHash');
  const companies = await Company.find().populate('ownerId', 'name email');
  const jobs = await Job.find().populate('companyId', 'name');
  res.json({ users, companies, jobs });
};

export const toggleUserStatus = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  user.isActive = !user.isActive;
  await user.save();
  res.json(user);
};