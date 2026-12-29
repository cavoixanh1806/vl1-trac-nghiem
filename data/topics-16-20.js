/* ==========================================================================
   Vật lý 1 — Ngân hàng câu hỏi Chủ đề 16–20 (113 câu)
   Đã chuẩn hóa KaTeX, kiểm chứng vật lý & đối chiếu PDF gốc (trang 49–60)
   ========================================================================== */
(function () {
  'use strict';
  window.VL1_DATA = window.VL1_DATA || { topics: [], questions: [] };
  window.VL1_DATA.topics.push(...[
  {
    "id": "16",
    "order": 16,
    "title": "Chủ đề 16: PHƯƠNG PHÁP NĂNG LƯỢNG",
    "group": "co",
    "source": "pdf"
  },
  {
    "id": "17",
    "order": 17,
    "title": "Chủ đề 17: CHUYỂN ĐỘNG CỦA CHẤT LƯU LÍ TƯỞNG",
    "group": "nhiet",
    "source": "pdf"
  },
  {
    "id": "18",
    "order": 18,
    "title": "Chủ đề 18: THUYẾT ĐỘNG HỌC PHÂN TỬ & CHẤT KHÍ LÍ TƯỞNG",
    "group": "nhiet",
    "source": "pdf"
  },
  {
    "id": "19",
    "order": 19,
    "title": "Chủ đề 19: NGUYÊN LÍ I NHIỆT ĐỘNG HỌC",
    "group": "nhiet",
    "source": "pdf"
  },
  {
    "id": "20",
    "order": 20,
    "title": "Chủ đề 20: NGUYÊN LÍ II NHIỆT ĐỘNG HỌC",
    "group": "nhiet",
    "source": "pdf"
  }
]);
  window.VL1_DATA.questions.push(...[
  {
    "id": "16.1",
    "topicId": "16",
    "examSlots": [
      "C12"
    ],
    "stem": "Khi giải bài toán về chuyển động của chất điểm, phát biểu nào sau đây là **sai**?",
    "image": null,
    "options": {
      "a": "Định lý động năng được vận dụng trong mọi trường hợp.",
      "b": "Định luật bảo toàn năng lượng được vận dụng trong mọi trường hợp.",
      "c": "Định luật bảo toàn cơ năng được vận dụng trong mọi trường hợp.",
      "d": "Định lý về động lượng được vận dụng trong mọi trường hợp."
    },
    "answer": "c",
    "explanation": "Định luật bảo toàn cơ năng chỉ áp dụng khi hệ không chịu công của lực không thế (như lực ma sát, lực cản); không đúng trong mọi trường hợp. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "16.2",
    "topicId": "16",
    "examSlots": [
      "C12"
    ],
    "stem": "Một đầu máy xe lửa có khối lượng $m$ bắt đầu chuyển động với tốc độ biến đổi theo quy luật $v = k\\sqrt{s}$, với $k$ là hằng số và $s$ là quãng đường nó đi được. Tính tổng công của các ngoại lực tác dụng lên đầu máy xe lửa trong thời gian $t$ giây kể từ khi nó bắt đầu chuyển động.",
    "image": null,
    "options": {
      "a": "$A = \\dfrac{mk^2 s}{2}$",
      "b": "$A = \\dfrac{mk^4 t^2}{8}$",
      "c": "$A = \\dfrac{mk^2 t^2}{4}$",
      "d": "$A = \\dfrac{mk^4 t^2}{2}$"
    },
    "answer": "b",
    "explanation": "Từ $v = k\\sqrt{s} \\Rightarrow a = v\\frac{dv}{ds} = \\frac{k^2}{2} = \\text{const}$. Bắt đầu từ nghỉ nên $v = at = \\frac{k^2 t}{2}$; theo định lý động năng $A = \\frac{1}{2}mv^2 = \\frac{mk^4 t^2}{8}$. Chọn B.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "16.3",
    "topicId": "16",
    "examSlots": [
      "C12"
    ],
    "stem": "Một vật nhỏ khối lượng $m = 2\\ \\text{kg}$ chuyển động với vận tốc $v_0 = 5\\ \\text{m/s}$ trên đường ngang. Do có ma sát nên một lúc sau nó dừng lại. Biết hệ số ma sát là $0{,}2$. Tính công suất trung bình của lực ma sát trong suốt thời gian vật chuyển động. Lấy $g = 10\\ \\text{m/s}^2$.",
    "image": null,
    "options": {
      "a": "$-10\\ \\text{W}$",
      "b": "$10\\ \\text{W}$",
      "c": "$-20\\ \\text{W}$",
      "d": "$20\\ \\text{W}$"
    },
    "answer": "a",
    "explanation": "Công lực ma sát $A_{\\text{ms}} = -\\frac{1}{2}mv_0^2 = -\\frac{1}{2}\\cdot 2 \\cdot 5^2 = -25\\ \\text{J}$. Gia tốc $a = -\\mu g = -2\\ \\text{m/s}^2 \\Rightarrow t = \\frac{v_0}{|a|} = 2{,}5\\ \\text{s} \\Rightarrow P_{\\text{tb}} = \\frac{A_{\\text{ms}}}{t} = -10\\ \\text{W}$. Chọn A.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "16.4",
    "topicId": "16",
    "examSlots": [
      "C12"
    ],
    "stem": "Một ô tô bắt đầu chuyển động nhanh dần đều trên đường ngang, sau khi đi được $100\\ \\text{m}$ thì vận tốc đạt $72\\ \\text{km/h}$. Tính công của lực phát động trong thời gian đó. Biết khối lượng ô tô là $1800\\ \\text{kg}$ và hệ số ma sát giữa ô tô và mặt đường là $0{,}05$.",
    "image": null,
    "options": {
      "a": "$270\\ \\text{kJ}$",
      "b": "$450\\ \\text{kJ}$",
      "c": "$90\\ \\text{kJ}$",
      "d": "$360\\ \\text{kJ}$"
    },
    "answer": "b",
    "explanation": "Đổi $v = 72\\ \\text{km/h} = 20\\ \\text{m/s}$, lấy $g = 10\\ \\text{m/s}^2$. Theo định lý động năng: $A_{\\text{pđ}} = \\frac{1}{2}mv^2 + \\mu mgs = \\frac{1}{2}\\cdot 1800 \\cdot 20^2 + 0{,}05 \\cdot 1800 \\cdot 10 \\cdot 100 = 360 + 90 = 450\\ \\text{kJ}$. Chọn B.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "16.5",
    "topicId": "16",
    "examSlots": [
      "C12"
    ],
    "stem": "Thả vật nhỏ khối lượng $m = 200\\ \\text{g}$ trượt không ma sát theo máng nghiêng góc $\\alpha = 30^\\circ$ so với phương ngang. Tính độ biến thiên động năng của vật khi nó trượt xuống được một đoạn $s = 2\\ \\text{m}$. Lấy $g = 10\\ \\text{m/s}^2$.",
    "image": null,
    "options": {
      "a": "$200\\ \\text{J}$",
      "b": "$0\\ \\text{J}$",
      "c": "$2\\ \\text{J}$",
      "d": "$4\\ \\text{J}$"
    },
    "answer": "c",
    "explanation": "Vì không ma sát, độ biến thiên động năng bằng công trọng lực: $\\Delta W_d = mgs\\sin\\alpha = 0{,}2 \\cdot 10 \\cdot 2 \\cdot \\sin 30^\\circ = 2\\ \\text{J}$. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "16.6",
    "topicId": "16",
    "examSlots": [
      "C12"
    ],
    "stem": "Tính công của lực ma sát đã thực hiện khi thả viên gạch có khối lượng $m = 500\\ \\text{g}$ trượt đều xuống dốc dài $10\\ \\text{m}$, nghiêng $30^\\circ$ so với phương ngang.",
    "image": null,
    "options": {
      "a": "$-50\\ \\text{J}$",
      "b": "$-43{,}3\\ \\text{J}$",
      "c": "$-25\\ \\text{J}$",
      "d": "$0\\ \\text{J}$"
    },
    "answer": "c",
    "explanation": "Vật trượt đều nên $\\Delta W_d = 0 \\Rightarrow A_{\\text{ms}} = -A_P = -mgs\\sin 30^\\circ = -0{,}5 \\cdot 10 \\cdot 10 \\cdot 0{,}5 = -25\\ \\text{J}$. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "16.7",
    "topicId": "16",
    "examSlots": [
      "C12"
    ],
    "stem": "Dùng một sợi dây nhẹ, không co giãn, dài $\\ell$, để treo một hòn bi sắt nhỏ. Lúc đầu hòn bi đứng yên tại vị trí cân bằng. Hỏi phải truyền cho hòn bi một vận tốc đầu tối thiểu bao nhiêu theo phương ngang để nó có thể chuyển động tròn trong mặt phẳng thẳng đứng? ($g$ là gia tốc rơi tự do).",
    "image": null,
    "options": {
      "a": "$v_{0\\min} = \\sqrt{4g\\ell}$",
      "b": "$v_{0\\min} = \\sqrt{5g\\ell}$",
      "c": "$v_{0\\min} = \\sqrt{2g\\ell}$",
      "d": "$v_{0\\min} = \\sqrt{g\\ell}$"
    },
    "answer": "b",
    "explanation": "Tại điểm cao nhất dây không chùng khi $T \\ge 0 \\Rightarrow v_{\\text{đỉnh}}^2 \\ge g\\ell$. Bảo toàn cơ năng: $\\frac{1}{2}mv_0^2 = \\frac{1}{2}mv_{\\text{đỉnh}}^2 + mg(2\\ell) \\Rightarrow v_{0\\min} = \\sqrt{5g\\ell}$. Chọn B.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "16.8",
    "topicId": "16",
    "examSlots": [
      "C12"
    ],
    "stem": "Dùng một sợi dây nhẹ, không co giãn, dài $50\\ \\text{cm}$ để treo một hòn bi sắt nhỏ. Lúc đầu hòn bi đứng yên tại vị trí cân bằng. Hỏi phải truyền cho hòn bi một vận tốc đầu tối thiểu bao nhiêu theo phương ngang để nó có thể chuyển động tròn trong mặt phẳng thẳng đứng?",
    "image": null,
    "options": {
      "a": "$4{,}5\\ \\text{m/s}$",
      "b": "$5\\ \\text{m/s}$",
      "c": "$6\\ \\text{m/s}$",
      "d": "$2{,}3\\ \\text{m/s}$"
    },
    "answer": "b",
    "explanation": "Áp dụng công thức $v_{0\\min} = \\sqrt{5g\\ell}$ với $\\ell = 0{,}5\\ \\text{m}$, $g = 10\\ \\text{m/s}^2$: $v_{0\\min} = \\sqrt{5 \\cdot 10 \\cdot 0{,}5} = 5\\ \\text{m/s}$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "16.9",
    "topicId": "16",
    "examSlots": [
      "C12"
    ],
    "stem": "Một con lắc đơn có khối lượng $2\\ \\text{kg}$ được kéo lệch khỏi phương thẳng đứng một góc $90^\\circ$ rồi thả nhẹ cho dao động. Tính lực căng dây khi nó đi qua vị trí cân bằng. Lấy $g = 10\\ \\text{m/s}^2$.",
    "image": null,
    "options": {
      "a": "$20\\ \\text{N}$",
      "b": "$40\\ \\text{N}$",
      "c": "$60\\ \\text{N}$",
      "d": "$0\\ \\text{N}$"
    },
    "answer": "c",
    "explanation": "Lực căng dây qua vị trí cân bằng: $T_{\\max} = mg(3 - 2\\cos\\alpha_0) = 2 \\cdot 10 \\cdot (3 - 2\\cos 90^\\circ) = 60\\ \\text{N}$. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "16.10",
    "topicId": "16",
    "examSlots": [
      "C12"
    ],
    "stem": "Người ta treo một vật có trọng lượng $100\\ \\text{N}$ vào đầu một sợi dây nhẹ, không co giãn rồi kéo lệch vật khỏi phương thẳng đứng một góc $\\alpha$ và thả cho vật dao động. Tính góc $\\alpha$ lớn nhất để dây không bị đứt, biết rằng dây chỉ chịu được lực căng lớn nhất là $200\\ \\text{N}$.",
    "image": null,
    "options": {
      "a": "$30^\\circ$",
      "b": "$45^\\circ$",
      "c": "$60^\\circ$",
      "d": "$90^\\circ$"
    },
    "answer": "c",
    "explanation": "Lực căng cực đại tại vị trí cân bằng: $T_{\\max} = P(3 - 2\\cos\\alpha) \\le 200\\ \\text{N} \\Rightarrow 3 - 2\\cos\\alpha \\le 2 \\Rightarrow \\cos\\alpha \\ge 0{,}5 \\Rightarrow \\alpha_{\\max} = 60^\\circ$. Chọn C.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "16.11",
    "topicId": "16",
    "examSlots": [
      "C12"
    ],
    "stem": "Bao cát được treo bằng một sợi dây dài, nhẹ, không co giãn. Một viên đạn bay với vận tốc $500\\ \\text{m/s}$ theo phương ngang đến cắm vào bao cát. Biết khối lượng bao cát là $20\\ \\text{kg}$, viên đạn là $100\\ \\text{g}$. Tính độ cao lớn nhất mà bao cát được nâng lên. Lấy $g = 10\\ \\text{m/s}^2$.",
    "image": null,
    "options": {
      "a": "$31\\ \\text{cm}$",
      "b": "$36\\ \\text{cm}$",
      "c": "$40\\ \\text{cm}$",
      "d": "$50\\ \\text{cm}$"
    },
    "answer": "a",
    "explanation": "Bảo toàn động lượng khi va chạm mềm: $V = \\frac{mv}{M + m} = \\frac{0{,}1 \\cdot 500}{20{,}1} \\approx 2{,}49\\ \\text{m/s}$. Bảo toàn cơ năng sau va chạm: $h = \\frac{V^2}{2g} \\approx 0{,}31\\ \\text{m} = 31\\ \\text{cm}$. Chọn A.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "16.12",
    "topicId": "16",
    "examSlots": [
      "C12"
    ],
    "stem": "Một thác nước cao $50\\ \\text{m}$, lưu lượng của nước đổ xuống khoảng $6000\\ \\text{m}^3$ mỗi phút. Hãy ước tính công suất của nhà máy điện dùng năng lượng của dòng thác này, biết rằng hiệu suất là $5\\%$.",
    "image": null,
    "options": {
      "a": "$100\\ \\text{MW}$",
      "b": "$50\\ \\text{MW}$",
      "c": "$2{,}5\\ \\text{MW}$",
      "d": "$150\\ \\text{MW}$"
    },
    "answer": "c",
    "explanation": "Lưu lượng khối lượng $\\frac{m}{t} = \\frac{6000 \\cdot 1000}{60} = 10^5\\ \\text{kg/s}$. Công suất phát điện: $P = H \\cdot \\frac{m}{t} g h = 0{,}05 \\cdot 10^5 \\cdot 10 \\cdot 50 = 2{,}5\\ \\text{MW}$. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "16.13",
    "topicId": "16",
    "examSlots": [
      "C12"
    ],
    "stem": "Bánh mài của máy mài hình đĩa, khối lượng $1\\ \\text{kg}$, bán kính $R = 20\\ \\text{cm}$ đang quay với vận tốc $480\\ \\text{vòng/phút}$ thì bị hãm dừng lại bởi lực có mômen không đổi. Tính công của lực hãm.",
    "image": null,
    "options": {
      "a": "$-5{,}12\\ \\text{J}$",
      "b": "$-4{,}12\\ \\text{J}$",
      "c": "$-2304\\ \\text{J}$",
      "d": "$-25{,}5\\ \\text{J}$"
    },
    "answer": "d",
    "explanation": "Mômen quán tính đĩa $I = \\frac{1}{2}mR^2 = 0{,}02\\ \\text{kg}\\cdot\\text{m}^2$, $\\omega = 2\\pi \\cdot \\frac{480}{60} = 16\\pi\\ \\text{rad/s}$. Công lực hãm $A = -\\frac{1}{2}I\\omega^2 = -0{,}01 \\cdot (16\\pi)^2 \\approx -25{,}3\\ \\text{J}$ (gần nhất $-25{,}5\\ \\text{J}$, hoặc $-25{,}6\\ \\text{J}$ nếu lấy $\\pi^2 \\approx 10$). Chọn D.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "16.14",
    "topicId": "16",
    "examSlots": [
      "C12"
    ],
    "stem": "Một thanh đồng chất, chiều dài $\\ell = 30\\ \\text{cm}$, đang ở vị trí thẳng đứng thì bị đổ xuống. Tính vận tốc dài của đỉnh thanh khi nó chạm đất.",
    "image": null,
    "options": {
      "a": "$3\\ \\text{m/s}$",
      "b": "$2{,}45\\ \\text{m/s}$",
      "c": "$2\\ \\text{m/s}$",
      "d": "$1{,}5\\ \\text{m/s}$"
    },
    "answer": "a",
    "explanation": "Bảo toàn cơ năng với trục quay ở chân thanh ($I = \\frac{1}{3}m\\ell^2$): $mg\\frac{\\ell}{2} = \\frac{1}{2}\\left(\\frac{1}{3}m\\ell^2\\right)\\omega^2 \\Rightarrow \\omega = \\sqrt{\\frac{3g}{\\ell}}$. Vận tốc đỉnh thanh $v = \\omega\\ell = \\sqrt{3g\\ell} = \\sqrt{3 \\cdot 10 \\cdot 0{,}3} = 3\\ \\text{m/s}$. Chọn A.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "16.15",
    "topicId": "16",
    "examSlots": [
      "C12"
    ],
    "stem": "Một hình trụ đặc, đồng chất bán kính $R = 5\\ \\text{cm}$ bắt đầu lăn không trượt trên mặt phẳng nghiêng xuống dốc. Lúc đầu, tâm hình trụ ở độ cao $h = 4{,}85\\ \\text{m}$ so với mặt phẳng ngang ở chân dốc. Hãy tìm vận tốc của khối tâm khi nó lăn hết dốc (bỏ qua ma sát lăn). Lấy $g = 10\\ \\text{m/s}^2$.",
    "image": null,
    "options": {
      "a": "$4\\ \\text{m/s}$",
      "b": "$6\\ \\text{m/s}$",
      "c": "$8\\ \\text{m/s}$",
      "d": "$9{,}8\\ \\text{m/s}$"
    },
    "answer": "c",
    "explanation": "Độ giảm độ cao của khối tâm là $\\Delta h = h - R = 4{,}85 - 0{,}05 = 4{,}80\\ \\text{m}$. Với trụ đặc ($I = \\frac{1}{2}mR^2$), bảo toàn cơ năng $mg\\Delta h = \\frac{3}{4}mv^2 \\Rightarrow v = \\sqrt{\\frac{4}{3}g\\Delta h} = \\sqrt{\\frac{4}{3}\\cdot 10 \\cdot 4{,}80} = 8\\ \\text{m/s}$. Chọn C.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "16.16",
    "topicId": "16",
    "examSlots": [
      "C12"
    ],
    "stem": "Các động cơ đốt trong phải có một kì nén khí và kì nổ khí mới sinh công cung cấp năng lượng ra bên ngoài. Vậy ở kì nén, piston lấy năng lượng ở đâu để nén khí?",
    "image": null,
    "options": {
      "a": "Từ quán tính của piston.",
      "b": "Từ quán tính của xe.",
      "c": "Từ quán tính của vô lăng (bánh đà).",
      "d": "Từ nhiên liệu."
    },
    "answer": "c",
    "explanation": "Bánh đà (vô lăng) có mômen quán tính lớn, tích trữ động năng quay $W_d = \\frac{1}{2}I\\omega^2$ ở kì sinh công (kì nổ) và nhờ quán tính quay truyền lại năng lượng đẩy piston qua kì nén khí. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "16.17",
    "topicId": "16",
    "examSlots": [
      "C12"
    ],
    "stem": "Bánh mài của máy mài hình đĩa, khối lượng $1\\ \\text{kg}$, bán kính $R = 20\\ \\text{cm}$ đang quay với vận tốc $480\\ \\text{vòng/phút}$. Tính công suất của lực hãm để bánh mài dừng lại sau $5\\ \\text{giây}$.",
    "image": null,
    "options": {
      "a": "$-25{,}6\\ \\text{W}$",
      "b": "$-5{,}12\\ \\text{W}$",
      "c": "$-10{,}24\\ \\text{W}$",
      "d": "$5{,}12\\ \\text{W}$"
    },
    "answer": "b",
    "explanation": "Ta có $I = \\frac{1}{2}mR^2 = 0{,}02\\ \\text{kg}\\cdot\\text{m}^2$, $\\omega = 16\\pi\\ \\text{rad/s}$ (lấy $\\pi^2 \\approx 10$). Công suất trung bình của lực hãm: $P = \\frac{-\\frac{1}{2}I\\omega^2}{t} = -\\frac{0{,}01 \\cdot 256 \\cdot 10}{5} = -5{,}12\\ \\text{W}$. Chọn B.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "16.18",
    "topicId": "16",
    "examSlots": [
      "C12"
    ],
    "stem": "Một thanh đồng chất, chiều dài $\\ell$, đang đứng thẳng thì bị đổ xuống. Tìm điểm $M$ trên thanh, có độ cao $h$, sao cho vận tốc chạm đất của nó đúng bằng vận tốc chạm đất của một vật nhỏ rơi tự do từ vị trí ban đầu của $M$.",
    "image": null,
    "options": {
      "a": "$h = \\ell$",
      "b": "$h = \\dfrac{1}{2}\\ell$",
      "c": "$h = \\dfrac{2\\ell}{3}$",
      "d": "$h = \\dfrac{\\ell}{3}$"
    },
    "answer": "c",
    "explanation": "Khi thanh đổ xuống, $\\omega = \\sqrt{\\frac{3g}{\\ell}} \\Rightarrow v_M = \\omega h = h\\sqrt{\\frac{3g}{\\ell}}$. Cho bằng vận tốc rơi tự do $\\sqrt{2gh}$: $\\frac{3g}{\\ell}h^2 = 2gh \\Rightarrow h = \\frac{2\\ell}{3}$. Chọn C.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "16.19",
    "topicId": "16",
    "examSlots": [
      "C12"
    ],
    "stem": "Một thanh đồng chất, chiều dài $30\\ \\text{cm}$, đang đứng thẳng thì bị đổ xuống. Tìm điểm $M$ trên thanh, có độ cao $h$, sao cho vận tốc chạm đất của nó đúng bằng vận tốc chạm đất của một vật nhỏ rơi tự do từ vị trí ban đầu của $M$.",
    "image": null,
    "options": {
      "a": "$h = 10\\ \\text{cm}$",
      "b": "$h = 15\\ \\text{cm}$",
      "c": "$h = 20\\ \\text{cm}$",
      "d": "$h = 25\\ \\text{cm}$"
    },
    "answer": "c",
    "explanation": "Áp dụng kết quả $h = \\frac{2\\ell}{3}$ với $\\ell = 30\\ \\text{cm}$: $h = \\frac{2 \\cdot 30}{3} = 20\\ \\text{cm}$. Chọn C.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "16.20",
    "topicId": "16",
    "examSlots": [
      "C12"
    ],
    "stem": "Một hình trụ đặc, đồng chất bán kính $R = 4\\ \\text{cm}$ bắt đầu lăn không trượt trên mặt phẳng nghiêng xuống dốc. Lúc đầu, tâm hình trụ ở độ cao $h = 2{,}74\\ \\text{m}$ so với mặt phẳng ngang ở chân dốc. Hãy tìm vận tốc góc của hình trụ khi nó lăn hết dốc. Bỏ qua sự mất mát cơ năng, lấy $g = 10\\ \\text{m/s}^2$.",
    "image": null,
    "options": {
      "a": "$150\\ \\text{rad/s}$",
      "b": "$6\\ \\text{rad/s}$",
      "c": "$184\\ \\text{rad/s}$",
      "d": "$50\\ \\text{rad/s}$"
    },
    "answer": "a",
    "explanation": "Độ hạ khối tâm $\\Delta h = h - R = 2{,}74 - 0{,}04 = 2{,}70\\ \\text{m}$. Trụ đặc có $v = \\sqrt{\\frac{4}{3}g\\Delta h} = \\sqrt{\\frac{4}{3}\\cdot 10 \\cdot 2{,}70} = 6\\ \\text{m/s} \\Rightarrow \\omega = \\frac{v}{R} = \\frac{6}{0{,}04} = 150\\ \\text{rad/s}$. Chọn A.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "16.21",
    "topicId": "16",
    "examSlots": [
      "C12"
    ],
    "stem": "Một bánh xe khối lượng $10{,}0\\ \\text{kg}$ phân bố chủ yếu ở vành bánh xe, bán kính $50\\ \\text{cm}$. Bánh xe quay quanh trục của nó với vận tốc $180\\ \\text{vòng/phút}$. Để hãm bánh xe dừng lại trong $10\\ \\text{giây}$, thì công suất trung bình của lực hãm là bao nhiêu?",
    "image": null,
    "options": {
      "a": "$-22\\ \\text{W}$",
      "b": "$-45\\ \\text{W}$",
      "c": "$-90\\ \\text{W}$",
      "d": "$-135\\ \\text{W}$"
    },
    "answer": "b",
    "explanation": "Vành bánh xe có $I = mR^2 = 10 \\cdot 0{,}5^2 = 2{,}5\\ \\text{kg}\\cdot\\text{m}^2$, $\\omega = 2\\pi \\cdot \\frac{180}{60} = 6\\pi\\ \\text{rad/s}$. Công suất trung bình: $P = -\\frac{\\frac{1}{2}I\\omega^2}{t} = -\\frac{0{,}5 \\cdot 2{,}5 \\cdot 36\\pi^2}{10} \\approx -45\\ \\text{W}$ (với $\\pi^2 \\approx 10$). Chọn B.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "16.22",
    "topicId": "16",
    "examSlots": [
      "C12"
    ],
    "stem": "Một khung rất nhẹ, hình tam giác cân $ABC$, cạnh bên $AB = AC = 50\\ \\text{cm}$, cạnh đáy $BC = 60\\ \\text{cm}$. Đặt tại $A, B, C$ các quả cầu nhỏ, khối lượng tương ứng là $400\\ \\text{g}$, $800\\ \\text{g}$, $800\\ \\text{g}$. Phải tốn một công bao nhiêu để đưa hệ từ trạng thái nghỉ đến tốc độ quay là $5\\ \\text{rad/s}$ quanh một trục đi qua trung điểm $M$ của $BC$ và vuông góc với mặt phẳng $(ABC)$?",
    "image": null,
    "options": {
      "a": "$2{,}6\\ \\text{J}$",
      "b": "$1{,}5\\ \\text{J}$",
      "c": "$2\\ \\text{J}$",
      "d": "$1\\ \\text{J}$"
    },
    "answer": "a",
    "explanation": "Khoảng cách tới trục $M$: $MB = MC = 0{,}3\\ \\text{m}$, $MA = \\sqrt{0{,}5^2 - 0{,}3^2} = 0{,}4\\ \\text{m}$. Mômen quán tính $I = 0{,}4(0{,}4)^2 + 2 \\cdot 0{,}8(0{,}3)^2 = 0{,}208\\ \\text{kg}\\cdot\\text{m}^2 \\Rightarrow A = \\frac{1}{2}I\\omega^2 = \\frac{1}{2}\\cdot 0{,}208 \\cdot 5^2 = 2{,}6\\ \\text{J}$. Chọn A.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "16.23",
    "topicId": "16",
    "examSlots": [
      "C12"
    ],
    "stem": "Một cái vòng sắt mỏng, khối lượng $10\\ \\text{kg}$, đang lăn không trượt trên sàn ngang. Vận tốc của khối tâm là $2\\ \\text{m/s}$. Cần phải tốn một công bao nhiêu để làm cho nó dừng lại?",
    "image": null,
    "options": {
      "a": "$10\\ \\text{J}$",
      "b": "$20\\ \\text{J}$",
      "c": "$30\\ \\text{J}$",
      "d": "$40\\ \\text{J}$"
    },
    "answer": "d",
    "explanation": "Vòng mỏng có $I = mR^2$ nên động năng toàn phần $W_d = \\frac{1}{2}mv^2 + \\frac{1}{2}I\\left(\\frac{v}{R}\\right)^2 = mv^2 = 10 \\cdot 2^2 = 40\\ \\text{J}$. Công cần tốn để dừng lại bằng $40\\ \\text{J}$. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "16.24",
    "topicId": "16",
    "examSlots": [
      "C12"
    ],
    "stem": "Một quả cầu nhỏ, đặc, đồng chất, lăn không trượt từ đỉnh một cái dốc có chiều cao $h$. Tính vận tốc khối tâm của nó tại chân dốc.",
    "image": null,
    "options": {
      "a": "$v = \\sqrt{\\dfrac{4}{3}gh}$",
      "b": "$v = \\sqrt{2gh}$",
      "c": "$v = \\sqrt{\\dfrac{3}{2}gh}$",
      "d": "$v = \\sqrt{\\dfrac{10}{7}gh}$"
    },
    "answer": "d",
    "explanation": "Quả cầu đặc có $I = \\frac{2}{5}mR^2$. Bảo toàn cơ năng: $mgh = \\frac{1}{2}mv^2 + \\frac{1}{2}\\left(\\frac{2}{5}mR^2\\right)\\frac{v^2}{R^2} = \\frac{7}{10}mv^2 \\Rightarrow v = \\sqrt{\\frac{10}{7}gh}$. Chọn D.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "16.25",
    "topicId": "16",
    "examSlots": [
      "C12"
    ],
    "stem": "Một quạt máy đang quay với vận tốc $300\\ \\text{vòng/phút}$ thì bị ngắt điện, nó quay chậm dần đều và dừng lại. Biết công của lực cản là $A_C = -5\\ \\text{J}$. Tính mômen quán tính của quạt đối với trục quay của nó.",
    "image": null,
    "options": {
      "a": "$0{,}1\\ \\text{kg}\\cdot\\text{m}^2$",
      "b": "$0{,}01\\ \\text{kg}\\cdot\\text{m}^2$",
      "c": "$0{,}2\\ \\text{kg}\\cdot\\text{m}^2$",
      "d": "$0{,}02\\ \\text{kg}\\cdot\\text{m}^2$"
    },
    "answer": "b",
    "explanation": "Đổi $\\omega = 2\\pi \\cdot \\frac{300}{60} = 10\\pi\\ \\text{rad/s}$. Theo định lý động năng $A_C = -\\frac{1}{2}I\\omega^2 \\Rightarrow I = \\frac{2|A_C|}{\\omega^2} = \\frac{10}{100\\pi^2} \\approx 0{,}01\\ \\text{kg}\\cdot\\text{m}^2$ (lấy $\\pi^2 \\approx 10$). Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "16.26",
    "topicId": "16",
    "examSlots": [
      "C12"
    ],
    "stem": "Một quạt máy đang quay với vận tốc $300\\ \\text{vòng/phút}$ thì bị ngắt điện, nó quay chậm dần đều và quay được $50\\ \\text{vòng}$ thì dừng lại. Biết công của lực cản là $A_C = -5\\ \\text{J}$. Tính mômen của lực cản.",
    "image": null,
    "options": {
      "a": "$0{,}0157\\ \\text{N}\\cdot\\text{m}$",
      "b": "$0{,}157\\ \\text{N}\\cdot\\text{m}$",
      "c": "$0{,}0314\\ \\text{N}\\cdot\\text{m}$",
      "d": "$0{,}314\\ \\text{N}\\cdot\\text{m}$"
    },
    "answer": "a",
    "explanation": "Góc quay $\\varphi = 2\\pi N = 100\\pi\\ \\text{rad}$. Từ $|A_C| = M_C \\varphi \\Rightarrow M_C = \\frac{5}{100\\pi} \\approx 0{,}0159\\ \\text{N}\\cdot\\text{m}$ (gần nhất $0{,}0157\\ \\text{N}\\cdot\\text{m}$). Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "17.1",
    "topicId": "17",
    "examSlots": [
      "C26"
    ],
    "stem": "Phát biểu nào sau đây là **sai**?",
    "image": null,
    "options": {
      "a": "Chất lưu bao gồm chất lỏng và chất khí.",
      "b": "Chất lưu lý tưởng là chất lưu không nén được và không có nội ma sát, trên thực tế không tồn tại.",
      "c": "Áp suất là một đại lượng vectơ, vì đo bằng lực tác dụng lên một đơn vị diện tích.",
      "d": "Đơn vị đo áp suất trong hệ SI là niutơn trên mét vuông ($\\text{N/m}^2$) hay pascan ($\\text{Pa}$)."
    },
    "answer": "c",
    "explanation": "Áp suất là đại lượng vô hướng (không có hướng xác định, tại một điểm trong chất lưu tĩnh áp suất theo mọi phương đều như nhau), không phải đại lượng vectơ. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "17.2",
    "topicId": "17",
    "examSlots": [
      "C26"
    ],
    "stem": "Vận tốc dòng chảy của chất lưu lý tưởng:",
    "image": null,
    "options": {
      "a": "tỉ lệ thuận với tiết diện ngang của ống dòng.",
      "b": "tỉ lệ nghịch với tiết diện ngang của ống dòng.",
      "c": "không phụ thuộc vào tiết diện ngang của ống dòng.",
      "d": "tỉ lệ thuận với căn bậc hai của tiết diện ngang của ống dòng."
    },
    "answer": "b",
    "explanation": "Theo phương trình liên tục $Sv = \\text{const}$, vận tốc dòng chảy $v$ tỉ lệ nghịch với tiết diện ngang $S$ của ống dòng. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "17.3",
    "topicId": "17",
    "examSlots": [
      "C26"
    ],
    "stem": "Khi có gió lớn, để tránh tốc mái nhà, ta nên:",
    "image": null,
    "options": {
      "a": "mở rộng các cửa sổ và cửa lớn cho thông thoáng.",
      "b": "đóng kín tất cả các cửa lại.",
      "c": "chỉ mở một vài cửa sổ thôi.",
      "d": "a, b, c đều sai vì đó không phải là biện pháp tốt."
    },
    "answer": "a",
    "explanation": "Theo định luật Bernoulli ($p + \\frac{1}{2}\\rho v^2 = \\text{const}$), gió thổi mạnh trên mái làm áp suất phía trên mái giảm; mở rộng cửa cho thông thoáng giúp không khí lưu thông, giảm độ chênh áp giữa trong nhà và trên mái. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "17.4",
    "topicId": "17",
    "examSlots": [
      "C26"
    ],
    "stem": "Phương trình nào sau đây là phương trình cơ bản của Tĩnh học chất lưu?",
    "image": null,
    "options": {
      "a": "$Sv = \\text{const}$",
      "b": "$p + \\rho g h + \\dfrac{1}{2}\\rho v^2 = \\text{const}$",
      "c": "$p + \\dfrac{1}{2}\\rho v^2 = \\text{const}$",
      "d": "$p + \\rho g h = \\text{const}$"
    },
    "answer": "d",
    "explanation": "Khi chất lưu đứng yên ($v = 0$), phương trình Bernoulli rút gọn thành phương trình cơ bản của tĩnh học chất lưu: $p + \\rho g h = \\text{const}$. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "17.5",
    "topicId": "17",
    "examSlots": [
      "C26"
    ],
    "stem": "Tại sao tàu thủy nặng thì nổi, còn cây kim (may áo) nhẹ lại chìm?",
    "image": null,
    "options": {
      "a": "Vì khối lượng riêng của cây kim lớn hơn khối lượng riêng của nước và lớn hơn khối lượng riêng trung bình của tàu thủy.",
      "b": "Vì lực đẩy Archimède tác dụng lên kim nhỏ hơn tác dụng lên tàu thủy.",
      "c": "Vì kim nhỏ nhưng “đặc ruột”, tàu thủy lớn nhưng “rỗng ruột”.",
      "d": "Vì tàu thủy lớn hơn kim, nên dễ nổi."
    },
    "answer": "a",
    "explanation": "Điều kiện nổi/chìm phụ thuộc vào khối lượng riêng: $\\rho_{\\text{kim}} > \\rho_{\\text{nước}}$ nên kim chìm, còn tàu thủy có khoang rỗng nên khối lượng riêng trung bình nhỏ hơn $\\rho_{\\text{nước}}$ nên nổi. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "17.6",
    "topicId": "17",
    "examSlots": [
      "C26"
    ],
    "stem": "Tính lưu lượng $L$ của dòng nước (thể tích nước chảy qua đường ống trong mỗi giây) theo độ chênh lệch $\\Delta h$, tiết diện ngang $S_A$ và $S_B$ của đường ống tại nơi cắm các ống áp kế trong hình 17.1.",
    "image": "assets/hinh_17_1.png",
    "options": {
      "a": "$L = \\dfrac{2g \\cdot \\Delta h \\cdot S_B}{\\sqrt{S_A^2 - S_B^2}}$",
      "b": "$L = \\dfrac{2g \\cdot \\Delta h \\cdot S_A}{\\sqrt{S_A^2 - S_B^2}}$",
      "c": "$L = \\dfrac{2g \\cdot \\Delta h}{\\sqrt{S_A^2 - S_B^2}}$",
      "d": "$L = \\sqrt{\\dfrac{2g \\cdot \\Delta h}{S_A^2 - S_B^2}}$"
    },
    "answer": "d",
    "explanation": "Từ Bernoulli $\\frac{1}{2}(v_B^2 - v_A^2) = g\\Delta h$ và $L = S_A v_A = S_B v_B$, suy ra công thức đầy đủ $L = S_A S_B\\sqrt{\\frac{2g\\Delta h}{S_A^2 - S_B^2}}$ *(Lưu ý: PDF gốc in thiếu thừa số $S_A S_B$ trước căn ở phương án D)*. Chọn D.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "17.7",
    "topicId": "17",
    "examSlots": [
      "C26"
    ],
    "stem": "Tính lưu lượng $L$ ($\\text{lít/giây}$) của dòng nước trong ống nằm ngang ở hình 17.1. Biết $\\Delta h = 5\\ \\text{cm}$, tiết diện ngang của đường ống tại nơi cắm các ống áp kế là $S_A = 10\\ \\text{cm}^2$ và $S_B = 6\\ \\text{cm}^2$.",
    "image": "assets/hinh_17_1.png",
    "options": {
      "a": "$L = 0{,}45\\ \\text{lít/giây}$",
      "b": "$L = 0{,}75\\ \\text{lít/giây}$",
      "c": "$1{,}25\\ \\text{lít/giây}$",
      "d": "$1\\ \\text{lít/giây}$"
    },
    "answer": "b",
    "explanation": "Ta có $L = S_A S_B\\sqrt{\\frac{2g\\Delta h}{S_A^2 - S_B^2}} = \\frac{10 \\cdot 6 \\cdot 10^{-4}}{\\sqrt{10^2 - 6^2}}\\sqrt{2 \\cdot 10 \\cdot 0{,}05} = 7{,}5 \\cdot 10^{-4}\\ \\text{m}^3/\\text{s} = 0{,}75\\ \\text{lít/giây}$. Chọn B.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "17.8",
    "topicId": "17",
    "examSlots": [
      "C26"
    ],
    "stem": "Tính vận tốc của dòng chảy tại điểm $A$ trong ống nằm ngang ở hình 17.1 theo $\\Delta h$ và tiết diện ngang $S_A, S_B$ của đường ống tại nơi cắm các ống áp kế.",
    "image": "assets/hinh_17_1.png",
    "options": {
      "a": "$v_A = \\sqrt{\\dfrac{2g \\cdot \\Delta h}{S_A^2 - S_B^2}}$",
      "b": "$v_A = S_A\\sqrt{\\dfrac{2g \\cdot \\Delta h}{S_A^2 - S_B^2}}$",
      "c": "$v_A = S_B\\sqrt{\\dfrac{2g \\cdot \\Delta h}{S_A^2 - S_B^2}}$",
      "d": "$v_A = \\dfrac{2g \\cdot \\Delta h \\cdot S_A}{\\sqrt{S_A^2 - S_B^2}}$"
    },
    "answer": "c",
    "explanation": "Thay $v_B = \\frac{S_A}{S_B}v_A$ vào $v_B^2 - v_A^2 = 2g\\Delta h$: $v_A^2\\frac{S_A^2 - S_B^2}{S_B^2} = 2g\\Delta h \\Rightarrow v_A = S_B\\sqrt{\\frac{2g\\Delta h}{S_A^2 - S_B^2}}$. Chọn C.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "17.9",
    "topicId": "17",
    "examSlots": [
      "C26"
    ],
    "stem": "Tính vận tốc của dòng chảy tại điểm $A$ trong ống nằm ngang ở hình 17.1, biết $\\Delta h = 5\\ \\text{cm}$, và tiết diện ngang của đường ống tại nơi cắm các ống áp kế là $S_A = 10\\ \\text{cm}^2$ và $S_B = 6\\ \\text{cm}^2$.",
    "image": "assets/hinh_17_1.png",
    "options": {
      "a": "$0{,}75\\ \\text{m/s}$",
      "b": "$1{,}25\\ \\text{m/s}$",
      "c": "$1\\ \\text{m/s}$",
      "d": "$0{,}45\\ \\text{m/s}$"
    },
    "answer": "a",
    "explanation": "Áp dụng $v_A = S_B\\sqrt{\\frac{2g\\Delta h}{S_A^2 - S_B^2}} = \\frac{6}{\\sqrt{10^2 - 6^2}}\\sqrt{2 \\cdot 10 \\cdot 0{,}05} = \\frac{6}{8} \\cdot 1 = 0{,}75\\ \\text{m/s}$. Chọn A.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "17.10",
    "topicId": "17",
    "examSlots": [
      "C26"
    ],
    "stem": "Tính vận tốc của dòng chảy tại điểm $B$ trong ống nằm ngang ở hình 17.1, biết $\\Delta h = 5\\ \\text{cm}$, và tiết diện ngang của đường ống tại nơi cắm các ống áp kế là $S_A = 10\\ \\text{cm}^2$ và $S_B = 6\\ \\text{cm}^2$.",
    "image": "assets/hinh_17_1.png",
    "options": {
      "a": "$0{,}75\\ \\text{m/s}$",
      "b": "$0{,}6\\ \\text{m/s}$",
      "c": "$1\\ \\text{m/s}$",
      "d": "$1{,}25\\ \\text{m/s}$"
    },
    "answer": "d",
    "explanation": "Từ $v_A = 0{,}75\\ \\text{m/s}$ và $S_A v_A = S_B v_B \\Rightarrow v_B = v_A\\frac{S_A}{S_B} = 0{,}75 \\cdot \\frac{10}{6} = 1{,}25\\ \\text{m/s}$. Chọn D.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "17.11",
    "topicId": "17",
    "examSlots": [
      "C26"
    ],
    "stem": "Cho hai ống áp kế cắm tại các tiết diện $S_A$ và $S_B$ ($S_A > S_B$) của một đường ống nước. Gọi $h_A$ và $h_B$ là chiều cao của nước dâng lên trong các ống áp kế. Phát biểu nào sau đây là đúng?",
    "image": null,
    "options": {
      "a": "$h_A < h_B$ nếu nước chảy từ $A$ đến $B$.",
      "b": "$h_A < h_B$ nếu nước chảy từ $B$ đến $A$.",
      "c": "$h_1 = h_2$ nếu nước không chảy.",
      "d": "a, b, c đều đúng."
    },
    "answer": "c",
    "explanation": "Vì $S_A > S_B \\Rightarrow v_A < v_B \\Rightarrow p_A > p_B \\Rightarrow h_A > h_B$ bất kể chiều chảy (nên A, B sai). Khi nước không chảy ($v_A = v_B = 0$), áp suất bằng nhau nên mực nước hai ống bằng nhau ($h_1 = h_2$, tức $h_A = h_B$). Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "17.12",
    "topicId": "17",
    "examSlots": [
      "C26"
    ],
    "stem": "Cho hai ống áp kế cắm tại các tiết diện $S_A$ và $S_B$ ($S_A > S_B$) của một đường ống nước. Gọi $h_A, h_B$ là chiều cao của nước dâng lên trong các ống áp kế; $v_A, v_B$ là vận tốc của dòng nước tại các tiết diện $A$ và $B$. Phát biểu nào sau đây là đúng?",
    "image": null,
    "options": {
      "a": "$h_A > h_B$ và $v_A < v_B$",
      "b": "$h_A > h_B$ và $v_A > v_B$",
      "c": "$h_A < h_B$ và $v_A < v_B$",
      "d": "$h_A < h_B$ và $v_A > v_B$"
    },
    "answer": "a",
    "explanation": "Vì $S_A > S_B$ nên theo phương trình liên tục $v_A < v_B$; theo phương trình Bernoulli, nơi tốc độ nhỏ hơn có áp suất tĩnh lớn hơn nên $p_A > p_B \\Rightarrow h_A > h_B$. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "17.13",
    "topicId": "17",
    "examSlots": [
      "C26"
    ],
    "stem": "Để đo vận tốc của một dòng sông, người ta dùng một ống Pitô như hình 17.2. Nếu mực nước dâng lên đến độ cao $h = 20\\ \\text{cm}$ thì vận tốc của dòng nước là bao nhiêu?",
    "image": "assets/hinh_17_2.png",
    "options": {
      "a": "$2\\ \\text{m/s}$",
      "b": "$1\\ \\text{m/s}$",
      "c": "$1{,}4\\ \\text{m/s}$",
      "d": "$0{,}45\\ \\text{m/s}$"
    },
    "answer": "a",
    "explanation": "Theo phương trình Bernoulli tại miệng ống Pitô: $\\frac{1}{2}\\rho v^2 = \\rho g h \\Rightarrow v = \\sqrt{2gh} = \\sqrt{2 \\cdot 10 \\cdot 0{,}2} = 2\\ \\text{m/s}$. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "17.14",
    "topicId": "17",
    "examSlots": [
      "C26"
    ],
    "stem": "Áp suất khí quyển ở điều kiện bình thường là $1\\ \\text{atm}$. Nếu cho rằng với áp suất lớn hơn $1{,}5\\ \\text{atm}$ là nguy hiểm đối với con người, thì người thợ lặn chỉ được phép lặn sâu bao nhiêu khi anh ta không có đồ bảo hiểm?",
    "image": null,
    "options": {
      "a": "$3\\ \\text{m}$",
      "b": "$5\\ \\text{m}$",
      "c": "$10\\ \\text{m}$",
      "d": "$20\\ \\text{m}$"
    },
    "answer": "b",
    "explanation": "Độ tăng áp suất thủy tĩnh $\\Delta p = \\rho g h = 0{,}5\\ \\text{atm} \\approx 5 \\cdot 10^4\\ \\text{Pa} \\Rightarrow h = \\frac{5 \\cdot 10^4}{10^3 \\cdot 10} = 5\\ \\text{m}$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "17.15",
    "topicId": "17",
    "examSlots": [
      "C26"
    ],
    "stem": "Phù kế là dụng cụ đo nồng độ dung dịch dựa trên định luật Archimède, gồm ống thủy tinh hình trụ tiết diện $S$, chiều dài $\\ell$, có lớp chì ở đáy để luôn dựng đứng. Khi nhúng phù kế vào nước cất, nó chìm một nửa chiều dài của phù kế. Nhúng phù kế này vào một chất lỏng khác, nó ngập vừa hết $\\dfrac{5}{8}$ chiều dài phù kế. Khối lượng riêng của chất lỏng đó là bao nhiêu? Biết khối lượng riêng của nước là $\\rho = 1\\ \\text{tấn/m}^3$.",
    "image": null,
    "options": {
      "a": "$800\\ \\text{kg/m}^3$",
      "b": "$666\\ \\text{kg/m}^3$",
      "c": "$625\\ \\text{kg/m}^3$",
      "d": "$1250\\ \\text{kg/m}^3$"
    },
    "answer": "a",
    "explanation": "Phù kế nổi cân bằng nên $P = F_A$: $\\rho_{\\text{nước}} \\cdot \\frac{1}{2}S\\ell g = \\rho_x \\cdot \\frac{5}{8}S\\ell g \\Rightarrow \\rho_x = 1000 \\cdot \\frac{4}{5} = 800\\ \\text{kg/m}^3$. Chọn A.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "17.16",
    "topicId": "17",
    "examSlots": [
      "C26"
    ],
    "stem": "Một phù kế hình trụ tiết diện $S = 1\\ \\text{cm}^2$, chiều dài $\\ell = 20\\ \\text{cm}$, có lớp chì ở đáy để luôn dựng đứng. Nhúng phù kế vào cốc nước cất (khối lượng riêng $\\rho = 1\\ \\text{tấn/m}^3$), nó chìm một nửa chiều dài. Phát biểu nào sau đây là đúng?",
    "image": null,
    "options": {
      "a": "Lực đẩy Archimède tác dụng lên phù kế là $0{,}1\\ \\text{N}$.",
      "b": "Nếu đổ thêm rượu vào cốc nước cất đó, phù kế sẽ chìm thêm nhưng lực đẩy Archimède không đổi.",
      "c": "Nếu hòa tan muối vào cốc nước cất đó, phù kế sẽ nổi thêm lên nhưng lực đẩy Archimède không đổi.",
      "d": "Cả a, b, c đều đúng."
    },
    "answer": "d",
    "explanation": "Lực đẩy $F_A = \\rho g S \\frac{\\ell}{2} = 10^3 \\cdot 10 \\cdot 10^{-4} \\cdot 0{,}1 = 0{,}1\\ \\text{N}$. Khi nổi cân bằng luôn có $F_A = P = \\text{const}$, nên đổ thêm rượu ($\\rho$ giảm) làm phù kế chìm thêm, còn hòa tan muối ($\\rho$ tăng) làm phù kế nổi thêm. Chọn D.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "17.17",
    "topicId": "17",
    "examSlots": [
      "C26"
    ],
    "stem": "Tại các vòng xoay của thành phố, người ta thường làm các vòi phun nước. Giả sử nguồn nước lấy từ các bồn chứa nước đặt ở trên cao. Hãy tính xem, để tia nước phun cao $5\\ \\text{m}$ so với mặt đất thì bồn nước phải đặt cách mặt đất ít nhất bao nhiêu? (bỏ qua mọi ma sát). Kết quả đó có phụ thuộc vào chiều cao của miệng vòi hay không?",
    "image": null,
    "options": {
      "a": "$10\\ \\text{m}$; không",
      "b": "$10\\ \\text{m}$; có",
      "c": "$5\\ \\text{m}$; không",
      "d": "$5\\ \\text{m}$; có"
    },
    "answer": "c",
    "explanation": "Bỏ qua ma sát, theo bảo toàn cơ năng (Bernoulli) mực nước cao nhất tia nước đạt tới đúng bằng mực mặt thoáng của bồn chứa, nên bồn phải cao ít nhất $5\\ \\text{m}$ so với mặt đất và không phụ thuộc chiều cao miệng vòi (miễn thấp hơn mặt thoáng bồn). Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "17.18",
    "topicId": "17",
    "examSlots": [
      "C26"
    ],
    "stem": "Chọn một phát biểu đúng:",
    "image": null,
    "options": {
      "a": "Bong bóng cá là bộ phận giúp điều tiết lực đẩy Archimède, giúp cá bơi lội dễ dàng.",
      "b": "Muốn tàu ngầm lặn xuống, người ta xả nước vào các khoang rỗng, muốn nổi lên thì hút nước ra.",
      "c": "Khinh khí cầu bay lên được là nhờ lực đẩy Archimède của không khí.",
      "d": "Cả a, b, c đều đúng."
    },
    "answer": "d",
    "explanation": "Cả ba hiện tượng bong bóng cá, tàu ngầm điều chỉnh trọng lượng nước dằn và khinh khí cầu bay lên đều ứng dụng trực tiếp định luật Archimède. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "17.19",
    "topicId": "17",
    "examSlots": [
      "C26"
    ],
    "stem": "Hình 17.3 là sơ đồ nguyên lý hoạt động của đòn bẩy thủy tĩnh (hay các máy nén thủy lực). Giả sử diện tích các piston là $S_1 = 10\\ \\text{cm}^2$ và $S_2 = 200\\ \\text{cm}^2$. Tác dụng vào piston nhỏ một áp lực $F_1 = 10\\ \\text{N}$. Phát biểu nào sau đây là đúng?",
    "image": "assets/hinh_17_3.png",
    "options": {
      "a": "Mỗi $\\text{cm}^2$ của $S_2$ nhận được áp lực $200\\ \\text{N}$.",
      "b": "Mỗi $\\text{cm}^2$ của $S_2$ nhận được áp lực $10\\ \\text{N}$.",
      "c": "Mỗi $\\text{cm}^2$ của $S_2$ nhận được áp lực $1\\ \\text{N}$.",
      "d": "Mỗi $\\text{cm}^2$ của $S_2$ nhận được áp lực $20\\ \\text{N}$."
    },
    "answer": "c",
    "explanation": "Theo định luật Pascal, áp suất $p = \\frac{F_1}{S_1} = \\frac{10\\ \\text{N}}{10\\ \\text{cm}^2} = 1\\ \\text{N/cm}^2$ truyền nguyên vẹn tới piston lớn, nên mỗi $\\text{cm}^2$ của $S_2$ chịu áp lực $1\\ \\text{N}$. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "17.20",
    "topicId": "17",
    "examSlots": [
      "C26"
    ],
    "stem": "Một kích xe hơi có sơ đồ nguyên lý hoạt động như hình 17.3. Để nâng được ô tô nặng $2\\ \\text{tấn}$ thì phải tác dụng một lực $F_1$ vào piston nhỏ là bao nhiêu? Cho biết $S_1 = 5\\ \\text{cm}^2$; $S_2 = 200\\ \\text{cm}^2$.",
    "image": "assets/hinh_17_3.png",
    "options": {
      "a": "$40\\ \\text{N}$",
      "b": "$50\\ \\text{N}$",
      "c": "$500\\ \\text{N}$",
      "d": "$400\\ \\text{N}$"
    },
    "answer": "c",
    "explanation": "Trọng lượng ô tô $F_2 = 2000 \\cdot 10 = 20000\\ \\text{N}$. Theo định luật Pascal: $F_1 = F_2\\frac{S_1}{S_2} = 20000 \\cdot \\frac{5}{200} = 500\\ \\text{N}$. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "17.21",
    "topicId": "17",
    "examSlots": [
      "C26"
    ],
    "stem": "Hình 17.3 là sơ đồ nguyên lý hoạt động của đòn bẩy thủy tĩnh. Giả sử $S_1 = 15\\ \\text{cm}^2$ và $S_2 = 200\\ \\text{cm}^2$. Muốn nâng một vật có trọng lượng $6 \\cdot 10^3\\ \\text{N}$ thì phải tác dụng vào piston nhỏ một lực:",
    "image": "assets/hinh_17_3.png",
    "options": {
      "a": "$450\\ \\text{N}$",
      "b": "$500\\ \\text{N}$",
      "c": "$750\\ \\text{N}$",
      "d": "$8000\\ \\text{N}$"
    },
    "answer": "a",
    "explanation": "Theo định luật Pascal: $F_1 = F_2\\frac{S_1}{S_2} = 6000 \\cdot \\frac{15}{200} = 450\\ \\text{N}$. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "17.22",
    "topicId": "17",
    "examSlots": [
      "C26"
    ],
    "stem": "Chọn phát biểu **sai**:",
    "image": null,
    "options": {
      "a": "Trong các ống khói của các nhà máy, người ta phải dùng quạt đẩy khói từ dưới lên.",
      "b": "Tàu thủy từ biển đi vào sông sẽ chìm xuống một chút.",
      "c": "Nguyên lý hoạt động của các thiết bị trục vớt tàu đắm dựa trên định luật Archimède.",
      "d": "Nguyên lý hoạt động của các máy nén thủy lực dựa trên định luật Pascal."
    },
    "answer": "a",
    "explanation": "Ống khói nhà máy xây cao để tận dụng chênh lệch áp suất (khói nóng nhẹ hơn và gió thổi trên miệng ống làm giảm áp suất theo Bernoulli) tự hút khói lên, không cần quạt đẩy từ dưới lên. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "17.23",
    "topicId": "17",
    "examSlots": [
      "C26"
    ],
    "stem": "Khi xe lửa chạy ngang qua sân ga, người đứng trên sân ga, gần đường ray:",
    "image": null,
    "options": {
      "a": "sẽ bị lực của không khí đẩy vào xe lửa.",
      "b": "sẽ bị luồng gió từ xe lửa đẩy ra xa.",
      "c": "sẽ không bị ảnh hưởng gì bởi sự chuyển động của xe lửa.",
      "d": "sẽ cảm giác thổi bổng lên nhờ luồng gió từ xe lửa."
    },
    "answer": "a",
    "explanation": "Tàu chạy nhanh kéo lớp không khí sát tàu chuyển động nhanh làm áp suất ở vùng giữa người và tàu giảm (định luật Bernoulli), nên áp suất khí quyển phía sau lớn hơn đẩy người về phía tàu. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "17.24",
    "topicId": "17",
    "examSlots": [
      "C26"
    ],
    "stem": "Khi tưới cây, để tia nước vọt ra xa, người ta bóp miệng vòi nhỏ lại là vì vận tốc dòng chảy tỉ lệ:",
    "image": null,
    "options": {
      "a": "thuận với tiết diện ống dẫn.",
      "b": "nghịch với tiết diện ống dẫn.",
      "c": "thuận với bình phương tiết diện ống dẫn.",
      "d": "nghịch với bình phương tiết diện ống dẫn."
    },
    "answer": "b",
    "explanation": "Theo phương trình liên tục $Sv = \\text{const}$, vận tốc dòng chảy $v$ tỉ lệ nghịch với tiết diện ống dẫn $S$, nên bóp nhỏ miệng vòi làm nước phun nhanh và xa hơn. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "17.25",
    "topicId": "17",
    "examSlots": [
      "C26"
    ],
    "stem": "Một hình lập phương có khối lượng $10\\ \\text{kg}$, diện tích đáy $10\\ \\text{cm}^2$, đặt trên nền nhà thì nó sẽ gây nên áp suất đối với nền nhà là:",
    "image": null,
    "options": {
      "a": "$10^5\\ \\text{Pa}$",
      "b": "$10\\ \\text{N/cm}^2$",
      "c": "$1\\ \\text{atm}$",
      "d": "a, b, c đều đúng."
    },
    "answer": "d",
    "explanation": "Áp suất $p = \\frac{mg}{S} = \\frac{10 \\cdot 10}{10 \\cdot 10^{-4}} = 10^5\\ \\text{Pa} = 10\\ \\text{N/cm}^2 \\approx 1\\ \\text{atm}$, nên cả a, b, c đều đúng. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "17.26",
    "topicId": "17",
    "examSlots": [
      "C26"
    ],
    "stem": "Lưỡi dao càng mỏng thì dao càng “sắc bén” là vì:",
    "image": null,
    "options": {
      "a": "lực do lưỡi dao tác dụng vào vật lớn hơn.",
      "b": "áp suất do lưỡi dao gây ra lớn hơn.",
      "c": "lực do lưỡi dao tác dụng vào vật nhỏ hơn.",
      "d": "áp suất do lưỡi dao gây ra nhỏ hơn."
    },
    "answer": "b",
    "explanation": "Với cùng lực ấn $F$, lưỡi dao càng mỏng thì diện tích tiếp xúc $S$ càng nhỏ nên áp suất $p = \\frac{F}{S}$ gây ra lên vật càng lớn. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "18.1",
    "topicId": "18",
    "examSlots": [
      "C14"
    ],
    "stem": "Thông số nào sau đây đặc trưng cho trạng thái của một khối khí xác định?",
    "image": null,
    "options": {
      "a": "Áp suất $p$, thể tích $V$ và nhiệt độ $T$.",
      "b": "Áp suất $p$, thể tích $V$, nhiệt độ $T$ và số mol $n$.",
      "c": "Áp suất $p$, thể tích $V$ và số mol $n$.",
      "d": "Áp suất $p$, số mol $n$ và nhiệt độ $T$."
    },
    "answer": "a",
    "explanation": "Với một khối khí xác định (số mol $n$ không đổi), trạng thái nhiệt động được xác định bởi ba thông số cơ bản: áp suất $p$, thể tích $V$ và nhiệt độ tuyệt đối $T$. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "18.2",
    "topicId": "18",
    "examSlots": [
      "C14"
    ],
    "stem": "Thông số nào sau đây đặc trưng cho trạng thái của một khối khí bất kì?",
    "image": null,
    "options": {
      "a": "Áp suất $p$, thể tích $V$ và nhiệt độ $T$.",
      "b": "Áp suất $p$, thể tích $V$, nhiệt độ $T$ và số mol $n$.",
      "c": "Áp suất $p$, thể tích $V$ và số mol $n$.",
      "d": "Áp suất $p$, số mol $n$ và nhiệt độ $T$."
    },
    "answer": "b",
    "explanation": "Với một khối khí bất kì (lượng chất chưa cố định), cần biết đủ cả bốn thông số $p, V, T$ và số mol $n$ (liên hệ qua $pV = nRT$). Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "18.3",
    "topicId": "18",
    "examSlots": [
      "C14"
    ],
    "stem": "Phương trình nào sau đây là phương trình cơ bản của thuyết động học phân tử? ($n$: số mol; $n_0$: nồng độ phân tử; $\\overline{w}$: động năng trung bình của các phân tử; $k$: hằng số Boltzmann; $R$: hằng số khí lí tưởng).",
    "image": null,
    "options": {
      "a": "$pV = nRT$",
      "b": "$\\dfrac{pV}{T} = \\text{const}$",
      "c": "$p = \\dfrac{2}{3}n_0\\overline{w}$",
      "d": "$p = n_0 k T$"
    },
    "answer": "c",
    "explanation": "Phương trình cơ bản của thuyết động học phân tử liên hệ áp suất vĩ mô với động năng tịnh tiến trung bình vi mô: $p = \\frac{2}{3}n_0\\overline{w}$ (còn $p = n_0 k T$ là dạng khác của phương trình trạng thái khí lí tưởng). *(Lưu ý: PDF gốc tô đáp án D, tính đúng là C.)*",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "18.4",
    "topicId": "18",
    "examSlots": [
      "C14"
    ],
    "stem": "Hình 18.1 biểu diễn hai đường:",
    "image": "assets/hinh_18_1.png",
    "options": {
      "a": "đẳng áp, với $p_1 < p_2$",
      "b": "đẳng áp, với $p_1 > p_2$",
      "c": "đẳng tích, với $V_1 > V_2$",
      "d": "đẳng nhiệt, với $T_1 > T_2$"
    },
    "answer": "a",
    "explanation": "Trên hệ tọa độ $(V, T)$, các đường thẳng kéo dài qua gốc $O$ là đường đẳng áp $V = \\frac{nR}{p}T$. Đường (1) có hệ số góc lớn hơn đường (2) nên $\\frac{1}{p_1} > \\frac{1}{p_2} \\Rightarrow p_1 < p_2$. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "18.5",
    "topicId": "18",
    "examSlots": [
      "C14"
    ],
    "stem": "Hình 18.2 biểu diễn hai đường:",
    "image": "assets/hinh_18_2.png",
    "options": {
      "a": "đẳng áp, với $p_1 < p_2$",
      "b": "đẳng áp, với $p_1 > p_2$",
      "c": "đẳng tích, với $V_1 > V_2$",
      "d": "đẳng tích, với $V_1 < V_2$"
    },
    "answer": "d",
    "explanation": "Trên hệ tọa độ $(p, T)$, các đường thẳng kéo dài qua gốc $O$ là đường đẳng tích $p = \\frac{nR}{V}T$. Đường (1) dốc hơn đường (2) nên $\\frac{1}{V_1} > \\frac{1}{V_2} \\Rightarrow V_1 < V_2$. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "18.6",
    "topicId": "18",
    "examSlots": [
      "C18"
    ],
    "stem": "Nhiệt độ phòng (khoảng $27^\\circ\\text{C}$) thì bằng bao nhiêu độ Kelvin?",
    "image": null,
    "options": {
      "a": "$273\\ \\text{K}$",
      "b": "$246\\ \\text{K}$",
      "c": "$300\\ \\text{K}$",
      "d": "$27\\ \\text{K}$"
    },
    "answer": "c",
    "explanation": "Chuyển đổi nhiệt độ tuyệt đối: $T = t(^\\circ\\text{C}) + 273 = 27 + 273 = 300\\ \\text{K}$. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "18.7",
    "topicId": "18",
    "examSlots": [
      "C18"
    ],
    "stem": "Nhiệt độ $45^\\circ\\text{C}$ thì bằng bao nhiêu độ Fahrenheit ($^\\circ\\text{F}$)?",
    "image": null,
    "options": {
      "a": "$113^\\circ\\text{F}$",
      "b": "$139^\\circ\\text{F}$",
      "c": "$57^\\circ\\text{F}$",
      "d": "$48^\\circ\\text{F}$"
    },
    "answer": "a",
    "explanation": "Áp dụng công thức chuyển thang Fahrenheit: $t(^\\circ\\text{F}) = 1{,}8 \\cdot t(^\\circ\\text{C}) + 32 = 1{,}8 \\cdot 45 + 32 = 113^\\circ\\text{F}$. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "18.8",
    "topicId": "18",
    "examSlots": [
      "C18"
    ],
    "stem": "Có $10\\ \\text{g}$ khí $\\text{H}_2$ đựng trong bình kín, nhiệt độ và áp suất của khí trong bình là $117^\\circ\\text{C}$ và $8{,}0\\ \\text{atm}$. Dung tích của bình là:",
    "image": null,
    "options": {
      "a": "$20\\ \\text{lít}$",
      "b": "$15\\ \\text{lít}$",
      "c": "$10\\ \\text{lít}$",
      "d": "$6\\ \\text{lít}$"
    },
    "answer": "a",
    "explanation": "Số mol $n = \\frac{10}{2} = 5\\ \\text{mol}$, $T = 117 + 273 = 390\\ \\text{K}$. Từ $pV = nRT \\Rightarrow V = \\frac{5 \\cdot 0{,}082 \\cdot 390}{8{,}0} \\approx 20\\ \\text{lít}$. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "18.9",
    "topicId": "18",
    "examSlots": [
      "C14"
    ],
    "stem": "Phát biểu nào sau đây là đúng?",
    "image": null,
    "options": {
      "a": "Khi nhiệt độ tăng thêm $10^\\circ\\text{C}$ thì cũng tăng thêm $10^\\circ\\text{F}$.",
      "b": "Khi nhiệt độ tăng thêm $10^\\circ\\text{C}$ thì cũng tăng thêm $10\\ \\text{K}$.",
      "c": "Khi nhiệt độ tăng thêm $10^\\circ\\text{F}$ thì cũng tăng thêm $10\\ \\text{K}$.",
      "d": "a, b, c đều đúng."
    },
    "answer": "b",
    "explanation": "Vì $T(\\text{K}) = t(^\\circ\\text{C}) + 273{,}15$, độ biến thiên nhiệt độ ở hai thang bằng nhau ($\\Delta T = \\Delta t_C$), còn $\\Delta t_F = 1{,}8\\Delta t_C$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "18.10",
    "topicId": "18",
    "examSlots": [
      "C14"
    ],
    "stem": "Nước đá nóng chảy ở:",
    "image": null,
    "options": {
      "a": "$-273\\ \\text{K}$",
      "b": "$100\\ \\text{K}$",
      "c": "$32^\\circ\\text{F}$",
      "d": "$100^\\circ\\text{C}$"
    },
    "answer": "c",
    "explanation": "Ở áp suất tiêu chuẩn, nước đá nóng chảy ở $0^\\circ\\text{C} = 273\\ \\text{K} = 32^\\circ\\text{F}$. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "18.11",
    "topicId": "18",
    "examSlots": [
      "C18"
    ],
    "stem": "Có $10\\ \\text{kg}$ khí đựng trong bình kín ở áp suất $10^7\\ \\text{Pa}$. Người ta lấy ra một lượng khí cho tới khi áp suất còn $2{,}5 \\cdot 10^6\\ \\text{Pa}$. Tính lượng khí đã lấy ra. Coi nhiệt độ không đổi.",
    "image": null,
    "options": {
      "a": "$4{,}5\\ \\text{kg}$",
      "b": "$2{,}5\\ \\text{kg}$",
      "c": "$6{,}5\\ \\text{kg}$",
      "d": "$7{,}5\\ \\text{kg}$"
    },
    "answer": "d",
    "explanation": "Vì $V, T$ không đổi nên $p \\propto m \\Rightarrow m_2 = m_1\\frac{p_2}{p_1} = 10 \\cdot \\frac{2{,}5 \\cdot 10^6}{10^7} = 2{,}5\\ \\text{kg}$. Lượng khí lấy ra $\\Delta m = 10 - 2{,}5 = 7{,}5\\ \\text{kg}$. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "18.12",
    "topicId": "18",
    "examSlots": [
      "C18"
    ],
    "stem": "Có hai bình đựng cùng một chất khí, được nối với nhau bằng một ống có khóa. Áp suất ở bình I là $2 \\cdot 10^5\\ \\text{Pa}$, bình II là $10^6\\ \\text{Pa}$. Mở khóa nhẹ nhàng để hai bình thông nhau sao cho nhiệt độ không đổi. Khi đã cân bằng, áp suất ở hai bình là $4 \\cdot 10^5\\ \\text{Pa}$. Tính dung tích của bình II, biết dung tích bình I là $15\\ \\text{lít}$.",
    "image": null,
    "options": {
      "a": "$10\\ \\text{lít}$",
      "b": "$5\\ \\text{lít}$",
      "c": "$3\\ \\text{lít}$",
      "d": "$29\\ \\text{lít}$"
    },
    "answer": "b",
    "explanation": "Quá trình đẳng nhiệt, bảo toàn số mol $n_1 + n_2 = n \\Rightarrow p_1 V_1 + p_2 V_2 = p(V_1 + V_2) \\Rightarrow 2 \\cdot 15 + 10V_2 = 4(15 + V_2) \\Rightarrow 6V_2 = 30 \\Rightarrow V_2 = 5\\ \\text{lít}$. *(Lưu ý: PDF gốc tô đáp án A, tính đúng là B.)*",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "18.13",
    "topicId": "18",
    "examSlots": [
      "C18"
    ],
    "stem": "Có hai bình chứa hai chất khí khác nhau, được nối với nhau bằng một ống có khóa. Áp suất và thể tích ở bình I là $1\\ \\text{at}$ và $2\\ \\text{lít}$; ở bình II là $3\\ \\text{at}$ và $3\\ \\text{lít}$. Mở khóa nhẹ nhàng để $2$ bình thông nhau sao cho nhiệt độ không đổi. Tính áp suất trong hai bình khi đã cân bằng.",
    "image": null,
    "options": {
      "a": "$1{,}5\\ \\text{at}$",
      "b": "$2\\ \\text{at}$",
      "c": "$2{,}2\\ \\text{at}$",
      "d": "$2{,}5\\ \\text{at}$"
    },
    "answer": "c",
    "explanation": "Theo định luật Dalton và đẳng nhiệt: $p(V_1 + V_2) = p_1 V_1 + p_2 V_2 \\Rightarrow p = \\frac{1 \\cdot 2 + 3 \\cdot 3}{2 + 3} = 2{,}2\\ \\text{at}$. Chọn C.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "18.14",
    "topicId": "18",
    "examSlots": [
      "C18"
    ],
    "stem": "Tính nhiệt độ lớn nhất của khí trong quá trình biến đổi sau: $p = p_0 - aV^2$. Trong đó $p_0, a$ là các hằng số dương; $V$ là thể tích và $p$ là áp suất của $n$ mol khí ($R$ là hằng số khí lý tưởng).",
    "image": null,
    "options": {
      "a": "$T_{\\max} = \\dfrac{2p_0}{3nR}\\sqrt{\\dfrac{p_0}{3a}}$",
      "b": "$T_{\\max} = \\dfrac{p_0}{anR}$",
      "c": "$T_{\\max} = \\dfrac{p_0 V}{anR}$",
      "d": "$T_{\\max} = \\dfrac{3p_0}{2nR}\\sqrt{\\dfrac{p_0}{3a}}$"
    },
    "answer": "a",
    "explanation": "Ta có $T = \\frac{pV}{nR} = \\frac{p_0 V - aV^3}{nR}$. Lấy $\\frac{dT}{dV} = 0 \\Rightarrow p_0 - 3aV^2 = 0 \\Rightarrow V = \\sqrt{\\frac{p_0}{3a}}$, thay lại được $T_{\\max} = \\frac{2p_0}{3nR}\\sqrt{\\frac{p_0}{3a}}$. Chọn A.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "18.15",
    "topicId": "18",
    "examSlots": [
      "C18"
    ],
    "stem": "Tìm áp suất nhỏ nhất $p_{\\min}$ trong quá trình biến đổi sau: $T = T_0 + aV^2$, với $T_0$ và $a$ là hằng số dương; $V, T$ là thể tích, nhiệt độ của $n$ mol khí lý tưởng ($R$ là hằng số khí lý tưởng).",
    "image": null,
    "options": {
      "a": "$p_{\\min} = nR\\sqrt{aT_0}$",
      "b": "$p_{\\min} = 2nR\\sqrt{aT_0}$",
      "c": "$p_{\\min} = \\dfrac{aR}{T_0}$",
      "d": "$p_{\\min} = \\dfrac{nR}{\\sqrt{aT_0}}$"
    },
    "answer": "b",
    "explanation": "Từ $pV = nRT \\Rightarrow p = nR\\left(\\frac{T_0}{V} + aV\\right)$. Theo bất đẳng thức Cauchy: $\\frac{T_0}{V} + aV \\ge 2\\sqrt{aT_0} \\Rightarrow p_{\\min} = 2nR\\sqrt{aT_0}$. Chọn B.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "18.16",
    "topicId": "18",
    "examSlots": [
      "C18"
    ],
    "stem": "Tính nhiệt độ lớn nhất của khí trong quá trình biến đổi sau: $p = p_0 e^{-aV}$. Trong đó $p_0, a$ là các hằng số dương; $V$ là thể tích và $p$ là áp suất của $n$ mol khí.",
    "image": null,
    "options": {
      "a": "$T_{\\max} = \\dfrac{2p_0}{3nR}\\sqrt{\\dfrac{p_0}{3a}}$",
      "b": "$T_{\\max} = \\dfrac{p_0}{nRae}$",
      "c": "$T_{\\max} = \\dfrac{p_0 V}{nRa}$",
      "d": "$\\dfrac{p_0}{nRa}$"
    },
    "answer": "b",
    "explanation": "Ta có $T = \\frac{p_0}{nR}V e^{-aV}$. Đạo hàm $\\frac{dT}{dV} = \\frac{p_0}{nR}(1 - aV)e^{-aV} = 0 \\Rightarrow V = \\frac{1}{a}$, suy ra $T_{\\max} = \\frac{p_0}{nRae}$. Chọn B.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "18.17",
    "topicId": "18",
    "examSlots": [
      "C18"
    ],
    "stem": "Tìm mật độ phân tử khí trong một bình kín ở nhiệt độ $27^\\circ\\text{C}$ và áp suất $8{,}23 \\cdot 10^3\\ \\text{N/m}^2$. Cho biết hằng số Boltzmann $k = 1{,}38 \\cdot 10^{-23}\\ \\text{J/K}$.",
    "image": null,
    "options": {
      "a": "$2 \\cdot 10^{18}\\ \\text{phân tử/cm}^3$",
      "b": "$2 \\cdot 10^{20}\\ \\text{phân tử/cm}^3$",
      "c": "$2 \\cdot 10^{24}\\ \\text{phân tử/cm}^3$",
      "d": "$2 \\cdot 10^{22}\\ \\text{phân tử/cm}^3$"
    },
    "answer": "a",
    "explanation": "Từ $p = n_0 k T$ với $T = 300\\ \\text{K}$: $n_0 = \\frac{8{,}23 \\cdot 10^3}{1{,}38 \\cdot 10^{-23} \\cdot 300} \\approx 2 \\cdot 10^{24}\\ \\text{m}^{-3} = 2 \\cdot 10^{18}\\ \\text{phân tử/cm}^3$. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "18.18",
    "topicId": "18",
    "examSlots": [
      "C18"
    ],
    "stem": "Một mol khí đang ở điều kiện chuẩn thì bị nén vào bình $5\\ \\text{lít}$. Nhiệt độ khí trong bình là $77^\\circ\\text{C}$. Tính áp suất khí.",
    "image": null,
    "options": {
      "a": "$5{,}2\\ \\text{atm}$",
      "b": "$2{,}5\\ \\text{atm}$",
      "c": "$7{,}5\\ \\text{at}$",
      "d": "$5{,}7\\ \\text{at}$"
    },
    "answer": "d",
    "explanation": "Với $n = 1\\ \\text{mol}$, $V = 5\\ \\text{lít}$, $T = 77 + 273 = 350\\ \\text{K}$: $p = \\frac{nRT}{V} = \\frac{1 \\cdot 0{,}082 \\cdot 350}{5} = 5{,}74\\ \\text{atm} \\approx 5{,}7\\ \\text{at}$. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "18.19",
    "topicId": "18",
    "examSlots": [
      "C18"
    ],
    "stem": "Một bình kín chứa chất khí lý tưởng ở áp suất $2\\ \\text{atm}$. Lấy bớt khí ra khỏi bình để áp suất giảm một lượng $0{,}78\\ \\text{atm}$, quá trình là đẳng nhiệt. Tính khối lượng riêng của khí còn lại trong bình. Cho biết lúc đầu, khí trong bình có khối lượng riêng là $3\\ \\text{g/lít}$.",
    "image": null,
    "options": {
      "a": "$1{,}17\\ \\text{g/lít}$",
      "b": "$1{,}83\\ \\text{g/lít}$",
      "c": "$1{,}92\\ \\text{g/lít}$",
      "d": "$0{,}38\\ \\text{g/lít}$"
    },
    "answer": "b",
    "explanation": "Quá trình đẳng nhiệt nên $\\rho \\propto p$. Áp suất còn lại $p_2 = 2 - 0{,}78 = 1{,}22\\ \\text{atm} \\Rightarrow \\rho_2 = \\rho_1\\frac{p_2}{p_1} = 3 \\cdot \\frac{1{,}22}{2} = 1{,}83\\ \\text{g/lít}$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "18.20",
    "topicId": "18",
    "examSlots": [
      "C18"
    ],
    "stem": "Có $10\\ \\text{g}$ khí $\\text{H}_2$ ở áp suất $8{,}2\\ \\text{at}$ đựng trong bình kín có nhiệt độ $117^\\circ\\text{C}$. Hơ nóng khối khí đến $152^\\circ\\text{C}$. Tính áp suất khí khi đó.",
    "image": null,
    "options": {
      "a": "$8{,}94\\ \\text{at}$",
      "b": "$9{,}84\\ \\text{at}$",
      "c": "$10{,}65\\ \\text{at}$",
      "d": "$98{,}4\\ \\text{at}$"
    },
    "answer": "a",
    "explanation": "Bình kín (đẳng tích) với $T_1 = 117 + 273 = 390\\ \\text{K}$, $T_2 = 152 + 273 = 425\\ \\text{K}$: $p_2 = p_1\\frac{T_2}{T_1} = 8{,}2 \\cdot \\frac{425}{390} \\approx 8{,}94\\ \\text{at}$. *(Lưu ý: PDF gốc tô đáp án B, tính đúng là A.)*",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "18.21",
    "topicId": "18",
    "examSlots": [
      "C18"
    ],
    "stem": "Tìm động năng trung bình của chuyển động nhiệt của các phân tử khí lí tưởng trong một bình chứa ở nhiệt độ $27^\\circ\\text{C}$. Cho biết hằng số Boltzmann $k = 1{,}38 \\cdot 10^{-23}\\ \\text{J/K}$.",
    "image": null,
    "options": {
      "a": "$3{,}3 \\cdot 10^{-22}\\ \\text{J}$",
      "b": "$1{,}1 \\cdot 10^{-21}\\ \\text{J}$",
      "c": "$2{,}76 \\cdot 10^{-21}\\ \\text{J}$",
      "d": "$6{,}2 \\cdot 10^{-21}\\ \\text{J}$"
    },
    "answer": "d",
    "explanation": "Với $T = 27 + 273 = 300\\ \\text{K}$, động năng tịnh tiến trung bình của phân tử khí: $\\overline{w}_t = \\frac{3}{2}kT = \\frac{3}{2} \\cdot 1{,}38 \\cdot 10^{-23} \\cdot 300 = 6{,}21 \\cdot 10^{-21}\\ \\text{J} \\approx 6{,}2 \\cdot 10^{-21}\\ \\text{J}$. *(Lưu ý: PDF gốc tô đáp án C, tính đúng là D.)*",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "18.22",
    "topicId": "18",
    "examSlots": [
      "C18"
    ],
    "stem": "Một lượng khí thực hiện chu trình biến đổi như đồ thị hình 18.1 (hình bên). Biết $t_1 = 27^\\circ\\text{C}$; $V_1 = 5\\ \\text{lít}$; $t_3 = 127^\\circ\\text{C}$; $V_3 = 6\\ \\text{lít}$. Ở điều kiện chuẩn, khối khí có thể tích $V_0 = 8{,}19\\ \\text{lít}$. Tính áp suất khí ở trạng thái $(1)$.",
    "image": "assets/hinh_18_3.png",
    "options": {
      "a": "$1{,}5\\ \\text{at}$",
      "b": "$1{,}8\\ \\text{at}$",
      "c": "$2{,}0\\ \\text{at}$",
      "d": "$2{,}5\\ \\text{at}$"
    },
    "answer": "b",
    "explanation": "Từ $\\frac{p_1 V_1}{T_1} = \\frac{p_0 V_0}{T_0}$ với $p_0 = 1\\ \\text{at}$, $T_0 = 273\\ \\text{K}$, $T_1 = 300\\ \\text{K}$: $p_1 = 1 \\cdot \\frac{8{,}19 \\cdot 300}{273 \\cdot 5} = 1{,}8\\ \\text{at}$. Chọn B.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "18.23",
    "topicId": "18",
    "examSlots": [
      "C18"
    ],
    "stem": "Một lượng khí thực hiện chu trình biến đổi như đồ thị hình bên. Biết $t_1 = 27^\\circ\\text{C}$; $V_1 = 5\\ \\text{lít}$; $t_3 = 127^\\circ\\text{C}$; $V_3 = 6\\ \\text{lít}$. Ở điều kiện chuẩn, khối khí có thể tích $V_0 = 8{,}19\\ \\text{lít}$. Tính nhiệt độ $t_2$.",
    "image": "assets/hinh_18_3.png",
    "options": {
      "a": "$60^\\circ\\text{C}$",
      "b": "$333^\\circ\\text{C}$",
      "c": "$360^\\circ\\text{C}$",
      "d": "$87^\\circ\\text{C}$"
    },
    "answer": "a",
    "explanation": "Quá trình $(2) \\to (3)$ là đẳng áp (đường thẳng qua gốc $O$) với $V_2 = V_1 = 5\\ \\text{lít}$, $T_3 = 400\\ \\text{K}$: $T_2 = T_3\\frac{V_2}{V_3} = 400 \\cdot \\frac{5}{6} \\approx 333\\ \\text{K} \\Rightarrow t_2 \\approx 60^\\circ\\text{C}$. Chọn A.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "18.24",
    "topicId": "18",
    "examSlots": [
      "C18"
    ],
    "stem": "Một lượng khí thực hiện chu trình biến đổi như đồ thị hình bên. Biết $t_1 = 27^\\circ\\text{C}$; $V_1 = 5\\ \\text{lít}$; $t_3 = 127^\\circ\\text{C}$; $V_3 = 6\\ \\text{lít}$. Ở điều kiện chuẩn, khối khí có thể tích $V_0 = 8{,}19\\ \\text{lít}$. Tính nhiệt độ $t_4$.",
    "image": "assets/hinh_18_3.png",
    "options": {
      "a": "$60^\\circ\\text{C}$",
      "b": "$87^\\circ\\text{C}$",
      "c": "$90^\\circ\\text{C}$",
      "d": "$100^\\circ\\text{C}$"
    },
    "answer": "b",
    "explanation": "Quá trình $(4) \\to (1)$ là đẳng áp (đường thẳng qua gốc $O$) với $V_4 = V_3 = 6\\ \\text{lít}$, $T_1 = 300\\ \\text{K}$: $T_4 = T_1\\frac{V_4}{V_1} = 300 \\cdot \\frac{6}{5} = 360\\ \\text{K} \\Rightarrow t_4 = 360 - 273 = 87^\\circ\\text{C}$. Chọn B.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "19.1",
    "topicId": "19",
    "examSlots": [
      "C14",
      "C15"
    ],
    "stem": "Công của $n$ mol khí lí tưởng trong quá trình biến đổi từ trạng thái $(1)$ đến trạng thái $(2)$ được tính theo công thức nào sau đây?",
    "image": null,
    "options": {
      "a": "$A_{12} = -p \\cdot \\Delta V$",
      "b": "$A_{12} = -\\displaystyle\\int_{(1)}^{(2)} p\\,dV$",
      "c": "$A_{12} = \\dfrac{3}{2}k\\Delta T$",
      "d": "$A_{12} = \\dfrac{3}{2}nR\\Delta T$"
    },
    "answer": "b",
    "explanation": "Theo quy ước nhiệt động lực học $\\Delta U = Q + A$ (công $A > 0$ khi hệ nhận công), công tổng quát của một quá trình bất kì từ $(1)$ đến $(2)$ là $A_{12} = -\\int_{(1)}^{(2)} p\\,dV$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "19.2",
    "topicId": "19",
    "examSlots": [
      "C14",
      "C15"
    ],
    "stem": "Độ biến thiên nội năng của $n$ mol khí lí tưởng đơn nguyên tử biến đổi từ trạng thái $(1)$ sang trạng thái $(2)$ là:",
    "image": null,
    "options": {
      "a": "$\\Delta U = \\dfrac{1}{2}nR\\Delta T$",
      "b": "$\\Delta U = \\dfrac{3}{2}nR\\Delta T$",
      "c": "$\\Delta U = \\dfrac{5}{2}nR\\Delta T$",
      "d": "$\\Delta U = \\dfrac{i}{2}nR\\Delta T$"
    },
    "answer": "b",
    "explanation": "Khí lí tưởng đơn nguyên tử có bậc tự do $i = 3$, nên độ biến thiên nội năng $\\Delta U = \\frac{i}{2}nR\\Delta T = \\frac{3}{2}nR\\Delta T$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "19.3",
    "topicId": "19",
    "examSlots": [
      "C14",
      "C15"
    ],
    "stem": "Độ biến thiên nội năng của $n$ mol khí lí tưởng lưỡng nguyên tử biến đổi từ trạng thái $(1)$ sang trạng thái $(2)$ là:",
    "image": null,
    "options": {
      "a": "$\\Delta U = \\dfrac{1}{2}nR\\Delta T$",
      "b": "$\\Delta U = \\dfrac{3}{2}nR\\Delta T$",
      "c": "$\\Delta U = \\dfrac{5}{2}nR\\Delta T$",
      "d": "$\\Delta U = \\dfrac{i}{2}nR\\Delta T$"
    },
    "answer": "c",
    "explanation": "Khí lí tưởng lưỡng nguyên tử có bậc tự do $i = 5$ (3 tịnh tiến + 2 quay), nên $\\Delta U = \\frac{5}{2}nR\\Delta T$. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "19.4",
    "topicId": "19",
    "examSlots": [
      "C14",
      "C15"
    ],
    "stem": "Phát biểu nào sau đây là **sai**?",
    "image": null,
    "options": {
      "a": "Nội năng của một hệ nhiệt động gồm công và nhiệt mà hệ đó trao đổi với bên ngoài.",
      "b": "Nhiệt lượng $Q$ là phần năng lượng mà các phân tử của hệ nhiệt động trao đổi trực tiếp với các phân tử của môi trường ngoài.",
      "c": "Quy ước: Công $A$ và nhiệt lượng $Q$ có dấu dương khi hệ nhận từ bên ngoài.",
      "d": "Công $A$ và nhiệt lượng $Q$ phụ thuộc vào quá trình biến đổi, nội năng $U$ thì không phụ thuộc vào quá trình biến đổi, chỉ phụ thuộc vào trạng thái đầu và cuối của quá trình."
    },
    "answer": "a",
    "explanation": "Nội năng là tổng động năng chuyển động nhiệt và thế năng tương tác của các phân tử trong hệ (hàm trạng thái); công và nhiệt chỉ là hai hình thức truyền năng lượng làm biến đổi nội năng, không phải thành phần cấu tạo của nội năng. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "19.5",
    "topicId": "19",
    "examSlots": [
      "C15"
    ],
    "stem": "Phát biểu nào sau đây là **sai**?",
    "image": null,
    "options": {
      "a": "Nhiệt dung của một hệ là nhiệt lượng cần thiết để nhiệt độ của nó tăng thêm một độ.",
      "b": "Nhiệt dung riêng của một chất là nhiệt lượng cần thiết để nhiệt độ của một đơn vị khối lượng chất đó tăng thêm một độ.",
      "c": "Nhiệt dung mol của một chất là nhiệt lượng cần thiết để nhiệt độ của một mol chất đó tăng thêm một độ.",
      "d": "Khi đun nóng đẳng áp và đun nóng đẳng tích cùng một khối lượng khí để nhiệt độ tăng thêm một độ thì tốn cùng một nhiệt lượng."
    },
    "answer": "d",
    "explanation": "Khi đun nóng đẳng áp, ngoài phần tăng nội năng như đẳng tích, khí còn sinh công giãn nở nên luôn cần nhiều nhiệt lượng hơn ($C_p = C_V + R > C_V$). Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "19.6",
    "topicId": "19",
    "examSlots": [
      "C15"
    ],
    "stem": "Nhiệt dung riêng (mol) đẳng áp và nhiệt dung riêng (mol) đẳng tích có quan hệ nào sau đây?",
    "image": null,
    "options": {
      "a": "$C_p - C_V = R$",
      "b": "$C_V - C_p = R$",
      "c": "$\\dfrac{C_p}{C_V} = R$",
      "d": "$\\dfrac{C_V}{C_p} = R$"
    },
    "answer": "a",
    "explanation": "Theo hệ thức Mayer cho khí lí tưởng: hiệu nhiệt dung mol đẳng áp và đẳng tích bằng hằng số khí lí tưởng, $C_p - C_V = R$. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "19.7",
    "topicId": "19",
    "examSlots": [
      "C15"
    ],
    "stem": "Công thức nào sau đây **không** dùng tính nhiệt lượng trong quá trình biến đổi đẳng tích của $n$ mol khí?",
    "image": null,
    "options": {
      "a": "$Q = C_V \\cdot n \\cdot \\Delta T$",
      "b": "$Q = \\dfrac{i}{2}nR\\Delta T$",
      "c": "$Q = \\Delta U$",
      "d": "$Q = p \\cdot \\Delta V$"
    },
    "answer": "d",
    "explanation": "Trong quá trình đẳng tích ($\\Delta V = 0$), công $A = 0$ nên $Q = \\Delta U = n C_V \\Delta T = \\frac{i}{2}nR\\Delta T$; còn $p\\Delta V = 0$ không phải công thức tính nhiệt lượng. Chọn D.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "19.8",
    "topicId": "19",
    "examSlots": [
      "C15"
    ],
    "stem": "Công thức nào sau đây dùng để tính công trong quá trình biến đổi đẳng nhiệt của $n$ mol khí từ trạng thái $(1)$ đến trạng thái $(2)$?",
    "image": null,
    "options": {
      "a": "$A = -p \\cdot \\Delta V$",
      "b": "$A = nRT\\ln(V_2/V_1)$",
      "c": "$A = \\Delta U$",
      "d": "$A = nR\\Delta T$"
    },
    "answer": "b",
    "explanation": "Với $T = \\text{const}$ và $p = \\frac{nRT}{V}$, công khí sinh ra trong quá trình đẳng nhiệt là $A' = \\int_{V_1}^{V_2}\\frac{nRT}{V}\\,dV = nRT\\ln\\left(\\frac{V_2}{V_1}\\right)$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "19.9",
    "topicId": "19",
    "examSlots": [
      "C15"
    ],
    "stem": "Công thức nào sau đây dùng để tính công trong quá trình biến đổi đẳng áp của $n$ mol khí từ trạng thái $(1)$ đến trạng thái $(2)$?",
    "image": null,
    "options": {
      "a": "$A = -p \\cdot \\Delta V$",
      "b": "$A = nRT\\ln(V_2/V_1)$",
      "c": "$A = \\Delta U$",
      "d": "$A = Q$"
    },
    "answer": "a",
    "explanation": "Khi áp suất $p = \\text{const}$, công hệ nhận được là $A = -\\int_{V_1}^{V_2} p\\,dV = -p(V_2 - V_1) = -p\\Delta V$. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "19.10",
    "topicId": "19",
    "examSlots": [
      "C21"
    ],
    "stem": "Trong quá trình biến đổi đoạn nhiệt, gọi $\\gamma = \\dfrac{C_p}{C_V}$ là chỉ số đoạn nhiệt thì ta có các hệ thức quan hệ giữa các thông số trạng thái như sau:",
    "image": null,
    "options": {
      "a": "$pV^\\gamma = \\text{const}$",
      "b": "$TV^{\\gamma-1} = \\text{const}$",
      "c": "$T^\\gamma p^{\\gamma-1} = \\text{const}$",
      "d": "a, b, c đều đúng."
    },
    "answer": "d",
    "explanation": "Phương trình Poisson của quá trình đoạn nhiệt chuẩn tĩnh là $pV^\\gamma = \\text{const}$, kết hợp $pV = nRT$ suy ra $TV^{\\gamma-1} = \\text{const}$ và $T^\\gamma p^{1-\\gamma} = \\text{const}$ *(Lưu ý: PDF gốc in nhầm số mũ ở phương án C là $p^{\\gamma-1}$ thay vì $p^{1-\\gamma}$, đáp án dự kiến là D)*. Chọn D.",
    "difficulty": "kho",
    "source": "pdf"
  },
  {
    "id": "19.11",
    "topicId": "19",
    "examSlots": [
      "C21"
    ],
    "stem": "Biểu thức nào sau đây tính công trong quá trình biến đổi đoạn nhiệt từ trạng thái $(1)$ đến $(2)$?",
    "image": null,
    "options": {
      "a": "$A = \\dfrac{i}{2}nR\\Delta T$",
      "b": "$A = \\dfrac{p_2 V_2 - p_1 V_1}{\\gamma - 1}$",
      "c": "$A = \\dfrac{nR(T_2 - T_1)}{\\gamma - 1}$",
      "d": "a, b, c đều đúng."
    },
    "answer": "d",
    "explanation": "Quá trình đoạn nhiệt có $Q = 0$, nên theo quy ước $\\Delta U = Q + A$ và $\\gamma - 1 = \\frac{2}{i}$: $A = \\Delta U = \\frac{i}{2}nR\\Delta T = \\frac{nR(T_2 - T_1)}{\\gamma - 1} = \\frac{p_2 V_2 - p_1 V_1}{\\gamma - 1}$. Cả a, b, c đều đúng. Chọn D.",
    "difficulty": "kho",
    "source": "pdf"
  },
  {
    "id": "19.12",
    "topicId": "19",
    "examSlots": [
      "C19"
    ],
    "stem": "Một mol khí Oxy (coi là khí lí tưởng) giãn đẳng nhiệt ở nhiệt độ $37^\\circ\\text{C}$ từ thể tích $V_1 = 12\\ \\text{lít}$ đến $V_2 = 19\\ \\text{lít}$. Tính công của khí sinh ra trong quá trình đó.",
    "image": null,
    "options": {
      "a": "$1184\\ \\text{J}$",
      "b": "$138\\ \\text{J}$",
      "c": "$184\\ \\text{J}$",
      "d": "$148\\ \\text{J}$"
    },
    "answer": "a",
    "explanation": "Với $n = 1\\ \\text{mol}$, $T = 37 + 273 = 310\\ \\text{K}$, $R = 8{,}31\\ \\text{J/(mol}\\cdot\\text{K)}$: $A' = nRT\\ln\\frac{V_2}{V_1} = 1 \\cdot 8{,}31 \\cdot 310 \\cdot \\ln\\frac{19}{12} \\approx 1184\\ \\text{J}$. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "19.13",
    "topicId": "19",
    "examSlots": [
      "C19"
    ],
    "stem": "Có $8\\ \\text{gam}$ khí Hydro (coi là khí lí tưởng) ở $27^\\circ\\text{C}$, giãn nở đẳng áp, thể tích tăng gấp $2$ lần. Tính công của khí sinh ra trong quá trình đó.",
    "image": null,
    "options": {
      "a": "$1795\\ \\text{J}$",
      "b": "$897\\ \\text{J}$",
      "c": "$19944\\ \\text{J}$",
      "d": "$9972\\ \\text{J}$"
    },
    "answer": "d",
    "explanation": "Số mol $n = \\frac{8}{2} = 4\\ \\text{mol}$, $T_1 = 300\\ \\text{K}$. Giãn đẳng áp $V_2 = 2V_1 \\Rightarrow T_2 = 2T_1 = 600\\ \\text{K}$, nên $A' = nR(T_2 - T_1) = 4 \\cdot 8{,}31 \\cdot 300 = 9972\\ \\text{J}$. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "19.14",
    "topicId": "19",
    "examSlots": [
      "C20"
    ],
    "stem": "Một lượng khí lí tưởng thực hiện chu trình biến đổi như đồ thị hình 19.1. Biết $t_1 = 27^\\circ\\text{C}$; $V_1 = 5\\ \\text{lít}$; $t_3 = 127^\\circ\\text{C}$; $V_3 = 6\\ \\text{lít}$; ở điều kiện chuẩn, khối khí có thể tích $V_0 = 8{,}19\\ \\text{lít}$. Sau mỗi chu trình biến đổi, khí sinh ra bao nhiêu công?",
    "image": "assets/hinh_19_1.png",
    "options": {
      "a": "$0{,}2\\ \\text{J}$",
      "b": "$2\\ \\text{J}$",
      "c": "$20\\ \\text{J}$",
      "d": "$200\\ \\text{J}$"
    },
    "answer": "c",
    "explanation": "Ta có $p_1 = p_4 = 1{,}8\\ \\text{at} \\approx 1{,}8 \\cdot 10^5\\ \\text{Pa}$, $T_2 = 333{,}3\\ \\text{K} \\Rightarrow p_2 = p_3 = 2{,}0 \\cdot 10^5\\ \\text{Pa}$. Công chu trình $A' = (p_2 - p_1)(V_3 - V_1) = 0{,}2 \\cdot 10^5 \\cdot 10^{-3} = 20\\ \\text{J}$. Chọn C.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "19.15",
    "topicId": "19",
    "examSlots": [
      "C19",
      "C20"
    ],
    "stem": "Một lượng khí lí tưởng thực hiện chu trình biến đổi như đồ thị hình 19.1. Biết $t_1 = 27^\\circ\\text{C}$; $V_1 = 5\\ \\text{lít}$; $t_3 = 127^\\circ\\text{C}$; $V_3 = 6\\ \\text{lít}$; ở điều kiện chuẩn, khối khí có thể tích $V_0 = 8{,}19\\ \\text{lít}$. Trong quá trình biến đổi từ $(2)$ đến $(3)$, khí nhận hay sinh bao nhiêu công?",
    "image": "assets/hinh_19_1.png",
    "options": {
      "a": "Nhận $180\\ \\text{J}$",
      "b": "Sinh $180\\ \\text{J}$",
      "c": "Nhận $200\\ \\text{J}$",
      "d": "Sinh $200\\ \\text{J}$"
    },
    "answer": "d",
    "explanation": "Quá trình $(2) \\to (3)$ là giãn đẳng áp ($V$ tăng từ $5$ lên $6\\ \\text{lít}$) ở $p_2 = 2{,}0 \\cdot 10^5\\ \\text{Pa}$, nên khí sinh công $A'_{23} = p_2(V_3 - V_2) = 2{,}0 \\cdot 10^5 \\cdot 10^{-3} = 200\\ \\text{J}$. Chọn D.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "19.16",
    "topicId": "19",
    "examSlots": [
      "C19",
      "C20"
    ],
    "stem": "Một lượng khí lí tưởng thực hiện chu trình biến đổi như đồ thị hình 19.1. Biết $t_1 = 27^\\circ\\text{C}$; $V_1 = 5\\ \\text{lít}$; $t_3 = 127^\\circ\\text{C}$; $V_3 = 6\\ \\text{lít}$; ở điều kiện chuẩn, khối khí có thể tích $V_0 = 8{,}19\\ \\text{lít}$. Trong quá trình biến đổi từ $(4)$ đến $(1)$, khí nhận hay sinh bao nhiêu công?",
    "image": "assets/hinh_19_1.png",
    "options": {
      "a": "Nhận $180\\ \\text{J}$",
      "b": "Sinh $180\\ \\text{J}$",
      "c": "Nhận $200\\ \\text{J}$",
      "d": "Sinh $200\\ \\text{J}$"
    },
    "answer": "a",
    "explanation": "Quá trình $(4) \\to (1)$ là nén đẳng áp ($V$ giảm từ $6$ về $5\\ \\text{lít}$) ở $p_1 = 1{,}8 \\cdot 10^5\\ \\text{Pa}$, nên khí nhận công $A_{41} = p_1(V_4 - V_1) = 1{,}8 \\cdot 10^5 \\cdot 10^{-3} = 180\\ \\text{J}$. Chọn A.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "19.17",
    "topicId": "19",
    "examSlots": [
      "C20"
    ],
    "stem": "Một lượng khí lí tưởng đơn nguyên tử thực hiện chu trình biến đổi như đồ thị hình 19.1. Biết $t_1 = 27^\\circ\\text{C}$; $V_1 = 5\\ \\text{lít}$; $t_3 = 127^\\circ\\text{C}$; $V_3 = 6\\ \\text{lít}$; ở điều kiện chuẩn, khối khí có thể tích $V_0 = 8{,}19\\ \\text{lít}$. Trong quá trình biến đổi từ $(1)$ đến $(2)$, khí nhận hay sinh bao nhiêu nhiệt?",
    "image": "assets/hinh_19_1.png",
    "options": {
      "a": "Nhận $114\\ \\text{J}$",
      "b": "Sinh $114\\ \\text{J}$",
      "c": "Nhận $148{,}6\\ \\text{J}$",
      "d": "Sinh $148{,}6\\ \\text{J}$"
    },
    "answer": "c",
    "explanation": "Quá trình $(1) \\to (2)$ đẳng tích, nung nóng từ $T_1 = 300\\ \\text{K}$ lên $T_2 \\approx 333\\ \\text{K}$ với $nR = \\frac{p_0 V_0}{T_0} \\approx 3{,}0\\ \\text{J/K}$ và $i = 3$: $Q_{12} = \\frac{3}{2}nR(T_2 - T_1) \\approx 1{,}5 \\cdot 3{,}0 \\cdot 33 = 148{,}5\\ \\text{J} \\approx 148{,}6\\ \\text{J}$ (khí nhận nhiệt). Chọn C.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "19.18",
    "topicId": "19",
    "examSlots": [
      "C20"
    ],
    "stem": "Một lượng khí lí tưởng đơn nguyên tử thực hiện chu trình biến đổi như đồ thị hình 19.1. Biết $t_1 = 27^\\circ\\text{C}$; $V_1 = 5\\ \\text{lít}$; $t_3 = 127^\\circ\\text{C}$; $V_3 = 6\\ \\text{lít}$; ở điều kiện chuẩn, khối khí có thể tích $V_0 = 8{,}19\\ \\text{lít}$. Trong quá trình biến đổi từ $(2)$ đến $(3)$, khí nhận hay sinh bao nhiêu nhiệt?",
    "image": "assets/hinh_19_1.png",
    "options": {
      "a": "Nhận $506\\ \\text{J}$",
      "b": "Sinh $506\\ \\text{J}$",
      "c": "Nhận $148{,}6\\ \\text{J}$",
      "d": "Sinh $148{,}6\\ \\text{J}$"
    },
    "answer": "a",
    "explanation": "Quá trình $(2) \\to (3)$ đẳng áp với $C_p = \\frac{5}{2}R$, $n = \\frac{8{,}19}{22{,}4} \\approx 0{,}3656\\ \\text{mol}$, $T_2 = 333{,}3\\ \\text{K} \\to T_3 = 400\\ \\text{K}$: $Q_{23} = \\frac{5}{2}nR(T_3 - T_2) \\approx 2{,}5 \\cdot 3{,}038 \\cdot 66{,}67 \\approx 506\\ \\text{J}$ (nhận nhiệt). Chọn A.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "19.19",
    "topicId": "19",
    "examSlots": [
      "C20"
    ],
    "stem": "Một lượng khí lí tưởng đơn nguyên tử thực hiện chu trình biến đổi như đồ thị hình 19.1. Biết $t_1 = 27^\\circ\\text{C}$; $V_1 = 5\\ \\text{lít}$; $t_3 = 127^\\circ\\text{C}$; $V_3 = 6\\ \\text{lít}$; ở điều kiện chuẩn, khối khí có thể tích $V_0 = 8{,}19\\ \\text{lít}$. Trong quá trình biến đổi từ $(3)$ đến $(4)$, khí nhận hay sinh bao nhiêu nhiệt?",
    "image": "assets/hinh_19_1.png",
    "options": {
      "a": "Nhận $182{,}3\\ \\text{J}$",
      "b": "Sinh $182{,}3\\ \\text{J}$",
      "c": "Nhận $304\\ \\text{J}$",
      "d": "Sinh $304\\ \\text{J}$"
    },
    "answer": "b",
    "explanation": "Quá trình $(3) \\to (4)$ đẳng tích làm lạnh từ $T_3 = 400\\ \\text{K}$ xuống $T_4 = 360\\ \\text{K}$ với $nR \\approx 3{,}038\\ \\text{J/K}$: $Q_{34} = \\frac{3}{2}nR(T_4 - T_3) = 1{,}5 \\cdot 3{,}038 \\cdot (-40) \\approx -182{,}3\\ \\text{J}$ (khí tỏa/sinh nhiệt). Chọn B.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "19.20",
    "topicId": "19",
    "examSlots": [
      "C20"
    ],
    "stem": "Một lượng khí lí tưởng đơn nguyên tử thực hiện chu trình biến đổi như đồ thị hình 19.1. Biết $t_1 = 27^\\circ\\text{C}$; $V_1 = 5\\ \\text{lít}$; $t_3 = 127^\\circ\\text{C}$; $V_3 = 6\\ \\text{lít}$; ở điều kiện chuẩn, khối khí có thể tích $V_0 = 8{,}19\\ \\text{lít}$. Trong quá trình biến đổi từ $(4)$ đến $(1)$, khí nhận hay sinh bao nhiêu nhiệt?",
    "image": "assets/hinh_19_1.png",
    "options": {
      "a": "Nhận $304\\ \\text{J}$",
      "b": "Sinh $304\\ \\text{J}$",
      "c": "Nhận $456\\ \\text{J}$",
      "d": "Sinh $456\\ \\text{J}$"
    },
    "answer": "d",
    "explanation": "Quá trình $(4) \\to (1)$ nén đẳng áp làm lạnh từ $T_4 = 360\\ \\text{K}$ xuống $T_1 = 300\\ \\text{K}$: $Q_{41} = \\frac{5}{2}nR(T_1 - T_4) = 2{,}5 \\cdot 3{,}038 \\cdot (-60) \\approx -456\\ \\text{J}$ (khí tỏa/sinh nhiệt). Chọn D.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "20.1",
    "topicId": "20",
    "examSlots": [
      "C16",
      "C17"
    ],
    "stem": "Khi nói về động cơ nhiệt, phát biểu nào sau đây là **sai**?",
    "image": null,
    "options": {
      "a": "Là thiết bị biến **nhiệt** thành **công**.",
      "b": "Tác nhân (chất môi) phải tiếp xúc với hai nguồn nhiệt: nguồn nóng và nguồn lạnh.",
      "c": "Gọi $T_1$ và $T_2$ là nhiệt độ của nguồn nóng và nguồn lạnh, thì hiệu suất là: $H = 1 - \\dfrac{T_2}{T_1}$.",
      "d": "Gọi $Q_1$ là nhiệt lượng mà chất môi nhận được từ nguồn nóng, $Q'_2$ là nhiệt lượng chất môi trả cho nguồn lạnh và $A$ là công sinh ra thì: $A = Q_1 - Q'_2$."
    },
    "answer": "c",
    "explanation": "Biểu thức $H = 1 - \\frac{T_2}{T_1}$ chỉ áp dụng cho động cơ thuận nghịch (chu trình Carnot); với động cơ nhiệt bất kì luôn có $H \\le 1 - \\frac{T_2}{T_1}$. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "20.2",
    "topicId": "20",
    "examSlots": [
      "C16",
      "C17"
    ],
    "stem": "Khi nói về máy làm lạnh, phát biểu nào sau đây là **sai**?",
    "image": null,
    "options": {
      "a": "Là thiết bị nhận **công** để **vận chuyển nhiệt** từ nguồn lạnh sang nguồn nóng.",
      "b": "Gọi $A$ là công mà chất môi nhận được và $Q_2$ là nhiệt lượng mà chất môi lấy đi từ nguồn lạnh, thì hệ số làm lạnh là: $\\varepsilon = \\dfrac{Q_2}{A}$.",
      "c": "Hệ số làm lạnh luôn nhỏ hơn $1$.",
      "d": "Trong phòng có máy làm lạnh thì nguồn nóng phải để bên ngoài phòng, nguồn lạnh bên trong phòng."
    },
    "answer": "c",
    "explanation": "Hệ số làm lạnh $\\varepsilon = \\frac{Q_2}{A}$ có thể lớn hơn $1$ (với máy lạnh Carnot $\\varepsilon_C = \\frac{T_2}{T_1 - T_2}$, thực tế thường $\\varepsilon > 1$). Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "20.3",
    "topicId": "20",
    "examSlots": [
      "C17",
      "C16"
    ],
    "stem": "Khi nói về entropy, phát biểu nào sau đây là **sai**?",
    "image": null,
    "options": {
      "a": "Độ biến thiên entropy: $\\Delta S = \\displaystyle\\int_{(1)}^{(2)} \\dfrac{\\delta Q}{T}$.",
      "b": "Mọi quá trình nhiệt động trong một hệ cô lập, trên thực tế, đều xảy ra theo chiều hướng sao cho entropy của hệ luôn tăng.",
      "c": "Khi hệ cô lập ở trạng thái cân bằng thì entropy của hệ cực tiểu.",
      "d": "Một hệ cô lập không thể hai lần cùng đi qua một trạng thái."
    },
    "answer": "c",
    "explanation": "Theo nguyên lí tăng entropy, quá trình tự diễn biến trong hệ cô lập làm entropy tăng dần cho đến khi đạt trạng thái cân bằng thì entropy đạt **cực đại**, không phải cực tiểu. Chọn C.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "20.4",
    "topicId": "20",
    "examSlots": [
      "C23"
    ],
    "stem": "Một động cơ nhiệt làm việc theo chu trình Carnot, có công suất $P = 500\\ \\text{W}$. Nhiệt độ của nguồn nóng là $227^\\circ\\text{C}$, nhiệt độ của nguồn lạnh là $27^\\circ\\text{C}$. Tính nhiệt lượng mà tác nhân trả cho nguồn lạnh trong $5\\ \\text{giây}$.",
    "image": null,
    "options": {
      "a": "$3750\\ \\text{J}$",
      "b": "$750\\ \\text{J}$",
      "c": "$6250\\ \\text{J}$",
      "d": "$2500\\ \\text{J}$"
    },
    "answer": "a",
    "explanation": "Với $T_1 = 500\\ \\text{K}$, $T_2 = 300\\ \\text{K}$, hiệu suất $H = 1 - \\frac{300}{500} = 0{,}4$. Công trong $5\\ \\text{s}$ là $A = Pt = 2500\\ \\text{J} \\Rightarrow Q_1 = \\frac{A}{H} = 6250\\ \\text{J} \\Rightarrow Q'_2 = Q_1 - A = 3750\\ \\text{J}$. Chọn A.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "20.5",
    "topicId": "20",
    "examSlots": [
      "C23"
    ],
    "stem": "Một động cơ nhiệt làm việc theo chu trình Carnot, có công suất $P = 500\\ \\text{W}$. Nhiệt độ của nguồn nóng là $227^\\circ\\text{C}$, nhiệt độ của nguồn lạnh là $27^\\circ\\text{C}$. Tính nhiệt lượng mà tác nhân nhận được trong $5\\ \\text{giây}$.",
    "image": null,
    "options": {
      "a": "$3750\\ \\text{J}$",
      "b": "$750\\ \\text{J}$",
      "c": "$6250\\ \\text{J}$",
      "d": "$1250\\ \\text{J}$"
    },
    "answer": "c",
    "explanation": "Hiệu suất Carnot $H = 1 - \\frac{300}{500} = 0{,}4$, công sinh ra $A = Pt = 500 \\cdot 5 = 2500\\ \\text{J}$. Nhiệt lượng nhận từ nguồn nóng $Q_1 = \\frac{A}{H} = \\frac{2500}{0{,}4} = 6250\\ \\text{J}$. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "20.6",
    "topicId": "20",
    "examSlots": [
      "C22"
    ],
    "stem": "Một động cơ nhiệt nhận của nguồn nóng $52\\ \\text{kcal}$ và trả cho nguồn lạnh $36\\ \\text{kcal}$ nhiệt lượng trong mỗi chu trình. Tính hiệu suất của động cơ.",
    "image": null,
    "options": {
      "a": "$41\\%$",
      "b": "$49\\%$",
      "c": "$30\\%$",
      "d": "$70\\%$"
    },
    "answer": "c",
    "explanation": "Hiệu suất động cơ: $H = \\frac{Q_1 - Q'_2}{Q_1} = \\frac{52 - 36}{52} \\approx 30{,}8\\% \\approx 30\\%$. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "20.7",
    "topicId": "20",
    "examSlots": [
      "C22"
    ],
    "stem": "Một động cơ đốt trong thực hiện $95$ chu trình trong mỗi giây. Công suất của động cơ là $120\\ \\text{HP}$. Hiệu suất của động cơ là $40\\%$. Hãy tính công sinh ra trong mỗi chu trình ($1\\ \\text{HP} = 736\\ \\text{W}$).",
    "image": null,
    "options": {
      "a": "$930\\ \\text{J}$",
      "b": "$2325\\ \\text{J}$",
      "c": "$88{,}3\\ \\text{kJ}$",
      "d": "$120\\ \\text{kJ}$"
    },
    "answer": "a",
    "explanation": "Công sinh ra trong $1\\ \\text{s}$ là $P = 120 \\cdot 736 = 88320\\ \\text{J/s}$. Công trong mỗi chu trình: $A_{\\text{ct}} = \\frac{88320}{95} \\approx 930\\ \\text{J}$. Chọn A.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "20.8",
    "topicId": "20",
    "examSlots": [
      "C23"
    ],
    "stem": "Một động cơ nhiệt lý tưởng làm việc theo chu trình Carnot, nhiệt độ của nguồn nóng và nguồn lạnh là $127^\\circ\\text{C}$ và $27^\\circ\\text{C}$. Động cơ nhận của nguồn nóng nhiệt lượng $6300\\ \\text{J}$ trong mỗi giây. Tính công suất của động cơ.",
    "image": null,
    "options": {
      "a": "$4725\\ \\text{W}$",
      "b": "$18900\\ \\text{W}$",
      "c": "$4960\\ \\text{W}$",
      "d": "$1575\\ \\text{W}$"
    },
    "answer": "d",
    "explanation": "Với $T_1 = 400\\ \\text{K}$, $T_2 = 300\\ \\text{K}$, hiệu suất $H = 1 - \\frac{300}{400} = 0{,}25$. Công suất động cơ: $P = H \\cdot \\frac{Q_1}{t} = 0{,}25 \\cdot 6300 = 1575\\ \\text{W}$. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "20.9",
    "topicId": "20",
    "examSlots": [
      "C23"
    ],
    "stem": "Một động cơ nhiệt lý tưởng làm việc theo chu trình Carnot, nhả cho nguồn lạnh $80\\%$ nhiệt lượng mà nó thu được từ nguồn nóng. Tính công mà động cơ sinh ra trong một chu trình, biết nhiệt lượng chất môi nhận được trong một chu trình là $1{,}5\\ \\text{kcal}$ ($1\\ \\text{cal} = 4{,}16\\ \\text{J}$).",
    "image": null,
    "options": {
      "a": "$1250\\ \\text{J}$",
      "b": "$5000\\ \\text{J}$",
      "c": "$3750\\ \\text{J}$",
      "d": "$1520\\ \\text{J}$"
    },
    "answer": "a",
    "explanation": "Vì $Q'_2 = 0{,}8Q_1$ nên công sinh ra $A = Q_1 - Q'_2 = 0{,}2Q_1 = 0{,}2 \\cdot 1500 \\cdot 4{,}16 = 1248\\ \\text{J} \\approx 1250\\ \\text{J}$. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "20.10",
    "topicId": "20",
    "examSlots": [
      "C22"
    ],
    "stem": "Một động cơ đốt trong thực hiện $120$ chu trình trong mỗi phút. Công suất của động cơ là $120\\ \\text{kW}$. Hiệu suất của động cơ là $40\\%$. Hãy tính nhiệt lượng nhận được từ nguồn nóng trong mỗi giây.",
    "image": null,
    "options": {
      "a": "$240\\ \\text{kJ}$",
      "b": "$300\\ \\text{kJ}$",
      "c": "$5\\ \\text{kJ}$",
      "d": "$600\\ \\text{kJ}$"
    },
    "answer": "b",
    "explanation": "Từ $H = \\frac{P}{Q_1/t}$, nhiệt lượng nhận được trong mỗi giây là $\\frac{Q_1}{t} = \\frac{P}{H} = \\frac{120\\ \\text{kW}}{0{,}4} = 300\\ \\text{kJ/s}$. Chọn B.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "20.11",
    "topicId": "20",
    "examSlots": [
      "C22"
    ],
    "stem": "Một động cơ đốt trong thực hiện $120$ chu trình trong mỗi phút. Công suất của động cơ là $120\\ \\text{W}$. Hiệu suất của động cơ là $40\\%$. Hãy tính xem trong mỗi chu trình thì nhiệt lượng thải ra ngoài là bao nhiêu?",
    "image": null,
    "options": {
      "a": "$360\\ \\text{J}$",
      "b": "$300\\ \\text{J}$",
      "c": "$90\\ \\text{J}$",
      "d": "$180\\ \\text{J}$"
    },
    "answer": "c",
    "explanation": "Tần số chu trình $f = \\frac{120}{60} = 2\\ \\text{chu trình/s} \\Rightarrow$ công mỗi chu trình $A = \\frac{120}{2} = 60\\ \\text{J}$. Nhiệt nhận $Q_1 = \\frac{A}{0{,}4} = 150\\ \\text{J} \\Rightarrow$ nhiệt thải $Q'_2 = Q_1 - A = 90\\ \\text{J}$. Chọn C.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "20.12",
    "topicId": "20",
    "examSlots": [
      "C23"
    ],
    "stem": "Một động cơ nhiệt Carnot làm việc với hai nguồn nhiệt có nhiệt độ $127^\\circ\\text{C}$ và $27^\\circ\\text{C}$. Trong mỗi chu trình, nguồn lạnh nhận được từ tác nhân một nhiệt lượng $7{,}5\\ \\text{kcal}$. Thời gian thực hiện một chu trình là $2\\ \\text{giây}$. Biết rằng cứ mỗi kilôgam nhiên liệu bị đốt cháy hoàn toàn thì cung cấp cho tác nhân một nhiệt lượng là $10^4\\ \\text{kcal}$. Tính lượng nhiên liệu tiêu thụ để chạy động cơ trong hai giờ.",
    "image": null,
    "options": {
      "a": "$1{,}8\\ \\text{kg}$",
      "b": "$1{,}2\\ \\text{kg}$",
      "c": "$3{,}6\\ \\text{kg}$",
      "d": "$7{,}2\\ \\text{kg}$"
    },
    "answer": "c",
    "explanation": "Chu trình Carnot có $\\frac{Q_1}{T_1} = \\frac{Q'_2}{T_2} \\Rightarrow Q_1 = 7{,}5 \\cdot \\frac{400}{300} = 10\\ \\text{kcal/chu trình}$. Trong $2\\ \\text{giờ} = 7200\\ \\text{s}$ có $N = \\frac{7200}{2} = 3600$ chu trình $\\Rightarrow Q_{\\text{tổng}} = 36000\\ \\text{kcal} \\Rightarrow m = \\frac{36000}{10^4} = 3{,}6\\ \\text{kg}$. Chọn C.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "20.13",
    "topicId": "20",
    "examSlots": [
      "C24"
    ],
    "stem": "Giả sử nhiệt dung riêng của nước là $C = 4200\\ \\text{J/(kg}\\cdot\\text{K)}$, không đổi. Tính độ biến thiên entropy của $5\\ \\text{kg}$ nước khi nó được đun nóng từ $20^\\circ\\text{C}$ đến $100^\\circ\\text{C}$.",
    "image": null,
    "options": {
      "a": "$\\Delta S = 29{,}2\\ \\text{kJ/K}$",
      "b": "$\\Delta S = -29{,}2\\ \\text{kJ/K}$",
      "c": "$\\Delta S = 33{,}8\\ \\text{kJ/K}$",
      "d": "$\\Delta S = -33{,}8\\ \\text{kJ/K}$"
    },
    "answer": "a",
    "explanation": "Theo công thức đúng (đổi sang Kelvin $T_1 = 293\\ \\text{K}$, $T_2 = 373\\ \\text{K}$): $\\Delta S = mC\\ln\\frac{T_2}{T_1} = 5 \\cdot 4200 \\cdot \\ln\\frac{373}{293} \\approx 5{,}07\\ \\text{kJ/K} > 0$. *(Lưu ý: Cả 4 phương án trong PDF gốc đều sai trị số — giữ đáp án A theo khóa PDF gốc vì đúng dấu dương.)*",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "20.14",
    "topicId": "20",
    "examSlots": [
      "C24"
    ],
    "stem": "Một lượng khí lí tưởng đơn nguyên tử thực hiện chu trình biến đổi như đồ thị hình 20.1. Biết $t_1 = 27^\\circ\\text{C}$; $V_1 = 5\\ \\text{lít}$; $t_3 = 127^\\circ\\text{C}$; $V_3 = 6\\ \\text{lít}$; ở điều kiện chuẩn, khối khí có thể tích $V_0 = 8{,}19\\ \\text{lít}$. Tính độ biến thiên entropy khi hệ biến đổi từ trạng thái $(1)$ sang $(2)$.",
    "image": "assets/hinh_20_1.png",
    "options": {
      "a": "$\\Delta S = 3{,}3\\ \\text{J/K}$",
      "b": "$\\Delta S = 4{,}7 \\cdot 10^{-3}\\ \\text{J/K}$",
      "c": "$\\Delta S = 0{,}47\\ \\text{J/K}$",
      "d": "$\\Delta S = 1{,}2\\ \\text{J/K}$"
    },
    "answer": "c",
    "explanation": "Quá trình $(1) \\to (2)$ đẳng tích ($i = 3$, $nR = \\frac{p_0 V_0}{T_0} \\approx 3{,}0\\ \\text{J/K}$, $T_1 = 300\\ \\text{K}$, $T_2 = \\frac{1000}{3}\\ \\text{K}$): $\\Delta S_{12} = \\frac{3}{2}nR\\ln\\frac{T_2}{T_1} = 1{,}5 \\cdot 3{,}0 \\cdot \\ln\\frac{10}{9} \\approx 0{,}47\\ \\text{J/K}$. Chọn C.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "20.15",
    "topicId": "20",
    "examSlots": [
      "C24"
    ],
    "stem": "Một lượng khí lí tưởng đơn nguyên tử thực hiện chu trình biến đổi như đồ thị hình 20.1. Biết $t_1 = 27^\\circ\\text{C}$; $V_1 = 5\\ \\text{lít}$; $t_3 = 127^\\circ\\text{C}$; $V_3 = 6\\ \\text{lít}$; ở điều kiện chuẩn, khối khí có thể tích $V_0 = 8{,}19\\ \\text{lít}$. Tính độ biến thiên entropy khi hệ biến đổi từ trạng thái $(2)$ sang $(3)$.",
    "image": "assets/hinh_20_1.png",
    "options": {
      "a": "$\\Delta S = 0{,}82\\ \\text{J/K}$",
      "b": "$\\Delta S = 0{,}47\\ \\text{J/K}$",
      "c": "$\\Delta S = 1{,}37\\ \\text{J/K}$",
      "d": "$\\Delta S = 1{,}2\\ \\text{J/K}$"
    },
    "answer": "c",
    "explanation": "Quá trình $(2) \\to (3)$ đẳng áp ($C_p = \\frac{5}{2}R$, $T_2 = \\frac{1000}{3}\\ \\text{K} \\to T_3 = 400\\ \\text{K}$): $\\Delta S_{23} = \\frac{5}{2}nR\\ln\\frac{T_3}{T_2} = 2{,}5 \\cdot 3{,}0 \\cdot \\ln\\frac{6}{5} \\approx 1{,}37\\ \\text{J/K}$. Chọn C.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "20.16",
    "topicId": "20",
    "examSlots": [
      "C24"
    ],
    "stem": "Một lượng khí lí tưởng đơn nguyên tử thực hiện chu trình biến đổi như đồ thị hình 20.1. Biết $t_1 = 27^\\circ\\text{C}$; $V_1 = 5\\ \\text{lít}$; $t_3 = 127^\\circ\\text{C}$; $V_3 = 6\\ \\text{lít}$; ở điều kiện chuẩn, khối khí có thể tích $V_0 = 8{,}19\\ \\text{lít}$. Tính độ biến thiên entropy khi hệ biến đổi từ trạng thái $(3)$ sang $(4)$.",
    "image": "assets/hinh_20_1.png",
    "options": {
      "a": "$\\Delta S = -0{,}47\\ \\text{J/K}$",
      "b": "$\\Delta S = 0{,}47\\ \\text{J/K}$",
      "c": "$\\Delta S = 0{,}78\\ \\text{J/K}$",
      "d": "$\\Delta S = -0{,}78\\ \\text{J/K}$"
    },
    "answer": "a",
    "explanation": "Quá trình $(3) \\to (4)$ đẳng tích ($T_3 = 400\\ \\text{K} \\to T_4 = 360\\ \\text{K}$): $\\Delta S_{34} = \\frac{3}{2}nR\\ln\\frac{T_4}{T_3} = 1{,}5 \\cdot 3{,}0 \\cdot \\ln\\frac{9}{10} \\approx -0{,}47\\ \\text{J/K}$. Chọn A.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "20.17",
    "topicId": "20",
    "examSlots": [
      "C24"
    ],
    "stem": "Một lượng khí lí tưởng đơn nguyên tử thực hiện chu trình biến đổi như đồ thị hình 20.1. Biết $t_1 = 27^\\circ\\text{C}$; $V_1 = 5\\ \\text{lít}$; $t_3 = 127^\\circ\\text{C}$; $V_3 = 6\\ \\text{lít}$; ở điều kiện chuẩn, khối khí có thể tích $V_0 = 8{,}19\\ \\text{lít}$. Tính độ biến thiên entropy khi hệ biến đổi từ trạng thái $(4)$ sang $(1)$.",
    "image": "assets/hinh_20_1.png",
    "options": {
      "a": "$\\Delta S = 0{,}47\\ \\text{J/K}$",
      "b": "$\\Delta S = -0{,}47\\ \\text{J/K}$",
      "c": "$\\Delta S = 1{,}37\\ \\text{J/K}$",
      "d": "$\\Delta S = -1{,}37\\ \\text{J/K}$"
    },
    "answer": "d",
    "explanation": "Quá trình $(4) \\to (1)$ đẳng áp ($T_4 = 360\\ \\text{K} \\to T_1 = 300\\ \\text{K}$): $\\Delta S_{41} = \\frac{5}{2}nR\\ln\\frac{T_1}{T_4} = 2{,}5 \\cdot 3{,}0 \\cdot \\ln\\frac{5}{6} \\approx -1{,}37\\ \\text{J/K}$ (đảm bảo $\\sum\\Delta S = 0$ cho cả chu trình). *(Lưu ý: PDF gốc in nhầm đề lặp lại “(3) sang (4)” của câu 20.16; theo đúng trình tự chu trình là từ (4) sang (1).)* Chọn D.",
    "difficulty": "vd",
    "source": "pdf"
  }
]);
})();
