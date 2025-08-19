import React from 'react';
import { Link } from 'react-router-dom';

function PaymentSuccess() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] py-12">
      <svg className="w-20 h-20 text-green-500 mb-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12l2 2l4-4" />
      </svg>
      <h1 className="text-3xl font-bold text-green-600 mb-2">Payment Successful!</h1>
      <p className="text-gray-700 mb-6 text-center max-w-md">Thank you for your purchase. Your payment has been processed successfully. You will receive an order confirmation email shortly.</p>
      <Link to="/" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors duration-200 font-semibold">
        Go to Home
      </Link>
    </div>
  );
}

export default PaymentSuccess;