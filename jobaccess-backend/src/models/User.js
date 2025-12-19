const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6,
    select: false
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  disabilityType: {
    type: String,
    enum: ['Visual impairment', 'Hearing impairment', 'Physical disability', 'Neurodivergent', 'Other', 'None'],
    default: 'None'
  },
  accessibilityNeeds: [{
    type: String,
    enum: [
      'Screen reader compatible',
      'Wheelchair accessible',
      'Sign language support',
      'Remote work',
      'Flexible hours',
      'Assistive technology',
      'Quiet workspace',
      'Visual aids'
    ]
  }],
  phone: String,
  location: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);