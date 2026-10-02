import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 80 },
    category: { type: String, trim: true, default: '' },
    level: { type: String, trim: true, default: '' }
  },
  { timestamps: true }
);

export default mongoose.model('Skill', skillSchema);
