const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User');
const router = express.Router();

// @route   GET api/users/me
// @desc    Get current user's profile
// @access  Private
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select('-password')
      .populate('certificates', 'language dateEarned certificateId');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT api/users/me
// @desc    Update user profile
// @access  Private
router.put('/me', auth, async (req, res) => {
  const { username, email, currentPassword, newPassword } = req.body;
  const updates = {};
  
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Update username if provided
    if (username && username !== user.username) {
      const existingUser = await User.findOne({ username });
      if (existingUser) {
        return res.status(400).json({ message: 'Username already in use' });
      }
      updates.username = username;
    }

    // Update email if provided
    if (email && email !== user.email) {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: 'Email already in use' });
      }
      updates.email = email.toLowerCase();
    }

    // Update password if current password is provided and correct
    if (currentPassword && newPassword) {
      const isMatch = await user.comparePassword(currentPassword);
      if (!isMatch) {
        return res.status(400).json({ message: 'Current password is incorrect' });
      }
      updates.password = newPassword;
    }

    // Apply updates
    Object.assign(user, updates);
    await user.save();

    // Return updated user data without password
    const userData = user.toObject();
    delete userData.password;
    
    res.json(userData);
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET api/users/progress
// @desc    Get user's progress across all courses
// @access  Private
router.get('/progress', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select('progress')
      .populate('certificates', 'language dateEarned');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Calculate completion percentage for each course
    const progressWithStats = user.progress.map(course => {
      const totalLevels = 100; // This would ideally come from course data
      const completedLevels = course.completedLevels.length;
      const completionPercentage = Math.round((completedLevels / totalLevels) * 100);
      
      // Check if user has a certificate for this course
      const hasCertificate = user.certificates.some(
        cert => cert.language === course.language
      );

      return {
        language: course.language,
        currentLevel: course.currentLevel,
        completedLevels: completedLevels,
        totalLevels: totalLevels,
        completionPercentage: completionPercentage,
        hasCertificate: hasCertificate,
        lastCompleted: course.completedLevels.length > 0 
          ? course.completedLevels[course.completedLevels.length - 1].completedAt 
          : null
      };
    });

    res.json(progressWithStats);
  } catch (error) {
    console.error('Get progress error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST api/users/certificates/generate
// @desc    Generate a certificate for a completed course
// @access  Private
router.post('/certificates/generate', auth, async (req, res) => {
  const { language } = req.body;
  
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if course is completed
    const courseProgress = user.progress.find(p => p.language === language);
    if (!courseProgress) {
      return res.status(400).json({ message: 'Course not found' });
    }

    // Check if already has a certificate for this course
    const hasCertificate = user.certificates.some(
      cert => cert.language === language
    );
    
    if (hasCertificate) {
      return res.status(400).json({ message: 'Certificate already generated for this course' });
    }

    // Check if all levels are completed (simplified for MVP)
    const totalLevels = 100; // This would come from course data
    const completedLevels = courseProgress.completedLevels.length;
    
    if (completedLevels < totalLevels) {
      return res.status(400).json({ 
        message: 'Complete all levels to generate certificate',
        completed: completedLevels,
        required: totalLevels
      });
    }

    // Generate certificate ID (in a real app, this would be more sophisticated)
    const certificateId = `CERT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    // Add certificate to user
    user.certificates.push({
      language,
      certificateId
    });

    await user.save();

    res.json({
      message: 'Certificate generated successfully',
      certificateId,
      language,
      dateEarned: new Date()
    });
  } catch (error) {
    console.error('Generate certificate error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
