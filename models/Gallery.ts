import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IGallery extends Document {
  title: string;
  description?: string;
  category: string;
  imageUrl: string;
  imagePublicId?: string;
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const GallerySchema = new Schema<IGallery>(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    description: { type: String, trim: true, maxlength: 500 },
    category: {
      type: String,
      trim: true,
      default: "Clinic Interior",
      index: true,
    },
    imageUrl: { type: String, required: true, trim: true },
    imagePublicId: { type: String, trim: true },
    order: { type: Number, default: 0, index: true },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export const Gallery: Model<IGallery> =
  mongoose.models.Gallery || mongoose.model<IGallery>("Gallery", GallerySchema);
