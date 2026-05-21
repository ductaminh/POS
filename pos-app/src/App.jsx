// src/App.jsx
import React, { useState, useEffect } from 'react';
import './App.css'; // File CSS tổng của ứng dụng

// Import các Modular Components
import Sidebar from './components/Sidebar/Sidebar.jsx';
import POSSales from './components/POSSales/POSSales.jsx';
import Dashboard from './components/Dashboard/Dashboard.jsx';
import CustomizationModal from './components/CustomizationModal/CustomizationModal.jsx';
import RecipeModal from './components/RecipeModal/RecipeModal.jsx';
import ReceiptModal from './components/ReceiptModal/ReceiptModal.jsx';

// Import các dịch vụ và dữ liệu
import POSService from './services/posService.js';
import getProductDetailsFallback from './utils/fallbackData.js';

export default function App() {
  // State quản lý dữ liệu chính
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [sessionOrders, setSessionOrders] = useState([]);
  
  // State quản lý UI & Trạng thái
  const [activeTab, setActiveTab] = useState("sales");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  
  // State lọc sản phẩm
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tất cả");

  // State điều khiển Modal
  const [customizingProduct, setCustomizingProduct] = useState(null);
  const [viewingRecipeProduct, setViewingRecipeProduct] = useState(null);
  const [printingOrder, setPrintingOrder] = useState(null);

  // State thanh toán
  const [paymentMethod, setPaymentMethod] = useState("Tiền mặt");

  // Hàm khởi tạo và lấy dữ liệu
  useEffect(() => {
    fetchProductsData();
  }, []);

  const fetchProductsData = async () => {
    setFetching(true);
    setErrorMessage(""); // Xóa lỗi cũ nếu có
    try {
      // ĐÃ SỬA: Đổi từ getMenu() thành fetchProducts() cho khớp với posService.js
      const data = await POSService.fetchProducts();
      setProducts(data);
    } catch (err) {
      console.error(err);
      setErrorMessage("Không thể kết nối với hệ thống. Đang sử dụng dữ liệu mẫu.");
      setProducts(getProductDetailsFallback());
    } finally {
      setFetching(false);
    }
  };

  // Các hàm xử lý logic nghiệp vụ
  const handleProductClick = (product) => {
    if (product.options) {
      setCustomizingProduct(product);
    } else {
      handleAddCustomizedToCart({ ...product, cartId: Date.now(), quantity: 1, optionsText: "" });
    }
  };

  const handleAddCustomizedToCart = (item) => {
    setCart([...cart, item]);
  };

  const updateQuantity = (cartId, quantity) => {
    if (quantity <= 0) {
      setCart(cart.filter(item => item.cartId !== cartId));
    } else {
      setCart(cart.map(item => item.cartId === cartId ? { ...item, quantity } : item));
    }
  };

  const handleCheckout = async () => {
    if (cart.length === 0) return;

    setLoading(true);
    setErrorMessage("");
    
    try {
      const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      
      // ĐÃ THÊM: Chuẩn bị payload chuẩn khớp với định dạng GAS yêu cầu (total_amount, payment_method, items)
      const payload = {
        total_amount: totalAmount,
        payment_method: paymentMethod,
        items: cart.map(item => ({
          id: item.id,
          quantity: item.quantity,
          price: item.price
        }))
      };

      // ĐÃ THÊM: Gọi API lên Google Apps Script
      const response = await POSService.createOrder(payload);

      // Nếu thành công, response.order_id sẽ được trả về từ GAS
      const newOrder = {
        order_id: response.order_id || `ORD-${Date.now()}`,
        items: cart,
        total: totalAmount,
        timestamp: new Date().toISOString(),
        status: "Hoàn tất",
        payment_method: paymentMethod
      };
      
      setSessionOrders([newOrder, ...sessionOrders]);
      setCart([]); // Xóa giỏ hàng
      setPrintingOrder(newOrder); // Hiển thị modal in bill
      
    } catch (err) {
      console.error("Lỗi thanh toán:", err);
      // Bạn có thể cân nhắc hiển thị lỗi này bằng alert() hoặc Toast notification thay vì gán vào errorMessage chung
      alert(`Thanh toán thất bại: ${err.message}`); 
    } finally {
      setLoading(false);
    }
  };

  const handleVoidOrder = (orderId) => {
    // Lưu ý: Hàm này hiện tại mới chỉ hủy order ở client (local).
    // Nếu bạn muốn đồng bộ việc Hủy đơn lên GAS, sẽ cần thêm hàm POSService.voidOrder()
    setSessionOrders(sessionOrders.map(o => o.order_id === orderId ? {...o, status: "Đã hủy"} : o));
  };

  // Logic lọc
  const categories = ["Tất cả", ...new Set(products.map(p => p.category).filter(Boolean))]; // Thêm filter(Boolean) để tránh TH category bị null
  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === "Tất cả" || p.category === selectedCategory;
    const matchesSearch = p.name?.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (p.sku && p.sku.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="app-layout">
      {/* Sidebar điều hướng */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="main-content">
        {activeTab === "sales" && (
          <POSSales 
            products={products}
            filteredProducts={filteredProducts}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            cart={cart}
            updateQuantity={updateQuantity}
            handleProductClick={handleProductClick}
            setViewingRecipeProduct={setViewingRecipeProduct}
            paymentMethod={paymentMethod}
            setPaymentMethod={setPaymentMethod}
            totalAmount={cart.reduce((sum, i) => sum + (i.price * i.quantity), 0)}
            handleCheckout={handleCheckout}
            loading={loading}
            fetching={fetching}
            errorMessage={errorMessage}
          />
        )}

        {activeTab === "dashboard" && (
          <Dashboard 
            sessionOrders={sessionOrders}
            totalSalesAmount={sessionOrders.filter(o => o.status === "Hoàn tất").reduce((s, o) => s + o.total, 0)}
            completedOrdersCount={sessionOrders.filter(o => o.status === "Hoàn tất").length}
            setPrintingOrder={setPrintingOrder}
            handleVoidOrder={handleVoidOrder}
          />
        )}
      </main>

      {/* Modals quản lý tập trung */}
      {customizingProduct && (
        <CustomizationModal product={customizingProduct} onClose={() => setCustomizingProduct(null)} onAdd={handleAddCustomizedToCart} />
      )}
      {viewingRecipeProduct && (
        <RecipeModal product={viewingRecipeProduct} onClose={() => setViewingRecipeProduct(null)} />
      )}
      {printingOrder && (
        <ReceiptModal order={printingOrder} onClose={() => setPrintingOrder(null)} />
      )}
    </div>
  );
}