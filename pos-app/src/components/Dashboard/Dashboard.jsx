// src/components/Dashboard/Dashboard.jsx
import React from 'react';
import './Dashboard.css';

export default function Dashboard({ sessionOrders, totalSalesAmount, completedOrdersCount, paymentBreakdown, setPrintingOrder, handleVoidOrder }) {
  return (
    <div className="dashboard-container">
      <div>
        <h1 style={{ margin: 0, color: '#1f2937', fontSize: '28px', fontWeight: '800' }}>📊 Nhật Ký Bán Hàng</h1>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">💰 Doanh thu ca này</div>
          <div className="stat-value">{totalSalesAmount.toLocaleString()} đ</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">✅ Đơn hoàn tất</div>
          <div className="stat-value">{completedOrdersCount}</div>
        </div>
      </div>

      <div className="orders-table-wrapper">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Mã Đơn</th>
              <th>Thời gian</th>
              <th>Tổng tiền</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {sessionOrders.map(order => (
              <tr key={order.order_id}>
                <td style={{ fontWeight: '600' }}>#{order.order_id.slice(-6)}</td>
                <td>{new Date(order.timestamp).toLocaleTimeString()}</td>
                <td>{order.total.toLocaleString()} đ</td>
                <td>
                  <span className="status-badge" style={{ 
                    backgroundColor: order.status === "Hoàn tất" ? '#ecfdf5' : '#fef2f2',
                    color: order.status === "Hoàn tất" ? '#065f46' : '#991b1b'
                  }}>
                    {order.status}
                  </span>
                </td>
                <td className="action-btns">
                  <button className="btn-print" onClick={() => setPrintingOrder(order)}>🖨 In lại</button>
                  {order.status === "Hoàn tất" && (
                    <button className="btn-void" onClick={() => handleVoidOrder(order.order_id)}>🚫 Hủy</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}