import Project from '../models/Project.js';
import Skill from '../models/Skill.js';
import User from '../models/User.js';

export const getPortfolio = async (req, res) => {
  const user = await User.findOne({ username: req.params.username })
    .select('username title bio avatar socialLinks')
    .lean();

  if (!user) {
    return res.status(404).json({ success: false, message: 'Portfolio not found' });
  }

  const [projects, skills] = await Promise.all([
    Project.find({ owner: user._id }).sort({ featured: -1, createdAt: -1 }).lean(),
    Skill.find({ owner: user._id }).sort({ createdAt: -1 }).lean()
  ]);

  return res.json({
    success: true,
    data: { profile: user, projects, skills }
  });
};
