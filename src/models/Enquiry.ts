import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";
import { siteConfig } from "@/config/site";

const EnquirySchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 80,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      minlength: 7,
      maxlength: 20,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 120,
    },
    businessType: {
      type: String,
      required: true,
      enum: [...siteConfig.contactForm.businessTypes],
    },
    budgetRange: {
      type: String,
      required: true,
      enum: [...siteConfig.contactForm.budgetRanges],
    },
    details: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 2000,
    },
    sourceIpHash: {
      type: String,
      default: "",
    },
    userId: {
      type: String,
      default: null,
    },
    status: {
      type: String,
      enum: ["new", "contacted", "archived"],
      default: "new",
    },
  },
  {
    timestamps: true,
  }
);

EnquirySchema.index({ createdAt: -1 });
EnquirySchema.index({ email: 1, createdAt: -1 });

export type EnquiryDocument = InferSchemaType<typeof EnquirySchema>;

export const Enquiry: Model<EnquiryDocument> =
  (mongoose.models.Enquiry as Model<EnquiryDocument> | undefined) ??
  mongoose.model<EnquiryDocument>("Enquiry", EnquirySchema);
