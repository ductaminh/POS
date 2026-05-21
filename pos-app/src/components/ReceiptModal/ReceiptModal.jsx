// src/components/ReceiptModal/ReceiptModal.jsx
import React from 'react';
import './ReceiptModal.css';

export default function ReceiptModal({ order, onClose }) {
  const handlePrint = () => {
    const printContent = document.getElementById('receipt-k80').innerHTML;
    const originalContent = document.body.innerHTML;
    document.body.innerHTML = printContent;
    window.print();
    document.body.innerHTML = originalContent;
    window.location.reload(); 
  };

  return (
    <div className="receipt-overlay">
      <div className="receipt-content">
        <div className="receipt-header">
          <span style={{ fontWeight: '700', fontSize: '13px' }}>📄 Xem trước hóa đơn (K80)</span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>✕</button>
        </div>

        <div className="receipt-body" id="receipt-k80">
          <div className="k80-paper">
            <div className="receipt-title">☕ SMART POS</div>
            <div className="receipt-info">
              <p>Ngày: {new Date().toLocaleString()}</p>
              <p>Mã đơn: #{order.id.slice(-6)}</p>
            </div>
            <div className="receipt-divider" />
            
            {order.items.map((item, i) => (
              <div key={i} className="receipt-row">
                <span>{item.quantity}x {item.name}</span>
                <span>{(item.price * item.quantity).toLocaleString()}đ</span>
              </div>
            ))}
            
            <div className="receipt-divider" />
            <div className="receipt-row" style={{ fontWeight: '800' }}>
              <span>TỔNG CỘNG:</span>
              <span>{order.total.toLocaleString()}đ</span>
            </div>
          </div>
        </div>

        <div className="action-bar">
          <button className="btn-close" onClick={onClose}>Đóng</button>
          <button className="btn-print" onClick={handlePrint}>🖨 In hóa đơn</button>
        </div>
      </div>
    </div>
  );
}