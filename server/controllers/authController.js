import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const createToken = (userId) => jwt.sign({ userId }, process.env.JWT_SECRET, {
  expiresIn: process.env.JWT_EXPIRES_IN || '7d'
});

const validateCredentials = ({ username, email, password }, includeUsername = false) => {
  if (includeUsername && (!username || username.trim().length < 3)) {
    return 'Username must be at least 3 characters';
  }
  if (!email || !emailPattern.test(email)) return 'A valid email is required';
  if (!password || password.length < 8) return 'Password must be at least 8 characters';
  return null;
};

export const register = async (req, res) => {
  try {
    const { username, email, password, title = '', bio = '', avatar = '', socialLinks = {} } = req.body;
    const validationMessage = validateCredentials({ username, email, password }, true);

    if (validationMessage) {
      return res.status(400).json({ success: false, message: validationMessage });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedUsername = username.trim();
    const existingUser = await User.findOne({
      $or: [{ email: normalizedEmail }, { username: normalizedUsername }]
    });

    if (existingUser) {
      const field = existingUser.email === normalizedEmail ? 'email' : 'username';
      return res.status(409).json({ success: false, message: `A user with that ${field} already exists` });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await User.create({
      username: normalizedUsername,
      email: normalizedEmail,
      password: hashedPassword,
      title,
      bio,
      avatar,
      socialLinks
    });

    return res.status(201).json({
      success: true,
      token: createToken(user._id.toString()),
      user: user.toPublicJSON()
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: 'Username or email already exists' });
    }
    return res.status(500).json({ success: false, message: 'Unable to register user' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const validationMessage = validateCredentials({ email, password });

    if (validationMessage) {
      return res.status(400).json({ success: false, message: validationMessage });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');
    const passwordMatches = user && await bcrypt.compare(password, user.password);

    if (!passwordMatches) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    return res.json({
      success: true,
      token: createToken(user._id.toString()),
      user: user.toPublicJSON()
    });
  } catch (_error) {
    return res.status(500).json({ success: false, message: 'Unable to log in' });
  }
};

export const me = async (req, res) => {
  return res.json({ success: true, user: req.user.toPublicJSON() });
};
