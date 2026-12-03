import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema({
  companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
  recruiterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  type: { type: String, enum: ['Full-Time', 'Part-Time', 'Internship'], required: true },
  workMode: { type: String, enum: ['On-Site', 'Remote', 'Hybrid'], default: 'On-Site' },
  location: { type: String, required: true },
  compensation: { type: String, required: true },
  skills: [{ type: String }],
  eligibility: { type: String, default: 'Any Graduate / Undergraduate' },
  deadline: { type: Date, required: true },
  status: { type: String, enum: ['Open', 'Closed'], default: 'Open' }
}, { timestamps: true });

export default mongoose.model('Job', jobSchema);