import express from 'express';
import User from '../models/User.js';
import Restaurant from '../models/Restaurant.js';
import Dish from '../models/Dish.js';
import Order from '../models/Order.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Get dashboard stats
router.get('/stats', requireAdmin, async (req, res) => {
    try {
        const totalUsers = await User.countDocuments({ role: 'user' });
        const totalRestaurants = await Restaurant.countDocuments();
        const totalDishes = await Dish.countDocuments();
        const totalOrders = await Order.countDocuments();

        const pendingOrders = await Order.countDocuments({ status: 'pending' });
        const todayOrders = await Order.countDocuments({
            createdAt: {
                $gte: new Date(new Date().setHours(0, 0, 0, 0))
            }
        });

        // Calculate total revenue
        const revenueResult = await Order.aggregate([
            { $match: { status: { $in: ['delivered'] } } },
            { $group: { _id: null, total: { $sum: '$totalAmount' } } }
        ]);
        const totalRevenue = revenueResult[0]?.total || 0;

        res.json({
            totalUsers,
            totalRestaurants,
            totalDishes,
            totalOrders,
            pendingOrders,
            todayOrders,
            totalRevenue
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching stats', error: error.message });
    }
});

// ===== USER MANAGEMENT =====
// Get all users
router.get('/users', requireAdmin, async (req, res) => {
    try {
        const users = await User.find().select('-password').sort({ createdAt: -1 });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching users', error: error.message });
    }
});

// Update user role
router.put('/users/:id/role', requireAdmin, async (req, res) => {
    try {
        const { role } = req.body;

        const user = await User.findByIdAndUpdate(
            req.params.id,
            { role },
            { new: true, runValidators: true }
        ).select('-password');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Error updating user role', error: error.message });
    }
});

// Delete user
router.delete('/users/:id', requireAdmin, async (req, res) => {
    try {
        // Don't allow deleting self
        if (req.params.id === req.session.userId) {
            return res.status(400).json({ message: 'Cannot delete your own account' });
        }

        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting user', error: error.message });
    }
});

// ===== RESTAURANT MANAGEMENT =====
// Get all restaurants (including inactive)
router.get('/restaurants', requireAdmin, async (req, res) => {
    try {
        const restaurants = await Restaurant.find().sort({ createdAt: -1 });
        res.json(restaurants);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching restaurants', error: error.message });
    }
});

// Create restaurant
router.post('/restaurants', requireAdmin, async (req, res) => {
    try {
        const restaurant = new Restaurant(req.body);
        await restaurant.save();
        res.status(201).json(restaurant);
    } catch (error) {
        res.status(500).json({ message: 'Error creating restaurant', error: error.message });
    }
});

// Update restaurant
router.put('/restaurants/:id', requireAdmin, async (req, res) => {
    try {
        const restaurant = await Restaurant.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!restaurant) {
            return res.status(404).json({ message: 'Restaurant not found' });
        }

        res.json(restaurant);
    } catch (error) {
        res.status(500).json({ message: 'Error updating restaurant', error: error.message });
    }
});

// Delete restaurant
router.delete('/restaurants/:id', requireAdmin, async (req, res) => {
    try {
        // First check if restaurant has any dishes
        const dishCount = await Dish.countDocuments({ restaurant: req.params.id });
        if (dishCount > 0) {
            return res.status(400).json({
                message: 'Cannot delete restaurant with existing dishes. Please delete dishes first.'
            });
        }

        const restaurant = await Restaurant.findByIdAndDelete(req.params.id);
        if (!restaurant) {
            return res.status(404).json({ message: 'Restaurant not found' });
        }

        res.json({ message: 'Restaurant deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting restaurant', error: error.message });
    }
});

// ===== DISH MANAGEMENT =====
// Get all dishes (including unavailable)
router.get('/dishes', requireAdmin, async (req, res) => {
    try {
        const dishes = await Dish.find()
            .populate('restaurant', 'name')
            .sort({ createdAt: -1 });
        res.json(dishes);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching dishes', error: error.message });
    }
});

// Create dish
router.post('/dishes', requireAdmin, async (req, res) => {
    try {
        const dish = new Dish(req.body);
        await dish.save();

        // Populate restaurant data for response
        await dish.populate('restaurant', 'name');

        res.status(201).json(dish);
    } catch (error) {
        res.status(500).json({ message: 'Error creating dish', error: error.message });
    }
});

// Update dish
router.put('/dishes/:id', requireAdmin, async (req, res) => {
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

// Delete dish
router.delete('/dishes/:id', requireAdmin, async (req, res) => {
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

// ===== ORDER MANAGEMENT =====
// Get all orders
router.get('/orders', requireAdmin, async (req, res) => {
    try {
        const orders = await Order.find()
            .populate([
                { path: 'user', select: 'username email' },
                { path: 'restaurant', select: 'name address' },
                { path: 'items.dish', select: 'name image price' }
            ])
            .sort({ createdAt: -1 });

        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching orders', error: error.message });
    }
});

// Update order status
router.put('/orders/:id', requireAdmin, async (req, res) => {
    try {
        const { status } = req.body;

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        ).populate([
            { path: 'user', select: 'username email' },
            { path: 'restaurant', select: 'name address' },
            { path: 'items.dish', select: 'name image price' }
        ]);

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        res.json(order);
    } catch (error) {
        res.status(500).json({ message: 'Error updating order status', error: error.message });
    }
});

// Recent orders for admin dashboard
router.get('/recent-orders', requireAdmin, async (req, res) => {
    try {
        const orders = await Order.find()
            .populate([
                { path: 'user', select: 'username email' },
                { path: 'restaurant', select: 'name' }
            ])
            .sort({ createdAt: -1 })
            .limit(10);

        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching recent orders', error: error.message });
    }
});

export default router;
