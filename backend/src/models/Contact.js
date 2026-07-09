import mongoose from 'mongoose'

const contactSchema = new mongoose.Schema(
  {
    name:    { type: String, required: true },
    email:   { type: String, required: true },
    subject: { type: String, default: '' },
    message: { type: String, required: true },
    type:    { type: String, default: 'General' },
    read:    { type: Boolean, default: false },
  },
  { timestamps: true, versionKey: false }
)

export default mongoose.model('Contact', contactSchema)
