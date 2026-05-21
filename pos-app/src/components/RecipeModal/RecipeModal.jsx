// src/components/RecipeModal/RecipeModal.jsx
import React from 'react';
import './RecipeModal.css';

export default function RecipeModal({ product, onClose }) {
  if (!product || !product.recipe) return null;

  return (
    <div className="recipe-overlay">
      <div className="recipe-content">
        <div className="recipe-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>📖</span>
            <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '800' }}>Cẩm nang Barista: {product.name}</h3>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#ddd' }}>&times;</button>
        </div>

        <div className="recipe-body">
          <div style={{ marginBottom: '24px' }}>
            <h4 className="recipe-section-title">📦 Nguyên liệu:</h4>
            <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '14px', color: '#4b5563' }}>
              {product.recipe.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
            </ul>
          </div>

          <div>
            <h4 className="recipe-section-title">👨‍🍳 Các bước thực hiện:</h4>
            {product.recipe.steps.map((step, i) => (
              <div key={i} className="step-item">
                <span className="step-number">{i + 1}</span>
                <span>{step.replace(/^Bước\s\d+:\s/, "")}</span>
              </div>
            ))}
          </div>

          {product.recipe.tip && (
            <div className="recipe-tip">
              <h4 className="recipe-tip-title">💡 Mẹo nhỏ cho Barista:</h4>
              <p className="recipe-tip-text">"{product.recipe.tip}"</p>
            </div>
          )}
        </div>

        <div className="recipe-footer">
          <button onClick={onClose} style={{ padding: '10px 20px', borderRadius: '8px', border: '1px solid #d1d5db', cursor: 'pointer', fontWeight: '600' }}>
            Đã hiểu
          </button>
        </div>
      </div>
    </div>
  );
}