import { instance } from "../server.js";
import crypto from 'crypto';

const processPayment = async (req, res) => {
  const options = {
    amount: Number(req.body.amount*100), // amount in smallest currency unit
    currency: "INR",
    receipt: "receipt#1",
  };

  const order = await instance.orders.create(options);

  res.status(200).json({
    success: true,
    message: 'Payment processed successfully',
    data: req.body,
    order,
  });
}

export const getKey = async (req, res) => {
  res.status(200).json({
    key: process.env.RAZORPAY_API_KEY,
  });
}

export const paymentVerification = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  const body = razorpay_order_id + "|" + razorpay_payment_id;
  const expectedSignature = crypto.createHmac('sha256', process.env.RAZORPAY_API_SECRET)
    .update(body.toString())
    .digest('hex');
  const isAuthentic = expectedSignature === razorpay_signature;
  if (!isAuthentic) {
    return res.status(400).json({
      success: false,
      message: 'Invalid signature',
    });
  }

  // Here you can save the payment details to your database
  // For example, you might want to save the order ID, payment ID, and user details
  // to keep track of the payment status.
  return res.redirect(`/payment-success?reference=${razorpay_payment_id}`); // Redirect to a success page

}

export { processPayment };