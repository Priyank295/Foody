import express from 'express';
import Dish from '../models/Dish.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Get all dishes
router.get('/', async (req, res) => {
    try {
        const { restaurant, category } = req.query;
        let filter = { isAvailable: true };

        if (restaurant) filter.restaurant = restaurant;
        if (category) filter.category = category;

        const dishes = await Dish.find(filter).populate('restaurant', 'name');
        res.json(dishes);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching dishes', error: error.message });
    }
});

// Get dishes by restaurant
router.get('/restaurant/:restaurantId', async (req, res) => {
    try {
        const dishes = await Dish.find({
            restaurant: req.params.restaurantId,
            isAvailable: true
        }).populate('restaurant', 'name');
        res.json(dishes);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching dishes', error: error.message });
    }
});

// Get dish by ID
router.get('/:id', async (req, res) => {
    try {
        const dish = await Dish.findById(req.params.id).populate('restaurant', 'name');
        if (!dish) {
            return res.status(404).json({ message: 'Dish not found' });
        }
        res.json(dish);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching dish', error: error.message });
    }
});

// Create dish (Admin only)
router.post('/', requireAdmin, async (req, res) => {
    try {
        const dish = new Dish(req.body);
        await dish.save();
        await dish.populate('restaurant', 'name');
        res.status(201).json(dish);
    } catch (error) {
        res.status(500).json({ message: 'Error creating dish', error: error.message });
    }
});

// Update dish (Admin only)
router.put('/:id', requireAdmin, async (req, res) => {
    try {
        const dish = await Dish.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        ).populate('restaurant', 'name');

        if (!dish) {
            return res.status(404).json({ message: 'Dish not found' });
        }

        res.json(dish);
    } catch (error) {
        res.status(500).json({ message: 'Error updating dish', error: error.message });
    }
});

// Delete dish (Admin only)
router.delete('/:id', requireAdmin, async (req, res) => {
    try {
        const dish = await Dish.findByIdAndDelete(req.params.id);
        if (!dish) {
            return res.status(404).json({ message: 'Dish not found' });
        }
        res.json({ message: 'Dish deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting dish', error: error.message });
    }
});

export default router;
