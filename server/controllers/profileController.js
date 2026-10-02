const profileFields = ['title', 'bio', 'avatar', 'socialLinks'];

export const updateProfile = async (req, res) => {
  const updates = {};

  profileFields.forEach((field) => {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  });

  if (updates.socialLinks !== undefined && (typeof updates.socialLinks !== 'object' || updates.socialLinks === null || Array.isArray(updates.socialLinks))) {
    return res.status(400).json({ success: false, message: 'socialLinks must be an object' });
  }

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ success: false, message: 'No profile fields provided' });
  }

  Object.assign(req.user, updates);
  await req.user.save();

  return res.json({ success: true, user: req.user.toPublicJSON() });
};
