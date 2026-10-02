import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, required: true, trim: true, maxlength: 2000 },
    techStack: { type: [String], default: [] },
    githubUrl: { type: String, trim: true, default: '' },
    liveUrl: { type: String, trim: true, default: '' },
    imageUrl: { type: String, trim: true, default: '' },
    featured: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model('Project', projectSchema);
