import express from 'express';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();

// Initialize Razorpay instance
const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_dummy',
    key_secret: process.env.RAZORPAY_KEY_SECRET || 'dummy_secret'
});

/**
 * POST /api/payments/create-order
 * Create a Razorpay order for payment
 */
router.post('/create-order', async (req, res) => {
    try {
        const { amount, currency = 'INR', receipt, notes } = req.body;

        if (!amount) {
            return res.status(400).json({ error: 'Amount is required' });
        }

        // Create Razorpay order
        const options = {
            amount: Math.round(amount * 100), // Razorpay expects amount in paise (smallest currency unit)
            currency,
            receipt: receipt || `receipt_${Date.now()}`,
            notes: notes || {}
        };

        const order = await razorpay.orders.create(options);

        console.log('💳 Razorpay order created:', order.id);

        res.json({
            success: true,
            orderId: order.id,
            amount: order.amount,
            currency: order.currency,
            key: process.env.RAZORPAY_KEY_ID
        });

    } catch (error) {
        console.error('❌ Error creating Razorpay order:', error);
        res.status(500).json({
            error: 'Failed to create payment order',
            message: error.message
        });
    }
});

/**
 * POST /api/payments/verify
 * Verify Razorpay payment signature
 */
router.post('/verify', async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
        } = req.body;

        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
            return res.status(400).json({
                error: 'Missing required payment verification parameters'
            });
        }

        // Generate signature for verification
        const sign = razorpay_order_id + '|' + razorpay_payment_id;
        const expectedSign = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || 'dummy_secret')
            .update(sign.toString())
            .digest('hex');

        // Verify signature
        if (razorpay_signature === expectedSign) {
            console.log('✅ Payment verified successfully:', razorpay_payment_id);

            res.json({
                success: true,
                message: 'Payment verified successfully',
                paymentId: razorpay_payment_id,
                orderId: razorpay_order_id
            });
        } else {
            console.error('❌ Payment verification failed: Invalid signature');
            res.status(400).json({
                error: 'Payment verification failed',
                message: 'Invalid signature'
            });
        }

    } catch (error) {
        console.error('❌ Error verifying payment:', error);
        res.status(500).json({
            error: 'Payment verification failed',
            message: error.message
        });
    }
});

/**
 * GET /api/payments/:paymentId
 * Fetch payment details from Razorpay
 */
router.get('/:paymentId', async (req, res) => {
    try {
        const { paymentId } = req.params;

        const payment = await razorpay.payments.fetch(paymentId);

        res.json({
            success: true,
            payment
        });

    } catch (error) {
        console.error('❌ Error fetching payment:', error);
        res.status(500).json({
            error: 'Failed to fetch payment details',
            message: error.message
        });
    }
});

/**
 * POST /api/payments/refund
 * Initiate a refund for a payment
 */
router.post('/refund', async (req, res) => {
    try {
        const { paymentId, amount, notes } = req.body;

        if (!paymentId) {
            return res.status(400).json({ error: 'Payment ID is required' });
        }

        const refundOptions = {
            amount: amount ? Math.round(amount * 100) : undefined, // Partial refund if amount specified
            notes: notes || {}
        };

        const refund = await razorpay.payments.refund(paymentId, refundOptions);

        console.log('💰 Refund initiated:', refund.id);

        res.json({
            success: true,
            refund
        });

    } catch (error) {
        console.error('❌ Error processing refund:', error);
        res.status(500).json({
            error: 'Failed to process refund',
            message: error.message
        });
    }
});

export default router;
