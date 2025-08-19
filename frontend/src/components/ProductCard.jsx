import React from "react";
import products from './data'; // Assuming you have a data.js file with product data
import axios from "axios";

const ProductCard = ({ product }) => {

  const chackoutHandler = async(id) => {
    console.log(`Checkout for product with id: ${id}`);
    product = products.find((p) => p.id === id);
    if (!product) {
      console.error("Product not found");
      return;
    }

    const {data: keyData} = await axios.get('/api/v1/razorpay/key');
    console.log("Razorpay Key:", keyData.key);

    const {data:orderData} = await axios.post('/api/v1/payment/process', {
      amount: product.price, // Convert to paise
    });

    console.log(orderData)

    const options = {
        key: keyData.key, // Replace with your Razorpay key_id
        amount: product.price, // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 50000 paise
        currency: 'INR',
        name: 'Acme Corp',
        description: 'Test Transaction',
        order_id: orderData.order.id, // This is the order_id created in the backend
        callback_url: '/api/v1/paymentVerification', // Your success URL
        prefill: {
          name: 'Gaurav Kumar',
          email: 'gaurav.kumar@example.com',
          contact: '9999999999'
        },
        theme: {
          color: '#2A3785'
        },
      };
    const razorpay = new window.Razorpay(options);
    razorpay.open();
  };


  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-xl transition-shadow duration-300 w-full max-w-xs mx-auto flex flex-col h-full">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded-t-lg mb-4"
      />
      <h2 className="text-lg font-semibold mb-1 truncate">{product.name}</h2>
      <div className="flex items-center text-sm text-gray-500 mb-1">
        <span className="mr-2">{product.brand}</span>
        <span className="mx-1">|</span>
        <span>{product.category}</span>
      </div>
      <div className="flex items-center text-yellow-500 text-sm mb-1">
        <span className="mr-1">★</span>
        <span>{product.rating}</span>
        <span className="text-gray-400 ml-2">({product.numReviews} reviews)</span>
      </div>
      <p className="text-gray-600 mb-2 text-sm">{product.description}</p>
      <div className="flex items-center text-xs text-gray-700 mb-2">
        <span className={product.countInStock > 0 ? "text-green-600" : "text-red-600"}>
          {product.countInStock > 0 ? `In Stock: ${product.countInStock}` : "Out of Stock"}
        </span>
      </div>
      <div className="flex-grow" />
      <div className="flex items-center justify-between mt-4">
        <span className="text-xl font-bold text-green-600">₹{product.price}</span>
        <button 
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors duration-200" 
          disabled={product.countInStock === 0}
          onClick={()=>chackoutHandler(product.id)}
          >
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default ProductCard;