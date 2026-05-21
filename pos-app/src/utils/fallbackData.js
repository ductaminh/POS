const getProductDetailsFallback = (product) => {
  const name = product.name.toLowerCase();
  let category = "Đồ uống khác";
  let recipe = {
    ingredients: ["Nguyên liệu cơ bản theo công thức chuẩn của quán."],
    steps: ["Pha chế theo định lượng cốc tiêu chuẩn.", "Trình bày đẹp mắt và phục vụ kèm ống hút."],
    tip: "Đảm bảo đá sạch tinh khiết và dụng cụ pha chế khô ráo."
  };
  let options = {
    sugar: ["100% đường", "70% đường", "50% đường", "Không đường"],
    ice: ["100% đá", "70% đá", "50% đá", "Không đá"],
    milk: null,
    toppings: []
  };

  if (name.includes("cà phê") || name.includes("bạc xỉu") || name.includes("phin") || name.includes("coffee") || name.includes("espresso")) {
    category = "Cà phê";
    recipe = {
      ingredients: [
        "25g Bột cà phê Robusta mộc nguyên chất",
        "30ml Sữa đặc có đường",
        "50ml Nước sôi ở nhiệt độ 95°C",
        "Đá viên tinh khiết"
      ],
      steps: [
        "Bước 1: Tráng nóng phin pha cà phê bằng nước sôi.",
        "Bước 2: Cho 25g bột cà phê vào phin, lắc nhẹ mặt phẳng bột và nén gài nhẹ tay.",
        "Bước 3: Rót 20ml nước sôi vào để ủ bột nở đều trong 1-2 phút.",
        "Bước 4: Rót tiếp 30ml nước sôi còn lại vào và đợi nhỏ giọt.",
        "Bước 5: Cho sữa đặc dưới đáy ly, rót cốt cà phê phin nóng vào khuấy tạo bọt, thêm đá."
      ],
      tip: "Ủ cà phê đủ thời gian giúp hạt cà phê nở đều và chiết xuất hương thơm đậm đà nhất."
    };
    options.milk = ["Bình thường", "Ít sữa đặc", "Nhiều sữa đặc"];
  } else if (name.includes("trà sữa") || name.includes("matcha") || name.includes("ô long") || name.includes("milktea")) {
    category = "Trà sữa";
    recipe = {
      ingredients: [
        "150ml Cốt hồng trà",
        "30g Bột béo chuyên dụng F&B",
        "20ml Nước đường cát Hàn Quốc",
        "Đá viên sạch"
      ],
      steps: [
        "Bước 1: Rót cốt hồng trà nóng vào bình lắc Shaker.",
        "Bước 2: Cho bột béo vào dùng muỗng khuấy tan hoàn toàn cốt trà.",
        "Bước 3: Thêm nước đường sệt và xúc đá viên đầy bình lắc.",
        "Bước 4: Đậy chặt nắp và lắc mạnh đều tay trong 10-15 giây.",
        "Bước 5: Cho topping vào đáy ly, rót trà sữa bọt mịn ra ly."
      ],
      tip: "Lắc mạnh với đá giúp trà sữa nhanh lạnh sâu và tạo lớp bọt ngậy béo."
    };
    options.toppings = [
      { name: "Trân châu đen dẻo", price: 5000 },
      { name: "Thạch dừa dai giòn", price: 5000 },
      { name: "Kem phô mai mặn (Macchiato)", price: 8000 }
    ];
  } else if (name.includes("sinh tố") || name.includes("nước ép") || name.includes("smoothie") || name.includes("juice") || name.includes("chanh") || name.includes("tắc")) {
    category = "Sinh tố & Nước ép";
    recipe = {
      ingredients: [
        "120g Trái cây tươi cắt nhỏ sạch vỏ",
        "25ml Nước đường sệt tinh luyện",
        "15ml Sữa đặc & 10ml Sữa tươi",
        "Đá bào"
      ],
      steps: [
        "Bước 1: Cho trái cây tươi đã sơ chế sạch vào cối máy xay sinh tố.",
        "Bước 2: Rót nước đường, sữa đặc và sữa tươi theo định lượng.",
        "Bước 3: Xúc một ly đá bào vừa đủ đổ vào cối.",
        "Bước 4: Bấm nút nhồi (Pulse) 3 lần phá đá, sau đó bật xay mịn sánh trong 30-45 giây.",
        "Bước 5: Rót sinh tố ra ly thủy tinh cao và trang trí."
      ],
      tip: "Sử dụng trái cây chín tới để có độ ngọt thanh tự nhiên và màu sắc tươi đẹp nhất."
    };
  }

  return { category, recipe, options };
};

export default getProductDetailsFallback;