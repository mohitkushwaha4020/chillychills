import express from 'express';
import Cook from '../models/Cook.js';

const router = express.Router();

// POST /api/cooks/login - Cook authentication
router.post('/login', async (req, res) => {
    try {
        const { cookId } = req.body;

        const cook = await Cook.findOne({ cookId });
        if (!cook) {
            return res.status(401).json({ error: 'Cook ID not found.' });
        }

        // Return cook data with role field for frontend
        res.json({
            id: cook.cookId,
            name: cook.name,
            role: 'cook',
            branch: cook.branch,
            photo: cook.photo,
            mobileNo: cook.mobileNo,
            isActive: cook.isActive,
            _id: cook._id
        });
    } catch (error) {
        console.error('Cook login error:', error);
        res.status(500).json({ error: 'Authentication failed.' });
    }
});

// Get all cooks
router.get('/', async (req, res) => {
    try {
        const cooks = await Cook.find().sort({ createdAt: -1 });
        res.json(cooks);
    } catch (error) {
        console.error('Error fetching cooks:', error);
        res.status(500).json({ error: 'Failed to fetch cooks' });
    }
});

// Get cook by ID
router.get('/:id', async (req, res) => {
    try {
        const cook = await Cook.findById(req.params.id);
        if (!cook) {
            return res.status(404).json({ error: 'Cook not found' });
        }
        res.json(cook);
    } catch (error) {
        console.error('Error fetching cook:', error);
        res.status(500).json({ error: 'Failed to fetch cook' });
    }
});

// Create new cook
router.post('/', async (req, res) => {
    try {
        const { name, cookId, password, photo, mobileNo, branch } = req.body;

        // Check if cookId already exists
        const existingCook = await Cook.findOne({ cookId });
        if (existingCook) {
            return res.status(400).json({ error: 'Cook ID already exists' });
        }

        const cook = new Cook({
            name,
            cookId,
            password, // In production, hash this password
            photo: photo || '',
            mobileNo,
            branch: branch || 'A'
        });

        await cook.save();

        // Emit socket event for real-time update
        const io = req.app.get('io');
        if (io) {
            io.emit('cookAdded', cook);
        }

        res.status(201).json(cook);
    } catch (error) {
        console.error('Error creating cook:', error);
        res.status(500).json({ error: 'Failed to create cook' });
    }
});

// Update cook
router.put('/:id', async (req, res) => {
    try {
        const { name, password, photo, mobileNo, branch, isActive } = req.body;

        const updateData = {};
        if (name !== undefined) updateData.name = name;
        if (password !== undefined) updateData.password = password;
        if (photo !== undefined) updateData.photo = photo;
        if (mobileNo !== undefined) updateData.mobileNo = mobileNo;
        if (branch !== undefined) updateData.branch = branch;
        if (isActive !== undefined) updateData.isActive = isActive;

        const cook = await Cook.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!cook) {
            return res.status(404).json({ error: 'Cook not found' });
        }

        // Emit socket event
        const io = req.app.get('io');
        if (io) {
            io.emit('cookUpdated', cook);
        }

        res.json(cook);
    } catch (error) {
        console.error('Error updating cook:', error);
        res.status(500).json({ error: 'Failed to update cook' });
    }
});

// Delete cook
router.delete('/:id', async (req, res) => {
    try {
        const cook = await Cook.findByIdAndDelete(req.params.id);

        if (!cook) {
            return res.status(404).json({ error: 'Cook not found' });
        }

        // Emit socket event
        const io = req.app.get('io');
        if (io) {
            io.emit('cookDeleted', cook._id);
        }

        res.json({ message: 'Cook deleted successfully' });
    } catch (error) {
        console.error('Error deleting cook:', error);
        res.status(500).json({ error: 'Failed to delete cook' });
    }
});

export default router;
