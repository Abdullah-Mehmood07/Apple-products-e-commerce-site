import mongoose from 'mongoose';

const cartSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    items: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        variant: String,
        qty: Number,
      },
    ],
  },
  { timestamps: true, versionKey: false }
);

export default mongoose.model('Cart', cartSchema);
