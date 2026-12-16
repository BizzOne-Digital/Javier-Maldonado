import mongoose, { Schema, Document, Model } from "mongoose";

export interface IResource extends Document {
  slug: string;
  fileUrl: string;
  publicId: string;
  downloadCount: number;
  published: boolean;
  category: "market" | "guide";
  image?: string;
  /** Guide sent by the home-page form (only one guide is the default). */
  isDefaultGuide?: boolean;
  en: { title: string; description: string };
  es: { title: string; description: string };
  createdAt: Date;
  updatedAt: Date;
}

const ResourceSchema = new Schema<IResource>(
  {
    slug: { type: String, required: true, unique: true },
    fileUrl: { type: String, required: true },
    publicId: String,
    downloadCount: { type: Number, default: 0 },
    published: { type: Boolean, default: false },
    category: { type: String, enum: ["market", "guide"], default: "guide" },
    image: String,
    isDefaultGuide: { type: Boolean, default: false },
    en: { title: String, description: String },
    es: { title: String, description: String },
  },
  { timestamps: true }
);

const Resource: Model<IResource> =
  mongoose.models.Resource || mongoose.model<IResource>("Resource", ResourceSchema);

export default Resource;
