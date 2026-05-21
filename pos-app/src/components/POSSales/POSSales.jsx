// src/components/POSSales/POSSales.jsx
import React from 'react';
import './POSSales.css'; // Import file CSS mới tạo
import ProductCard from '../ProductCard/ProductCard';
import CartList from '../CartList/CartList';

export default function POSSales({ 
  fetching, 
  errorMessage, 
  filteredProducts,
  searchQuery,
  setSearchQuery,
  categories,
  selectedCategory,
  setSelectedCategory,
  cart, 
  updateQuantity, 
  handleProductClick, 
  setViewingRecipeProduct, 
  paymentMethod, 
  setPaymentMethod, 
  totalAmount, 
  handleCheckout, 
  loading 
}) {
  return (
    <div className="pos-container">
      <div className="menu-section">
        <div className="header-section">
          <div>
            <h1 style={{ margin: 0, fontSize: '28px', fontWeight: '800' }}>☕ Smart POS Barista</h1>
          </div>
          <input className="search-input" placeholder="🔍 Tìm món..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </div>

        <div style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setSelectedCategory(cat)} className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {filteredProducts.map(p => (
            <ProductCard key={p.id} product={p} onSelect={handleProductClick} onViewRecipe={setViewingRecipeProduct} />
          ))}
        </div>
      </div>

      <CartList 
        cart={cart}
        updateQuantity={updateQuantity}
        paymentMethod={paymentMethod}
        setPaymentMethod={setPaymentMethod}
        totalAmount={totalAmount}
        handleCheckout={handleCheckout}
        loading={loading}
      />
    </div>
  );
}