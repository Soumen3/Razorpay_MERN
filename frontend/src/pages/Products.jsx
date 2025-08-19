import React from 'react';

import ProductCard from '../components/ProductCard';
import products from '../components/data';

function Products() {
  return (
    <div className="App min-h-screen bg-gray-50">
      <header className="bg-white shadow sticky top-0 z-10">
        <nav className="container mx-auto flex items-center justify-between py-4 px-6">
          <div className="flex items-center space-x-2">
            <img src="https://cdn-icons-png.flaticon.com/512/263/263142.png" alt="Logo" className="h-8 w-8" />
            <span className="text-2xl font-bold text-blue-700">ShopEase</span>
          </div>
          <ul className="flex space-x-6 text-gray-700 font-medium">
            <li className="hover:text-blue-600 cursor-pointer">Home</li>
            <li className="hover:text-blue-600 cursor-pointer">Products</li>
            <li className="hover:text-blue-600 cursor-pointer">Cart</li>
            <li className="hover:text-blue-600 cursor-pointer">Contact</li>
          </ul>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors duration-200 font-semibold">
            Sign In
          </button>
        </nav>
      </header>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-center">Our Products</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Products;