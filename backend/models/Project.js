import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, required: true, trim: true, maxlength: 1000 },
    technologies: { type: [String], default: [] },
    image: { type: String, default: '' },
    githubUrl: { type: String, default: '' },
    liveUrl: { type: String, default: '' },
    status: { type: String, enum: ['Deployed', 'In Development'], default: 'In Development' },
  },
  { timestamps: true },
)

export default mongoose.model('Project', projectSchema)
