import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IDoctor extends Document {
  name: string;
  slug: string;
  qualification: string;
  specialisation: string;
  bio: string;
  imageUrl?: string;
  imagePublicId?: string;
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const DoctorSchema = new Schema<IDoctor>(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    qualification: { type: String, required: true, trim: true, maxlength: 200 },
    specialisation: { type: String, required: true, trim: true, maxlength: 200 },
    bio: { type: String, required: true, trim: true },
    imageUrl: { type: String, trim: true },
    imagePublicId: { type: String, trim: true },
    order: { type: Number, default: 0, index: true },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export const Doctor: Model<IDoctor> =
  mongoose.models.Doctor || mongoose.model<IDoctor>("Doctor", DoctorSchema);
