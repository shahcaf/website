const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  codeExamples: [{
    code: String,
    language: String,
    description: String
  }],
  order: {
    type: Number,
    required: true
  }
});

const challengeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  instructions: {
    type: String,
    required: true
  },
  starterCode: {
    type: String,
    default: ''
  },
  solution: {
    type: String,
    required: true
  },
  testCases: [{
    input: mongoose.Schema.Types.Mixed,
    expectedOutput: mongoose.Schema.Types.Mixed,
    isHidden: {
      type: Boolean,
      default: false
    }
  }],
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'easy'
  },
  points: {
    type: Number,
    default: 10
  },
  hints: [{
    text: String,
    pointsDeduction: {
      type: Number,
      default: 2
    }
  }]
});

const moduleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  order: {
    type: Number,
    required: true
  },
  lessons: [lessonSchema],
  challenge: challengeSchema
});

const courseSchema = new mongoose.Schema({
  language: {
    type: String,
    required: true,
    enum: ['python', 'javascript', 'html-css'],
    unique: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  modules: [moduleSchema],
  totalLevels: {
    type: Number,
    default: 100
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
courseSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

const Course = mongoose.model('Course', courseSchema);

module.exports = Course;
