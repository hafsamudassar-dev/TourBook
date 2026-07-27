import express from 'express';
import Review from '../models/Review.js';
import Tour from '../models/Tour.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// @route   POST /api/reviews
// @desc    Create a review
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { tourId, rating, comment } = req.body;

    // Check if user already reviewed this tour
    const existingReview = await Review.findOne({
      tour: tourId,
      user: req.user._id,
    });

    if (existingReview) {
      return res
        .status(400)
        .json({ message: 'You have already reviewed this tour' });
    }

    // Create review
    const review = await Review.create({
      tour: tourId,
      user: req.user._id,
      rating,
      comment,
    });

    // Update tour rating
    const reviews = await Review.find({ tour: tourId });
    const avgRating =
      reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length;

    await Tour.findByIdAndUpdate(tourId, {
      rating: avgRating,
      reviewCount: reviews.length,
    });

    const populatedReview = await Review.findById(review._id).populate(
      'user',
      'name avatar'
    );

    res.status(201).json(populatedReview);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/reviews/tour/:tourId
// @desc    Get all reviews for a tour
// @access  Public
router.get('/tour/:tourId', async (req, res) => {
  try {
    const reviews = await Review.find({ tour: req.params.tourId })
      .populate('user', 'name avatar')
      .sort('-createdAt');

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/reviews/:id
// @desc    Delete a review
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    // Check if user owns this review or is admin
    if (
      review.user.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const tourId = review.tour;
    await review.deleteOne();

    // Update tour rating
    const reviews = await Review.find({ tour: tourId });
    const avgRating =
      reviews.length > 0
        ? reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length
        : 0;

    await Tour.findByIdAndUpdate(tourId, {
      rating: avgRating,
      reviewCount: reviews.length,
    });

    res.json({ message: 'Review removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
