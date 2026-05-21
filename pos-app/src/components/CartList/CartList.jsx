// src/components/CartList/CartList.jsx
import React from 'react';
import './CartList.css';

export default function CartList({ cart, updateQuantity, paymentMethod, setPaymentMethod, totalAmount, handleCheckout, loading }) {
  return (
    <div className="cart-container">
      <div className="cart-header">
        <h3 style={{ margin: 0, color: '#1f2937', fontSize: '18px', fontWeight: '700' }}>
          📋 Hóa Đơn Order <span style={{ fontSize: '12px', background: '#e0f2fe', padding: '3px 10px', borderRadius: '20px' }}>{cart.length} món</span>
        </h3>
      </div>

      <div className="cart-items">
        {cart.length === 0 ? (
          <div className="empty-cart">
            <span style={{ fontSize: '54px' }}>🛒</span>
            <p>Chưa có món nào được chọn.</p>
          </div>
        ) : (
          cart.map(item => (
            <div key={item.cartId} className="cart-item">
              <div style={{ maxWidth: '65%' }}>
                <div style={{ fontWeight: '600' }}>{item.name}</div>
                {item.optionsText && <div style={{ fontSize: '11px', color: '#059669', fontStyle: 'italic' }}>✨ {item.optionsText}</div>}
                <div style={{ fontSize: '14px', color: '#dc2626', fontWeight: '700' }}>{(item.price * item.quantity).toLocaleString()} đ</div>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button onClick={() => updateQuantity(item.cartId, item.quantity - 1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.cartId, item.quantity + 1)}>+</button>
              </div>
            </div>
          ))
        )}
      </div>

      {cart.length > 0 && (
        <div className="payment-section">
          <span style={{ fontSize: '13px', fontWeight: '700', marginBottom: '10px', display: 'block' }}>💳 Phương thức thanh toán:</span>
          <div className="payment-grid">
            {["Tiền mặt", "Chuyển khoản QR", "Ví Momo"].map(method => (
              <button key={method} onClick={() => setPaymentMethod(method)} className={`payment-btn ${paymentMethod === method ? 'active' : ''}`}>
                {method}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="checkout-section">
        <button onClick={handleCheckout} disabled={loading || cart.length === 0} className="checkout-btn">
          {loading ? "⏳ ĐANG LƯU..." : `✔ XÁC NHẬN THANH TOÁN (${paymentMethod})`}
        </button>
      </div>
    </div>
  );
}