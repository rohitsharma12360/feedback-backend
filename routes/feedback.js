const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');

// Submit feedback
router.post('/submit', async (req, res) => {
  try {
    const { name, age, address, feedback } = req.body;

    // Validation
    if (!name || !age || !address || !feedback) {
      return res.status(400).json({ 
        error: 'All fields are required: name, age, address, feedback' 
      });
    }

    if (typeof age !== 'number' || age < 1) {
      return res.status(400).json({ 
        error: 'Age must be a positive number' 
      });
    }

    // Create new feedback
    const newFeedback = new Feedback({
      name,
      age,
      address,
      feedback
    });

    const savedFeedback = await newFeedback.save();
    
    res.status(201).json({ 
      message: 'Feedback submitted successfully!',
      feedback: savedFeedback
    });
  } catch (error) {
    console.error('Error submitting feedback:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: error.message 
    });
  }
});

// Get all feedbacks
router.get('/all', async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.status(200).json({
      count: feedbacks.length,
      feedbacks
    });
  } catch (error) {
    console.error('Error fetching feedbacks:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: error.message 
    });
  }
});

module.exports = router;

