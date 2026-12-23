import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface ITreatment extends Document {
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  imageUrl?: string;
  imagePublicId?: string;
  icon: string;
  benefits: string[];
  infoSections: { heading: string; body: string }[];
  faqs: { question: string; answer: string }[];
  seoTitle?: string;
  seoDescription?: string;
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const TreatmentSchema = new Schema<ITreatment>(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    shortDescription: { type: String, required: true, trim: true, maxlength: 320 },
    description: { type: String, required: true, trim: true },
    imageUrl: { type: String, trim: true },
    imagePublicId: { type: String, trim: true },
    icon: { type: String, trim: true, default: "Stethoscope" },
    benefits: { type: [String], default: [] },
    infoSections: {
      type: [
        {
          heading: { type: String, required: true, trim: true },
          body: { type: String, required: true, trim: true },
        },
      ],
      default: [],
    },
    faqs: {
      type: [
        {
          question: { type: String, required: true, trim: true },
          answer: { type: String, required: true, trim: true },
        },
      ],
      default: [],
    },
    seoTitle: { type: String, trim: true, maxlength: 160 },
    seoDescription: { type: String, trim: true, maxlength: 320 },
    order: { type: Number, default: 0, index: true },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export const Treatment: Model<ITreatment> =
  mongoose.models.Treatment ||
  mongoose.model<ITreatment>("Treatment", TreatmentSchema);
