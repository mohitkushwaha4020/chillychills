# Razorpay Payment Gateway Integration Guide

## Overview
This project integrates **Razorpay** payment gateway to enable secure online payments for the Chilly Chills food ordering app. Users can pay via UPI, Cards, Net Banking, and Wallets.

## Features Implemented
✅ **Multiple Payment Methods**: UPI, Cards, Net Banking, Wallets
✅ **Payment Verification**: Server-side signature verification for security
✅ **Order Tracking**: Payment transactions linked to orders
✅ **Refund Support**: Automated refund processing via Razorpay API
✅ **Seamless UI**: Integrated Razorpay checkout modal
✅ **Fallback Options**: Wallet payment as alternative

## Setup Instructions

### 1. Get Razorpay API Keys
1. Sign up at [Razorpay Dashboard](https://dashboard.razorpay.com/signup)
2. Navigate to **Settings** → **API Keys**
3. Generate test/live mode keys
4. Copy your `Key ID` and `Key Secret`

### 2. Configure Environment Variables
Update `server/.env` with your Razorpay credentials:

```env
# Razorpay Payment Gateway
RAZORPAY_KEY_ID=rzp_test_your_actual_key_id
RAZORPAY_KEY_SECRET=your_actual_key_secret
```

**Important:**
- Use **test keys** (starting with `rzp_test_`) for development
- Use **live keys** (starting with `rzp_live_`) for production
- Never commit real keys to version control

### 3. Test Payment Flow
Use Razorpay's test card details:

**Test Cards:**
- **Success**: `4111 1111 1111 1111`
- **Failure**: `4000 0000 0000 0002`
- CVV: Any 3 digits
- Expiry: Any future date

**Test UPI ID:**
- **Success**: `success@razorpay`
- **Failure**: `failure@razorpay`

## How It Works

### Frontend Flow
1. User selects items and proceeds to checkout
2. Chooses payment method (UPI/Online or Wallet)
3. If UPI/Online:
   - Frontend calls `/api/payments/create-order`
   - Razorpay checkout modal opens
   - User completes payment
   - Frontend receives payment response
   - Payment is verified via `/api/payments/verify`
   - Order is created with payment details
4. If Wallet:
   - Direct order placement
   - Wallet balance deducted immediately

### Backend Flow
1. **Create Order** (`POST /api/payments/create-order`)
   - Receives amount from frontend
   - Creates Razorpay order
   - Returns order ID and Razorpay key

2. **Verify Payment** (`POST /api/payments/verify`)
   - Receives payment signature from frontend
   - Verifies signature using HMAC-SHA256
   - Confirms payment authenticity

3. **Process Refund** (`POST /api/payments/refund`)
   - Receives refund request
   - Initiates refund via Razorpay API
   - Updates order status

## API Endpoints

### Create Payment Order
```http
POST /api/payments/create-order
Content-Type: application/json

{
  "amount": 500,
  "currency": "INR",
  "receipt": "order_TMP1234567890",
  "notes": {
    "orderId": "TMP1234567890"
  }
}
```

**Response:**
```json
{
  "success": true,
  "orderId": "order_MhkgH8bK9j...",
  "amount": 50000,
  "currency": "INR",
  "key": "rzp_test_..."
}
```

### Verify Payment
```http
POST /api/payments/verify
Content-Type: application/json

{
  "razorpay_order_id": "order_MhkgH8bK9j...",
  "razorpay_payment_id": "pay_MhkgH8bK9j...",
  "razorpay_signature": "8a9b7c6d5e..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Payment verified successfully",
  "paymentId": "pay_MhkgH8bK9j...",
  "orderId": "order_MhkgH8bK9j..."
}
```

### Initiate Refund
```http
POST /api/payments/refund
Content-Type: application/json

{
  "paymentId": "pay_MhkgH8bK9j...",
  "amount": 500,
  "notes": {
    "reason": "Order cancelled"
  }
}
```

**Response:**
```json
{
  "success": true,
  "refund": {
    "id": "rfnd_MhkgH8bK9j...",
    "amount": 50000,
    "status": "processed"
  }
}
```

## Database Schema

### Order Model - Payment Fields
```javascript
{
  paymentMethod: {
    type: String,
    enum: ['upi', 'wallet', 'card', 'netbanking', 'cash']
  },
  paymentTransaction: {
    razorpayOrderId: String,
    razorpayPaymentId: String,
    razorpaySignature: String,
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'refunded']
    },
    amount: Number,
    paidAt: Number,
    refundedAt: Number
  }
}
```

## Frontend Usage

### Import and Use Payment Service
```typescript
import { displayRazorpay } from '../utils/paymentService';

// Initiate payment
await displayRazorpay(
  grandTotal,
  { token: orderToken, items: cartItems },
  (paymentData) => {
    // Success callback
    console.log('Payment successful:', paymentData);
  },
  (error) => {
    // Failure callback
    console.error('Payment failed:', error);
  },
  {
    name: 'User Name',
    email: 'user@example.com',
    contact: '9876543210'
  }
);
```

## Security Considerations

### ✅ Implemented Security Measures:
1. **Server-side Verification**: All payments verified using HMAC-SHA256
2. **No Client-side Trust**: Payment status confirmed by backend only
3. **Environment Variables**: Sensitive keys stored securely
4. **HTTPS Required**: Use HTTPS in production
5. **Signature Validation**: Prevents payment tampering

### 🔒 Best Practices:
- Never expose `RAZORPAY_KEY_SECRET` to frontend
- Always verify payment signature on server
- Use webhooks for reliable payment notifications (future enhancement)
- Implement rate limiting on payment endpoints
- Log all payment transactions for audit trail

## Troubleshooting

### Payment Modal Not Opening
- Check if Razorpay script is loaded: `window.Razorpay`
- Verify internet connection
- Check browser console for errors

### Payment Verification Failed
- Ensure `RAZORPAY_KEY_SECRET` in `.env` is correct
- Check if signature matches expected format
- Verify order ID and payment ID are correct

### Refund Not Processing
- Check if payment ID is valid and paid
- Verify payment is not already refunded
- Ensure sufficient balance in Razorpay account

## Testing Checklist

- [ ] Test successful payment with test card
- [ ] Test failed payment with failure card
- [ ] Test UPI payment with success@razorpay
- [ ] Test payment cancellation
- [ ] Test wallet payment fallback
- [ ] Test refund processing
- [ ] Verify payment details saved in database
- [ ] Check payment verification works correctly

## Production Deployment

### Before Going Live:
1. Replace test keys with live keys in `.env`
2. Enable HTTPS on server
3. Test with small real payment
4. Set up Razorpay webhooks for payment notifications
5. Implement proper error logging and monitoring
6. Add payment analytics tracking
7. Set up automated refund policies
8. Verify GST compliance (if applicable)

## Resources
- [Razorpay Documentation](https://razorpay.com/docs/)
- [Razorpay API Reference](https://razorpay.com/docs/api/)
- [Integration Checklist](https://razorpay.com/docs/payments/checklist/)
- [Test Cards & UPI](https://razorpay.com/docs/payments/payments/test-card-details/)

## Support
- **Razorpay Support**: support@razorpay.com
- **Developer Docs**: https://razorpay.com/docs/
- **Status Page**: https://status.razorpay.com/

---

**Note**: This integration is in test mode. Remember to switch to live keys before deploying to production!
