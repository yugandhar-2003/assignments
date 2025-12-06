import React, { useState, useEffect } from 'react';
import { getProducts } from '../services/api';
import ProductList from '../components/ProductList';
import SearchFilter from '../components/SearchFilter';
import Pagination from '../components/Pagination';
import ProductDetails from '../components/ProductDetails';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({});
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, [searchTerm, category, currentPage]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await getProducts({
        search: searchTerm,
        category: category,
        page: currentPage,
        limit: 6
      });
      setProducts(response.data);
      setPagination(response.pagination);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    setCurrentPage(1); // Reset to first page on search
  };

  const handleCategoryChange = (value) => {
    setCategory(value);
    setCurrentPage(1); // Reset to first page on filter
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewDetails = (product) => {
    setSelectedProduct(product);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-red-500">Product Showcase</h1>
          <p className="text-gray-600 mt-2">Discover our amazing products</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <SearchFilter
          onSearchChange={handleSearchChange}
          onCategoryChange={handleCategoryChange}
          searchValue={searchTerm}
          categoryValue={category}
        />

        <ProductList
          products={products}
          loading={loading}
          onViewDetails={handleViewDetails}
        />

        {!loading && products.length > 0 && (
          <Pagination
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </main>

      {/* Product Details Modal */}
      {selectedProduct && (
        <ProductDetails
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-gray-600">
          <p>© 2024 Product Showcase. All rights reserved.</p>
          <p className="mt-2">
            <a href="/admin/enquiries" className="text-blue-600 hover:text-blue-800">
              Admin: View Enquiries
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;