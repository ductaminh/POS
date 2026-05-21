// src/components/ProductCard/ProductCard.jsx
import React from 'react';
import './ProductCard.css';

export default function ProductCard({ product, onSelect, onViewRecipe }) {
  const isOut = Number(product.stock) <= 0;
  const isLowStock = !isOut && Number(product.stock) < 10;

  return (
    <div className="product-card" style={{ opacity: isOut ? 0.6 : 1 }}>
      <span className="product-category">{product.category}</span>

      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">{Number(product.price).toLocaleString()} đ</p>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
          <span className="stock-badge" style={{ 
            backgroundColor: isOut ? '#fef2f2' : isLowStock ? '#fff7ed' : '#ecfdf5',
            color: isOut ? '#991b1b' : isLowStock ? '#c2410c' : '#065f46'
          }}>
            {isOut ? 'Tạm hết món' : isLowStock ? `Sắp hết: ${product.stock} ly` : `Còn: ${product.stock} ly`}
          </span>

          <button className="recipe-btn" onClick={(e) => { e.stopPropagation(); onViewRecipe(product); }}>
            📖 Công thức
          </button>
        </div>
      </div>

      <button 
        className="order-btn"
        onClick={() => !isOut && onSelect(product)}
        disabled={isOut}
        style={{ 
          backgroundColor: isOut ? '#e5e7eb' : '#10b981',
          color: isOut ? '#9ca3af' : '#fff',
          cursor: isOut ? 'not-allowed' : 'pointer'
        }}
      >
        {isOut ? 'Hết nguyên liệu' : '🛒 Chọn Order'}
      </button>
    </div>
  );
}