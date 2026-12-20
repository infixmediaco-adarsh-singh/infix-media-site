import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true, maxlength: 2000 },
    author: { type: String, trim: true, default: 'Admin' },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 200 },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    company: { type: String, trim: true, maxlength: 150, default: '' },
    jobTitle: { type: String, trim: true, maxlength: 120, default: '' },
    websiteOrSocial: { type: String, trim: true, maxlength: 300, default: '' },
    services: {
      type: [String],
      required: true,
      validate: {
        validator: (v) => Array.isArray(v) && v.length > 0,
        message: 'At least one service is required',
      },
    },
    projectType: {
      type: String,
      enum: ['new', 'existing'],
      default: 'new',
    },
    description: { type: String, required: true, trim: true, maxlength: 3000 },
    budgetRange: { type: String, trim: true, maxlength: 50, default: '' },
    startDate: { type: Date, default: null },
    deadline: { type: Date, default: null },
    referralSource: { type: String, trim: true, maxlength: 100, default: '' },
    contactMethod: {
      type: String,
      enum: ['call', 'whatsapp', 'email'],
      default: 'email',
    },
    bestTime: { type: String, trim: true, maxlength: 100, default: '' },
    briefLink: { type: String, trim: true, maxlength: 500, default: '' },
    consent: { type: Boolean, required: true },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'In Discussion', 'Won', 'Lost'],
      default: 'New',
      index: true,
    },
    notes: [noteSchema],
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (_doc, ret) => {
        delete ret.__v;
        return ret;
      },
    },
  }
);

enquirySchema.index({ createdAt: -1 });
enquirySchema.index({ name: 'text', email: 'text', company: 'text' });

export default mongoose.model('Enquiry', enquirySchema);
