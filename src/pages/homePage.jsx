import React from 'react';
import Products from '../components/common/Products';

const HomePage = () => {
  return (
    <div>
      <section className="bg-light flex-grow">
        <div className="container py-5 text-center">
          <h2 className="fs-1 fw-bold text-dark mb-3">Welcome to ShopifyX</h2>
          <p className="fs-5 text-secondary mb-4">
            Discover amazing products at unbeatable prices
          </p>
        </div>
      </section>

      <section className="container py-5">
        <h3 className="fs-3 fw-semibold mb-4 text-dark text-center">
          Featured Products
        </h3>
        <Products />
      </section>
    </div>
  );
};

export default HomePage;

