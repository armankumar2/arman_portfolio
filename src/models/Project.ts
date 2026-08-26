import mongoose, { Schema, model, models } from 'mongoose';

const ProjectSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  thumbnail: { type: String, required: true },
  images: [{ type: String }],
  techStack: [{ type: String }],
  liveDemo: { type: String },
  githubRepo: { type: String },
  category: { type: String },
  featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
}, { timestamps: true });

export default models.Project || model('Project', ProjectSchema);
