import mongoose from 'mongoose';

const companySchema = new mongoose.Schema({
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  website: { type: String, default: '' },
  logoUrl: { type: String, default: '' },
  verificationStatus: {
    type: String,
    enum: ['Pending', 'Verified', 'Rejected'],
    default: 'Verified'
  }
}, { timestamps: true });

export default mongoose.model('Company', companySchema);