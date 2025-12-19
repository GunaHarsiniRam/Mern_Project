const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Company name is required'],
    unique: true,
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Company description is required']
  },
  website: {
    type: String,
    validate: {
      validator: function(v) {
        return /^https?:\/\/.+/.test(v);
      },
      message: 'Please enter a valid URL'
    }
  },
  location: {
    headquarters: String,
    offices: [String]
  },
  size: {
    type: String,
    enum: ['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'],
    required: true
  },
  industry: {
    type: String,
    required: true
  },
  accessibilityRating: {
    type: Number,
    min: 1,
    max: 5,
    required: true
  },
  accessibilityFeatures: [{
    type: String,
    enum: [
      'Wheelchair Accessible',
      'Remote Work Available',
      'Has Sign-Language Interpreter',
      'Screen Reader Compatible',
      'Flexible Working Hours',
      'Assistive Technology Support',
      'Accessible Parking',
      'Elevator Access',
      'Braille Signage',
      'Audio Visual Alarms'
    ]
  }],
  inclusionPolicies: [{
    title: String,
    description: String
  }],
  accommodationProcess: {
    type: String,
    maxlength: 1000
  },
  diversityStats: {
    disabilityEmploymentRate: Number,
    accessibilityTrainingProvided: Boolean,
    inclusionOfficer: Boolean
  },
  reviews: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      required: true
    },
    comment: String,
    accessibilityAspects: [{
      aspect: String,
      rating: Number
    }],
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  verified: {
    type: Boolean,
    default: false
  },
  logo: String,
  contactInfo: {
    email: String,
    phone: String,
    hrContact: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

companySchema.virtual('averageRating').get(function() {
  if (this.reviews.length === 0) return this.accessibilityRating;
  const sum = this.reviews.reduce((acc, review) => acc + review.rating, 0);
  return (sum / this.reviews.length).toFixed(1);
});

module.exports = mongoose.model('Company', companySchema);