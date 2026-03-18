import mongoose from 'mongoose';

const policySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    premiumPerYear: { type: Number, required: true, min: 0 },
    coverageAmount: { type: Number, required: true, min: 0 },
    durationYears: { type: Number, required: true, min: 0 },
    eligibility: { type: String, required: true, trim: true },
    benefits: { type: [String], default: [] },
    category: { type: String, default: 'general', trim: true }
  },
  { timestamps: true }
);

export const Policy = mongoose.model('Policy', policySchema);

