import mongoose, { Schema, model, models } from 'mongoose';

const SkillSchema = new Schema({
  name: { type: String, required: true },
  icon: { type: String }, // Can be an icon name from react-icons
  category: { type: String }, // e.g., 'AI Tools', 'Frontend', 'Backend'
  proficiency: { type: Number }, // 0-100
  order: { type: Number, default: 0 },
}, { timestamps: true });

export default models.Skill || model('Skill', SkillSchema);
