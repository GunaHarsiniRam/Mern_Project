const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Job title is required'],
    trim: true
  },
  company: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Job description is required']
  },
  requirements: [{
    type: String,
    required: true
  }],
  skillsRequired: [{
    type: String,
    required: true
  }],
  jobType: {
    type: String,
    enum: ['Full-time', 'Part-time', 'Remote', 'Contract'],
    required: true
  },
  location: {
    type: String,
    required: [true, 'Location is required']
  },
  salary: {
    min: Number,
    max: Number,
    currency: {
      type: String,
      default: 'USD'
    }
  },
  salaryRange: String,
  accessibilityFeatures: [{
    type: String,
    enum: [
      'Visual impairment',
      'Hearing impairment',
      'Wheelchair accessible',
      'Neurodivergent friendly',
      'Remote work',
      'Screen reader compatible',
      'Sign language support',
      'Flexible hours',
      'Assistive technology support'
    ]
  }],
  benefits: [String],
  applicationDeadline: Date,
  isActive: {
    type: Boolean,
    default: true
  },
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  applicants: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    appliedAt: {
      type: Date,
      default: Date.now
    },
    status: {
      type: String,
      enum: ['pending', 'reviewed', 'shortlisted', 'rejected'],
      default: 'pending'
    }
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

jobSchema.index({ title: 'text', company: 'text', description: 'text' });

module.exports = mongoose.model('Job', jobSchema);