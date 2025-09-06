const express = require('express');
const auth = require('../middleware/auth');
const Course = require('../models/Course');
const User = require('../models/User');
const router = express.Router();

// @route   GET api/courses
// @desc    Get all available courses
// @access  Public
router.get('/', async (req, res) => {
  try {
    const courses = await Course.find({ isActive: true })
      .select('language title description totalLevels')
      .sort('language');
    res.json(courses);
  } catch (error) {
    console.error('Get courses error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET api/courses/:language
// @desc    Get course details by language
// @access  Private
router.get('/:language', auth, async (req, res) => {
  try {
    const course = await Course.findOne({ 
      language: req.params.language,
      isActive: true 
    }).select('-modules.lessons.content -modules.challenge.solution -modules.challenge.testCases');

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    res.json(course);
  } catch (error) {
    console.error('Get course error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET api/courses/:language/modules/:moduleId/lessons/:lessonId
// @desc    Get lesson content
// @access  Private
router.get('/:language/modules/:moduleId/lessons/:lessonId', auth, async (req, res) => {
  try {
    const course = await Course.findOne({ 
      language: req.params.language,
      isActive: true 
    });

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    const module = course.modules.id(req.params.moduleId);
    if (!module) {
      return res.status(404).json({ message: 'Module not found' });
    }

    const lesson = module.lessons.id(req.params.lessonId);
    if (!lesson) {
      return res.status(404).json({ message: 'Lesson not found' });
    }

    res.json(lesson);
  } catch (error) {
    console.error('Get lesson error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST api/courses/:language/progress
// @desc    Update user progress for a course
// @access  Private
router.post('/:language/progress', auth, async (req, res) => {
  const { level, score } = req.body;
  const { language } = req.params;
  const userId = req.user._id;

  try {
    // Find the user
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Find the course progress
    const courseProgress = user.progress.find(p => p.language === language);
    if (!courseProgress) {
      return res.status(404).json({ message: 'Course not found for user' });
    }

    // Check if level is already completed
    const isLevelCompleted = courseProgress.completedLevels.some(
      lvl => lvl.level === level
    );

    if (!isLevelCompleted) {
      // Add to completed levels
      courseProgress.completedLevels.push({
        level,
        score: score || 0
      });

      // Update current level if this is the next one
      if (level === courseProgress.currentLevel) {
        courseProgress.currentLevel += 1;
      }

      await user.save();
    }

    res.json({ 
      currentLevel: courseProgress.currentLevel,
      completedLevels: courseProgress.completedLevels 
    });
  } catch (error) {
    console.error('Update progress error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET api/courses/:language/progress
// @desc    Get user progress for a course
// @access  Private
router.get('/:language/progress', auth, async (req, res) => {
  const { language } = req.params;
  const userId = req.user._id;

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const courseProgress = user.progress.find(p => p.language === language);
    if (!courseProgress) {
      return res.status(404).json({ message: 'Course not found for user' });
    }

    res.json({
      currentLevel: courseProgress.currentLevel,
      completedLevels: courseProgress.completedLevels,
      totalLevels: 100 // This would ideally come from the course data
    });
  } catch (error) {
    console.error('Get progress error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
