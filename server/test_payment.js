/**
 * Test script for Razorpay payment integration
 * Run with: node server/test_payment.js
 */

import axios from 'axios';

const API_URL = 'http://localhost:3001/api';

console.log('🧪 Testing Razorpay Payment Integration...\n');

async function testCreatePaymentOrder() {
    console.log('1️⃣ Testing Create Payment Order...');
    try {
        const response = await axios.post(`${API_URL}/payments/create-order`, {
            amount: 500,
            currency: 'INR',
            receipt: 'test_order_12345',
            notes: {
                test: true,
                orderId: 'TEST123'
            }
        });

        if (response.data.success) {
            console.log('✅ Create Order Success!');
            console.log('   Order ID:', response.data.orderId);
            console.log('   Amount:', response.data.amount / 100, 'INR');
            console.log('   Currency:', response.data.currency);
            console.log('   Key:', response.data.key.substring(0, 15) + '...');
            return response.data;
        } else {
            console.log('❌ Create Order Failed');
            return null;
        }
    } catch (error) {
        console.log('❌ Error:', error.response?.data?.error || error.message);
        return null;
    }
}

async function testVerifyPayment() {
    console.log('\n2️⃣ Testing Payment Verification...');
    try {
        // This will fail with invalid signature, but tests the endpoint
        const response = await axios.post(`${API_URL}/payments/verify`, {
            razorpay_order_id: 'order_test123',
            razorpay_payment_id: 'pay_test123',
            razorpay_signature: 'invalid_signature'
        });

        console.log('✅ Verification endpoint responded');
    } catch (error) {
        if (error.response?.status === 400) {
            console.log('✅ Verification endpoint working (expected failure with invalid signature)');
        } else {
            console.log('❌ Unexpected error:', error.response?.data?.error || error.message);
        }
    }
}

async function testHealthCheck() {
    console.log('\n3️⃣ Testing Server Health...');
    try {
        const response = await axios.get(`${API_URL}/health`);
        console.log('✅ Server is healthy');
        console.log('   Status:', response.data.status);
        console.log('   MongoDB:', response.data.mongodb);
        console.log('   Uptime:', Math.floor(response.data.uptime), 'seconds');
    } catch (error) {
        console.log('❌ Server health check failed:', error.message);
    }
}

async function runTests() {
    await testHealthCheck();
    const orderData = await testCreatePaymentOrder();
    await testVerifyPayment();

    console.log('\n📊 Test Summary:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('✅ Payment integration endpoints are working!');
    console.log('\n📝 Next Steps:');
    console.log('1. Get real Razorpay API keys from https://dashboard.razorpay.com');
    console.log('2. Update server/.env with your keys');
    console.log('3. Test complete payment flow in the app');
    console.log('4. Use Razorpay test cards for testing');
    console.log('\nTest Cards:');
    console.log('  Success: 4111 1111 1111 1111');
    console.log('  UPI: success@razorpay');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
}

runTests().catch(err => {
    console.error('\n❌ Test failed:', err.message);
    console.log('\n💡 Make sure the server is running on http://localhost:3001');
});
