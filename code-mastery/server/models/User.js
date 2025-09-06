const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  googleId: {
    type: String,
    required: true,
    unique: true
  },
  displayName: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  image: {
    type: String
  },
  progress: [{
    language: {
      type: String,
      enum: ['python', 'javascript', 'html-css']
    },
    currentLevel: {
      type: Number,
      default: 1
    },
    completedLevels: [{
      level: Number,
      completedAt: {
        type: Date,
        default: Date.now
      },
      score: Number
    }]
  }],
  certificates: [{
    language: String,
    dateEarned: {
      type: Date,
      default: Date.now
    },
    certificateId: String
  }],
  lastActive: {
    type: Date,
    default: Date.now
  },
  streak: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

const User = mongoose.model('User', userSchema);

module.exports = User;
