// src/components/CustomizationModal/CustomizationModal.jsx
import React, { useState, useEffect } from 'react';
import './CustomizationModal.css';

export default function CustomizationModal({ product, onClose, onAdd }) {
  const [sugar, setSugar] = useState("");
  const [ice, setIce] = useState("");
  const [milk, setMilk] = useState("");
  const [selectedToppings, setSelectedToppings] = useState([]);
  const [note, setNote] = useState("");

  useEffect(() => {
    if (product) {
      // Thiết lập mặc định an toàn
      setSugar(product.options?.sugar?.[0] || "100% đường");
      setIce(product.options?.ice?.[0] || "100% đá");
      setMilk(product.options?.milk?.[0] || "Bình thường");
      setSelectedToppings([]);
      setNote("");
    }
  }, [product]);

  const handleToppingToggle = (topping) => {
    const isSelected = selectedToppings.find(t => t.name === topping.name);
    if (isSelected) {
      setSelectedToppings(selectedToppings.filter(t => t.name !== topping.name));
    } else {
      setSelectedToppings([...selectedToppings, topping]);
    }
  };

  const handleAddClick = () => {
    const toppingTotal = selectedToppings.reduce((sum, t) => sum + (Number(t.price) || 0), 0);
    const finalPrice = Number(product.price) + toppingTotal;

    const optionsText = [sugar, ice, milk, ...selectedToppings.map(t => t.name)].join(", ");
    
    onAdd({
      ...product,
      cartId: Date.now(),
      quantity: 1,
      price: finalPrice,
      optionsText,
      note
    });
    onClose();
  };

  if (!product) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3 className="modal-title">Tùy chỉnh: {product.name}</h3>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>

        <div className="modal-body">
          {/* Nhóm Đường */}
          {product.options?.sugar?.length > 0 && (
            <div className="option-group">
              <span className="option-label">Mức ngọt:</span>
              <div className="option-grid">
                {product.options.sugar.map(level => (
                  <button key={level} onClick={() => setSugar(level)} className={`option-btn ${sugar === level ? 'active' : ''}`}>
                    {level}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Nhóm Đá */}
          {product.options?.ice?.length > 0 && (
            <div className="option-group">
              <span className="option-label">Mức đá:</span>
              <div className="option-grid">
                {product.options.ice.map(level => (
                  <button key={level} onClick={() => setIce(level)} className={`option-btn ${ice === level ? 'active' : ''}`}>
                    {level}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Nhóm Topping */}
          {product.options?.toppings?.length > 0 && (
            <div className="option-group">
              <span className="option-label">Thêm Toppings:</span>
              <div className="topping-list">
                {product.options.toppings.map(topping => {
                  const isChecked = selectedToppings.some(t => t.name === topping.name);
                  return (
                    <div
                      key={topping.name}
                      className={`topping-item ${isChecked ? 'selected' : ''}`}
                      onClick={() => handleToppingToggle(topping)}
                    >
                      <input type="checkbox" checked={isChecked} readOnly />
                      <span>{topping.name}</span>
                      <span className="topping-price">
                        {topping.price ? `+${topping.price}` : ''}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="option-group">
            <span className="option-label">Ghi chú:</span>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Thêm ghi chú..."
            />
          </div>
        </div>

        <div className="modal-footer">
          <button className="add-btn" onClick={handleAddClick}>
            Thêm vào giỏ
          </button>
        </div>
      </div>
    </div>
  );
}
