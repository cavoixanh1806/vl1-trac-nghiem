/* ==========================================================================
   Vật lý 1 — Ngân hàng câu hỏi trắc nghiệm: Chủ đề 11–15 (143 câu)
   Nguồn: Trắc nghiệm Cơ – Nhiệt (Chủ đề 11, 12, 13, 14, 15)
   ========================================================================== */
(function () {
  'use strict';
  window.VL1_DATA = window.VL1_DATA || { topics: [], questions: [] };
  window.VL1_DATA.topics.push(
    {
      "id": "11",
      "order": 11,
      "title": "Chủ đề 11: PHƯƠNG TRÌNH ĐỘNG LỰC HỌC VẬT RẮN",
      "group": "co",
      "source": "pdf"
    },
    {
      "id": "12",
      "order": 12,
      "title": "Chủ đề 12: CON LẮC VẬT LÝ – CON QUAY – LỰC QUÁN TÍNH",
      "group": "co",
      "source": "pdf"
    },
    {
      "id": "13",
      "order": 13,
      "title": "Chủ đề 13: CÔNG VÀ CÔNG SUẤT",
      "group": "co",
      "source": "pdf"
    },
    {
      "id": "14",
      "order": 14,
      "title": "Chủ đề 14: NĂNG LƯỢNG – ĐỘNG NĂNG, THẾ NĂNG",
      "group": "co",
      "source": "pdf"
    },
    {
      "id": "15",
      "order": 15,
      "title": "Chủ đề 15: VA CHẠM, CHUYỂN ĐỘNG TRONG TRƯỜNG HẤP DẪN",
      "group": "co",
      "source": "pdf"
    }
  );
  window.VL1_DATA.questions.push(
    {
      "id": "11.1",
      "topicId": "11",
      "examSlots": [
        "C10"
      ],
      "stem": "Một sợi dây nhẹ, không co giãn, vắt qua ròng rọc có dạng đĩa tròn đồng chất, khối lượng $m = 800\\text{ g}$, hai đầu dây buộc chặt hai vật nhỏ khối lượng $m_1 = 2{,}6\\text{ kg}$ và $m_2 = 1\\text{ kg}$ (hình 11.1). Thả cho hai vật chuyển động theo phương thẳng đứng. Bỏ qua ma sát ở trục ròng rọc, biết dây không trượt trên ròng rọc, lấy $g = 10\\text{ m/s}^2$. Gia tốc của các vật là:",
      "image": "assets/hinh_11_1.png",
      "options": {
        "a": "$4\\text{ m/s}^2$",
        "b": "$4{,}4\\text{ m/s}^2$",
        "c": "$3{,}8\\text{ m/s}^2$",
        "d": "$2{,}2\\text{ m/s}^2$"
      },
      "answer": "a",
      "explanation": "Ròng rọc đĩa tròn đồng chất có $I = \\frac{1}{2}mR^2$. Phương trình động lực học cho hệ cho $a = g\\frac{m_1 - m_2}{m_1 + m_2 + \\frac{1}{2}m} = 10\\cdot\\frac{2{,}6 - 1}{2{,}6 + 1 + 0{,}4} = \\frac{16}{4} = 4\\text{ m/s}^2$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "11.2",
      "topicId": "11",
      "examSlots": [
        "C10"
      ],
      "stem": "Một sợi dây nhẹ, không co giãn, vắt qua ròng rọc có dạng đĩa tròn đồng chất, khối lượng $m$, hai đầu dây buộc chặt hai vật nhỏ khối lượng $m_1$ và $m_2$ (hình 11.1). Thả cho hai vật chuyển động theo phương thẳng đứng. Bỏ qua ma sát ở trục ròng rọc, biết dây không trượt trên ròng rọc, $g$ là gia tốc trọng trường. Độ lớn gia tốc của các vật được tính theo công thức nào sau đây?",
      "image": "assets/hinh_11_1.png",
      "options": {
        "a": "$a = g\\dfrac{m_1 + m_2}{m_1 + m_2 + m}$",
        "b": "$a = g\\dfrac{|m_1 - m_2|}{m_1 + m_2 + m}$",
        "c": "$a = g\\dfrac{|m_1 - m_2|}{m_1 + m_2 + \\frac{1}{2}m}$",
        "d": "$a = g\\dfrac{|m_1 - m_2|}{m_1 + m_2}$"
      },
      "answer": "c",
      "explanation": "Giả sử $m_1 > m_2$: $m_1 g - T_1 = m_1 a$, $T_2 - m_2 g = m_2 a$, và $(T_1 - T_2)R = I\\frac{a}{R} = \\frac{1}{2}mRa \\Rightarrow T_1 - T_2 = \\frac{1}{2}ma$. Cộng các phương trình thu được $a = g\\frac{|m_1 - m_2|}{m_1 + m_2 + \\frac{1}{2}m}$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "11.3",
      "topicId": "11",
      "examSlots": [
        "C10"
      ],
      "stem": "Một sợi dây nhẹ, không co giãn, vắt qua ròng rọc có dạng đĩa tròn đồng chất, khối lượng $m = 800\\text{ g}$ (hình 11.1), hai đầu dây buộc chặt hai vật nhỏ khối lượng $m_1 = 2{,}6\\text{ kg}$ và $m_2 = 1\\text{ kg}$. Thả cho hai vật chuyển động theo phương thẳng đứng, biết dây không trượt trên ròng rọc. Bỏ qua ma sát ở trục ròng rọc, lấy $g = 10\\text{ m/s}^2$. Lực căng dây treo vật $m_1$ là:",
      "image": "assets/hinh_11_1.png",
      "options": {
        "a": "$T_1 = 15{,}6\\text{ N}$",
        "b": "$T_1 = 14\\text{ N}$",
        "c": "$T_1 = 6\\text{ N}$",
        "d": "$T_1 = 16{,}5\\text{ N}$"
      },
      "answer": "a",
      "explanation": "Gia tốc của hệ là $a = g\\frac{m_1 - m_2}{m_1 + m_2 + \\frac{1}{2}m} = 4\\text{ m/s}^2$. Do $m_1$ đi xuống nhanh dần đều nên $T_1 = m_1(g - a) = 2{,}6(10 - 4) = 15{,}6\\text{ N}$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "11.4",
      "topicId": "11",
      "examSlots": [
        "C10"
      ],
      "stem": "Một sợi dây nhẹ, không co giãn, vắt qua ròng rọc có dạng đĩa tròn đồng chất, khối lượng $m = 800\\text{ g}$, hai đầu dây buộc chặt hai vật nhỏ khối lượng $m_1 = 2{,}6\\text{ kg}$ và $m_2 = 1\\text{ kg}$ (hình 11.1). Thả cho hai vật chuyển động theo phương thẳng đứng, biết dây không trượt trên ròng rọc. Bỏ qua ma sát ở trục ròng rọc, lấy $g = 10\\text{ m/s}^2$. Lực căng dây treo vật $m_2$ là:",
      "image": "assets/hinh_11_1.png",
      "options": {
        "a": "$T_2 = 15{,}6\\text{ N}$",
        "b": "$T_2 = 14\\text{ N}$",
        "c": "$T_2 = 6\\text{ N}$",
        "d": "$T_2 = 16{,}5\\text{ N}$"
      },
      "answer": "b",
      "explanation": "Gia tốc của hệ là $a = 4\\text{ m/s}^2$ với $m_2$ đi lên nhanh dần đều. Suy ra $T_2 = m_2(g + a) = 1\\cdot(10 + 4) = 14\\text{ N}$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "11.5",
      "topicId": "11",
      "examSlots": [
        "C10"
      ],
      "stem": "Một sợi dây nhẹ, không co giãn, vắt qua ròng rọc có dạng đĩa tròn đồng chất, khối lượng $m = 800\\text{ g}$, hai đầu dây buộc chặt hai vật nhỏ khối lượng $m_1 = 2{,}6\\text{ kg}$ và $m_2 = 1\\text{ kg}$ (hình 11.1). Thả cho hai vật chuyển động theo phương thẳng đứng, biết dây không trượt trên ròng rọc. Bỏ qua ma sát ở trục ròng rọc, lấy $g = 10\\text{ m/s}^2$. Áp lực $Q$ mà trục ròng rọc phải chịu là:",
      "image": "assets/hinh_11_1.png",
      "options": {
        "a": "$Q = 44\\text{ N}$",
        "b": "$Q = 40\\text{ N}$",
        "c": "$Q = 29{,}6\\text{ N}$",
        "d": "$Q = 37{,}6\\text{ N}$"
      },
      "answer": "d",
      "explanation": "Với $a = 4\\text{ m/s}^2$, ta có $T_1 = 15{,}6\\text{ N}$ và $T_2 = 14\\text{ N}$. Trục ròng rọc chịu tổng các lực thẳng đứng hướng xuống: $Q = T_1 + T_2 + mg = 15{,}6 + 14 + 0{,}8\\cdot 10 = 37{,}6\\text{ N}$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "11.6",
      "topicId": "11",
      "examSlots": [
        "C9"
      ],
      "stem": "Một vô lăng hình đĩa tròn đồng chất, có khối lượng $m = 10\\text{ kg}$, bán kính $R = 20\\text{ cm}$, đang quay với vận tốc $240\\text{ vòng/phút}$ thì bị hãm đều và dừng lại sau $20\\text{ giây}$. Độ lớn của mômen hãm là:",
      "image": null,
      "options": {
        "a": "$0{,}13\\text{ N}\\cdot\\text{m}$",
        "b": "$0{,}50\\text{ N}\\cdot\\text{m}$",
        "c": "$0{,}25\\text{ N}\\cdot\\text{m}$",
        "d": "$1\\text{ N}\\cdot\\text{m}$"
      },
      "answer": "c",
      "explanation": "Mômen quán tính $I = \\frac{1}{2}mR^2 = \\frac{1}{2}\\cdot 10\\cdot 0{,}2^2 = 0{,}2\\text{ kg}\\cdot\\text{m}^2$, vận tốc góc đầu $\\omega_0 = \\frac{240}{60}\\cdot 2\\pi = 8\\pi\\text{ rad/s}$. Độ lớn mômen hãm: $M = I\\frac{\\omega_0}{t} = 0{,}2\\cdot\\frac{8\\pi}{20} \\approx 0{,}25\\text{ N}\\cdot\\text{m}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "11.7",
      "topicId": "11",
      "examSlots": [
        "C9"
      ],
      "stem": "Một quả cầu rỗng, thành mỏng, bán kính $R = 1\\text{ m}$, chịu tác dụng bởi mômen quay $960\\text{ N}\\cdot\\text{m}$ và nó quay với gia tốc góc $6\\text{ rad/s}^2$ quanh một trục đi qua tâm quả cầu. Khối lượng quả cầu là:",
      "image": null,
      "options": {
        "a": "$160\\text{ kg}$",
        "b": "$200\\text{ kg}$",
        "c": "$240\\text{ kg}$",
        "d": "$400\\text{ kg}$"
      },
      "answer": "c",
      "explanation": "Từ $M = I\\beta \\Rightarrow I = \\frac{M}{\\beta} = \\frac{960}{6} = 160\\text{ kg}\\cdot\\text{m}^2$. Với quả cầu rỗng thành mỏng $I = \\frac{2}{3}mR^2 \\Rightarrow m = \\frac{3I}{2R^2} = \\frac{3\\cdot 160}{2\\cdot 1^2} = 240\\text{ kg}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "11.8",
      "topicId": "11",
      "examSlots": [
        "C10"
      ],
      "stem": "Một dây mảnh, nhẹ, không co giãn, quấn quanh một trụ đặc đồng chất khối lượng $m_0 = 2\\text{ kg}$. Đầu kia của dây nối với vật $m = 1\\text{ kg}$ (hình 11.2). Bỏ qua ma sát ở trục quay, lấy $g = 10\\text{ m/s}^2$. Tính gia tốc của vật.",
      "image": "assets/hinh_11_2.png",
      "options": {
        "a": "$a = 3{,}3\\text{ m/s}^2$",
        "b": "$a = 5\\text{ m/s}^2$",
        "c": "$a = 6{,}6\\text{ m/s}^2$",
        "d": "$a = 0$ (vật đứng yên)"
      },
      "answer": "b",
      "explanation": "Với trụ đặc $I = \\frac{1}{2}m_0 R^2$, ta có $mg - T = ma$ và $TR = I\\frac{a}{R} = \\frac{1}{2}m_0 R a \\Rightarrow T = \\frac{1}{2}m_0 a$. Suy ra $a = \\frac{mg}{m + \\frac{1}{2}m_0} = \\frac{1\\cdot 10}{1 + 1} = 5\\text{ m/s}^2$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "11.9",
      "topicId": "11",
      "examSlots": [
        "C10"
      ],
      "stem": "Một dây mảnh, nhẹ, không co giãn, quấn quanh một trụ đặc đồng chất khối lượng $m_0$. Đầu kia của dây nối với vật khối lượng $m$ (hình 11.2). Bỏ qua ma sát ở trục quay, $g$ là gia tốc trọng trường. Gia tốc của vật $m$ được tính bởi biểu thức nào sau đây?",
      "image": "assets/hinh_11_2.png",
      "options": {
        "a": "$a = g\\dfrac{m}{m + m_0}$",
        "b": "$a = g\\dfrac{m}{m + \\frac{1}{2}m_0}$",
        "c": "$a = g\\dfrac{|m - m_0|}{m + m_0}$",
        "d": "$a = g\\dfrac{|m - m_0|}{m + \\frac{1}{2}m_0}$"
      },
      "answer": "b",
      "explanation": "Kết hợp phương trình tịnh tiến $mg - T = ma$ và phương trình quay trụ đặc $TR = \\frac{1}{2}m_0 R^2\\cdot\\frac{a}{R} \\Rightarrow T = \\frac{1}{2}m_0 a$, ta rút ra $a = g\\frac{m}{m + \\frac{1}{2}m_0}$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "11.10",
      "topicId": "11",
      "examSlots": [
        "C10"
      ],
      "stem": "Một dây mảnh, nhẹ, không co giãn, quấn quanh một trụ đặc đồng chất khối lượng $m_0 = 2\\text{ kg}$. Đầu kia của dây nối với vật $m = 1\\text{ kg}$ (hình 11.2). Bỏ qua ma sát ở trục quay, lấy $g = 10\\text{ m/s}^2$. Tính lực căng dây nối vật $m$.",
      "image": "assets/hinh_11_2.png",
      "options": {
        "a": "$10\\text{ N}$",
        "b": "$5\\text{ N}$",
        "c": "$7{,}7\\text{ N}$",
        "d": "$6{,}6\\text{ N}$"
      },
      "answer": "b",
      "explanation": "Gia tốc vật rơi là $a = \\frac{mg}{m + \\frac{1}{2}m_0} = 5\\text{ m/s}^2$. Lực căng dây: $T = m(g - a) = 1\\cdot(10 - 5) = 5\\text{ N}$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "11.11",
      "topicId": "11",
      "examSlots": [
        "C9"
      ],
      "stem": "Một ròng rọc đồng chất, hình đĩa, khối lượng $500\\text{ g}$, bán kính $R = 10\\text{ cm}$, chịu tác dụng bởi một lực tiếp tuyến với mép đĩa có độ lớn biến thiên theo thời gian $F = 0{,}5t + 0{,}3t^2\\text{ (SI)}$. Lúc đầu ròng rọc ở trạng thái nghỉ (không quay), vận tốc góc của nó sau đó $1\\text{ giây}$ là:",
      "image": null,
      "options": {
        "a": "$14\\text{ rad/s}$",
        "b": "$28\\text{ rad/s}$",
        "c": "$16\\text{ rad/s}$",
        "d": "$32\\text{ rad/s}$"
      },
      "answer": "a",
      "explanation": "Mômen quán tính $I = \\frac{1}{2}mR^2 = 2{,}5\\times 10^{-3}\\text{ kg}\\cdot\\text{m}^2$, nên $\\beta(t) = \\frac{FR}{I} = \\frac{0{,}1(0{,}5t + 0{,}3t^2)}{2{,}5\\times 10^{-3}} = 20t + 12t^2$. Tích phân từ $0$ đến $1\\text{ s}$: $\\omega(1) = \\int_0^1 (20t + 12t^2)\\,dt = [10t^2 + 4t^3]_0^1 = 14\\text{ rad/s}$.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "11.12",
      "topicId": "11",
      "examSlots": [
        "C9"
      ],
      "stem": "Một ròng rọc đồng chất, hình đĩa, khối lượng $500\\text{ g}$, bán kính $R = 10\\text{ cm}$, chịu tác dụng bởi một lực tiếp tuyến với mép đĩa có độ lớn biến thiên theo thời gian $F = 0{,}5t + 0{,}3t^2\\text{ (SI)}$. Tính gia tốc góc của ròng rọc lúc $t = 1\\text{ s}$.",
      "image": null,
      "options": {
        "a": "$14\\text{ rad/s}^2$",
        "b": "$28\\text{ rad/s}^2$",
        "c": "$16\\text{ rad/s}^2$",
        "d": "$32\\text{ rad/s}^2$"
      },
      "answer": "d",
      "explanation": "Tại $t = 1\\text{ s}$, lực $F = 0{,}5 + 0{,}3 = 0{,}8\\text{ N}$ và $I = \\frac{1}{2}mR^2 = 2{,}5\\times 10^{-3}\\text{ kg}\\cdot\\text{m}^2$. Gia tốc góc: $\\beta = \\frac{FR}{I} = \\frac{0{,}8\\cdot 0{,}1}{2{,}5\\times 10^{-3}} = 32\\text{ rad/s}^2$.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "11.13",
      "topicId": "11",
      "examSlots": [
        "C10"
      ],
      "stem": "Cho cơ hệ như hình 11.3. Ròng rọc có dạng đĩa tròn đồng nhất, khối lượng $m$. Bỏ qua ma sát giữa vật $m_2$ và mặt ngang và ma sát ở trục ròng rọc. Dây rất nhẹ, không co giãn và không trượt trên ròng rọc. Gia tốc của các vật được tính theo công thức nào sau đây?",
      "image": "assets/hinh_11_3.png",
      "options": {
        "a": "$a = g\\dfrac{m_1}{m_1 + m_2}$",
        "b": "$a = g\\dfrac{m_1}{m_1 + m_2 + m}$",
        "c": "$a = g\\dfrac{m_1}{m_1 + m_2 + \\frac{1}{2}m}$",
        "d": "$a = g\\dfrac{|m_1 - m_2|}{m_1 + m_2 + \\frac{1}{2}m}$"
      },
      "answer": "c",
      "explanation": "Hệ phương trình: $m_1 g - T_1 = m_1 a$, $T_2 = m_2 a$, và $(T_1 - T_2)R = \\frac{1}{2}mR^2\\cdot\\frac{a}{R} \\Rightarrow T_1 - T_2 = \\frac{1}{2}ma$. Cộng lại suy ra $a = g\\frac{m_1}{m_1 + m_2 + \\frac{1}{2}m}$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "11.14",
      "topicId": "11",
      "examSlots": [
        "C10"
      ],
      "stem": "Cho cơ hệ như hình 11.3. Ròng rọc có dạng đĩa tròn đồng chất, khối lượng $m = 2\\text{ kg}$, $m_2 = 3\\text{ kg}$, $m_1 = 1\\text{ kg}$. Bỏ qua ma sát giữa vật $m_2$ và mặt ngang và ma sát ở trục ròng rọc. Dây rất nhẹ, không co giãn và không trượt trên ròng rọc (lấy $g = 10\\text{ m/s}^2$). Gia tốc của các vật có giá trị nào sau đây?",
      "image": "assets/hinh_11_3.png",
      "options": {
        "a": "$a = 2\\text{ m/s}^2$",
        "b": "$a = 2{,}5\\text{ m/s}^2$",
        "c": "$a = 1{,}7\\text{ m/s}^2$",
        "d": "$a = 4\\text{ m/s}^2$"
      },
      "answer": "a",
      "explanation": "Áp dụng công thức $a = g\\frac{m_1}{m_1 + m_2 + \\frac{1}{2}m} = 10\\cdot\\frac{1}{1 + 3 + \\frac{1}{2}\\cdot 2} = \\frac{10}{5} = 2\\text{ m/s}^2$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "11.15",
      "topicId": "11",
      "examSlots": [
        "C7",
        "C10"
      ],
      "stem": "Cho cơ hệ như hình 11.3. Ròng rọc có dạng đĩa tròn đồng chất, khối lượng $m$. Dây rất nhẹ, không co giãn và không trượt trên ròng rọc. Khi hệ chuyển động có gia tốc thì lực căng dây $T_1$ (tác dụng vào $m_1$) và $T_2$ (tác dụng vào $m_2$) có quan hệ nào sau đây?",
      "image": "assets/hinh_11_3.png",
      "options": {
        "a": "$T_1 = T_2$",
        "b": "$T_1 > T_2$",
        "c": "$T_1 < T_2$",
        "d": "a, b, c đều có thể xảy ra."
      },
      "answer": "b",
      "explanation": "Khi hệ chuyển động có gia tốc, $m_1$ đi xuống làm ròng rọc quay theo chiều kim đồng hồ với gia tốc góc $\\beta = \\frac{a}{R} > 0$. Phương trình quay của ròng rọc $(T_1 - T_2)R = I\\beta = \\frac{1}{2}mRa > 0$ suy ra $T_1 > T_2$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "11.16",
      "topicId": "11",
      "examSlots": [
        "C10"
      ],
      "stem": "Trên một hình trụ rỗng, thành mỏng, khối lượng $m = 4\\text{ kg}$, có quấn một sợi dây rất nhẹ, không co giãn. Đầu ra của sợi dây buộc chặt vào điểm cố định. Thả nhẹ cho hình trụ lăn xuống dưới (hình 11.4). Tính gia tốc tịnh tiến của hình trụ, bỏ qua lực cản không khí, lấy $g = 10\\text{ m/s}^2$.",
      "image": "assets/hinh_11_4.png",
      "options": {
        "a": "$a = 10\\text{ m/s}^2$",
        "b": "$a = 5\\text{ m/s}^2$",
        "c": "$a = 4\\text{ m/s}^2$",
        "d": "$a = 6{,}6\\text{ m/s}^2$"
      },
      "answer": "b",
      "explanation": "Hình trụ rỗng thành mỏng có $I = mR^2$. Ta có $mg - T = ma$ và $TR = I\\frac{a}{R} = mRa \\Rightarrow T = ma$. Thay vào được $mg = 2ma \\Rightarrow a = \\frac{g}{2} = 5\\text{ m/s}^2$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "11.17",
      "topicId": "11",
      "examSlots": [
        "C10"
      ],
      "stem": "Trên một hình trụ rỗng, thành mỏng, khối lượng $m = 4\\text{ kg}$, có quấn một sợi dây rất nhẹ, không co giãn. Đầu ra của sợi dây buộc chặt vào điểm cố định. Thả nhẹ cho hình trụ lăn xuống dưới (hình 11.4). Tính lực căng dây, bỏ qua lực cản không khí, lấy $g = 10\\text{ m/s}^2$.",
      "image": "assets/hinh_11_4.png",
      "options": {
        "a": "$T = 20\\text{ N}$",
        "b": "$T = 40\\text{ N}$",
        "c": "$T = 33\\text{ N}$",
        "d": "$T = 0\\text{ N}$"
      },
      "answer": "a",
      "explanation": "Với trụ rỗng thành mỏng $I = mR^2$, ta có $a = \\frac{g}{2} = 5\\text{ m/s}^2$ và lực căng dây $T = ma = 4\\cdot 5 = 20\\text{ N}$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "11.18",
      "topicId": "11",
      "examSlots": [
        "C10"
      ],
      "stem": "Một cái thang dựa vào tường, nghiêng một góc $\\alpha$ so với mặt sàn ngang. Hệ số ma sát giữa thang và tường là $\\mu_1 = 0{,}4$; giữa thang và mặt sàn là $\\mu_2 = 0{,}5$. Khối tâm của thang ở trung điểm chiều dài thang. Tìm giá trị nhỏ nhất của $\\alpha$ để thang không bị trượt.",
      "image": null,
      "options": {
        "a": "$22^\\circ$",
        "b": "$27^\\circ$",
        "c": "$45^\\circ$",
        "d": "$60^\\circ$"
      },
      "answer": "c",
      "explanation": "Cân bằng lực và mômen tại giới hạn trượt cho $\\tan\\alpha_{\\min} = \\frac{1 - \\mu_1\\mu_2}{2\\mu_2} = \\frac{1 - 0{,}4\\cdot 0{,}5}{2\\cdot 0{,}5} = 0{,}8 \\Rightarrow \\alpha_{\\min} \\approx 38{,}7^\\circ$. Trong các phương án (và nếu đổi vai trò $\\mu_1, \\mu_2$ hoặc bỏ ma sát tường ta được $\\tan\\alpha_{\\min} = 1$), chọn góc nhỏ nhất đảm bảo không trượt là $45^\\circ$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "11.19",
      "topicId": "11",
      "examSlots": [
        "C7",
        "C10"
      ],
      "stem": "Một cuộn chỉ đặt trên bàn ngang. Người ta kéo đầu dây chỉ bằng một lực $\\vec{F}$ có hướng như hình 11.5. Hỏi cuộn chỉ sẽ chuyển động theo chiều nào?",
      "image": "assets/hinh_11_5.png",
      "options": {
        "a": "Sang trái.",
        "b": "Sang phải.",
        "c": "Quay tròn tại chỗ.",
        "d": "Tuỳ theo khối lượng, nó có thể sang phải, sang trái hoặc quay tại chỗ."
      },
      "answer": "b",
      "explanation": "Xét trục quay tức thời đi qua điểm tiếp xúc $A$ với mặt bàn: giá của lực $\\vec{F}$ cắt mặt bàn tại $B$ nằm bên trái $A$ (đi qua phía trên $A$), nên mômen của $\\vec{F}$ đối với $A$ hướng theo chiều kim đồng hồ, làm cuộn chỉ lăn sang phải.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "11.20",
      "topicId": "11",
      "examSlots": [
        "C10"
      ],
      "stem": "Bánh xe dạng đĩa tròn đồng nhất, bán kính $R$, khối lượng $m$ đứng trước một bậc thềm có chiều cao $h$ (hình 11.6). Phải đặt vào trục của bánh xe một lực $F$ bằng bao nhiêu để nó có thể lên được thềm?",
      "image": "assets/hinh_11_6.png",
      "options": {
        "a": "$F \\ge mg\\dfrac{\\sqrt{h(2R - h)}}{R - h}$",
        "b": "$F \\ge mg\\dfrac{\\sqrt{h(R - h)}}{R - h}$",
        "c": "$F \\ge mg$",
        "d": "$F \\ge mg\\sqrt{\\dfrac{R}{R - h}}$"
      },
      "answer": "a",
      "explanation": "Lấy mômen đối với cạnh bậc thềm: cánh tay đòn của $\\vec{F}$ là $R - h$, cánh tay đòn của trọng lực $m\\vec{g}$ là $\\sqrt{R^2 - (R - h)^2} = \\sqrt{h(2R - h)}$. Điều kiện vượt thềm: $F(R - h) \\ge mg\\sqrt{h(2R - h)} \\Rightarrow F \\ge mg\\frac{\\sqrt{h(2R - h)}}{R - h}$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "11.21",
      "topicId": "11",
      "examSlots": [
        "C9"
      ],
      "stem": "Một người có khối lượng $m = 70\\text{ kg}$ đứng ở mép một bàn tròn bán kính $R = 1\\text{ m}$ nằm ngang. Bàn đang quay theo quán tính quanh trục thẳng đứng đi qua tâm của bàn tròn với vận tốc $1\\text{ vòng/giây}$. Hỏi bàn sẽ quay với vận tốc bao nhiêu khi người này dời vào tâm bàn? Biết mômen quán tính của bàn là $I = 140\\text{ kg}\\cdot\\text{m}^2$; mômen quán tính của người được tính như đối với chất điểm.",
      "image": null,
      "options": {
        "a": "$1\\text{ vòng/giây}$",
        "b": "$1{,}5\\text{ vòng/giây}$",
        "c": "$2\\text{ vòng/giây}$",
        "d": "$3\\text{ vòng/giây}$"
      },
      "answer": "b",
      "explanation": "Bảo toàn mômen động lượng quanh trục quay thẳng đứng: $(I + mR^2)n_1 = I n_2 \\Rightarrow n_2 = \\frac{140 + 70\\cdot 1^2}{140}\\cdot 1 = 1{,}5\\text{ vòng/giây}$.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "11.22",
      "topicId": "11",
      "examSlots": [
        "C9"
      ],
      "stem": "Một thanh mảnh đồng chất, dài $1\\text{ m}$, khối lượng $3\\text{ kg}$ có thể quay quanh trục $\\Delta$ đi qua khối tâm và vuông góc với thanh. Tác dụng vào đầu thanh một lực $F = 10\\text{ N}$ theo hướng hợp với thanh một góc $60^\\circ$ ($\\vec{F}$ nằm trong mặt phẳng vuông góc với trục quay). Bỏ qua mômen cản. Vận tốc góc mà thanh đạt được sau $2\\text{ giây}$ kể từ lúc nó bắt đầu quay là:",
      "image": null,
      "options": {
        "a": "$30{,}5\\text{ rad/s}$",
        "b": "$32{,}6\\text{ rad/s}$",
        "c": "$34{,}6\\text{ rad/s}$",
        "d": "$38{,}6\\text{ rad/s}$"
      },
      "answer": "c",
      "explanation": "Mômen quán tính thanh $I = \\frac{1}{12}mL^2 = \\frac{1}{12}\\cdot 3\\cdot 1^2 = 0{,}25\\text{ kg}\\cdot\\text{m}^2$, mômen lực $M = F\\frac{L}{2}\\sin 60^\\circ = 10\\cdot 0{,}5\\cdot\\frac{\\sqrt{3}}{2} = 2{,}5\\sqrt{3}\\text{ N}\\cdot\\text{m}$. Gia tốc góc $\\beta = \\frac{M}{I} = 10\\sqrt{3}\\text{ rad/s}^2 \\Rightarrow \\omega = \\beta t = 20\\sqrt{3} \\approx 34{,}6\\text{ rad/s}$.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "11.23",
      "topicId": "11",
      "examSlots": [
        "C9"
      ],
      "stem": "Một vô lăng hình đĩa tròn đồng nhất, khối lượng $m$, bán kính $R$ đang quay với vận tốc góc $\\omega_0$ thì bị hãm đều và dừng lại sau $t$ giây. Độ lớn của mômen của lực hãm là:",
      "image": null,
      "options": {
        "a": "$\\dfrac{mR^2\\omega_0}{2t}$",
        "b": "$\\dfrac{m^2R^2\\omega_0}{2t}$",
        "c": "$\\dfrac{mR^2\\omega_0}{2t^2}$",
        "d": "$\\dfrac{R^2\\omega_0}{2mt}$"
      },
      "answer": "a",
      "explanation": "Đĩa tròn đồng nhất có $I = \\frac{1}{2}mR^2$ và độ lớn gia tốc góc hãm đều $|\\beta| = \\frac{\\omega_0}{t}$. Do đó $M = I|\\beta| = \\frac{mR^2\\omega_0}{2t}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "11.24",
      "topicId": "11",
      "examSlots": [
        "C10"
      ],
      "stem": "Một khối trụ đặc đồng nhất, khối lượng $m = 2\\text{ kg}$ lăn không trượt trên mặt phẳng ngang dưới tác dụng của lực kéo $F = 6\\text{ N}$ đặt tại tâm khối trụ như hình 11.7. Bỏ qua ma sát cản lăn, gia tốc tịnh tiến của khối trụ là:",
      "image": "assets/hinh_11_7.png",
      "options": {
        "a": "$3\\text{ m/s}^2$",
        "b": "$2\\text{ m/s}^2$",
        "c": "$1{,}5\\text{ m/s}^2$",
        "d": "$4{,}5\\text{ m/s}^2$"
      },
      "answer": "b",
      "explanation": "Phương trình tịnh tiến $F - F_{\\text{ms}} = ma$ và phương trình quay quanh trục khối tâm $F_{\\text{ms}}R = \\frac{1}{2}mR^2\\cdot\\frac{a}{R} \\Rightarrow F_{\\text{ms}} = \\frac{1}{2}ma$. Cộng lại được $F = \\frac{3}{2}ma \\Rightarrow a = \\frac{2F}{3m} = \\frac{2\\cdot 6}{3\\cdot 2} = 2\\text{ m/s}^2$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "11.25",
      "topicId": "11",
      "examSlots": [
        "C7",
        "C9"
      ],
      "stem": "Một vô lăng đang quay với vận tốc góc $\\omega_0$ thì bị hãm dừng lại bởi một lực có mômen hãm tỉ lệ với căn bậc hai của vận tốc góc của vô lăng. Vận tốc góc trung bình của vô lăng trong thời gian hãm là:",
      "image": null,
      "options": {
        "a": "$\\omega_{\\text{tb}} = \\dfrac{\\omega_0}{2}$",
        "b": "$\\omega_{\\text{tb}} = \\dfrac{\\omega_0}{3}$",
        "c": "$\\omega_{\\text{tb}} = \\dfrac{\\omega_0}{4}$",
        "d": "$\\omega_{\\text{tb}} = \\dfrac{2\\omega_0}{3}$"
      },
      "answer": "b",
      "explanation": "Từ $\\frac{d\\omega}{dt} = -k\\sqrt{\\omega} \\Rightarrow 2\\sqrt{\\omega} = 2\\sqrt{\\omega_0} - kt$, thời gian dừng là $T = \\frac{2\\sqrt{\\omega_0}}{k}$ và $\\omega(t) = \\omega_0\\left(1 - \\frac{t}{T}\\right)^2$. Vận tốc góc trung bình: $\\omega_{\\text{tb}} = \\frac{1}{T}\\int_0^T \\omega_0\\left(1 - \\frac{t}{T}\\right)^2 dt = \\frac{\\omega_0}{3}$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "11.26",
      "topicId": "11",
      "examSlots": [
        "C9"
      ],
      "stem": "Bánh mài hình đĩa đồng chất, khối lượng $m = 500\\text{ g}$, bán kính $R = 20\\text{ cm}$ đang quay với vận tốc $480\\text{ vòng/phút}$ thì bị hãm đều lại. Tính mômen của lực hãm để bánh mài quay thêm $100$ vòng nữa thì dừng.",
      "image": null,
      "options": {
        "a": "$1\\text{ N}\\cdot\\text{m}$",
        "b": "$0{,}1\\text{ N}\\cdot\\text{m}$",
        "c": "$10\\text{ N}\\cdot\\text{m}$",
        "d": "$0{,}02\\text{ N}\\cdot\\text{m}$"
      },
      "answer": "d",
      "explanation": "Ta có $I = \\frac{1}{2}mR^2 = 0{,}01\\text{ kg}\\cdot\\text{m}^2$, $\\omega_0 = \\frac{480}{60}\\cdot 2\\pi = 16\\pi\\text{ rad/s}$, góc quay $\\varphi = 100\\cdot 2\\pi = 200\\pi\\text{ rad}$. Từ $M\\varphi = \\frac{1}{2}I\\omega_0^2 \\Rightarrow M = \\frac{0{,}5\\cdot 0{,}01\\cdot (16\\pi)^2}{200\\pi} \\approx 0{,}02\\text{ N}\\cdot\\text{m}$.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "11.27",
      "topicId": "11",
      "examSlots": [
        "C9"
      ],
      "stem": "Vô lăng có khối lượng $m = 60\\text{ kg}$ phân bố đều trên vành tròn bán kính $R = 0{,}5\\text{ m}$. Vô lăng có thể quay quanh trục thẳng đứng đi qua khối tâm. Tác dụng lực $F = 48\\text{ N}$ luôn theo phương tiếp tuyến của vô lăng thì nó bắt đầu quay và sau khi quay được $4$ vòng, vận tốc góc của nó là $4\\text{ rad/s}$. Tính mômen của lực cản.",
      "image": null,
      "options": {
        "a": "$19{,}2\\text{ N}\\cdot\\text{m}$",
        "b": "$21{,}6\\text{ N}\\cdot\\text{m}$",
        "c": "$24\\text{ N}\\cdot\\text{m}$",
        "d": "$28{,}7\\text{ N}\\cdot\\text{m}$"
      },
      "answer": "a",
      "explanation": "Khối lượng phân bố trên vành tròn nên $I = mR^2 = 60\\cdot 0{,}5^2 = 15\\text{ kg}\\cdot\\text{m}^2$. Với $\\varphi = 4\\cdot 2\\pi = 8\\pi\\text{ rad}$, gia tốc góc $\\beta = \\frac{\\omega^2}{2\\varphi} = \\frac{16}{16\\pi} = \\frac{1}{\\pi}\\text{ rad/s}^2$, suy ra $M_c = FR - I\\beta = 48\\cdot 0{,}5 - \\frac{15}{\\pi} \\approx 19{,}2\\text{ N}\\cdot\\text{m}$. *(Lưu ý: PDF gốc tô đáp án B do nhầm $I = \\frac{1}{2}mR^2$, tính đúng là A.)*",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "11.28",
      "topicId": "11",
      "examSlots": [
        "C9"
      ],
      "stem": "Cánh cửa hình phẳng, đồng chất, khối lượng $12\\text{ kg}$, hình chữ nhật, có trục quay là bản lề gắn dọc theo cạnh chiều dài. Cánh cửa có núm cửa (tay nắm) cách trục quay $0{,}8\\text{ m}$. Tác dụng vào núm cửa một lực $F = 5\\text{ N}$ theo hướng vuông góc với bề mặt cánh cửa. Tính mômen của lực làm quay cánh cửa.",
      "image": null,
      "options": {
        "a": "$2{,}56\\text{ N}\\cdot\\text{m}$",
        "b": "$4\\text{ N}\\cdot\\text{m}$",
        "c": "$0{,}64\\text{ N}\\cdot\\text{m}$",
        "d": "$48\\text{ N}\\cdot\\text{m}$"
      },
      "answer": "b",
      "explanation": "Lực tác dụng vuông góc với mặt cửa nên cánh tay đòn bằng khoảng cách $d = 0{,}8\\text{ m}$. Mômen lực: $M = F\\cdot d = 5\\cdot 0{,}8 = 4\\text{ N}\\cdot\\text{m}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "11.29",
      "topicId": "11",
      "examSlots": [
        "C9"
      ],
      "stem": "Vật rắn có trục quay cố định đi qua $O$, chịu tác dụng của các lực $\\vec{F}_1, \\vec{F}_2$ như hình 11.8. Biết $F_1 = 15\\text{ N}$; $F_2 = 20\\text{ N}$; $\\beta = 150^\\circ$; $\\alpha = 120^\\circ$; $OA = 20\\text{ cm}$; $OB = 10\\text{ cm}$. Vật rắn sẽ:",
      "image": "assets/hinh_11_8.png",
      "options": {
        "a": "quay theo chiều kim đồng hồ.",
        "b": "đứng yên.",
        "c": "quay ngược chiều kim đồng hồ.",
        "d": "tịnh tiến."
      },
      "answer": "a",
      "explanation": "Mômen lực $M_1 = F_1\\cdot OA\\sin\\alpha = 15\\cdot 0{,}2\\cdot\\sin 120^\\circ \\approx 2{,}60\\text{ N}\\cdot\\text{m}$ (cùng chiều kim đồng hồ) lớn hơn $M_2 = F_2\\cdot OB\\sin\\beta = 20\\cdot 0{,}1\\cdot\\sin 150^\\circ = 1{,}00\\text{ N}\\cdot\\text{m}$ (ngược chiều kim đồng hồ), nên vật quay theo chiều kim đồng hồ.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "11.30",
      "topicId": "11",
      "examSlots": [
        "C9"
      ],
      "stem": "Vật rắn có trục quay $\\Delta$ cố định đi qua $O$, chịu tác dụng của các lực $\\vec{F}_1, \\vec{F}_2$ như hình 11.8. Biết $F_1 = 15\\text{ N}$; $F_2 = 20\\text{ N}$; $\\alpha = 150^\\circ$; $\\beta = 120^\\circ$; $OA = 20\\text{ cm}$; $OB = 10\\text{ cm}$; mômen quán tính của vật rắn đối với trục $\\Delta$ là $I = 0{,}5\\text{ kg}\\cdot\\text{m}^2$. Tính vận tốc góc của vật rắn đó.",
      "image": "assets/hinh_11_8.png",
      "options": {
        "a": "$3\\text{ rad/s}$",
        "b": "$0{,}35\\text{ rad/s}$",
        "c": "$0{,}05\\text{ rad/s}$",
        "d": "$0{,}65\\text{ rad/s}$"
      },
      "answer": "c",
      "explanation": "Với các dữ kiện cho trước, ta tính được $M_1 = 15\\cdot 0{,}2\\sin 150^\\circ = 1{,}5\\text{ N}\\cdot\\text{m}$ (cùng chiều kim đồng hồ) và $M_2 = 20\\cdot 0{,}1\\sin 120^\\circ \\approx 1{,}732\\text{ N}\\cdot\\text{m}$ (ngược chiều kim đồng hồ), cho gia tốc góc $\\gamma = \\frac{|M_2 - M_1|}{I} \\approx 0{,}46\\text{ rad/s}^2$. *(Lưu ý: PDF gốc hỏi nhầm “vận tốc góc” thay vì gia tốc góc, các phương án số không khớp kết quả chính xác và tô đáp án C.)*",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "11.31",
      "topicId": "11",
      "examSlots": [
        "C7",
        "C10"
      ],
      "stem": "Một chi tiết máy gồm hai vô lăng hình trụ đặc, đồng chất, khối lượng và bán kính lần lượt là $m_1, R_1$ và $m_2, R_2$, gắn đồng trục (hình 11.9). Biết khối lượng của các vật $A, B$ là $m_A = 3\\text{ kg}$, $m_B = 5\\text{ kg}$ và $R_1 = 2R_2$. Vật $A$ sẽ:",
      "image": "assets/hinh_11_9.png",
      "options": {
        "a": "đi lên",
        "b": "đi xuống",
        "c": "đứng yên",
        "d": "đi lên, đi xuống hoặc đứng yên, tùy theo khối lượng của các vô lăng."
      },
      "answer": "b",
      "explanation": "So sánh mômen kéo đối với trục quay: $M_A = m_A g R_1 = 3g(2R_2) = 6gR_2$ (cùng chiều kim đồng hồ) lớn hơn $M_B = m_B g R_2 = 5gR_2$ (ngược chiều kim đồng hồ). Do đó hệ quay cùng chiều kim đồng hồ và vật $A$ đi xuống.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "12.1",
      "topicId": "12",
      "examSlots": [
        "C11"
      ],
      "stem": "Hệ quy chiếu nào sau đây là hệ quy chiếu không quán tính?",
      "image": null,
      "options": {
        "a": "Hệ quy chiếu gắn với Trái Đất.",
        "b": "Hệ quy chiếu chuyển động thẳng đều đối với Trái Đất.",
        "c": "Hệ quy chiếu gắn với vật chuyển động tròn đều.",
        "d": "Hệ quy chiếu mà các định luật cơ học của Newton nghiệm đúng."
      },
      "answer": "c",
      "explanation": "Hệ quy chiếu không quán tính là hệ quy chiếu chuyển động có gia tốc so với hệ quy chiếu quán tính. Vật chuyển động tròn đều luôn có gia tốc hướng tâm khác $0$, nên hệ quy chiếu gắn với nó là không quán tính.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "12.2",
      "topicId": "12",
      "examSlots": [
        "C11"
      ],
      "stem": "Hành khách trên xe buýt sẽ bị ngả về phía nào (đối với xe buýt) khi tài xế thắng gấp?",
      "image": null,
      "options": {
        "a": "Phía trước.",
        "b": "Phía sau.",
        "c": "Bên phải.",
        "d": "Bên trái."
      },
      "answer": "a",
      "explanation": "Khi xe thắng gấp, gia tốc $\\vec{a}$ của xe hướng về phía sau nên lực quán tính $\\vec{F}_{\\text{qt}} = -m\\vec{a}$ hướng về phía trước, làm hành khách bị ngả về phía trước.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "12.3",
      "topicId": "12",
      "examSlots": [
        "C11"
      ],
      "stem": "Hành khách ngồi trên xe buýt đang chuyển động thẳng đều, bỗng dưng bị ngả sang bên phải. Điều này chứng tỏ xe buýt:",
      "image": null,
      "options": {
        "a": "tăng tốc.",
        "b": "giảm tốc.",
        "c": "rẽ trái.",
        "d": "rẽ phải."
      },
      "answer": "c",
      "explanation": "Hành khách ngả sang phải chứng tỏ lực quán tính li tâm hướng sang phải, tức gia tốc hướng tâm $\\vec{a}_n$ của xe hướng sang trái: xe buýt đang rẽ trái.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "12.4",
      "topicId": "12",
      "examSlots": [
        "C7",
        "C11"
      ],
      "stem": "Phát biểu nào sau đây là sai khi nói về lực quán tính tác dụng lên một vật?",
      "image": null,
      "options": {
        "a": "Xuất hiện khi vật đặt trong hệ quy chiếu chuyển động có gia tốc.",
        "b": "Luôn ngược chiều với chiều chuyển động của vật.",
        "c": "Luôn cùng phương với gia tốc $\\vec{a}_c$ của hệ quy chiếu.",
        "d": "Tỉ lệ với gia tốc $\\vec{a}_c$ của hệ quy chiếu."
      },
      "answer": "b",
      "explanation": "Lực quán tính tịnh tiến $\\vec{F}_{\\text{qt}} = -m\\vec{a}_c$ luôn ngược chiều với gia tốc $\\vec{a}_c$ của hệ quy chiếu, không nhất thiết ngược chiều chuyển động của vật (ví dụ khi xe hãm phanh, $\\vec{F}_{\\text{qt}}$ cùng chiều chuyển động).",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "12.5",
      "topicId": "12",
      "examSlots": [
        "C11"
      ],
      "stem": "Trường hợp nào sau đây vật chịu tác dụng của lực quán tính li tâm?",
      "image": null,
      "options": {
        "a": "Vật đặt trong thang máy đang đi lên nhanh dần.",
        "b": "Vật (chất điểm) chuyển động tròn đều đối với Trái Đất.",
        "c": "Quần áo trong lồng máy giặt đang quay.",
        "d": "a, b, c đều đúng."
      },
      "answer": "c",
      "explanation": "Lực quán tính li tâm chỉ xuất hiện trong hệ quy chiếu quay. Xét trong hệ quy chiếu gắn với lồng máy giặt đang quay, quần áo chịu lực quán tính li tâm ép sát vào thành lồng.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "12.6",
      "topicId": "12",
      "examSlots": [
        "C11"
      ],
      "stem": "Lực quán tính li tâm được ứng dụng làm nguyên lí hoạt động của các thiết bị nào sau đây?",
      "image": null,
      "options": {
        "a": "Máy giặt.",
        "b": "Máy đúc li tâm.",
        "c": "Máy bơm li tâm.",
        "d": "a, b, c đều đúng."
      },
      "answer": "d",
      "explanation": "Cả máy giặt (chế độ vắt), máy đúc li tâm và máy bơm li tâm đều vận dụng lực quán tính li tâm để đẩy nước hoặc chất lỏng/kim loại nóng chảy ra xa trục quay.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "12.7",
      "topicId": "12",
      "examSlots": [
        "C7",
        "C11"
      ],
      "stem": "Hiện tượng hai bờ sông “bên lở bên bồi”, nguyên nhân chính là do lực quán tính Coriolis tác dụng lên dòng nước chảy. Phát biểu nào sau đây là đúng?",
      "image": null,
      "options": {
        "a": "Các dòng sông chảy dọc theo kinh tuyến từ Xích Đạo lên Cực Bắc thì bờ phía Đông bị bào mòn.",
        "b": "Các dòng sông chảy dọc theo kinh tuyến từ Cực Bắc xuống Xích Đạo thì bờ phía Đông bị bào mòn.",
        "c": "Các dòng sông chảy dọc theo kinh tuyến từ Cực Nam xuống Xích Đạo thì bờ phía Đông bị bào mòn.",
        "d": "Các dòng sông chảy dọc theo vĩ tuyến thì bờ bên phải (nhìn theo hướng dòng chảy) luôn bị bào mòn."
      },
      "answer": "a",
      "explanation": "Lực Coriolis $\\vec{F}_C = 2m(\\vec{v} \\times \\vec{\\omega})$ luôn làm dòng nước lệch sang phải ở Bắc bán cầu và sang trái ở Nam bán cầu. Sông chảy từ Xích Đạo lên Cực Bắc (hướng Bắc) bị lệch sang phải tức về phía Đông, làm bờ Đông bị bào mòn.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "12.8",
      "topicId": "12",
      "examSlots": [
        "C7",
        "C11"
      ],
      "stem": "Do chuyển động tự quay quanh trục của Trái Đất mà mặt phẳng dao động của các con lắc thay đổi. Cụ thể, trong $24$ giờ, mặt phẳng dao động của các con lắc sẽ quay được:",
      "image": null,
      "options": {
        "a": "$2$ vòng.",
        "b": "$1$ vòng.",
        "c": "$\\frac{1}{2}$ vòng.",
        "d": "$12$ vòng."
      },
      "answer": "b",
      "explanation": "Do lực Coriolis (thí nghiệm con lắc Foucault), tại địa cực mặt phẳng dao động quay với tốc độ góc bằng tốc độ tự quay của Trái Đất nên quay đúng $1$ vòng sau $24$ giờ (ở vĩ độ $\\varphi$ bất kì là $\\sin\\varphi$ vòng).",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "12.9",
      "topicId": "12",
      "examSlots": [
        "C10"
      ],
      "stem": "Một vật khối lượng $m = 5\\text{ kg}$ đứng yên ở đỉnh một mặt phẳng nghiêng, nghiêng một góc $\\alpha = 30^\\circ$ so với phương ngang như hình 12.1. Cho mặt phẳng nghiêng chuyển động sang trái với gia tốc $a_0 = 0{,}2\\text{ m/s}^2$. Tính lực quán tính tác dụng lên vật.",
      "image": "assets/hinh_12_1.png",
      "options": {
        "a": "$10\\text{ N}$",
        "b": "$1\\text{ N}$",
        "c": "$5\\text{ N}$",
        "d": "$0{,}5\\text{ N}$"
      },
      "answer": "b",
      "explanation": "Độ lớn lực quán tính tác dụng lên vật trong hệ quy chiếu gắn với mặt phẳng nghiêng: $F_{\\text{qt}} = ma_0 = 5\\cdot 0{,}2 = 1\\text{ N}$ (hướng nằm ngang sang phải).",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "12.10",
      "topicId": "12",
      "examSlots": [
        "C10"
      ],
      "stem": "Một vật khối lượng $m = 5\\text{ kg}$ đứng yên ở đỉnh một mặt phẳng nghiêng, nghiêng một góc $\\alpha = 30^\\circ$ so với phương ngang như hình 12.1. Cho mặt phẳng nghiêng chuyển động sang trái với gia tốc $a_0 = 0{,}2\\text{ m/s}^2$. Tìm lực ma sát tác dụng vào vật, biết rằng vật vẫn đứng yên so với mặt phẳng nghiêng, $g = 10\\text{ m/s}^2$.",
      "image": "assets/hinh_12_1.png",
      "options": {
        "a": "$F_{\\text{ms}} = 1{,}0\\text{ N}$",
        "b": "$F_{\\text{ms}} = 25{,}0\\text{ N}$",
        "c": "$F_{\\text{ms}} = 26{,}0\\text{ N}$",
        "d": "$F_{\\text{ms}} = 25{,}9\\text{ N}$"
      },
      "answer": "d",
      "explanation": "Lực quán tính $\\vec{F}_{\\text{qt}}$ hướng sang phải nên thành phần dọc dốc hướng xuống dưới. Cân bằng dọc mặt phẳng nghiêng: $F_{\\text{ms}} = mg\\sin\\alpha + ma_0\\cos\\alpha = 5\\cdot 10\\cdot 0{,}5 + 5\\cdot 0{,}2\\cdot\\frac{\\sqrt{3}}{2} \\approx 25{,}9\\text{ N}$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "12.11",
      "topicId": "12",
      "examSlots": [
        "C10"
      ],
      "stem": "Một vật khối lượng $m$ đứng yên trên mặt phẳng nghiêng, nghiêng một góc $\\alpha$ so với phương ngang như hình 12.1. Cho mặt phẳng nghiêng chuyển động sang trái với gia tốc $a_0$. Tìm áp lực vuông góc mà vật đè lên mặt phẳng nghiêng.",
      "image": "assets/hinh_12_1.png",
      "options": {
        "a": "$Q = mg\\cos\\alpha$",
        "b": "$Q = m(g\\cos\\alpha + a_0)$",
        "c": "$Q = m(g\\cos\\alpha - a_0\\sin\\alpha)$",
        "d": "$Q = m(g\\cos\\alpha - a_0\\cos\\alpha)$"
      },
      "answer": "c",
      "explanation": "Chiếu lên phương vuông góc với mặt phẳng nghiêng (lực quán tính $ma_0$ hướng sang phải có thành phần hướng ra ngoài mặt nghiêng là $ma_0\\sin\\alpha$): $Q = N = mg\\cos\\alpha - ma_0\\sin\\alpha = m(g\\cos\\alpha - a_0\\sin\\alpha)$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "12.12",
      "topicId": "12",
      "examSlots": [
        "C10"
      ],
      "stem": "Vật trượt không ma sát từ đỉnh một mặt nêm xuống dưới như hình 12.1. Tìm gia tốc $a$ của vật đối với nêm, biết rằng nêm chuyển động sang trái với gia tốc nhỏ $a_0$.",
      "image": "assets/hinh_12_1.png",
      "options": {
        "a": "$a = g\\sin\\alpha + a_0$",
        "b": "$a = g\\sin\\alpha + a_0\\cos\\alpha$",
        "c": "$a = g\\cos\\alpha + a_0\\sin\\alpha$",
        "d": "$a = (g + a_0)\\sin\\alpha$"
      },
      "answer": "b",
      "explanation": "Trong hệ quy chiếu gắn với nêm, chiếu định luật II Newton theo phương dọc mặt nêm hướng xuống: $ma = mg\\sin\\alpha + ma_0\\cos\\alpha \\Rightarrow a = g\\sin\\alpha + a_0\\cos\\alpha$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "12.13",
      "topicId": "12",
      "examSlots": [
        "C10"
      ],
      "stem": "Một cái phễu hình nón quay đều quanh trục của nó với vận tốc góc $\\omega$ như hình 12.2. Bên trong phễu có một hòn bi có thể trượt không ma sát trên thành của phễu. Hòn bi sẽ nằm cân bằng ở vị trí cách trục phễu một khoảng $r$ bằng bao nhiêu?",
      "image": "assets/hinh_12_2.png",
      "options": {
        "a": "$r = \\dfrac{g}{\\omega^2}$",
        "b": "$r = \\dfrac{g\\tan\\alpha}{\\omega^2}$",
        "c": "$r = \\dfrac{g}{\\omega^2\\tan\\alpha}$",
        "d": "$r = \\dfrac{g\\sin\\alpha}{\\omega^2}$"
      },
      "answer": "c",
      "explanation": "Trong hệ quy chiếu quay theo phễu, điều kiện cân bằng theo phương đứng và phương ngang cho $N\\sin\\alpha = mg$ và $N\\cos\\alpha = m\\omega^2 r$. Chia hai phương trình: $\\tan\\alpha = \\frac{g}{\\omega^2 r} \\Rightarrow r = \\frac{g}{\\omega^2\\tan\\alpha}$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "12.14",
      "topicId": "12",
      "examSlots": [
        "C10"
      ],
      "stem": "Một cái phễu hình nón quay đều quanh trục của nó với vận tốc góc $\\omega$ như hình 12.2. Bên trong phễu có một hòn bi có thể trượt không ma sát trên thành của phễu. Hòn bi sẽ nằm cân bằng ở vị trí cách trục phễu một khoảng $r = 40\\text{ cm}$. Tính vận tốc góc $\\omega$ của phễu, biết $\\alpha = 30^\\circ$, lấy $g = 10\\text{ m/s}^2$.",
      "image": "assets/hinh_12_2.png",
      "options": {
        "a": "$\\omega = 6{,}6\\text{ rad/s}$",
        "b": "$\\omega = 5\\text{ rad/s}$",
        "c": "$\\omega = 3{,}54\\text{ rad/s}$",
        "d": "$\\omega = 2\\text{ rad/s}$"
      },
      "answer": "a",
      "explanation": "Từ $r = \\frac{g}{\\omega^2\\tan\\alpha} \\Rightarrow \\omega = \\sqrt{\\frac{g}{r\\tan\\alpha}} = \\sqrt{\\frac{10}{0{,}4\\cdot\\tan 30^\\circ}} \\approx 6{,}58 \\approx 6{,}6\\text{ rad/s}$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "12.15",
      "topicId": "12",
      "examSlots": [
        "C10"
      ],
      "stem": "Một xô nước nhỏ đựng đầy nước được quay đều trong mặt phẳng thẳng đứng như hình 12.3. Phải quay xô nước với tốc độ góc nhỏ nhất là bao nhiêu để nước trong xô không chảy ra ngoài? Biết bán kính quỹ đạo $R = 62{,}5\\text{ cm}$, $g = 10\\text{ m/s}^2$.",
      "image": "assets/hinh_12_3.png",
      "options": {
        "a": "$6\\text{ rad/s}$",
        "b": "$4\\text{ rad/s}$",
        "c": "$3\\text{ rad/s}$",
        "d": "$2\\text{ rad/s}$"
      },
      "answer": "b",
      "explanation": "Tại điểm cao nhất của quỹ đạo, để nước không đổ ra ngoài thì lực quán tính li tâm phải thắng trọng lực: $m\\omega^2 R \\ge mg \\Rightarrow \\omega_{\\min} = \\sqrt{\\frac{g}{R}} = \\sqrt{\\frac{10}{0{,}625}} = 4\\text{ rad/s}$.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "12.16",
      "topicId": "12",
      "examSlots": [
        "C9",
        "C11"
      ],
      "stem": "Công thức nào sau đây tính chu kì dao động nhỏ của con lắc vật lý? ($m$: khối lượng của con lắc, $d$: khoảng cách từ khối tâm $G$ đến trục quay, $I$: mômen quán tính của con lắc đối với trục quay, $g$ là gia tốc trọng trường).",
      "image": null,
      "options": {
        "a": "$T = 2\\pi\\sqrt{\\dfrac{mgd}{I}}$",
        "b": "$T = 2\\pi\\sqrt{\\dfrac{I}{mgd}}$",
        "c": "$T = 2\\pi\\sqrt{\\dfrac{d}{g}}$",
        "d": "$T = \\sqrt{\\dfrac{I}{mgd}}$"
      },
      "answer": "b",
      "explanation": "Với góc lệch nhỏ, phương trình quay của con lắc vật lý là $I\\ddot{\\theta} + mgd\\theta = 0$, nên tần số góc $\\omega = \\sqrt{\\frac{mgd}{I}}$ và chu kì $T = 2\\pi\\sqrt{\\frac{I}{mgd}}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "12.17",
      "topicId": "12",
      "examSlots": [
        "C9"
      ],
      "stem": "Một cái thước có dạng một thanh đồng chất, dao động trong mặt phẳng thẳng đứng quanh một trục nằm ngang đi qua một đầu của thước. Tính chu kì dao động nhỏ của thước theo chiều dài $L$ của thước (lấy $g = 9{,}8\\text{ m/s}^2$, $\\pi^2 = 9{,}8$).",
      "image": null,
      "options": {
        "a": "$T = \\sqrt{\\dfrac{8L}{3}}$",
        "b": "$T = \\sqrt{\\dfrac{2L}{3}}$",
        "c": "$T = 2\\pi\\sqrt{\\dfrac{2L}{3}}$",
        "d": "$T = 2\\pi\\sqrt{\\dfrac{8L}{3}}$"
      },
      "answer": "a",
      "explanation": "Với trục qua đầu thanh, $I = \\frac{1}{3}mL^2$ và $d = \\frac{L}{2}$. Khi $g = \\pi^2$: $T = 2\\pi\\sqrt{\\frac{I}{mgd}} = 2\\pi\\sqrt{\\frac{2L}{3g}} = 2\\sqrt{\\frac{2L}{3}} = \\sqrt{\\frac{8L}{3}}$.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "12.18",
      "topicId": "12",
      "examSlots": [
        "C9"
      ],
      "stem": "Một cái thước có dạng một thanh đồng chất, dài $24\\text{ cm}$, dao động trong mặt phẳng thẳng đứng quanh một trục nằm ngang đi qua một đầu của thước. Tính chu kì dao động nhỏ của thước, lấy $g = 9{,}8\\text{ m/s}^2$, $\\pi^2 = 9{,}8$.",
      "image": null,
      "options": {
        "a": "$T = 0{,}40\\text{ s}$",
        "b": "$2{,}51\\text{ s}$",
        "c": "$0{,}80\\text{ s}$",
        "d": "$5{,}02\\text{ s}$"
      },
      "answer": "c",
      "explanation": "Áp dụng công thức $T = \\sqrt{\\frac{8L}{3}}$ với $L = 0{,}24\\text{ m}$: $T = \\sqrt{\\frac{8\\cdot 0{,}24}{3}} = \\sqrt{0{,}64} = 0{,}80\\text{ s}$.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "12.19",
      "topicId": "12",
      "examSlots": [
        "C9"
      ],
      "stem": "Một cái đĩa đồng chất dao động trong mặt phẳng thẳng đứng quanh một trục nằm ngang đi qua một điểm trên mép đĩa. Tính chu kì dao động nhỏ của đĩa theo bán kính $R$ của đĩa (lấy $g = 9{,}8\\text{ m/s}^2$, $\\pi^2 = 9{,}8$).",
      "image": null,
      "options": {
        "a": "$T = \\sqrt{6R}$",
        "b": "$T = \\sqrt{2R}$",
        "c": "$T = 2\\pi\\sqrt{R}$",
        "d": "$T = 2\\pi\\sqrt{6R}$"
      },
      "answer": "a",
      "explanation": "Theo định lý Huygens–Steiner, $I = \\frac{1}{2}mR^2 + mR^2 = \\frac{3}{2}mR^2$ và $d = R$. Với $g = \\pi^2$: $T = 2\\pi\\sqrt{\\frac{3R}{2g}} = 2\\sqrt{\\frac{3R}{2}} = \\sqrt{6R}$.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "12.20",
      "topicId": "12",
      "examSlots": [
        "C9"
      ],
      "stem": "Một cái đĩa đồng chất, bán kính $R = 24\\text{ cm}$, dao động trong mặt phẳng thẳng đứng quanh một trục nằm ngang đi qua một điểm trên mép đĩa. Tính chu kì dao động nhỏ của đĩa (lấy $g = 9{,}8\\text{ m/s}^2$, $\\pi^2 = 9{,}8$).",
      "image": null,
      "options": {
        "a": "$T = 1{,}20\\text{ s}$",
        "b": "$T = 0{,}69\\text{ s}$",
        "c": "$T = 7{,}53\\text{ s}$",
        "d": "$3{,}74\\text{ s}$"
      },
      "answer": "a",
      "explanation": "Thay $R = 0{,}24\\text{ m}$ vào $T = \\sqrt{6R}$, ta được $T = \\sqrt{6\\cdot 0{,}24} = \\sqrt{1{,}44} = 1{,}20\\text{ s}$.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "13.1",
      "topicId": "13",
      "examSlots": [
        "C11",
        "C12"
      ],
      "stem": "Vật chuyển động trên đường ngang với vận tốc $\\vec{v}$, biết lực $\\vec{F}$ không đổi, luôn tạo với phương ngang một góc $\\alpha$ như hình 13.1. Công của lực $\\vec{F}$ trên đoạn đường $s$ được tính bằng biểu thức nào sau đây?",
      "image": "assets/hinh_13_1.png",
      "options": {
        "a": "$A = F\\cdot s\\cdot\\cos\\alpha$",
        "b": "$A = -F\\cdot s\\cdot\\cos\\alpha$",
        "c": "$A = F\\cdot s\\cdot\\sin\\alpha$",
        "d": "$A = \\displaystyle\\int_{(s)} F\\,ds\\cos\\alpha$"
      },
      "answer": "b",
      "explanation": "Theo hình 13.1, lực $\\vec{F}$ hợp với chiều chuyển động $\\vec{v}$ một góc tù $\\theta = 180^\\circ - \\alpha$. Vì lực không đổi nên $A = Fs\\cos(180^\\circ - \\alpha) = -Fs\\cos\\alpha$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "13.2",
      "topicId": "13",
      "examSlots": [
        "C12"
      ],
      "stem": "Vật chuyển động trên đường ngang với vận tốc $\\vec{v}$, biết lực $\\vec{F}$ có độ lớn $F = 10\\text{ N}$ không đổi và luôn tạo với phương ngang một góc $\\alpha = 30^\\circ$ như hình 13.1. Công của lực $\\vec{F}$ trên đoạn đường $s = 5\\text{ m}$ là:",
      "image": "assets/hinh_13_1.png",
      "options": {
        "a": "$A = 0\\text{ J}$",
        "b": "$A = 43{,}3\\text{ J}$",
        "c": "$A = -43{,}3\\text{ J}$",
        "d": "$A = -25\\text{ J}$"
      },
      "answer": "c",
      "explanation": "Áp dụng $A = -Fs\\cos\\alpha = -10\\cdot 5\\cdot\\cos 30^\\circ \\approx -43{,}3\\text{ J}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "13.3",
      "topicId": "13",
      "examSlots": [
        "C12"
      ],
      "stem": "Vật khối lượng $m$ trượt trên đường ngang với vận tốc $\\vec{v}$ như hình 13.1. Biết lực $\\vec{F}$ không đổi, luôn tạo với phương ngang một góc $\\alpha$, hệ số ma sát trượt giữa vật và mặt đường là $k$. Công của lực ma sát trên đoạn đường $s$ được tính bằng biểu thức nào sau đây?",
      "image": "assets/hinh_13_1.png",
      "options": {
        "a": "$A_{\\text{ms}} = kmgs\\cos\\alpha$",
        "b": "$A_{\\text{ms}} = -kmgs\\cos\\alpha$",
        "c": "$A_{\\text{ms}} = k(mg - F\\cos\\alpha)s$",
        "d": "$A_{\\text{ms}} = -k(mg - F\\sin\\alpha)s$"
      },
      "answer": "d",
      "explanation": "Phản lực mặt đường $N = mg - F\\sin\\alpha$ nên $F_{\\text{ms}} = k(mg - F\\sin\\alpha)$. Vì lực ma sát ngược chiều chuyển động nên $A_{\\text{ms}} = -F_{\\text{ms}}s = -k(mg - F\\sin\\alpha)s$.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "13.4",
      "topicId": "13",
      "examSlots": [
        "C12"
      ],
      "stem": "Vật khối lượng $m = 10\\text{ kg}$ trượt trên đường ngang với vận tốc $\\vec{v}$ như hình 13.1. Biết lực $F = 20\\text{ N}$ không đổi, luôn tạo với phương ngang một góc $\\alpha = 30^\\circ$, hệ số ma sát trượt giữa vật và mặt đường là $k = 0{,}2$ (lấy $g = 10\\text{ m/s}^2$). Công của lực ma sát trên đoạn đường $s = 10\\text{ m}$ là:",
      "image": "assets/hinh_13_1.png",
      "options": {
        "a": "$A_{\\text{ms}} = -200\\text{ J}$",
        "b": "$A_{\\text{ms}} = -173\\text{ J}$",
        "c": "$A_{\\text{ms}} = -220\\text{ J}$",
        "d": "$A_{\\text{ms}} = -180\\text{ J}$"
      },
      "answer": "d",
      "explanation": "Áp dụng $A_{\\text{ms}} = -k(mg - F\\sin\\alpha)s = -0{,}2(10\\cdot 10 - 20\\cdot 0{,}5)\\cdot 10 = -180\\text{ J}$. *(Lưu ý: PDF gốc in nhầm đơn vị N thay vì J.)*",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "13.5",
      "topicId": "13",
      "examSlots": [
        "C11"
      ],
      "stem": "Nghiên cứu về công của lực $\\vec{F}$ trên đoạn đường $s$, nhận xét nào sau đây là đúng?",
      "image": null,
      "options": {
        "a": "Nếu lực $\\vec{F}$ luôn vuông góc với vận tốc $\\vec{v}$ thì công bằng không.",
        "b": "Nếu lực $\\vec{F}$ luôn tạo với vận tốc $\\vec{v}$ một góc nhọn thì công có giá trị dương.",
        "c": "Nếu lực $\\vec{F}$ luôn tạo với vận tốc $\\vec{v}$ một góc tù thì công có giá trị âm.",
        "d": "Các nhận xét trên đều đúng."
      },
      "answer": "d",
      "explanation": "Từ công nguyên tố $dA = \\vec{F}\\cdot d\\vec{r} = Fv\\cos\\theta\\,dt$: $\\theta = 90^\\circ \\Rightarrow A = 0$; $0^\\circ \\le \\theta < 90^\\circ \\Rightarrow A > 0$; $90^\\circ < \\theta \\le 180^\\circ \\Rightarrow A < 0$. Cả ba nhận xét đều đúng.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "13.6",
      "topicId": "13",
      "examSlots": [
        "C7",
        "C11"
      ],
      "stem": "Phát biểu nào sau đây về công của lực ma sát trượt là sai?",
      "image": null,
      "options": {
        "a": "Luôn có giá trị âm.",
        "b": "Luôn có biểu thức tính $A_{\\text{ms}} = -\\displaystyle\\int_{(s)} F_{\\text{ms}}\\,ds$.",
        "c": "Khi lực ma sát không đổi thì $A_{\\text{ms}} = -F_{\\text{ms}}\\cdot s$.",
        "d": "Khi vật trượt trên đường ngang thì $A_{\\text{ms}} = -F_{\\text{ms}}\\cdot s$."
      },
      "answer": "d",
      "explanation": "Ngay cả khi trượt trên đường ngang, độ lớn $F_{\\text{ms}} = \\mu N$ vẫn có thể thay đổi nếu ngoại lực hoặc hệ số ma sát biến thiên theo vị trí, nên không thể luôn đưa $F_{\\text{ms}}$ ra khỏi tích phân để viết $A_{\\text{ms}} = -F_{\\text{ms}}\\cdot s$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "13.7",
      "topicId": "13",
      "examSlots": [
        "C11"
      ],
      "stem": "Công của trọng lực không có đặc điểm nào sau đây?",
      "image": null,
      "options": {
        "a": "Phụ thuộc vào độ cao ban đầu của vật.",
        "b": "Phụ thuộc vào độ cao lúc sau của vật.",
        "c": "Phụ thuộc vào hình dạng đường đi.",
        "d": "Phụ thuộc vào khối lượng của vật."
      },
      "answer": "c",
      "explanation": "Trọng lực là lực thế nên công của trọng lực $A = mg(h_1 - h_2)$ chỉ phụ thuộc vị trí đầu, vị trí cuối và khối lượng vật, không phụ thuộc hình dạng đường đi.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "13.8",
      "topicId": "13",
      "examSlots": [
        "C11"
      ],
      "stem": "Công của trọng lực có đặc điểm nào sau đây?",
      "image": null,
      "options": {
        "a": "Không phụ thuộc vào hình dạng quỹ đạo của vật.",
        "b": "Tỉ lệ thuận với khối lượng của vật và độ dịch chuyển theo phương thẳng đứng.",
        "c": "Có dấu dương khi vật dịch chuyển xuống thấp và có dấu âm khi vật dịch chuyển lên cao.",
        "d": "a, b, c đều đúng."
      },
      "answer": "d",
      "explanation": "Vì $A = mg(z_1 - z_2)$, công trọng lực không phụ thuộc hình dạng quỹ đạo, tỉ lệ với $m$ và $(z_1 - z_2)$, dương khi vật hạ thấp ($z_1 > z_2$) và âm khi vật lên cao ($z_1 < z_2$).",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "13.9",
      "topicId": "13",
      "examSlots": [
        "C12"
      ],
      "stem": "Một vật nhỏ, khối lượng $m = 2\\text{ kg}$ trượt đều từ đỉnh dốc xuống chân dốc. Tính công của trọng lực đã thực hiện trong quá trình đó. Biết dốc dài $100\\text{ m}$ và nghiêng $30^\\circ$ so với phương ngang. Lấy $g = 10\\text{ m/s}^2$.",
      "image": null,
      "options": {
        "a": "$2\\text{ kJ}$",
        "b": "$1\\text{ kJ}$",
        "c": "$-2\\text{ kJ}$",
        "d": "$-1\\text{ kJ}$"
      },
      "answer": "b",
      "explanation": "Độ cao đỉnh dốc $h = L\\sin 30^\\circ = 100\\cdot 0{,}5 = 50\\text{ m}$. Công trọng lực khi vật đi xuống: $A = mgh = 2\\cdot 10\\cdot 50 = 1000\\text{ J} = 1\\text{ kJ}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "13.10",
      "topicId": "13",
      "examSlots": [
        "C12"
      ],
      "stem": "Một vật nhỏ, khối lượng $m = 2\\text{ kg}$ ném đứng lên cao từ mặt đất với vận tốc đầu $20\\text{ m/s}$, rồi rơi xuống đất. Tính công của trọng lực thực hiện trong quá trình vật chuyển động.",
      "image": null,
      "options": {
        "a": "$400\\text{ J}$",
        "b": "$-400\\text{ J}$",
        "c": "$200\\text{ J}$",
        "d": "$0\\text{ J}$"
      },
      "answer": "d",
      "explanation": "Vật trở lại đúng mặt đất ($h_1 = h_2 = 0$), mà trọng lực là lực thế nên công thực hiện trên đường cong kín bằng $A = mg(h_1 - h_2) = 0\\text{ J}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "13.11",
      "topicId": "13",
      "examSlots": [
        "C7",
        "C11"
      ],
      "stem": "Nghiên cứu về công của lực đàn hồi của một lò xo, nhận xét nào sau đây là sai?",
      "image": null,
      "options": {
        "a": "Tỉ lệ với độ biến dạng của lò xo.",
        "b": "Phụ thuộc vào chiều dài ban đầu và lúc sau của lò xo.",
        "c": "Không phụ thuộc vào quãng đường vật đã đi, chỉ phụ thuộc vị trí đầu và cuối.",
        "d": "Có biểu thức tính $A = \\frac{1}{2}k(x_1^2 - x_2^2)$, trong đó $x_1, x_2$ là độ biến dạng lúc đầu và lúc sau của lò xo, $k$ là độ cứng của lò xo."
      },
      "answer": "a",
      "explanation": "Lực đàn hồi là lực thế có công $A = \\frac{1}{2}k(x_1^2 - x_2^2)$, tỉ lệ với hiệu bình phương độ biến dạng chứ không tỉ lệ bậc nhất với độ biến dạng.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "13.12",
      "topicId": "13",
      "examSlots": [
        "C12"
      ],
      "stem": "Một con lắc lò xo dao động điều hòa theo phương ngang với biên độ $10\\text{ cm}$. Tính công của lực đàn hồi đã thực hiện khi vật đi từ vị trí biên về vị trí cân bằng. Biết rằng hệ số đàn hồi của lò xo là $k = 100\\text{ N/m}$.",
      "image": null,
      "options": {
        "a": "$0{,}5\\text{ J}$",
        "b": "$-0{,}5\\text{ J}$",
        "c": "$-1\\text{ J}$",
        "d": "$0\\text{ J}$"
      },
      "answer": "a",
      "explanation": "Đi từ biên ($x_1 = 0{,}1\\text{ m}$) về vị trí cân bằng ($x_2 = 0$): $A = \\frac{1}{2}k(x_1^2 - x_2^2) = \\frac{1}{2}\\cdot 100\\cdot 0{,}1^2 = 0{,}5\\text{ J}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "13.13",
      "topicId": "13",
      "examSlots": [
        "C12"
      ],
      "stem": "Một con lắc lò xo dao động điều hòa theo phương ngang với biên độ $10\\text{ cm}$. Tính công của lực đàn hồi đã thực hiện khi vật đi từ vị trí cân bằng ra biên. Biết rằng hệ số đàn hồi của lò xo là $k = 100\\text{ N/m}$.",
      "image": null,
      "options": {
        "a": "$0{,}5\\text{ J}$",
        "b": "$-0{,}5\\text{ J}$",
        "c": "$-1\\text{ J}$",
        "d": "$0\\text{ J}$"
      },
      "answer": "b",
      "explanation": "Đi từ vị trí cân bằng ($x_1 = 0$) ra biên ($x_2 = 0{,}1\\text{ m}$): $A = \\frac{1}{2}k(0 - x_2^2) = -\\frac{1}{2}\\cdot 100\\cdot 0{,}1^2 = -0{,}5\\text{ J}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "13.14",
      "topicId": "13",
      "examSlots": [
        "C12"
      ],
      "stem": "Một con lắc lò xo dao động điều hòa theo phương ngang với biên độ $10\\text{ cm}$. Tính công của lực đàn hồi đã thực hiện trong một chu kì dao động. Biết rằng hệ số đàn hồi của lò xo là $k = 100\\text{ N/m}$.",
      "image": null,
      "options": {
        "a": "$0{,}5\\text{ J}$",
        "b": "$-0{,}5\\text{ J}$",
        "c": "$-1\\text{ J}$",
        "d": "$0\\text{ J}$"
      },
      "answer": "d",
      "explanation": "Sau một chu kì vật trở về đúng vị trí ban đầu ($x_2 = x_1$), mà lực đàn hồi là lực thế nên công thực hiện bằng $0\\text{ J}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "13.15",
      "topicId": "13",
      "examSlots": [
        "C11",
        "C12"
      ],
      "stem": "Vật chuyển động trên đường ngang với vận tốc $\\vec{v}$, biết lực $\\vec{F}$ không đổi, luôn tạo với phương ngang một góc $\\alpha$ như hình 13.2. Công của lực $\\vec{F}$ trên đoạn đường $s$ được tính bằng biểu thức nào sau đây?",
      "image": "assets/hinh_13_2.png",
      "options": {
        "a": "$A = F\\cdot s\\cdot\\cos\\alpha$",
        "b": "$A = -F\\cdot s\\cdot\\cos\\alpha$",
        "c": "$A = F\\cdot s\\cdot\\sin\\alpha$",
        "d": "$A = F\\cdot s$"
      },
      "answer": "a",
      "explanation": "Theo hình 13.2, lực $\\vec{F}$ hợp với vectơ vận tốc $\\vec{v}$ một góc nhọn $\\alpha$, nên công của lực không đổi là $A = F\\cdot s\\cdot\\cos\\alpha$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "13.16",
      "topicId": "13",
      "examSlots": [
        "C12"
      ],
      "stem": "Vật chuyển động đều trên đường ngang với vận tốc $v = 5\\text{ m/s}$, dưới tác dụng của lực kéo $F = 10\\text{ N}$ tạo với hướng chuyển động một góc $\\alpha = 60^\\circ$ như hình 13.2. Công của lực ma sát trên đoạn đường $s = 10\\text{ m}$ có giá trị nào sau đây?",
      "image": "assets/hinh_13_2.png",
      "options": {
        "a": "$A = 50\\text{ J}$",
        "b": "$A = -50\\text{ J}$",
        "c": "$A = 100\\text{ J}$",
        "d": "$A = -250\\text{ J}$"
      },
      "answer": "b",
      "explanation": "Vì vật chuyển động đều theo phương ngang nên $F_{\\text{ms}} = F\\cos\\alpha = 10\\cos 60^\\circ = 5\\text{ N}$. Công của lực ma sát là $A_{\\text{ms}} = -F_{\\text{ms}}\\cdot s = -5\\cdot 10 = -50\\text{ J}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "13.17",
      "topicId": "13",
      "examSlots": [
        "C12"
      ],
      "stem": "Một hạt chuyển động trong mặt phẳng $(Oxy)$ từ vị trí (1) có vectơ bán kính $\\vec{r}_1 = \\vec{i} + 2\\vec{j}\\text{ (m)}$ đến vị trí (2) có $\\vec{r}_2 = 2\\vec{i} - 3\\vec{j}\\text{ (m)}$ dưới tác dụng của lực $\\vec{F} = 3\\vec{i} + 4\\vec{j}\\text{ (N)}$. Tính công của lực $\\vec{F}$ trên đoạn đường đó.",
      "image": null,
      "options": {
        "a": "$-17\\text{ J}$",
        "b": "$17\\text{ J}$",
        "c": "$-15\\text{ J}$",
        "d": "$0\\text{ J}$"
      },
      "answer": "a",
      "explanation": "Vectơ độ dời $\\Delta\\vec{r} = \\vec{r}_2 - \\vec{r}_1 = \\vec{i} - 5\\vec{j}\\text{ (m)}$. Vì lực không đổi nên $A = \\vec{F}\\cdot\\Delta\\vec{r} = 3\\cdot 1 + 4\\cdot(-5) = -17\\text{ J}$.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "13.18",
      "topicId": "13",
      "examSlots": [
        "C12"
      ],
      "stem": "Một hạt chuyển động trong mặt phẳng $(Oxy)$ từ gốc tọa độ đến vị trí $A(10; 10)$ (đơn vị đo tọa độ là centimet) dưới tác dụng của lực $\\vec{F} = 2x\\vec{i} + 4y\\vec{j}\\text{ (N)}$. Tính công của lực $\\vec{F}$ trên đoạn đường đó.",
      "image": null,
      "options": {
        "a": "$0{,}01\\text{ J}$",
        "b": "$0{,}02\\text{ J}$",
        "c": "$0{,}03\\text{ J}$",
        "d": "$-0{,}01\\text{ J}$"
      },
      "answer": "c",
      "explanation": "Đổi tọa độ điểm cuối sang mét: $A(0{,}1\\text{ m}; 0{,}1\\text{ m})$. Công của lực là $A = \\int_0^{0{,}1} 2x\\,dx + \\int_0^{0{,}1} 4y\\,dy = [x^2]_0^{0{,}1} + [2y^2]_0^{0{,}1} = 0{,}01 + 0{,}02 = 0{,}03\\text{ J}$.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "13.19",
      "topicId": "13",
      "examSlots": [
        "C11"
      ],
      "stem": "Đại lượng nào sau đây được dùng để đánh giá “sức mạnh” của một động cơ?",
      "image": null,
      "options": {
        "a": "Công mà động cơ sinh ra.",
        "b": "Công suất của động cơ.",
        "c": "Hiệu suất của động cơ.",
        "d": "Lực mà động cơ sinh ra."
      },
      "answer": "b",
      "explanation": "Công suất $P = \\frac{dA}{dt}$ đặc trưng cho tốc độ thực hiện công, tức mức độ mạnh yếu của động cơ.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "13.20",
      "topicId": "13",
      "examSlots": [
        "C11"
      ],
      "stem": "Công suất là đại lượng:",
      "image": null,
      "options": {
        "a": "đặc trưng cho khả năng thực hiện công.",
        "b": "đo bằng công sinh ra trong một giây.",
        "c": "bằng tích vô hướng của lực và vận tốc.",
        "d": "a, b, c đều đúng."
      },
      "answer": "d",
      "explanation": "Công suất tức thời $P = \\frac{dA}{dt} = \\vec{F}\\cdot\\vec{v}$ đặc trưng cho tốc độ/khả năng sinh công và có trị số bằng công thực hiện trong $1\\text{ s}$ khi sinh công đều.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "13.21",
      "topicId": "13",
      "examSlots": [
        "C11"
      ],
      "stem": "Trong hệ SI, đơn vị đo công suất là:",
      "image": null,
      "options": {
        "a": "oát ($\\text{W}$)",
        "b": "kilô oát ($\\text{kW}$)",
        "c": "mêga oát ($\\text{MW}$)",
        "d": "a, b, c đều đúng"
      },
      "answer": "a",
      "explanation": "Trong hệ SI, đơn vị đo công suất là oát ($1\\text{ W} = 1\\text{ J/s}$); $\\text{kW}$ và $\\text{MW}$ chỉ là các bội số thập phân của oát.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "13.22",
      "topicId": "13",
      "examSlots": [
        "C7",
        "C11"
      ],
      "stem": "Bộ hộp số của ôtô, xe máy nhằm mục đích chính:",
      "image": null,
      "options": {
        "a": "thay đổi lực phát động của xe.",
        "b": "thay đổi công suất của động cơ xe.",
        "c": "thay đổi vận tốc của xe.",
        "d": "thay đổi gia tốc của xe."
      },
      "answer": "a",
      "explanation": "Với công suất động cơ $P = Fv$ giới hạn, hộp số thay đổi tỉ số truyền để điều chỉnh lực kéo (mômen kéo) phù hợp từng chế độ chạy (số thấp tạo lực kéo lớn khi khởi hành/lên dốc).",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "13.23",
      "topicId": "13",
      "examSlots": [
        "C12"
      ],
      "stem": "Tính công cần thiết để nén lò xo từ trạng thái tự nhiên vào một đoạn $x = 10\\text{ cm}$, biết rằng để nén được $1\\text{ cm}$ cần tốn một công là $0{,}1\\text{ J}$.",
      "image": null,
      "options": {
        "a": "$1\\text{ J}$",
        "b": "$100\\text{ J}$",
        "c": "$10\\text{ J}$",
        "d": "$5\\text{ J}$"
      },
      "answer": "c",
      "explanation": "Công nén lò xo từ trạng thái tự nhiên tỉ lệ với bình phương độ nén: $A = \\frac{1}{2}kx^2$. Khi $x$ tăng $10$ lần (từ $1\\text{ cm}$ lên $10\\text{ cm}$) thì công tăng $10^2 = 100$ lần: $A = 100\\cdot 0{,}1 = 10\\text{ J}$.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "13.24",
      "topicId": "13",
      "examSlots": [
        "C12"
      ],
      "stem": "Động cơ ôtô có công suất $120\\text{ kW}$. Tính lực phát động của ôtô khi vận tốc của ôtô là $60\\text{ km/h}$.",
      "image": null,
      "options": {
        "a": "$2000\\text{ N}$",
        "b": "$3600\\text{ N}$",
        "c": "$7200\\text{ N}$",
        "d": "$9000\\text{ N}$"
      },
      "answer": "c",
      "explanation": "Đổi $v = 60\\text{ km/h} = \\frac{50}{3}\\text{ m/s}$. Từ $P = Fv \\Rightarrow F = \\frac{P}{v} = \\frac{120000}{50/3} = 7200\\text{ N}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "13.25",
      "topicId": "13",
      "examSlots": [
        "C12"
      ],
      "stem": "Một con ngựa kéo một cái xe khối lượng $400\\text{ kg}$ lên một cái dốc nghiêng $15^\\circ$ so với phương ngang. Biết hệ số ma sát giữa xe và mặt đường là $\\mu = 0{,}02$. Tính công do con ngựa sinh ra trên đoạn đường dốc dài $200\\text{ m}$, nếu xe chuyển động thẳng đều. Lấy $g = 10\\text{ m/s}^2$.",
      "image": null,
      "options": {
        "a": "$51{,}8\\text{ kJ}$",
        "b": "$15{,}5\\text{ kJ}$",
        "c": "$222\\text{ kJ}$",
        "d": "$207\\text{ kJ}$"
      },
      "answer": "c",
      "explanation": "Do xe lên dốc thẳng đều nên lực kéo $F = mg(\\sin 15^\\circ + \\mu\\cos 15^\\circ)$. Công thực hiện: $A = Fs = 400\\cdot 10(\\sin 15^\\circ + 0{,}02\\cos 15^\\circ)\\cdot 200 \\approx 222{,}5\\text{ kJ} \\approx 222\\text{ kJ}$.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "13.26",
      "topicId": "13",
      "examSlots": [
        "C12"
      ],
      "stem": "Ôtô khối lượng $20$ tấn chạy thẳng đều với vận tốc $36\\text{ km/h}$ trên đường ngang, hệ số ma sát $\\mu = 0{,}06$ (lấy $g = 10\\text{ m/s}^2$). Công suất của lực phát động là:",
      "image": null,
      "options": {
        "a": "$120\\text{ kW}$",
        "b": "$2\\text{ MW}$",
        "c": "$4320\\text{ kW}$",
        "d": "$0\\text{ W}$"
      },
      "answer": "a",
      "explanation": "Đổi $m = 20000\\text{ kg}$, $v = 10\\text{ m/s}$. Xe chạy đều nên $F = F_{\\text{ms}} = \\mu mg = 0{,}06\\cdot 20000\\cdot 10 = 12000\\text{ N}$, suy ra $P = Fv = 12000\\cdot 10 = 120\\text{ kW}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "13.27",
      "topicId": "13",
      "examSlots": [
        "C12"
      ],
      "stem": "Một vật chuyển động đều trên đoạn đường $s = 10\\text{ m}$ nằm ngang nhờ một lực kéo và một lực đẩy. Lực kéo có độ lớn $F_1 = 200\\text{ N}$ và chếch lên một góc $45^\\circ$ so với hướng chuyển động; lực đẩy có độ lớn $320\\text{ N}$ và chúi xuống một góc $60^\\circ$ so với hướng chuyển động. Công phát động là:",
      "image": null,
      "options": {
        "a": "$1414\\text{ J}$",
        "b": "$214\\text{ J}$",
        "c": "$1600\\text{ J}$",
        "d": "$3014\\text{ J}$"
      },
      "answer": "d",
      "explanation": "Tổng công của hai lực phát động: $A = (F_1\\cos 45^\\circ + F_2\\cos 60^\\circ)s = (200\\cdot\\frac{\\sqrt{2}}{2} + 320\\cdot 0{,}5)\\cdot 10 \\approx 3014\\text{ J}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "13.28",
      "topicId": "13",
      "examSlots": [
        "C12"
      ],
      "stem": "Cần cẩu nâng đều một vật có khối lượng $1$ tấn lên cao $20\\text{ m}$ trong thời gian $40\\text{ giây}$ (lấy $g = 10\\text{ m/s}^2$). Tính công suất trung bình của lực nâng.",
      "image": null,
      "options": {
        "a": "$15\\text{ kW}$",
        "b": "$10\\text{ kW}$",
        "c": "$5\\text{ kW}$",
        "d": "$6\\text{ kW}$"
      },
      "answer": "c",
      "explanation": "Công nâng đều vật là $A = mgh = 1000\\cdot 10\\cdot 20 = 200000\\text{ J}$. Công suất trung bình: $P = \\frac{A}{t} = \\frac{200000}{40} = 5000\\text{ W} = 5\\text{ kW}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "13.29",
      "topicId": "13",
      "examSlots": [
        "C12"
      ],
      "stem": "Xe máy chạy trên mặt đường nằm ngang với vận tốc $60\\text{ km/h}$. Đến quãng đường dốc, lực cản tăng gấp $3$ lần, mở “ga” tối đa cũng chỉ tăng công suất động cơ lên $1{,}5$ lần. Tính vận tốc của xe trên đoạn đường dốc.",
      "image": null,
      "options": {
        "a": "$30\\text{ km/h}$",
        "b": "$36\\text{ km/h}$",
        "c": "$40\\text{ km/h}$",
        "d": "$50\\text{ km/h}$"
      },
      "answer": "a",
      "explanation": "Từ $P = Fv \\Rightarrow v = \\frac{P}{F}$. Khi $P_2 = 1{,}5P_1$ và $F_2 = 3F_1$ thì $v_2 = \\frac{1{,}5}{3}v_1 = 0{,}5\\cdot 60 = 30\\text{ km/h}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "13.30",
      "topicId": "13",
      "examSlots": [
        "C11"
      ],
      "stem": "Biểu thức nào sau đây tính công của lực $\\vec{F}$ trong chuyển động quay của vật rắn quanh trục $\\Delta$ cố định?",
      "image": null,
      "options": {
        "a": "$A = \\displaystyle\\int_0^{\\theta} M_\\Delta\\,d\\varphi$",
        "b": "$A = \\displaystyle\\int_{t_1}^{t_2} \\vec{M}_\\Delta\\cdot\\vec{\\omega}\\,dt$",
        "c": "$A = \\dfrac{1}{2}I_\\Delta(\\omega_2^2 - \\omega_1^2)$",
        "d": "a, b, c đều đúng."
      },
      "answer": "d",
      "explanation": "Trong chuyển động quay quanh trục cố định $\\Delta$, công nguyên tố là $dA = M_\\Delta\\,d\\varphi = \\vec{M}_\\Delta\\cdot\\vec{\\omega}\\,dt$, và theo định lý động năng $A = \\frac{1}{2}I_\\Delta(\\omega_2^2 - \\omega_1^2)$. Cả ba biểu thức đều đúng.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "13.31",
      "topicId": "13",
      "examSlots": [
        "C12"
      ],
      "stem": "Một vô lăng hình trụ đồng chất, bán kính $R = 20\\text{ cm}$, khối lượng $m = 20\\text{ kg}$, đang quay với vận tốc $\\omega = 4\\pi\\text{ rad/s}$ thì bị hãm đều và dừng lại. Tính công của lực hãm trong quá trình đó.",
      "image": null,
      "options": {
        "a": "$-16\\text{ J}$",
        "b": "$-32\\text{ J}$",
        "c": "$-64\\text{ J}$",
        "d": "$-128\\text{ J}$"
      },
      "answer": "b",
      "explanation": "Mômen quán tính trụ đặc $I = \\frac{1}{2}mR^2 = \\frac{1}{2}\\cdot 20\\cdot 0{,}2^2 = 0{,}4\\text{ kg}\\cdot\\text{m}^2$. Theo định lý động năng (lấy $\\pi^2 \\approx 10$): $A_h = 0 - \\frac{1}{2}I\\omega^2 = -\\frac{1}{2}\\cdot 0{,}4\\cdot (4\\pi)^2 \\approx -32\\text{ J}$.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "13.32",
      "topicId": "13",
      "examSlots": [
        "C12"
      ],
      "stem": "Một động cơ có công suất cơ học $500\\text{ W}$, rôto quay với vận tốc $300\\text{ vòng/phút}$. Tính mômen của lực ứng với công suất trên.",
      "image": null,
      "options": {
        "a": "$16\\text{ N}\\cdot\\text{m}$",
        "b": "$8\\text{ N}\\cdot\\text{m}$",
        "c": "$32\\text{ N}\\cdot\\text{m}$",
        "d": "$15\\text{ N}\\cdot\\text{m}$"
      },
      "answer": "a",
      "explanation": "Vận tốc góc $\\omega = \\frac{300}{60}\\cdot 2\\pi = 10\\pi\\text{ rad/s}$. Từ $P = M\\omega \\Rightarrow M = \\frac{P}{\\omega} = \\frac{500}{10\\pi} \\approx 15{,}9 \\approx 16\\text{ N}\\cdot\\text{m}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "14.1",
      "topicId": "14",
      "examSlots": [
        "C11"
      ],
      "stem": "Phát biểu nào sau đây là sai?",
      "image": null,
      "options": {
        "a": "Năng lượng là một thuộc tính cơ bản của vật chất. Năng lượng có nhiều dạng (nhiệt năng, cơ năng, quang năng, điện năng, …). Năng lượng ở dạng này có thể chuyển hóa sang dạng khác, nhưng năng lượng tổng cộng được bảo toàn.",
        "b": "Công cơ học là số đo năng lượng mà một hệ cơ học đã trao đổi với môi trường ngoài.",
        "c": "Một vật có khối lượng $m$ thì có năng lượng $E = mc^2$, $c$ là vận tốc ánh sáng trong chân không.",
        "d": "Đơn vị đo năng lượng trong hệ SI là calori ($\\text{cal}$)."
      },
      "answer": "d",
      "explanation": "Trong hệ SI, đơn vị đo năng lượng là jun ($\\text{J}$), không phải calori ($1\\text{ cal} \\approx 4{,}186\\text{ J}$).",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "14.2",
      "topicId": "14",
      "examSlots": [
        "C11"
      ],
      "stem": "Khi nói về động năng của một chất điểm, phát biểu nào sau đây là sai?",
      "image": null,
      "options": {
        "a": "Tỉ lệ thuận với vận tốc của chất điểm.",
        "b": "Phụ thuộc vào hệ quy chiếu.",
        "c": "Tỉ lệ thuận với khối lượng của chất điểm.",
        "d": "Đơn vị đo (trong hệ SI) là jun ($\\text{J}$)."
      },
      "answer": "a",
      "explanation": "Động năng chất điểm là $E_{\\text{đ}} = \\frac{1}{2}mv^2$, tỉ lệ thuận với bình phương vận tốc $v^2$ chứ không tỉ lệ bậc nhất với $v$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "14.3",
      "topicId": "14",
      "examSlots": [
        "C12"
      ],
      "stem": "Động năng của một vật nhỏ có khối lượng $2\\text{ kg}$, chuyển động với vận tốc $v = 4\\text{ m/s}$ là:",
      "image": null,
      "options": {
        "a": "$32\\text{ J}$",
        "b": "$4\\text{ J}$",
        "c": "$8\\text{ J}$",
        "d": "$16\\text{ J}$"
      },
      "answer": "d",
      "explanation": "Động năng của vật: $E_{\\text{đ}} = \\frac{1}{2}mv^2 = \\frac{1}{2}\\cdot 2\\cdot 4^2 = 16\\text{ J}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "14.4",
      "topicId": "14",
      "examSlots": [
        "C12"
      ],
      "stem": "Động năng của một vật nhỏ có khối lượng $16\\text{ kg}$, chuyển động với vận tốc $v = 9\\text{ km/h}$ là:",
      "image": null,
      "options": {
        "a": "$648\\text{ J}$",
        "b": "$50\\text{ J}$",
        "c": "$72\\text{ J}$",
        "d": "$100\\text{ J}$"
      },
      "answer": "b",
      "explanation": "Đổi $v = 9\\text{ km/h} = 2{,}5\\text{ m/s}$. Động năng: $E_{\\text{đ}} = \\frac{1}{2}mv^2 = \\frac{1}{2}\\cdot 16\\cdot 2{,}5^2 = 50\\text{ J}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "14.5",
      "topicId": "14",
      "examSlots": [
        "C12"
      ],
      "stem": "Vật rắn khối lượng $20\\text{ kg}$, tịnh tiến với vận tốc $36\\text{ km/h}$ thì động năng là bao nhiêu?",
      "image": null,
      "options": {
        "a": "$12960\\text{ J}$",
        "b": "$720\\text{ J}$",
        "c": "$1000\\text{ J}$",
        "d": "$200\\text{ J}$"
      },
      "answer": "c",
      "explanation": "Đổi $v = 36\\text{ km/h} = 10\\text{ m/s}$. Động năng tịnh tiến: $E_{\\text{đ}} = \\frac{1}{2}mv^2 = \\frac{1}{2}\\cdot 20\\cdot 10^2 = 1000\\text{ J}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "14.6",
      "topicId": "14",
      "examSlots": [
        "C11"
      ],
      "stem": "Khi nói về động năng quay của vật rắn, phát biểu nào sau đây là sai?",
      "image": null,
      "options": {
        "a": "Tỉ lệ thuận với mômen quán tính của vật rắn đối với trục quay.",
        "b": "Phụ thuộc vào vị trí, phương của trục quay.",
        "c": "Tỉ lệ thuận với vận tốc góc.",
        "d": "Phụ thuộc vào khối lượng của vật rắn."
      },
      "answer": "c",
      "explanation": "Động năng quay $E_q = \\frac{1}{2}I\\omega^2$ tỉ lệ thuận với bình phương vận tốc góc $\\omega^2$, không tỉ lệ bậc nhất với $\\omega$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "14.7",
      "topicId": "14",
      "examSlots": [
        "C12"
      ],
      "stem": "Quả cầu đặc, đồng chất, khối lượng $20\\text{ kg}$, lăn không trượt trên mặt đường, vận tốc của khối tâm là $v = 10\\text{ m/s}$. Động năng của quả cầu là:",
      "image": null,
      "options": {
        "a": "$1\\text{ kJ}$",
        "b": "$400\\text{ J}$",
        "c": "$600\\text{ J}$",
        "d": "$1600\\text{ J}$"
      },
      "answer": "d",
      "explanation": "Quả cầu đặc lăn không trượt ($I = \\frac{2}{5}mR^2$, $\\omega = \\frac{v}{R}$) có động năng chính xác $E_{\\text{đ}} = \\frac{1}{2}mv^2 + \\frac{1}{2}I\\omega^2 = \\frac{7}{10}mv^2 = 0{,}7\\cdot 20\\cdot 10^2 = 1400\\text{ J}$. *(Lưu ý: PDF gốc không có phương án $1400\\text{ J}$ và tô D là $1600\\text{ J}$, là phương án duy nhất lớn hơn động năng tịnh tiến $1000\\text{ J}$ và gần nhất.)*",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "14.8",
      "topicId": "14",
      "examSlots": [
        "C12"
      ],
      "stem": "Thanh đồng chất dài $60\\text{ cm}$, khối lượng $4\\text{ kg}$, quay đều với vận tốc $5\\text{ vòng/s}$ quanh trục cố định đi qua một đầu thanh và vuông góc với thanh. Động năng quay của thanh là:",
      "image": null,
      "options": {
        "a": "$120\\text{ J}$",
        "b": "$480\\text{ J}$",
        "c": "$60\\text{ J}$",
        "d": "$240\\text{ J}$"
      },
      "answer": "d",
      "explanation": "Với trục qua đầu thanh, $I = \\frac{1}{3}mL^2 = \\frac{1}{3}\\cdot 4\\cdot 0{,}6^2 = 0{,}48\\text{ kg}\\cdot\\text{m}^2$ và $\\omega = 2\\pi\\cdot 5 = 10\\pi\\text{ rad/s}$. Lấy $\\pi^2 \\approx 10$: $E_q = \\frac{1}{2}I\\omega^2 = \\frac{1}{2}\\cdot 0{,}48\\cdot 100\\pi^2 \\approx 240\\text{ J}$.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "14.9",
      "topicId": "14",
      "examSlots": [
        "C7",
        "C11"
      ],
      "stem": "Một cái đĩa và một quả cầu đặc, đồng chất, bán kính khác nhau, nhưng cùng khối lượng $m$ và cùng lăn không trượt trên đường với cùng vận tốc tịnh tiến $v$. Động năng $E$ của vật nào lớn hơn?",
      "image": null,
      "options": {
        "a": "$E_{\\text{đĩa}} = E_{\\text{qcầu}}$",
        "b": "$E_{\\text{đĩa}} < E_{\\text{qcầu}}$",
        "c": "$E_{\\text{đĩa}} > E_{\\text{qcầu}}$",
        "d": "Chưa khẳng định được."
      },
      "answer": "c",
      "explanation": "Động năng lăn không trượt không phụ thuộc bán kính: $E_{\\text{đĩa}} = \\frac{1}{2}\\left(1 + \\frac{1}{2}\\right)mv^2 = 0{,}75mv^2$ lớn hơn $E_{\\text{qcầu}} = \\frac{1}{2}\\left(1 + \\frac{2}{5}\\right)mv^2 = 0{,}70mv^2$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "14.10",
      "topicId": "14",
      "examSlots": [
        "C7",
        "C11"
      ],
      "stem": "Một cái vòng, một cái đĩa và một quả cầu đặc, đồng chất, bán kính khác nhau, nhưng cùng khối lượng $m$ và cùng lăn không trượt trên đường với cùng vận tốc tịnh tiến $v$. Động năng $E$ của vật nào lớn hơn?",
      "image": null,
      "options": {
        "a": "$E_{\\text{vòng}} = E_{\\text{đĩa}} = E_{\\text{qcầu}}$",
        "b": "$E_{\\text{vòng}} < E_{\\text{đĩa}} < E_{\\text{qcầu}}$",
        "c": "$E_{\\text{vòng}} > E_{\\text{đĩa}} > E_{\\text{qcầu}}$",
        "d": "$E_{\\text{vòng}} > E_{\\text{qcầu}} > E_{\\text{đĩa}}$"
      },
      "answer": "c",
      "explanation": "Với cùng $m$ và $v$: $E_{\\text{vòng}} = mv^2$, $E_{\\text{đĩa}} = \\frac{3}{4}mv^2 = 0{,}75mv^2$, $E_{\\text{qcầu}} = \\frac{7}{10}mv^2 = 0{,}70mv^2$. Do đó $E_{\\text{vòng}} > E_{\\text{đĩa}} > E_{\\text{qcầu}}$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "14.11",
      "topicId": "14",
      "examSlots": [
        "C7",
        "C11"
      ],
      "stem": "Phát biểu nào sau đây là sai?",
      "image": null,
      "options": {
        "a": "Lực hấp dẫn, trọng lực là lực thế.",
        "b": "Lực đàn hồi là lực thế.",
        "c": "Phản lực pháp tuyến $\\vec{N}$ là lực thế, vì công luôn bằng không.",
        "d": "Các trường lực xuyên tâm là các trường lực thế."
      },
      "answer": "c",
      "explanation": "Phản lực pháp tuyến $\\vec{N}$ là lực liên kết phụ thuộc điều kiện chuyển động chứ không phải trường lực chỉ phụ thuộc tọa độ; hơn nữa khi mặt tựa chuyển động, công của $\\vec{N}$ có thể khác $0$, nên $\\vec{N}$ không phải lực thế.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "14.12",
      "topicId": "14",
      "examSlots": [
        "C11"
      ],
      "stem": "Phát biểu nào sau đây là sai khi nói về thế năng của một chất điểm trong trường lực?",
      "image": null,
      "options": {
        "a": "Là dạng năng lượng đặc trưng cho năng lượng tương tác của chất điểm với trường lực đó.",
        "b": "Chỉ có trường lực thế mới có thế năng.",
        "c": "Thế năng là đại lượng vô hướng, đơn vị đo (trong hệ SI) là jun ($\\text{J}$).",
        "d": "Giá trị của thế năng tại một điểm là duy nhất, không phụ thuộc vào vị trí gốc thế năng."
      },
      "answer": "d",
      "explanation": "Thế năng chỉ xác định sai khác một hằng số cộng phụ thuộc vào việc chọn mốc (gốc) thế năng, nên giá trị tại một điểm không phải duy nhất.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "14.13",
      "topicId": "14",
      "examSlots": [
        "C11"
      ],
      "stem": "Biểu thức nào sau đây là biểu thức tính thế năng của lực đàn hồi của lò xo? ($k$ là hệ số đàn hồi, $x$ là độ biến dạng của lò xo, gốc thế năng tại vị trí lò xo không biến dạng).",
      "image": null,
      "options": {
        "a": "$E_{\\text{t}} = \\dfrac{1}{2}kx$",
        "b": "$E_{\\text{t}} = \\dfrac{1}{2}kx^2$",
        "c": "$E_{\\text{t}} = -\\dfrac{1}{2}kx$",
        "d": "$E_{\\text{t}} = -\\dfrac{1}{2}kx^2$"
      },
      "answer": "b",
      "explanation": "Với gốc thế năng tại vị trí lò xo không biến dạng ($x = 0$), thế năng đàn hồi là $E_{\\text{t}} = \\frac{1}{2}kx^2$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "14.14",
      "topicId": "14",
      "examSlots": [
        "C12"
      ],
      "stem": "Một lò xo có hệ số đàn hồi $k = 100\\text{ N/m}$. Tính thế năng của lực đàn hồi khi lò xo bị nén $10\\text{ cm}$ (gốc thế năng tại vị trí lò xo không biến dạng).",
      "image": null,
      "options": {
        "a": "$0{,}5\\text{ J}$",
        "b": "$-0{,}5\\text{ J}$",
        "c": "$5\\text{ kJ}$",
        "d": "$1\\text{ J}$"
      },
      "answer": "a",
      "explanation": "Thế năng đàn hồi: $E_{\\text{t}} = \\frac{1}{2}kx^2 = \\frac{1}{2}\\cdot 100\\cdot 0{,}1^2 = 0{,}5\\text{ J}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "14.15",
      "topicId": "14",
      "examSlots": [
        "C12"
      ],
      "stem": "Một lò xo khi bị nén $7{,}5\\text{ cm}$ thì dự trữ thế năng $9\\text{ J}$ (gốc thế năng tại vị trí lò xo không biến dạng). Tính độ cứng của lò xo.",
      "image": null,
      "options": {
        "a": "$3200\\text{ N/m}$",
        "b": "$1600\\text{ N/m}$",
        "c": "$7200\\text{ N/m}$",
        "d": "$800\\text{ N/m}$"
      },
      "answer": "a",
      "explanation": "Từ $E_{\\text{t}} = \\frac{1}{2}kx^2 \\Rightarrow k = \\frac{2E_{\\text{t}}}{x^2} = \\frac{2\\cdot 9}{0{,}075^2} = 3200\\text{ N/m}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "14.16",
      "topicId": "14",
      "examSlots": [
        "C11"
      ],
      "stem": "Biểu thức nào sau đây là biểu thức tính thế năng của chất điểm trong trường trọng lực? ($m$ là khối lượng của chất điểm, $h$ là độ cao của chất điểm so với gốc thế năng, $g$ là gia tốc trọng trường).",
      "image": null,
      "options": {
        "a": "$E_{\\text{t}} = mgh$",
        "b": "$E_{\\text{t}} = -mgh$",
        "c": "$E_{\\text{t}} = mg(h_1 - h_2)$",
        "d": "$E_{\\text{t}} = mg(h_2 - h_1)$"
      },
      "answer": "a",
      "explanation": "Thế năng trọng trường đều ở độ cao $h$ so với gốc thế năng là $E_{\\text{t}} = mgh$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "14.17",
      "topicId": "14",
      "examSlots": [
        "C7",
        "C11"
      ],
      "stem": "Giả sử $U = U(x)$ là thế năng của một chất điểm trong trường lực thế. Phát biểu nào sau đây là đúng?",
      "image": null,
      "options": {
        "a": "Công của lực thế làm di chuyển chất điểm theo quỹ đạo bất kì từ vị trí $x_1$ đến $x_2$ là $A = U(x_1) - U(x_2)$.",
        "b": "Lực thế tác dụng lên chất điểm là $F = -U'(x)$.",
        "c": "Nếu $x_0$ là vị trí cân bằng bền của chất điểm thì thế năng tại $x_0$ đạt cực tiểu.",
        "d": "a, b, c đều đúng."
      },
      "answer": "d",
      "explanation": "Trong trường lực thế một chiều: $A_{12} = U(x_1) - U(x_2)$, $F(x) = -\\frac{dU}{dx}$, và cân bằng bền ứng với cực tiểu của thế năng ($U'(x_0)=0, U''(x_0)>0$). Cả ba phát biểu đều đúng.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "14.18",
      "topicId": "14",
      "examSlots": [
        "C7",
        "C12"
      ],
      "stem": "Thế năng của một hạt trong trường lực thế có dạng $U(r) = \\dfrac{c}{r^2} - \\dfrac{b}{r}$ với $b$ và $c$ là các hằng số dương, $r$ là khoảng cách từ hạt đến tâm trường. Xác định giá trị $r_0$ ứng với vị trí cân bằng của hạt. Đó có phải cân bằng bền không?",
      "image": null,
      "options": {
        "a": "$r_0 = \\dfrac{2c}{b}$. Không bền",
        "b": "$r_0 = \\dfrac{2c}{b}$. Bền",
        "c": "$r_0 = \\dfrac{b}{2c}$. Không bền",
        "d": "$r_0 = \\dfrac{b}{2c}$. Bền"
      },
      "answer": "b",
      "explanation": "Vị trí cân bằng thỏa $U'(r) = -\\frac{2c}{r^3} + \\frac{b}{r^2} = 0 \\Rightarrow r_0 = \\frac{2c}{b}$. Do $U''(r_0) = \\frac{6c}{r_0^4} - \\frac{2b}{r_0^3} = \\frac{b^4}{8c^3} > 0$ nên $U$ đạt cực tiểu, đây là cân bằng bền.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "14.19",
      "topicId": "14",
      "examSlots": [
        "C7",
        "C12"
      ],
      "stem": "Thế năng của một hạt trong trường lực thế có dạng $U(r) = \\dfrac{c}{r^2} - \\dfrac{b}{r}$ với $b$ và $c$ là các hằng số dương, $r$ là khoảng cách từ hạt đến tâm trường. Xác định khoảng cách $r$ để lực tác dụng lên vật đóng vai trò lực hút.",
      "image": null,
      "options": {
        "a": "$r > \\dfrac{2c}{b}$",
        "b": "$r < \\dfrac{2c}{b}$",
        "c": "$r > \\dfrac{c}{b}$",
        "d": "$r < \\dfrac{c}{b}$"
      },
      "answer": "a",
      "explanation": "Lực xuyên tâm $F(r) = -U'(r) = \\frac{2c}{r^3} - \\frac{b}{r^2}$. Lực hút hướng về tâm khi $F(r) < 0 \\Leftrightarrow \\frac{2c}{r^3} < \\frac{b}{r^2} \\Leftrightarrow r > \\frac{2c}{b}$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "14.20",
      "topicId": "14",
      "examSlots": [
        "C7",
        "C12"
      ],
      "stem": "Thế năng của một hạt trong trường lực thế có dạng $U(r) = \\dfrac{c}{r^2} - \\dfrac{b}{r}$ với $b$ và $c$ là các hằng số dương, $r$ là khoảng cách từ hạt đến tâm trường. Xác định khoảng cách $r$ để lực tác dụng lên vật đóng vai trò lực đẩy.",
      "image": null,
      "options": {
        "a": "$r > \\dfrac{2c}{b}$",
        "b": "$r < \\dfrac{2c}{b}$",
        "c": "$r > \\dfrac{c}{b}$",
        "d": "$r < \\dfrac{c}{b}$"
      },
      "answer": "b",
      "explanation": "Lực đẩy hướng ra xa tâm khi $F(r) = -U'(r) = \\frac{2c}{r^3} - \\frac{b}{r^2} > 0 \\Leftrightarrow r < \\frac{2c}{b}$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "14.21",
      "topicId": "14",
      "examSlots": [
        "C12"
      ],
      "stem": "Thế năng của một hạt trong trường lực thế có dạng $U(r) = \\dfrac{c}{r^2} - \\dfrac{b}{r}$ với $b$ và $c$ là các hằng số dương, $r$ là khoảng cách từ hạt đến tâm trường. Xác định giá trị lớn nhất của lực hút tác dụng vào hạt.",
      "image": null,
      "options": {
        "a": "$F_{\\max} = \\dfrac{27b^3}{c^2}$",
        "b": "$F_{\\max} = \\dfrac{27b^2}{c^3}$",
        "c": "$F_{\\max} = \\dfrac{b^3}{27c^2}$",
        "d": "$F_{\\max} = \\dfrac{b^2}{27c^3}$"
      },
      "answer": "c",
      "explanation": "Độ lớn lực hút là $F_{\\text{hút}}(r) = \\frac{b}{r^2} - \\frac{2c}{r^3}$ ($r > \\frac{2c}{b}$). Cực đại tại $F'_{\\text{hút}}(r) = -\\frac{2b}{r^3} + \\frac{6c}{r^4} = 0 \\Rightarrow r_m = \\frac{3c}{b}$, thay vào được $F_{\\max} = \\frac{b^3}{9c^2} - \\frac{2b^3}{27c^2} = \\frac{b^3}{27c^2}$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "14.22",
      "topicId": "14",
      "examSlots": [
        "C12"
      ],
      "stem": "Thế năng của một hạt trong trường thế có dạng $W_{\\text{t}} = \\dfrac{100}{r^2} - \\dfrac{1000}{r}$, với $r$ là khoảng cách từ hạt đến tâm trường. Tính công của lực thế khi hạt di chuyển từ vị trí $r_1 = 0{,}2\\text{ m}$ đến vị trí $r_2 = 0{,}8\\text{ m}$.",
      "image": null,
      "options": {
        "a": "$-1400\\text{ J}$",
        "b": "$1600\\text{ J}$",
        "c": "$-1800\\text{ J}$",
        "d": "$2000\\text{ J}$"
      },
      "answer": "a",
      "explanation": "Ta có $W_{\\text{t}}(0{,}2) = \\frac{100}{0{,}04} - \\frac{1000}{0{,}2} = -2500\\text{ J}$ và $W_{\\text{t}}(0{,}8) = \\frac{100}{0{,}64} - \\frac{1000}{0{,}8} = -1093{,}75\\text{ J}$. Công lực thế: $A = W_{\\text{t}}(r_1) - W_{\\text{t}}(r_2) = -1406{,}25 \\approx -1400\\text{ J}$.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "14.23",
      "topicId": "14",
      "examSlots": [
        "C12"
      ],
      "stem": "Giả sử $\\vec{F} = 5x\\vec{i} - 10y\\vec{j}$ là một lực thế. Biểu thức nào sau đây là thế năng $U$ của trường lực thế này?",
      "image": null,
      "options": {
        "a": "$U(x,y) = 5y^2 + 2{,}5x^2 + 50$",
        "b": "$U(x,y) = 5y^2 - 2{,}5x^2 - 20$",
        "c": "$U(x,y) = -5y^2 - 2{,}5x^2 + 20$",
        "d": "$U(x,y) = -5y^2 + 2{,}5x^2 + 30$"
      },
      "answer": "b",
      "explanation": "Từ $\\vec{F} = -\\nabla U$, ta có $\\frac{\\partial U}{\\partial x} = -5x$ và $\\frac{\\partial U}{\\partial y} = 10y$. Nguyên hàm cho $U(x,y) = 5y^2 - 2{,}5x^2 + C$, khớp với phương án B ($C = -20$).",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "14.24",
      "topicId": "14",
      "examSlots": [
        "C7",
        "C11"
      ],
      "stem": "Có hai lực: $\\vec{F}_1 = ax\\vec{i}$ và $\\vec{F}_2 = by^2\\vec{j}$, với $a, b$ là các hằng số. Lực nào là lực thế?",
      "image": null,
      "options": {
        "a": "Lực $\\vec{F}_1$",
        "b": "Lực $\\vec{F}_2$",
        "c": "Cả hai lực",
        "d": "Không có lực nào."
      },
      "answer": "c",
      "explanation": "Điều kiện lực thế trong mặt phẳng $Oxy$ là $\\frac{\\partial F_y}{\\partial x} = \\frac{\\partial F_x}{\\partial y}$. Cả $\\vec{F}_1$ và $\\vec{F}_2$ đều có hai đạo hàm riêng này bằng $0$, nên cả hai đều là lực thế.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "14.25",
      "topicId": "14",
      "examSlots": [
        "C7",
        "C11"
      ],
      "stem": "Có hai lực: $\\vec{F}_1 = ax\\vec{i} + by^2\\vec{j}$ và $\\vec{F}_2 = ay^2\\vec{i} + bx\\vec{j}$, với $a, b$ là các hằng số. Lực nào là lực thế?",
      "image": null,
      "options": {
        "a": "Lực $\\vec{F}_1$",
        "b": "Lực $\\vec{F}_2$",
        "c": "Cả hai lực",
        "d": "Không có lực nào."
      },
      "answer": "a",
      "explanation": "Với $\\vec{F}_1$: $\\frac{\\partial F_{1y}}{\\partial x} = 0 = \\frac{\\partial F_{1x}}{\\partial y}$ nên là lực thế. Với $\\vec{F}_2$: $\\frac{\\partial F_{2y}}{\\partial x} = b \\ne 2ay = \\frac{\\partial F_{2x}}{\\partial y}$ nên không phải lực thế.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "14.26",
      "topicId": "14",
      "examSlots": [
        "C7",
        "C11"
      ],
      "stem": "Có hai lực: $\\vec{F}_1 = ay\\vec{i}$ và $\\vec{F}_2 = by\\vec{i} + ax\\vec{j}$, với $a, b$ là các hằng số. Lực nào là lực thế?",
      "image": null,
      "options": {
        "a": "Lực $\\vec{F}_1$",
        "b": "Lực $\\vec{F}_2$",
        "c": "Cả hai lực",
        "d": "Không có lực nào."
      },
      "answer": "d",
      "explanation": "Với $\\vec{F}_1$: $\\frac{\\partial F_{1y}}{\\partial x} = 0 \\ne a = \\frac{\\partial F_{1x}}{\\partial y}$. Với $\\vec{F}_2$: $\\frac{\\partial F_{2y}}{\\partial x} = a \\ne b = \\frac{\\partial F_{2x}}{\\partial y}$ (tổng quát với $a, b$ bất kì). Nên không có lực nào là lực thế.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "14.27",
      "topicId": "14",
      "examSlots": [
        "C11"
      ],
      "stem": "Khi chất điểm chuyển động chỉ dưới tác dụng của trường lực thế, phát biểu nào sau đây là đúng?",
      "image": null,
      "options": {
        "a": "Thế năng không đổi.",
        "b": "Động năng không đổi.",
        "c": "Cơ năng không đổi.",
        "d": "Công của lực thế luôn bằng không."
      },
      "answer": "c",
      "explanation": "Khi chỉ có lực thế sinh công (không có lực cản/ngoại lực không thế), tổng động năng và thế năng — tức cơ năng $E = E_{\\text{đ}} + E_{\\text{t}}$ — được bảo toàn (không đổi).",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "14.28",
      "topicId": "14",
      "examSlots": [
        "C7",
        "C11"
      ],
      "stem": "Phát biểu nào sau đây là đúng?",
      "image": null,
      "options": {
        "a": "Chất điểm chuyển động tròn đều thì công của ngoại lực bằng không.",
        "b": "Độ biến thiên động năng của chất điểm bằng tổng công của các lực thế tác dụng vào nó.",
        "c": "Độ tăng thế năng bằng công của các lực thế tác dụng vào chất điểm.",
        "d": "Trong trường lực thế, độ giảm thế năng luôn bằng độ tăng động năng."
      },
      "answer": "a",
      "explanation": "Trong chuyển động tròn đều, tốc độ $v$ không đổi nên $\\Delta E_{\\text{đ}} = 0$, do đó công của hợp ngoại lực bằng $0$ (lực hướng tâm luôn vuông góc với $\\vec{v}$). Các câu b, c, d sai vì thiếu lực không thế hoặc nhầm dấu thế năng.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "14.29",
      "topicId": "14",
      "examSlots": [
        "C12"
      ],
      "stem": "Một vật nhỏ khối lượng $100\\text{ g}$ rơi từ độ cao $h = 50\\text{ cm}$ xuống đầu một lò xo nhẹ, thẳng đứng, có hệ số đàn hồi $k = 80\\text{ N/m}$ (hình 14.1; lấy $g = 10\\text{ m/s}^2$). Tính độ nén tối đa của lò xo.",
      "image": "assets/hinh_14_1.png",
      "options": {
        "a": "$11{,}2\\text{ cm}$",
        "b": "$12{,}5\\text{ cm}$",
        "c": "$15\\text{ cm}$",
        "d": "$10\\text{ cm}$"
      },
      "answer": "b",
      "explanation": "Bảo toàn cơ năng từ lúc thả đến khi lò xo nén cực đại $x$: $mg(h + x) = \\frac{1}{2}kx^2 \\Rightarrow 0{,}1\\cdot 10(0{,}5 + x) = 40x^2 \\Rightarrow 40x^2 - x - 0{,}5 = 0$. Giải ra nghiệm dương $x = 0{,}125\\text{ m} = 12{,}5\\text{ cm}$.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "14.30",
      "topicId": "14",
      "examSlots": [
        "C12"
      ],
      "stem": "Một bánh xe hình đĩa đồng chất, bán kính $50\\text{ cm}$, khối lượng $m = 25\\text{ kg}$ quay quanh trục với vận tốc góc $\\omega = 2\\text{ vòng/giây}$. Tính động năng quay của bánh xe.",
      "image": null,
      "options": {
        "a": "$250\\text{ J}$",
        "b": "$500\\text{ J}$",
        "c": "$12{,}5\\text{ J}$",
        "d": "$25\\text{ J}$"
      },
      "answer": "a",
      "explanation": "Đĩa đồng chất có $I = \\frac{1}{2}mR^2 = \\frac{1}{2}\\cdot 25\\cdot 0{,}5^2 = 3{,}125\\text{ kg}\\cdot\\text{m}^2$ và $\\omega = 2\\cdot 2\\pi = 4\\pi\\text{ rad/s}$. Động năng quay (lấy $\\pi^2 \\approx 10$): $E_q = \\frac{1}{2}I\\omega^2 = \\frac{1}{2}\\cdot 3{,}125\\cdot 16\\pi^2 = 25\\pi^2 \\approx 250\\text{ J}$. *(Lưu ý: PDF gốc tô đáp án B, tính đúng là A.)*",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "14.31",
      "topicId": "14",
      "examSlots": [
        "C12"
      ],
      "stem": "Một toa xe có khối lượng tổng cộng là $1$ tấn, đang chuyển động với vận tốc $72\\text{ km/h}$. Toa xe có $6$ bánh xe (coi như hình trụ đặc), khối lượng mỗi bánh là $20\\text{ kg}$. Tính động năng toàn phần của toa xe.",
      "image": null,
      "options": {
        "a": "$200\\text{ kJ}$",
        "b": "$204\\text{ kJ}$",
        "c": "$200\\text{ kJ}$",
        "d": "$212\\text{ kJ}$"
      },
      "answer": "d",
      "explanation": "Đổi $v = 72\\text{ km/h} = 20\\text{ m/s}$. Động năng tịnh tiến toàn toa xe là $\\frac{1}{2}Mv^2 = \\frac{1}{2}\\cdot 1000\\cdot 20^2 = 200\\text{ kJ}$; động năng quay của $6$ bánh trụ đặc là $6\\cdot\\frac{1}{4}m_b v^2 = 6\\cdot 0{,}25\\cdot 20\\cdot 20^2 = 12\\text{ kJ}$. Tổng động năng: $212\\text{ kJ}$.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "14.32",
      "topicId": "14",
      "examSlots": [
        "C12"
      ],
      "stem": "Một toa xe gồm $4$ bánh giống nhau, mỗi bánh có khối lượng $m$ coi như hình trụ đặc. Khối lượng của toa xe không kể $4$ bánh xe là $M$. Toa xe chuyển động với vận tốc $v$. Động năng toàn phần của một toa xe là:",
      "image": null,
      "options": {
        "a": "$E_{\\text{đ}} = \\dfrac{1}{2}(M + 3m)v^2$",
        "b": "$E_{\\text{đ}} = \\dfrac{1}{2}(M + 2m)v^2$",
        "c": "$E_{\\text{đ}} = \\dfrac{1}{2}(M + 4m)v^2$",
        "d": "$E_{\\text{đ}} = \\dfrac{1}{2}(M + 6m)v^2$"
      },
      "answer": "d",
      "explanation": "Động năng gồm phần tịnh tiến của thân và $4$ bánh là $\\frac{1}{2}(M + 4m)v^2$ cộng động năng quay $4$ bánh trụ đặc $4\\cdot\\frac{1}{2}\\left(\\frac{1}{2}mR^2\\right)\\frac{v^2}{R^2} = mv^2 = \\frac{1}{2}(2m)v^2$. Tổng: $E_{\\text{đ}} = \\frac{1}{2}(M + 6m)v^2$.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "14.33",
      "topicId": "14",
      "examSlots": [
        "C12"
      ],
      "stem": "Tính động năng toàn phần của một toa xe chuyển động với vận tốc $36\\text{ km/h}$. Toa xe gồm $4$ bánh giống nhau, mỗi bánh có khối lượng $10\\text{ kg}$ coi như hình trụ đặc. Khối lượng của toa xe không kể $4$ bánh xe là $1$ tấn.",
      "image": null,
      "options": {
        "a": "$53\\text{ kJ}$",
        "b": "$50\\text{ kJ}$",
        "c": "$52\\text{ kJ}$",
        "d": "$51{,}5\\text{ kJ}$"
      },
      "answer": "a",
      "explanation": "Đổi $v = 10\\text{ m/s}$, $M = 1000\\text{ kg}$, $m = 10\\text{ kg}$. Áp dụng $E_{\\text{đ}} = \\frac{1}{2}(M + 6m)v^2 = \\frac{1}{2}(1000 + 60)\\cdot 10^2 = 53000\\text{ J} = 53\\text{ kJ}$.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "14.34",
      "topicId": "14",
      "examSlots": [
        "C12"
      ],
      "stem": "Một bánh mài (của máy mài) hình đĩa, đồng chất, khối lượng $1\\text{ kg}$, bán kính $R = 20\\text{ cm}$ đang quay với vận tốc $480\\text{ vòng/phút}$ thì bị hãm và dừng lại. Tính độ biến thiên động năng của bánh mài.",
      "image": null,
      "options": {
        "a": "$12{,}8\\text{ J}$",
        "b": "$-12{,}8\\text{ J}$",
        "c": "$-25{,}6\\text{ J}$",
        "d": "$25{,}6\\text{ J}$"
      },
      "answer": "c",
      "explanation": "Ta có $I = \\frac{1}{2}mR^2 = 0{,}02\\text{ kg}\\cdot\\text{m}^2$ và $\\omega_0 = \\frac{480}{60}\\cdot 2\\pi = 16\\pi\\text{ rad/s}$. Độ biến thiên động năng (lấy $\\pi^2 \\approx 10$): $\\Delta E_{\\text{đ}} = 0 - \\frac{1}{2}I\\omega_0^2 = -0{,}01\\cdot 256\\pi^2 \\approx -25{,}6\\text{ J}$.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "14.35",
      "topicId": "14",
      "examSlots": [
        "C12"
      ],
      "stem": "Một đĩa tròn đồng chất khối lượng $m$, lăn không trượt trên sàn ngang với vận tốc $v$. Động năng của đĩa là:",
      "image": null,
      "options": {
        "a": "$E_{\\text{đ}} = \\dfrac{1}{2}mv^2$",
        "b": "$E_{\\text{đ}} = mv^2$",
        "c": "$E_{\\text{đ}} = \\dfrac{3}{2}mv^2$",
        "d": "$E_{\\text{đ}} = \\dfrac{3}{4}mv^2$"
      },
      "answer": "d",
      "explanation": "Đĩa tròn có $I = \\frac{1}{2}mR^2$ và $\\omega = \\frac{v}{R}$: $E_{\\text{đ}} = \\frac{1}{2}mv^2 + \\frac{1}{2}\\left(\\frac{1}{2}mR^2\\right)\\frac{v^2}{R^2} = \\frac{3}{4}mv^2$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "14.36",
      "topicId": "14",
      "examSlots": [
        "C12"
      ],
      "stem": "Bánh đà có dạng hình trụ đặc đồng chất, dùng để dự trữ năng lượng cho động cơ đốt trong. Bánh đà có khối lượng là $50\\text{ kg}$, bán kính $40\\text{ cm}$, quay với vận tốc $300\\text{ vòng/phút}$. Tính phần cơ năng dự trữ ở bánh đà.",
      "image": null,
      "options": {
        "a": "$2000\\text{ J}$",
        "b": "$1000\\text{ J}$",
        "c": "$500\\text{ J}$",
        "d": "$4000\\text{ J}$"
      },
      "answer": "a",
      "explanation": "Mômen quán tính $I = \\frac{1}{2}mR^2 = \\frac{1}{2}\\cdot 50\\cdot 0{,}4^2 = 4\\text{ kg}\\cdot\\text{m}^2$, vận tốc góc $\\omega = \\frac{300}{60}\\cdot 2\\pi = 10\\pi\\text{ rad/s}$. Cơ năng dự trữ ($\\pi^2 \\approx 10$): $E_q = \\frac{1}{2}I\\omega^2 = 2\\cdot 100\\pi^2 \\approx 2000\\text{ J}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "14.37",
      "topicId": "14",
      "examSlots": [
        "C12"
      ],
      "stem": "Một cái đĩa đồng chất, khối lượng $4\\text{ kg}$, đang lăn không trượt với vận tốc $2\\text{ m/s}$. Động năng của đĩa là:",
      "image": null,
      "options": {
        "a": "$6\\text{ J}$",
        "b": "$12\\text{ J}$",
        "c": "$16\\text{ J}$",
        "d": "$8\\text{ J}$"
      },
      "answer": "b",
      "explanation": "Động năng đĩa lăn không trượt: $E_{\\text{đ}} = \\frac{3}{4}mv^2 = \\frac{3}{4}\\cdot 4\\cdot 2^2 = 12\\text{ J}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "14.38",
      "topicId": "14",
      "examSlots": [
        "C12"
      ],
      "stem": "Một cái đĩa tròn đồng chất đang lăn không trượt thì động năng tịnh tiến chiếm bao nhiêu phần trăm động năng toàn phần của đĩa?",
      "image": null,
      "options": {
        "a": "$47\\%$",
        "b": "$50\\%$",
        "c": "$67\\%$",
        "d": "$77\\%$"
      },
      "answer": "c",
      "explanation": "Tỉ số động năng tịnh tiến trên động năng toàn phần: $\\frac{E_{\\text{tt}}}{E_{\\text{đ}}} = \\frac{\\frac{1}{2}mv^2}{\\frac{3}{4}mv^2} = \\frac{2}{3} \\approx 67\\%$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "14.39",
      "topicId": "14",
      "examSlots": [
        "C12"
      ],
      "stem": "Một cái ống hình trụ rỗng, thành mỏng đang lăn không trượt thì động năng tịnh tiến chiếm bao nhiêu phần trăm động năng toàn phần của nó?",
      "image": null,
      "options": {
        "a": "$77\\%$",
        "b": "$25\\%$",
        "c": "$50\\%$",
        "d": "$67\\%$"
      },
      "answer": "c",
      "explanation": "Trụ rỗng thành mỏng có $I = mR^2$ nên $E_{\\text{đ}} = \\frac{1}{2}mv^2 + \\frac{1}{2}mv^2 = mv^2$. Suy ra $\\frac{E_{\\text{tt}}}{E_{\\text{đ}}} = \\frac{\\frac{1}{2}mv^2}{mv^2} = 50\\%$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "14.40",
      "topicId": "14",
      "examSlots": [
        "C12"
      ],
      "stem": "Một cái vòng sắt, khối lượng $10\\text{ kg}$, đang lăn không trượt trên sàn ngang. Vận tốc của khối tâm là $2\\text{ m/s}$. Cần phải tốn một công bao nhiêu để làm cho nó dừng lại?",
      "image": null,
      "options": {
        "a": "$10\\text{ J}$",
        "b": "$20\\text{ J}$",
        "c": "$30\\text{ J}$",
        "d": "$40\\text{ J}$"
      },
      "answer": "d",
      "explanation": "Vòng sắt ($I = mR^2$) lăn không trượt có động năng toàn phần $E_{\\text{đ}} = mv^2 = 10\\cdot 2^2 = 40\\text{ J}$. Để làm vòng dừng lại cần tiêu tốn công bằng $40\\text{ J}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "15.1",
      "topicId": "15",
      "examSlots": [
        "C11"
      ],
      "stem": "Trong va chạm giữa hai quả cầu, đại lượng nào của hệ được bảo toàn?",
      "image": null,
      "options": {
        "a": "Động năng",
        "b": "Động lượng",
        "c": "Cơ năng",
        "d": "Vận tốc"
      },
      "answer": "b",
      "explanation": "Trong mọi loại va chạm (đàn hồi hay không đàn hồi), nội lực va chạm rất lớn trong thời gian rất ngắn nên hệ được coi là cô lập và tổng động lượng luôn được bảo toàn.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "15.2",
      "topicId": "15",
      "examSlots": [
        "C11"
      ],
      "stem": "Trong va chạm đàn hồi giữa hai quả cầu, đại lượng nào của hệ được bảo toàn?",
      "image": null,
      "options": {
        "a": "Động năng",
        "b": "Động lượng",
        "c": "Cơ năng",
        "d": "a, b, c đều đúng."
      },
      "answer": "d",
      "explanation": "Trong va chạm đàn hồi không có mất mát năng lượng sang nhiệt, nên cả động lượng, động năng và cơ năng của hệ đều được bảo toàn.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "15.3",
      "topicId": "15",
      "examSlots": [
        "C7",
        "C11"
      ],
      "stem": "Trong va chạm đàn hồi, không xuyên tâm giữa hai quả cầu giống hệt nhau về kích thước và khối lượng, nếu lúc đầu có một quả cầu đứng yên thì ngay sau va chạm:",
      "image": null,
      "options": {
        "a": "sẽ có một quả cầu đứng yên.",
        "b": "hai quả cầu chuyển động ngược chiều.",
        "c": "hai quả cầu chuyển động cùng chiều.",
        "d": "hai quả cầu chuyển động theo hai hướng vuông góc nhau."
      },
      "answer": "d",
      "explanation": "Từ $\\vec{v}_1 = \\vec{v}'_1 + \\vec{v}'_2$ (bảo toàn động lượng với $m_1 = m_2$) và $v_1^2 = v'^2_1 + v'^2_2$ (bảo toàn động năng), bình phương phương trình vectơ cho $\\vec{v}'_1\\cdot\\vec{v}'_2 = 0$, tức hai quả cầu bay vuông góc nhau.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "15.4",
      "topicId": "15",
      "examSlots": [
        "C11"
      ],
      "stem": "Trong va chạm đàn hồi, xuyên tâm giữa hai quả cầu giống hệt nhau về kích thước và khối lượng, nếu lúc đầu có một quả cầu đứng yên thì ngay sau va chạm:",
      "image": null,
      "options": {
        "a": "sẽ có một quả cầu đứng yên.",
        "b": "hai quả cầu chuyển động ngược chiều.",
        "c": "hai quả cầu chuyển động cùng chiều.",
        "d": "hai quả cầu chuyển động theo hai hướng vuông góc nhau."
      },
      "answer": "a",
      "explanation": "Hai quả cầu cùng khối lượng va chạm đàn hồi xuyên tâm sẽ trao đổi vận tốc cho nhau: quả cầu đến va chạm dừng lại ($v'_1 = 0$), còn quả cầu ban đầu đứng yên nhận toàn bộ vận tốc ($v'_2 = v_1$).",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "15.5",
      "topicId": "15",
      "examSlots": [
        "C12"
      ],
      "stem": "Một vật khối lượng $m_1$ đang chuyển động thẳng hướng từ trái sang phải với vận tốc $v$ thì va chạm mềm với một vật khác khối lượng $m_2$ đang đứng yên. Sau va chạm, hai vật sẽ cùng chuyển động:",
      "image": null,
      "options": {
        "a": "sang phải với vận tốc $v' = \\dfrac{m_2 v}{m_1 + m_2}$",
        "b": "sang phải với vận tốc $v' = \\dfrac{m_1 v}{m_1 + m_2}$",
        "c": "sang trái với vận tốc $v' = \\dfrac{m_2 v}{m_1 + m_2}$",
        "d": "sang trái với vận tốc $v' = \\dfrac{m_1 v}{m_1 + m_2}$"
      },
      "answer": "b",
      "explanation": "Bảo toàn động lượng theo chiều sang phải: $m_1 v = (m_1 + m_2)v' \\Rightarrow v' = \\frac{m_1 v}{m_1 + m_2} > 0$, nên hệ tiếp tục chuyển động sang phải.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "15.6",
      "topicId": "15",
      "examSlots": [
        "C7",
        "C11"
      ],
      "stem": "Từ kết quả nghiên cứu bài toán va chạm, điều nào sau đây được ứng dụng vào thực tế?",
      "image": null,
      "options": {
        "a": "Khi đóng đinh, dùng búa phải nặng hiệu quả hơn dùng búa nhẹ.",
        "b": "Khi tán một đinh ốc, cần kê đinh ốc lên đe nặng và dùng búa nhẹ để tán.",
        "c": "Khi rèn một vật, cần kê vật lên đe nặng và dùng búa nhẹ để rèn sẽ hiệu quả.",
        "d": "a, b, c đều đúng."
      },
      "answer": "d",
      "explanation": "Trong va chạm mềm, tỉ phần động năng chuyển thành công dịch chuyển hệ là $\\frac{m_1}{m_1 + m_2}$ (đóng đinh cần búa nặng $m_1 \\gg m_2$), còn tỉ phần năng lượng biến dạng vật là $\\frac{m_2}{m_1 + m_2}$ (rèn, tán đinh cần đe nặng $m_2 \\gg m_1$). Cả ba ứng dụng đều đúng.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "15.7",
      "topicId": "15",
      "examSlots": [
        "C11"
      ],
      "stem": "Quả bóng đập vào bức tường rồi nảy ra theo phương đối xứng với phương ban đầu qua pháp tuyến với mặt tường. Biết rằng tốc độ bóng nảy ra bằng tốc độ bóng đập vào. Va chạm đó thuộc loại va chạm gì?",
      "image": null,
      "options": {
        "a": "Đàn hồi.",
        "b": "Không đàn hồi.",
        "c": "Trực diện.",
        "d": "Đàn hồi nhưng không trực diện."
      },
      "answer": "d",
      "explanation": "Tốc độ không đổi nên động năng bảo toàn (va chạm đàn hồi); góc tới khác $0^\\circ$ (nảy đối xứng qua pháp tuyến) nên là va chạm không trực diện.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "15.8",
      "topicId": "15",
      "examSlots": [
        "C12"
      ],
      "stem": "Đĩa cân lò xo có khối lượng $m = 25\\text{ g}$. Một vật khối lượng $m' = 75\\text{ g}$ rơi tự do xuống đĩa cân từ độ cao $h = 20\\text{ cm}$ so với mặt đĩa cân. Coi va chạm là hoàn toàn không đàn hồi và ảnh hưởng của lực đàn hồi trong quá trình va chạm là không đáng kể, lấy $g = 10\\text{ m/s}^2$. Tính vận tốc của đĩa cân ngay sau va chạm.",
      "image": null,
      "options": {
        "a": "$2\\text{ m/s}$",
        "b": "$1{,}5\\text{ m/s}$",
        "c": "$1\\text{ m/s}$",
        "d": "$0{,}5\\text{ m/s}$"
      },
      "answer": "b",
      "explanation": "Vận tốc vật ngay trước va chạm: $v_0 = \\sqrt{2gh} = \\sqrt{2\\cdot 10\\cdot 0{,}2} = 2\\text{ m/s}$. Bảo toàn động lượng: $v = \\frac{m'v_0}{m + m'} = \\frac{75\\cdot 2}{25 + 75} = 1{,}5\\text{ m/s}$.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "15.9",
      "topicId": "15",
      "examSlots": [
        "C12"
      ],
      "stem": "Đĩa cân lò xo có khối lượng $m = 25\\text{ g}$. Một vật khối lượng $m' = 75\\text{ g}$ rơi tự do xuống đĩa cân từ độ cao $h = 20\\text{ cm}$ so với mặt đĩa cân. Coi va chạm là hoàn toàn không đàn hồi và ảnh hưởng của lực đàn hồi trong quá trình va chạm là không đáng kể, lấy $g = 10\\text{ m/s}^2$. Tính phần cơ năng mất mát trong va chạm đó.",
      "image": null,
      "options": {
        "a": "$0{,}375\\text{ J}$",
        "b": "$1{,}375\\text{ J}$",
        "c": "$1{,}5\\text{ J}$",
        "d": "$0{,}5\\text{ J}$"
      },
      "answer": "a",
      "explanation": "Với $v_0 = 2\\text{ m/s}$ và $v = 1{,}5\\text{ m/s}$, độ giảm động năng chính xác là $\\Delta E = \\frac{1}{2}m'v_0^2 - \\frac{1}{2}(m + m')v^2 = \\frac{1}{2}\\cdot 0{,}075\\cdot 4 - \\frac{1}{2}\\cdot 0{,}1\\cdot 2{,}25 = 0{,}0375\\text{ J}$. *(Lưu ý: PDF gốc in lệch bậc $10$ thành $0{,}375\\text{ J}$ và chọn đáp án A.)*",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "15.10",
      "topicId": "15",
      "examSlots": [
        "C12"
      ],
      "stem": "Người ta dùng một búa máy có trọng lượng $900\\text{ N}$ để đóng một cái cọc có trọng lượng $300\\text{ N}$ vào đất. Mỗi lần đóng, cọc lún sâu thêm một đoạn $20\\text{ cm}$. Tính lực cản trung bình của đất, biết búa rơi từ độ cao $5\\text{ m}$ so với đầu cọc. Coi va chạm giữa búa và cọc là hoàn toàn không đàn hồi.",
      "image": null,
      "options": {
        "a": "$4200\\text{ N}$",
        "b": "$12600\\text{ N}$",
        "c": "$16800\\text{ N}$",
        "d": "$8400\\text{ N}$"
      },
      "answer": "c",
      "explanation": "Động năng hệ ngay sau va chạm mềm: $E_{\\text{đ}} = \\frac{P_1}{P_1 + P_2}P_1 h = \\frac{900}{1200}\\cdot 900\\cdot 5 = 3375\\text{ J}$. Bỏ qua công trọng lực trên đoạn lún nhỏ $s = 0{,}2\\text{ m}$, ta có $F_c \\approx \\frac{E_{\\text{đ}}}{s} = \\frac{3375}{0{,}2} = 16875\\text{ N} \\approx 16800\\text{ N}$ (nếu kể thêm $P_1 + P_2$ thì $F_c = 18075\\text{ N}$, vẫn gần C nhất).",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "15.11",
      "topicId": "15",
      "examSlots": [
        "C12"
      ],
      "stem": "Một quả cầu chuyển động với vận tốc $v = 4\\text{ m/s}$ đến va chạm xuyên tâm với một quả cầu khác cùng khối lượng, đang đứng yên. Biết sau va chạm $2$ quả cầu dính vào nhau và phần cơ năng mất mát là $12\\text{ J}$. Tính khối lượng các quả cầu.",
      "image": null,
      "options": {
        "a": "$3\\text{ kg}$",
        "b": "$2{,}5\\text{ kg}$",
        "c": "$2\\text{ kg}$",
        "d": "$1{,}5\\text{ kg}$"
      },
      "answer": "a",
      "explanation": "Va chạm mềm giữa hai vật cùng khối lượng $m$: $v' = \\frac{v}{2}$, nên năng lượng mất mát $\\Delta E = \\frac{1}{2}mv^2 - \\frac{1}{2}(2m)\\left(\\frac{v}{2}\\right)^2 = \\frac{1}{4}mv^2$. Suy ra $m = \\frac{4\\Delta E}{v^2} = \\frac{4\\cdot 12}{4^2} = 3\\text{ kg}$.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "15.12",
      "topicId": "15",
      "examSlots": [
        "C12"
      ],
      "stem": "Bao cát được treo bằng một sợi dây dài, nhẹ. Một viên đạn bay với vận tốc $v = 500\\text{ m/s}$ theo phương ngang đến cắm vào bao cát. Biết khối lượng bao cát là $20\\text{ kg}$, viên đạn là $100\\text{ g}$. Tính độ cao lớn nhất mà bao cát được nâng lên. Lấy $g = 10\\text{ m/s}^2$.",
      "image": null,
      "options": {
        "a": "$31\\text{ cm}$",
        "b": "$36\\text{ cm}$",
        "c": "$40\\text{ cm}$",
        "d": "$50\\text{ cm}$"
      },
      "answer": "a",
      "explanation": "Vận tốc hệ ngay sau khi đạn cắm vào bao cát: $V = \\frac{mv}{M + m} = \\frac{0{,}1\\cdot 500}{20 + 0{,}1} \\approx 2{,}49\\text{ m/s}$. Bảo toàn cơ năng khi lên cao: $h = \\frac{V^2}{2g} = \\frac{2{,}49^2}{2\\cdot 10} \\approx 0{,}31\\text{ m} = 31\\text{ cm}$.",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "15.13",
      "topicId": "15",
      "examSlots": [
        "C12"
      ],
      "stem": "Một hạt có khối lượng $m_1 = 1\\text{ g}$ đang chuyển động với vận tốc $\\vec{v}_1 = \\vec{i} - 3\\vec{j}$ đến va chạm mềm với một hạt khác có khối lượng $m_2 = 2\\text{ g}$ đang chuyển động với vận tốc $\\vec{v}_2 = 4\\vec{i} - 6\\vec{j}$. Xác định vectơ vận tốc của $2$ hạt sau va chạm.",
      "image": null,
      "options": {
        "a": "$\\vec{v} = 3\\vec{i} - 5\\vec{j}$",
        "b": "$\\vec{v} = 9\\vec{i} - 15\\vec{j}$",
        "c": "$\\vec{v} = 10\\vec{i} - 10\\vec{j}$",
        "d": "$\\vec{v} = 5\\vec{i} - 9\\vec{j}$"
      },
      "answer": "a",
      "explanation": "Bảo toàn động lượng: $\\vec{v} = \\frac{m_1\\vec{v}_1 + m_2\\vec{v}_2}{m_1 + m_2} = \\frac{1(\\vec{i} - 3\\vec{j}) + 2(4\\vec{i} - 6\\vec{j})}{1 + 2} = \\frac{9\\vec{i} - 15\\vec{j}}{3} = 3\\vec{i} - 5\\vec{j}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "15.14",
      "topicId": "15",
      "examSlots": [
        "C12"
      ],
      "stem": "Quả bóng khối lượng $1\\text{ kg}$ chuyển động với vận tốc $10\\text{ m/s}$ đến đập vào bức tường rồi nảy ra với vận tốc $8\\text{ m/s}$. Tính độ giảm cơ năng của quả bóng trong va chạm đó.",
      "image": null,
      "options": {
        "a": "$2\\text{ J}$",
        "b": "$12\\text{ J}$",
        "c": "$18\\text{ J}$",
        "d": "$36\\text{ J}$"
      },
      "answer": "c",
      "explanation": "Độ giảm cơ năng bằng độ giảm động năng: $\\Delta E = \\frac{1}{2}m(v_1^2 - v_2^2) = \\frac{1}{2}\\cdot 1\\cdot(10^2 - 8^2) = 18\\text{ J}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "15.15",
      "topicId": "15",
      "examSlots": [
        "C12"
      ],
      "stem": "Một vật khối lượng $m_1$ chuyển động đến va chạm đàn hồi với vật $m_2 = 1\\text{ kg}$ đang đứng yên. Biết rằng sau va chạm, vật $m_1$ đã truyền cho $m_2$ $36\\%$ động năng ban đầu của mình. Tính $m_1$.",
      "image": null,
      "options": {
        "a": "$9\\text{ kg}$",
        "b": "$\\dfrac{1}{9}\\text{ kg}$",
        "c": "$9\\text{ kg}$, hoặc $\\dfrac{1}{9}\\text{ kg}$",
        "d": "$m_1 \\ne 9\\text{ kg}$ và $m_1 \\ne \\dfrac{1}{9}\\text{ kg}$"
      },
      "answer": "c",
      "explanation": "Trong va chạm đàn hồi xuyên tâm với $m_2$ đứng yên, tỉ số động năng truyền sang $m_2$ là $\\frac{4m_1 m_2}{(m_1 + m_2)^2} = 0{,}36 \\Rightarrow \\frac{2\\sqrt{m_1}}{m_1 + 1} = 0{,}6 \\Rightarrow 3m_1 - 10\\sqrt{m_1} + 3 = 0$. Giải được $\\sqrt{m_1} = 3$ hoặc $\\frac{1}{3}$, tức $m_1 = 9\\text{ kg}$ hoặc $m_1 = \\frac{1}{9}\\text{ kg}$.",
      "difficulty": "kho",
      "source": "pdf"
    },
    {
      "id": "15.16",
      "topicId": "15",
      "examSlots": [
        "C13"
      ],
      "stem": "Chuyển động của các hành tinh quanh Mặt Trời được coi là chuyển động của chất điểm. Phát biểu nào sau đây là sai?",
      "image": null,
      "options": {
        "a": "Nguyên nhân của chuyển động đó là do lực hấp dẫn của Mặt Trời lên các hành tinh.",
        "b": "Quỹ đạo của các hành tinh là những elíp mà Mặt Trời là một trong hai tiêu điểm.",
        "c": "Hành tinh nào ở xa Mặt Trời thì quay nhanh hơn.",
        "d": "Vận tốc vũ trụ cấp I ở Trái Đất là $8\\text{ km/s}$."
      },
      "answer": "c",
      "explanation": "Tốc độ chuyển động trên quỹ đạo tỉ lệ nghịch với căn bậc hai bán kính quỹ đạo ($v = \\sqrt{\\frac{GM}{r}}$), nên hành tinh càng ở xa Mặt Trời thì chuyển động càng chậm.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "15.17",
      "topicId": "15",
      "examSlots": [
        "C13"
      ],
      "stem": "Từ mặt đất, người ta phóng một vệ tinh với vận tốc $8\\text{ km/s}$. Tính chu kì quay quanh Trái Đất của vệ tinh này (bán kính Trái Đất là $6400\\text{ km}$).",
      "image": null,
      "options": {
        "a": "$24$ giờ.",
        "b": "$12$ giờ.",
        "c": "$365$ ngày.",
        "d": "$1$ giờ $30$ phút."
      },
      "answer": "d",
      "explanation": "Vệ tinh bay sát mặt đất với tốc độ vũ trụ cấp I $v \\approx 8\\text{ km/s}$ trên quỹ đạo bán kính $R = 6400\\text{ km}$ có chu kì $T = \\frac{2\\pi R}{v} = \\frac{2\\pi\\cdot 6400}{8} \\approx 5027\\text{ s} \\approx 84\\text{ phút} \\approx 1\\text{ giờ }30\\text{ phút}$.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "15.18",
      "topicId": "15",
      "examSlots": [
        "C13"
      ],
      "stem": "Một vệ tinh địa tĩnh (đứng bất động so với một điểm trên mặt đất) phải bay ở độ cao nào so với mặt đất? Coi vệ tinh chỉ chịu ảnh hưởng của lực hấp dẫn từ Trái Đất; bán kính Trái Đất là $6400\\text{ km}$, gia tốc trọng trường tại mặt đất là $g = 10\\text{ m/s}^2$.",
      "image": null,
      "options": {
        "a": "$6400\\text{ km}$",
        "b": "$85000\\text{ km}$",
        "c": "$92000\\text{ km}$",
        "d": "$64000\\text{ km}$"
      },
      "answer": "b",
      "explanation": "Từ $G\\frac{Mm}{(R + h)^2} = m\\left(\\frac{2\\pi}{T}\\right)^2(R + h)$ với $GM = gR^2$ và $T = 86400\\text{ s}$, tính chính xác được $h = \\sqrt[3]{\\frac{gR^2 T^2}{4\\pi^2}} - R \\approx 36200\\text{ km}$. *(Lưu ý: PDF gốc bỏ sót thừa số $\\pi^2$ nên tính ra $r \\approx 91434\\text{ km}$, $h \\approx 85000\\text{ km}$ và chọn đáp án B.)*",
      "difficulty": "vd",
      "source": "pdf"
    },
    {
      "id": "15.19",
      "topicId": "15",
      "examSlots": [
        "C13"
      ],
      "stem": "Nguyên nhân chính của hiện tượng Thủy Triều trên Trái Đất là do:",
      "image": null,
      "options": {
        "a": "lực hấp dẫn của Mặt Trăng.",
        "b": "lực hấp dẫn của Mặt Trời.",
        "c": "chuyển động tự quay của Trái Đất.",
        "d": "địa hình trên Trái Đất."
      },
      "answer": "a",
      "explanation": "Dù Mặt Trời có khối lượng lớn hơn nhiều, Mặt Trăng ở rất gần Trái Đất nên gradien lực hấp dẫn (tỉ lệ $\\frac{M}{d^3}$) của Mặt Trăng lớn hơn gấp đôi của Mặt Trời và là nguyên nhân chính gây thủy triều.",
      "difficulty": "cb",
      "source": "pdf"
    },
    {
      "id": "15.20",
      "topicId": "15",
      "examSlots": [
        "C13"
      ],
      "stem": "Tính từ Mặt Trời ra xa, $5$ hành tinh của Hệ Mặt Trời là:",
      "image": null,
      "options": {
        "a": "Kim Tinh, Mộc Tinh, Thủy Tinh, Hỏa Tinh, Trái Đất.",
        "b": "Hỏa Tinh, Kim Tinh, Mộc Tinh, Thủy Tinh, Trái Đất.",
        "c": "Kim Tinh, Thủy Tinh, Trái Đất, Hỏa Tinh, Mộc Tinh.",
        "d": "Thủy Tinh, Kim Tinh, Trái Đất, Hỏa Tinh, Mộc Tinh."
      },
      "answer": "d",
      "explanation": "Thứ tự $5$ hành tinh đầu tiên tính từ Mặt Trời ra xa là: Thủy Tinh, Kim Tinh, Trái Đất, Hỏa Tinh, Mộc Tinh.",
      "difficulty": "cb",
      "source": "pdf"
    }
  );
})();
