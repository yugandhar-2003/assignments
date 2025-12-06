import React, { useState } from 'react';
import EnquiryForm from './EnquiryForm';

const ProductDetails = ({ product, onClose }) => {
  const [showEnquiryForm, setShowEnquiryForm] = useState(false);

  if (!product) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {!showEnquiryForm ? (
          <div className="p-6">
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-3xl font-bold text-gray-900">{product.name}</h2>
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-full rounded-lg shadow-lg"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/600x400?text=No+Image';
                  }}
                />
              </div>

              <div>
                <div className="mb-4">
                  <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                    {product.category}
                  </span>
                </div>

                <div className="mb-6">
                  <span className="text-4xl font-bold text-green-600">
                    ${product.price}
                  </span>
                </div>

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Description
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {product.long_desc || product.short_desc}
                  </p>
                </div>

                <button
                  onClick={() => setShowEnquiryForm(true)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg text-lg font-semibold transition-colors duration-200"
                >
                  Enquire Now
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6">
            <button
              onClick={() => setShowEnquiryForm(false)}
              className="mb-4 text-blue-600 hover:text-blue-800 flex items-center"
            >
              ← Back to Product Details
            </button>
            <EnquiryForm
              product={product}
              onClose={onClose}
              onSuccess={() => setShowEnquiryForm(false)}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;