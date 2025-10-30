const protect = require('../middleware/auth');
const express = require("express");
const router = express.Router();
const User = require("../models/users")

router.get('/profile', protect, async(req, res)=>{
    res.json({
        success:true,
        user: req.user
    });
});

router.put('/profile', protect, async (req, res) => {
 const { name, email } = req.body;
  // ✅ Server-side validation
  if (!name || !email) {
    return res.status(400).json({ message: 'Name and email are required' });
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: 'Invalid email format' });
  }

  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { name, email },
      { new: true, runValidators: true }
    ).select('-password');

    res.json({ success: true, user: updatedUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports= router;