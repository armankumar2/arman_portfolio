import mongoose, { Schema, model, models } from 'mongoose';

const TestimonialSchema = new Schema({
  name: { type: String, required: true },
  role: { type: String },
  avatar: { type: String },
  message: { type: String, required: true },
  rating: { type: Number, default: 5 },
  order: { type: Number, default: 0 },
}, { timestamps: true });

export default models.Testimonial || model('Testimonial', TestimonialSchema);
