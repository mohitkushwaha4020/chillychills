import axios from 'axios';

const API_URL = 'http://localhost:3001/api';

export interface RazorpayOrderResponse {
    success: boolean;
    orderId: string;
    amount: number;
    currency: string;
    key: string;
}

export interface PaymentVerificationResponse {
    success: boolean;
    message: string;
    paymentId: string;
    orderId: string;
}

/**
 * Create a Razorpay order
 */
export const createPaymentOrder = async (
    amount: number,
    receipt?: string,
    notes?: Record<string, any>
): Promise<RazorpayOrderResponse> => {
    try {
        const response = await axios.post(`${API_URL}/payments/create-order`, {
            amount,
            currency: 'INR',
            receipt,
            notes
        });
        return response.data;
    } catch (error: any) {
        console.error('Error creating payment order:', error);
        throw new Error(error.response?.data?.error || 'Failed to create payment order');
    }
};

/**
 * Verify Razorpay payment
 */
export const verifyPayment = async (
    razorpay_order_id: string,
    razorpay_payment_id: string,
    razorpay_signature: string
): Promise<PaymentVerificationResponse> => {
    try {
        const response = await axios.post(`${API_URL}/payments/verify`, {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
        });
        return response.data;
    } catch (error: any) {
        console.error('Error verifying payment:', error);
        throw new Error(error.response?.data?.error || 'Payment verification failed');
    }
};

/**
 * Initiate a refund
 */
export const initiateRefund = async (
    paymentId: string,
    amount?: number,
    notes?: Record<string, any>
): Promise<any> => {
    try {
        const response = await axios.post(`${API_URL}/payments/refund`, {
            paymentId,
            amount,
            notes
        });
        return response.data;
    } catch (error: any) {
        console.error('Error initiating refund:', error);
        throw new Error(error.response?.data?.error || 'Failed to initiate refund');
    }
};

/**
 * Load Razorpay script dynamically
 */
export const loadRazorpayScript = (): Promise<boolean> => {
    return new Promise((resolve) => {
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.onload = () => {
            resolve(true);
        };
        script.onerror = () => {
            resolve(false);
        };
        document.body.appendChild(script);
    });
};

/**
 * Display Razorpay payment modal
 */
export const displayRazorpay = async (
    amount: number,
    orderDetails: {
        token: string;
        items: any[];
    },
    onSuccess: (paymentData: any) => void,
    onFailure: (error: any) => void,
    userInfo?: {
        name?: string;
        email?: string;
        contact?: string;
    }
) => {
    // Load Razorpay script
    const res = await loadRazorpayScript();

    if (!res) {
        alert('Razorpay SDK failed to load. Please check your internet connection.');
        return;
    }

    // Create payment order
    try {
        const orderData = await createPaymentOrder(
            amount,
            `order_${orderDetails.token}`,
            {
                orderId: orderDetails.token,
                itemCount: orderDetails.items.length
            }
        );

        const options = {
            key: orderData.key,
            amount: orderData.amount,
            currency: orderData.currency,
            name: 'Chilly Chills',
            description: `Order #${orderDetails.token}`,
            order_id: orderData.orderId,
            handler: async function (response: any) {
                try {
                    // Verify payment
                    const verificationResponse = await verifyPayment(
                        response.razorpay_order_id,
                        response.razorpay_payment_id,
                        response.razorpay_signature
                    );

                    onSuccess({
                        ...response,
                        verified: verificationResponse.success
                    });
                } catch (error) {
                    onFailure(error);
                }
            },
            prefill: {
                name: userInfo?.name || '',
                email: userInfo?.email || '',
                contact: userInfo?.contact || ''
            },
            notes: {
                orderId: orderDetails.token
            },
            theme: {
                color: '#ff6b35' // Orange accent color matching your theme
            },
            modal: {
                ondismiss: function () {
                    onFailure(new Error('Payment cancelled by user'));
                }
            }
        };

        // @ts-ignore - Razorpay is loaded dynamically
        const paymentObject = new window.Razorpay(options);
        paymentObject.open();
    } catch (error) {
        onFailure(error);
    }
};
