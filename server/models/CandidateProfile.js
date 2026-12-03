import mongoose from 'mongoose';

const candidateProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  phone: { type: String, default: '' },
  education: { type: String, default: '' },
  skills: [{ type: String }],
  experience: { type: String, default: '' },
  resumeUrl: { type: String, default: '' },
  links: {
    github: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    portfolio: { type: String, default: '' }
  }
}, { timestamps: true });

export default mongoose.model('CandidateProfile', candidateProfileSchema);