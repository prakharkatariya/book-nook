import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { User } from '../models/User';
import { signAccessToken } from '../utils/jwt';

const SALT_ROUNDS = 10;

export const register = async (req: Request, res: Response) => {
  try {
    const { username, email, password } = req.body as { username: string; email: string; password: string };
    if (!username || !email || !password) {
      return res.status(400).json({ success: false, message: 'Username, email, and password are required' });
    }
    const exists = await User.findOne({ $or: [{ username }, { email }] });
    if (exists) return res.status(409).json({ success: false, message: 'Username or email already in use' });

    // password is already client-hashed (SHA-256). We still bcrypt it server-side.
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    const user = await User.create({ username, email, passwordHash });

    return res.status(201).json({
      success: true,
      message: 'User registered',
      data: { id: user._id, username: user.username, email: user.email }
    });
  } catch (e: any) {
    return res.status(500).json({ success: false, message: 'Internal error', error: e.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body as { username: string; password: string };
    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Username and password are required' });
    }
    const user = await User.findOne({ username });
    if (!user) return res.status(401).json({ success: false, message: 'Invalid credentials' });

    // Compare with bcrypt. 'password' is client-hashed already; we compare the bcrypt of it.
    const ok = await bcrypt.compare(password, user.passwordHash); 
    if (!ok) return res.status(401).json({ success: false, message: 'Invalid credentials' });

    const token = signAccessToken({ sub: String(user._id), username: user.username });

    return res.status(200).json({
      success: true,
      message: 'Logged in',
      data: { token, user: { id: user._id, username: user.username, email: user.email } }
    });
  } catch (e: any) {
    return res.status(500).json({ success: false, message: 'Internal error', error: e.message });
  }
};
