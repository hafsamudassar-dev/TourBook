import express from 'express';
import Tour from '../models/Tour.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/tours
// @desc    Get all tours with filters
// @access  Public
router.get('/', async (req, res) => {
  try {
    const {
      search,
      category,
      destination,
      minPrice,
      maxPrice,
      duration,
      difficulty,
      featured,
      sort,
    } = req.query;

    let query = { status: 'active' };

    // Search by title
    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }

    // Filter by category
    if (category) {
      query.category = category;
    }

    // Filter by destination
    if (destination) {
      query.destination = destination;
    }

    // Filter by price range
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // Filter by duration
    if (duration) {
      query.duration = Number(duration);
    }

    // Filter by difficulty
    if (difficulty) {
      query.difficulty = difficulty;
    }

    // Filter featured
    if (featured === 'true') {
      query.featured = true;
    }

    // Sorting
    let sortOption = '-createdAt'; // Default: newest first
    if (sort === 'price_asc') sortOption = 'price';
    if (sort === 'price_desc') sortOption = '-price';
    if (sort === 'rating') sortOption = '-rating';
    if (sort === 'duration_asc') sortOption = 'duration';
    if (sort === 'duration_desc') sortOption = '-duration';

    const tours = await Tour.find(query)
      .populate('category', 'name icon')
      .populate('destination', 'name country')
      .sort(sortOption);

    res.json({
      success: true,
      count: tours.length,
      data: tours,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/tours/:id
// @desc    Get single tour
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const tour = await Tour.findById(req.params.id)
      .populate('category', 'name icon')
      .populate('destination', 'name country image');

    if (!tour) {
      return res.status(404).json({ message: 'Tour not found' });
    }

    res.json(tour);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/tours
// @desc    Create a tour
// @access  Private/Admin
router.post('/', protect, admin, async (req, res) => {
  try {
    const tour = await Tour.create(req.body);
    res.status(201).json(tour);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/tours/:id
// @desc    Update a tour
// @access  Private/Admin
router.put('/:id', protect, admin, async (req, res) => {
  try {
    const tour = await Tour.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!tour) {
      return res.status(404).json({ message: 'Tour not found' });
    }

    res.json(tour);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/tours/:id
// @desc    Delete a tour
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const tour = await Tour.findByIdAndDelete(req.params.id);

    if (!tour) {
      return res.status(404).json({ message: 'Tour not found' });
    }

    res.json({ message: 'Tour removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
