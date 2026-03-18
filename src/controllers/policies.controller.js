import { Policy } from '../models/Policy.js';

export async function listPolicies(_req, res) {
  const policies = await Policy.find().sort({ createdAt: -1 }).lean();
  return res.json(policies.map(toDto));
}

export async function getPolicy(req, res) {
  const policy = await Policy.findById(req.params.id).lean();
  if (!policy) return res.status(404).json({ message: 'Not found' });
  return res.json(toDto(policy));
}

export async function createPolicy(req, res) {
  const created = await Policy.create(req.body);
  return res.status(201).json(toDto(created.toObject()));
}

export async function updatePolicy(req, res) {
  const updated = await Policy.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  }).lean();
  if (!updated) return res.status(404).json({ message: 'Not found' });
  return res.json(toDto(updated));
}

export async function deletePolicy(req, res) {
  const policy = await Policy.findByIdAndDelete(req.params.id);
  if (!policy) return res.status(404).json({ message: 'Not found' });
  return res.json({ ok: true });
}

function toDto(p) {
  return {
    id: String(p._id),
    name: p.name,
    premiumPerYear: p.premiumPerYear,
    coverageAmount: p.coverageAmount,
    durationYears: p.durationYears,
    eligibility: p.eligibility,
    benefits: Array.isArray(p.benefits) ? p.benefits : [],
    category: p.category ?? 'general',
    createdAt: p.createdAt,
    updatedAt: p.updatedAt
  };
}