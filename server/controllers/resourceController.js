import mongoose from 'mongoose';

const projectFields = ['title', 'description', 'techStack', 'githubUrl', 'liveUrl', 'imageUrl', 'featured'];
const skillFields = ['name', 'category', 'level'];

const pickFields = (body, fields) => fields.reduce((result, field) => {
  if (body[field] !== undefined) result[field] = body[field];
  return result;
}, {});

const validateId = (id, res) => {
  if (!mongoose.isValidObjectId(id)) {
    res.status(400).json({ success: false, message: 'Invalid resource id' });
    return false;
  }
  return true;
};

export const listResources = (Model) => async (req, res) => {
  const page = Math.max(Number.parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || 10, 1), 100);
  const filter = req.query.owner && mongoose.isValidObjectId(req.query.owner)
    ? { owner: req.query.owner }
    : {};

  const [data, totalResults] = await Promise.all([
    Model.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    Model.countDocuments(filter)
  ]);

  return res.json({
    success: true,
    page,
    totalPages: Math.ceil(totalResults / limit),
    totalResults,
    data
  });
};

export const getResource = (Model) => async (req, res) => {
  if (!validateId(req.params.id, res)) return;
  const resource = await Model.findById(req.params.id).lean();
  if (!resource) return res.status(404).json({ success: false, message: 'Resource not found' });
  return res.json({ success: true, data: resource });
};

export const createResource = (Model, fields, requiredFields) => async (req, res) => {
  const values = pickFields(req.body, fields);
  const missingField = requiredFields.find((field) => {
    const value = values[field];
    return value === undefined || value === null || (typeof value === 'string' && !value.trim());
  });

  if (missingField) {
    return res.status(400).json({ success: false, message: `${missingField} is required` });
  }

  const resource = await Model.create({ ...values, owner: req.user._id });
  return res.status(201).json({ success: true, data: resource });
};

export const updateResource = (Model, fields) => async (req, res) => {
  if (!validateId(req.params.id, res)) return;
  const resource = await Model.findById(req.params.id);
  if (!resource) return res.status(404).json({ success: false, message: 'Resource not found' });
  if (resource.owner.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success: false, message: 'You do not own this resource' });
  }

  const values = pickFields(req.body, fields);
  if (Object.keys(values).length === 0) {
    return res.status(400).json({ success: false, message: 'No editable fields provided' });
  }

  Object.assign(resource, values);
  await resource.save();
  return res.json({ success: true, data: resource });
};

export const deleteResource = (Model) => async (req, res) => {
  if (!validateId(req.params.id, res)) return;
  const resource = await Model.findById(req.params.id);
  if (!resource) return res.status(404).json({ success: false, message: 'Resource not found' });
  if (resource.owner.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success: false, message: 'You do not own this resource' });
  }

  await resource.deleteOne();
  return res.json({ success: true, message: 'Resource deleted' });
};

export const listFeaturedProjects = (Project) => async (_req, res) => {
  const data = await Project.find({ featured: true }).sort({ createdAt: -1 }).lean();
  return res.json({ success: true, data });
};

export { projectFields, skillFields };
