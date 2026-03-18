import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { signToken } from '../utils/jwt.js';

export async function register(req, res) {
  try {
    const username = String(req.body?.username ?? '').trim();
    const password = String(req.body?.password ?? '');

    if (username.length < 3) return res.status(400).json({ message: 'Username is required' });
    if (password.length < 6) return res.status(400).json({ message: 'Password is required' });

    const existing = await User.findOne({ username }).lean();
    if (existing) return res.status(409).json({ message: 'Username already exists' });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, passwordHash });

    const token = signToken({ sub: String(user._id), username: user.username });
    return res.status(201).json({ token, user: { id: String(user._id), username: user.username } });
  } catch {
    return res.status(500).json({ message: 'Server error' });
  }
}

export async function login(req, res) {
  try {
    const username = String(req.body?.username ?? '').trim();
    const password = String(req.body?.password ?? '');

    if (!username || !password) return res.status(400).json({ message: 'Invalid input' });

    const user = await User.findOne({ username });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

    const token = signToken({ sub: String(user._id), username: user.username });
    return res.json({ token, user: { id: String(user._id), username: user.username } });
  } catch {
    return res.status(500).json({ message: 'Server error' });
  }
}