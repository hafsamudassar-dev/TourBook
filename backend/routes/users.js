import express from 'express';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// @route   POST /api/users/wishlist/:tourId
// @desc    Toggle tour in wishlist
// @access  Private
router.post('/wishlist/:tourId', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const tourId = req.params.tourId;

    const index = user.wishlist.indexOf(tourId);

    if (index > -1) {
      // Remove from wishlist
      user.wishlist.splice(index, 1);
    } else {
      // Add to wishlist
      user.wishlist.push(tourId);
    }

    await user.save();

    const updatedUser = await User.findById(req.user._id).populate('wishlist');

    res.json({
      wishlist: updatedUser.wishlist,
      message: index > -1 ? 'Removed from wishlist' : 'Added to wishlist',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/users/wishlist
// @desc    Get user wishlist
// @access  Private
router.get('/wishlist', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate({
      path: 'wishlist',
      populate: [
        { path: 'category', select: 'name icon' },
        { path: 'destination', select: 'name country' },
      ],
    });

    res.json(user.wishlist);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
