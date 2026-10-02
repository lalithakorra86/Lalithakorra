import ContactMessage from '../models/ContactMessage.js';
import User from '../models/User.js';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const createContactMessage = async (req, res) => {
  const { toUsername, name, email, message } = req.body;

  if (!toUsername || !name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({ success: false, message: 'toUsername, name, email, and message are required' });
  }
  if (!emailPattern.test(email.trim())) {
    return res.status(400).json({ success: false, message: 'A valid email is required' });
  }

  const user = await User.findOne({ username: toUsername.trim() }).select('_id');
  if (!user) {
    return res.status(404).json({ success: false, message: 'Portfolio owner not found' });
  }

  await ContactMessage.create({
    toUser: user._id,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    message: message.trim()
  });

  return res.status(201).json({ success: true, message: 'Message sent successfully' });
};
