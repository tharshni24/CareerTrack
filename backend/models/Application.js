import mongoose from 'mongoose';
import { STATUSES } from '../utils/constants.js';

const isEmail = (value) => !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const isWebUrl = (value) => {
  if (!value) return true;
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol);
  } catch {
    return false;
  }
};

const text = (max, label) => ({
  type: String,
  trim: true,
  maxlength: [max, `${label} cannot exceed ${max} characters`],
});

const applicationSchema = new mongoose.Schema(
  {
    companyName: { ...text(100, 'Company name'), required: [true, 'Company name is required'] },
    jobRole: { ...text(100, 'Job role'), required: [true, 'Job role is required'] },
    status: {
      type: String,
      enum: { values: STATUSES, message: 'Invalid status' },
      default: 'Applied',
    },
    applicationDate: {
      type: Date,
      default: Date.now,
      required: [true, 'Application date is required'],
    },
    interviewDate: Date,
    location: text(100, 'Location'),
    recruiterEmail: {
      ...text(254, 'Email'),
      validate: [isEmail, 'Enter a valid email address'],
    },
    jobLink: {
      ...text(2000, 'Job link'),
      validate: [isWebUrl, 'Enter a valid URL starting with http:// or https://'],
    },
    jobDescription: text(5000, 'Job description'),
    notes: text(1000, 'Notes'),
  },
  { timestamps: true }
);

export default mongoose.model('Application', applicationSchema);
