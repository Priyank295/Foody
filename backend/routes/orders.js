import express from 'express';
import Order from '../models/Order.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Create order
router.post('/', requireAuth, async (req, res) => {
    try {
        const orderData = {
            ...req.body,
            user: req.session.userId
        };

        const order = new Order(orderData);
        await order.save();

        await order.populate([
            { path: 'user', select: 'username email' },
            { path: 'restaurant', select: 'name address phone' },
            { path: 'items.dish', select: 'name price image' }
        ]);

        res.status(201).json(order);
    } catch (error) {
        res.status(500).json({ message: 'Error creating order', error: error.message });
    }
});

// Get user's orders
router.get('/my-orders', requireAuth, async (req, res) => {
    try {
        const orders = await Order.find({ user: req.session.userId })
            .populate([
                { path: 'restaurant', select: 'name address phone' },
                { path: 'items.dish', select: 'name price image' }
            ])
            .sort({ createdAt: -1 });

        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching orders', error: error.message });
    }
});

// Get all orders (Admin only)
router.get('/', requireAdmin, async (req, res) => {
    try {
        const { status, restaurant } = req.query;
        let filter = {};

        if (status) filter.status = status;
        if (restaurant) filter.restaurant = restaurant;

        const orders = await Order.find(filter)
            .populate([
                { path: 'user', select: 'username email phone' },
                { path: 'restaurant', select: 'name address phone' },
                { path: 'items.dish', select: 'name price image' }
            ])
            .sort({ createdAt: -1 });

        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching orders', error: error.message });
    }
});

// Get order by ID
router.get('/:id', requireAuth, async (req, res) => {
    try {
        const order = await Order.findById(req.params.id)
            .populate([
                { path: 'user', select: 'username email phone' },
                { path: 'restaurant', select: 'name address phone' },
                { path: 'items.dish', select: 'name price image' }
            ]);

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        // Check if user owns the order or is admin
        if (order.user._id.toString() !== req.session.userId && req.session.userRole !== 'admin') {
            return res.status(403).json({ message: 'Access denied' });
        }

        res.json(order);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching order', error: error.message });
    }
});

// Update order status (Admin only)
router.put('/:id/status', requireAdmin, async (req, res) => {
    try {
        const { status } = req.body;

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        ).populate([
            { path: 'user', select: 'username email phone' },
            { path: 'restaurant', select: 'name address phone' },
            { path: 'items.dish', select: 'name price image' }
        ]);

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        res.json(order);
    } catch (error) {
        res.status(500).json({ message: 'Error updating order status', error: error.message });
    }
});

// Cancel order
router.put('/:id/cancel', requireAuth, async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        // Check if user owns the order
        if (order.user.toString() !== req.session.userId) {
            return res.status(403).json({ message: 'Access denied' });
        }

        // Only allow cancellation if order is pending or confirmed
        if (!['pending', 'confirmed'].includes(order.status)) {
            return res.status(400).json({ message: 'Order cannot be cancelled at this stage' });
        }

        order.status = 'cancelled';
        await order.save();

        await order.populate([
            { path: 'restaurant', select: 'name address phone' },
            { path: 'items.dish', select: 'name price image' }
        ]);

        res.json(order);
    } catch (error) {
        res.status(500).json({ message: 'Error cancelling order', error: error.message });
    }
});

export default router;
