import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
  candidateId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  resumeSnapshot: { type: String, required: true },
  coverNote: { type: String, default: '' },
  recruiterNotes: { type: String, default: '' },
  status: {
    type: String,
    enum: ['Applied', 'Shortlisted', 'Interview', 'Rejected', 'Hired'],
    default: 'Applied'
  }
}, { timestamps: true });

applicationSchema.index({ jobId: 1, candidateId: 1 }, { unique: true });

export default mongoose.model('Application', applicationSchema);