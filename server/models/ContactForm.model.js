import mongoose from "mongoose";

const contactFormSchema = new mongoose.Schema(
  {
    fullname: {
      type: String,
      trim: true,
      required: true,
    },
    email: {
      type: String,
      trim: true,
      required: true,
      index: true,
    },
    phone: {
      type: String,
      trim: true,
      required: true,
      index: true,
    },
    subject: {
      type: String,
      trim: true,
      required: true,
    },
    message: {
      type: String,
      trim: true,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("ContactForm", contactFormSchema);
