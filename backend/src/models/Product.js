import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    id: { type: String, unique: true },
    name: String,
    tagline: String,
    category: String,
    price: String,
    badge: String,
    badgeColor: String,
    accentHue: String,
    imageSrc: String,
    videoSrc: String,
    specs: [{ key: String, value: String }],
    description: [String],
    variants: [String],
    stock: { type: Number, default: 99 },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true, versionKey: false }
);

export default mongoose.model('Product', productSchema);
