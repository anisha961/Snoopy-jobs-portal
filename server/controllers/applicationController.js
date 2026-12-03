import Application from '../models/Application.js';
import Job from '../models/Job.js';
import CandidateProfile from '../models/CandidateProfile.js';
import Notification from '../models/Notification.js';

export const applyToJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const { coverNote } = req.body;

    const job = await Job.findById(jobId);
    if (!job || job.status !== 'Open') {
      return res.status(404).json({ message: 'Job is closed or does not exist' });
    }

    const existing = await Application.findOne({ jobId, candidateId: req.user._id });
    if (existing) {
      return res.status(400).json({ message: 'You have already applied to this position' });
    }

    const profile = await CandidateProfile.findOne({ userId: req.user._id });
    const resumeSnapshot = req.body.resumeUrl || profile?.resumeUrl;
    if (!resumeSnapshot) {
      return res.status(400).json({ message: 'Please upload a resume to your profile before applying' });
    }

    const application = await Application.create({
      jobId,
      candidateId: req.user._id,
      resumeSnapshot,
      coverNote
    });

    await Notification.create({
      userId: job.recruiterId,
      message: `New application received from ${req.user.name} for "${job.title}".`
    });

    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyApplications = async (req, res) => {
  try {
    const apps = await Application.find({ candidateId: req.user._id })
      .populate({ path: 'jobId', populate: { path: 'companyId', select: 'name' } })
      .sort({ createdAt: -1 });
    res.json(apps);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getJobApplicants = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    if (job.recruiterId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to view applicants for this job' });
    }

    const applicants = await Application.find({ jobId: req.params.jobId })
      .populate('candidateId', 'name email')
      .lean();

    const enriched = await Promise.all(
      applicants.map(async (app) => {
        const profile = await CandidateProfile.findOne({ userId: app.candidateId._id });
        return { ...app, candidateProfile: profile };
      })
    );

    res.json(enriched);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateApplicationStatus = async (req, res) => {
  try {
    const { status, recruiterNotes } = req.body;
    const application = await Application.findById(req.params.id).populate('jobId');
    if (!application) return res.status(404).json({ message: 'Application not found' });

    if (application.jobId.recruiterId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this application' });
    }

    if (status) application.status = status;
    if (recruiterNotes !== undefined) application.recruiterNotes = recruiterNotes;
    await application.save();

    await Notification.create({
      userId: application.candidateId,
      message: `Your application status for "${application.jobId.title}" was updated to: ${application.status}.`
    });

    res.json(application);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};