const GAS_API_URL = import.meta.env.VITE_GAS_API_URL;

const POSService = {
  fetchProducts: async () => {
    try {
      const url = `${GAS_API_URL}?action=getProducts`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.success === false) {
          throw new Error(data.message || data.error || "Lỗi khi lấy danh sách sản phẩm");
      }
      
      return data.data; 
    } catch (error) {
      console.error("fetchProducts Error:", error);
      throw error; // Ném lỗi ra ngoài để component giao diện bắt và hiển thị
    }
  },

  createOrder: async (payload) => {
    try {
      const requestBody = {
          action: "createOrder",
          ...payload
      };

      const response = await fetch(GAS_API_URL, {
        method: "POST",
        mode: "cors",
        // Dùng text/plain để vượt qua CORS preflight của GAS
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.success === false) {
          throw new Error(data.error || data.message || "Lỗi khi tạo đơn hàng");
      }

      return data;
    } catch (error) {
      console.error("createOrder Error:", error);
      throw error;
    }
  }
};

export default POSService;