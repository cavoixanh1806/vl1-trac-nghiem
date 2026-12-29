/* ==========================================================================
   Vật lý 1 — Nhóm câu hỏi bổ sung Đề Minh Họa (C1, C2, C25, C27, C28)
   20 câu hỏi đã kiểm chứng đáp án và lời giải KaTeX
   ========================================================================== */
(function () {
  'use strict';
  window.VL1_DATA = window.VL1_DATA || { topics: [], questions: [] };
  window.VL1_DATA.topics.push(...[
  {
    "id": "bo-sung-c1",
    "order": 21,
    "title": "Bổ sung C1: Sai số phép đo",
    "group": "bo-sung",
    "source": "de-minh-hoa"
  },
  {
    "id": "bo-sung-c2",
    "order": 22,
    "title": "Bổ sung C2: Thứ nguyên đại lượng",
    "group": "bo-sung",
    "source": "de-minh-hoa"
  },
  {
    "id": "bo-sung-c25",
    "order": 23,
    "title": "Bổ sung C25: Khí thực & Chất lỏng",
    "group": "bo-sung",
    "source": "de-minh-hoa"
  },
  {
    "id": "bo-sung-c27",
    "order": 24,
    "title": "Bổ sung C27: Dao động tắt dần & Cộng hưởng",
    "group": "bo-sung",
    "source": "de-minh-hoa"
  },
  {
    "id": "bo-sung-c28",
    "order": 25,
    "title": "Bổ sung C28: Hiệu ứng Doppler",
    "group": "bo-sung",
    "source": "de-minh-hoa"
  }
]);
  window.VL1_DATA.questions.push(...[
  {
    "id": "DMH-C1.1",
    "topicId": "bo-sung-c1",
    "examSlots": [
      "C1"
    ],
    "stem": "Một chiều dài đo được là $(50{,}0 \\pm 0{,}5)\\ \\text{cm}$. Sai số tương đối bằng bao nhiêu?",
    "image": null,
    "options": {
      "a": "$1\\%$",
      "b": "$10\\%$",
      "c": "$5\\%$",
      "d": "$0{,}1\\%$"
    },
    "answer": "a",
    "explanation": "Sai số tương đối: $\\varepsilon = \\frac{\\Delta l}{\\bar{l}} \\cdot 100\\% = \\frac{0{,}5}{50{,}0} \\cdot 100\\% = 1\\%$. Chọn A.",
    "difficulty": "cb",
    "source": "de-minh-hoa"
  },
  {
    "id": "DMH-C1.2",
    "topicId": "bo-sung-c1",
    "examSlots": [
      "C1"
    ],
    "stem": "Đo thời gian ba lần được $2{,}1\\ \\text{s}$, $2{,}2\\ \\text{s}$ và $2{,}3\\ \\text{s}$. Giá trị trung bình bằng bao nhiêu?",
    "image": null,
    "options": {
      "a": "$2{,}3\\ \\text{s}$",
      "b": "$2{,}0\\ \\text{s}$",
      "c": "$2{,}2\\ \\text{s}$",
      "d": "$2{,}1\\ \\text{s}$"
    },
    "answer": "c",
    "explanation": "Giá trị trung bình cộng: $\\bar{t} = \\frac{2{,}1 + 2{,}2 + 2{,}3}{3} = 2{,}2\\ \\text{s}$. Chọn C.",
    "difficulty": "cb",
    "source": "de-minh-hoa"
  },
  {
    "id": "DMH-C1.3",
    "topicId": "bo-sung-c1",
    "examSlots": [
      "C1"
    ],
    "stem": "Đo $g$ bằng con lắc đơn theo công thức $g = \\frac{4\\pi^2 l}{T^2}$. Sai số tương đối giới hạn của $l$ và $T$ lần lượt là $0{,}6\\%$ và $0{,}4\\%$. Theo xấp xỉ bậc nhất, sai số tương đối giới hạn của $g$ là bao nhiêu?",
    "image": null,
    "options": {
      "a": "$0{,}2\\%$",
      "b": "$1{,}4\\%$",
      "c": "$1{,}0\\%$",
      "d": "$0{,}8\\%$"
    },
    "answer": "b",
    "explanation": "Từ $g = 4\\pi^2 l T^{-2}$, lấy vi phân logarit: $\\frac{\\Delta g}{g} = \\frac{\\Delta l}{l} + 2\\frac{\\Delta T}{T} = 0{,}6\\% + 2 \\cdot 0{,}4\\% = 1{,}4\\%$. Chọn B.",
    "difficulty": "vd",
    "source": "de-minh-hoa"
  },
  {
    "id": "DMH-C1.4",
    "topicId": "bo-sung-c1",
    "examSlots": [
      "C1"
    ],
    "stem": "Khối lượng riêng của khối trụ được tính từ khối lượng $m$, đường kính $d$ và chiều cao $h$. Sai số tương đối giới hạn tương ứng là $0{,}5\\%$, $0{,}3\\%$ và $0{,}4\\%$. Theo xấp xỉ bậc nhất, sai số tương đối giới hạn của khối lượng riêng bằng bao nhiêu?",
    "image": null,
    "options": {
      "a": "$1{,}8\\%$",
      "b": "$0{,}7\\%$",
      "c": "$1{,}5\\%$",
      "d": "$1{,}2\\%$"
    },
    "answer": "c",
    "explanation": "Khối lượng riêng trụ: $\\rho = \\frac{m}{V} = \\frac{4m}{\\pi d^2 h} \\Rightarrow \\frac{\\Delta \\rho}{\\rho} = \\frac{\\Delta m}{m} + 2\\frac{\\Delta d}{d} + \\frac{\\Delta h}{h} = 0{,}5\\% + 2 \\cdot 0{,}3\\% + 0{,}4\\% = 1{,}5\\%$. Chọn C.",
    "difficulty": "vd",
    "source": "de-minh-hoa"
  },
  {
    "id": "DMH-C2.1",
    "topicId": "bo-sung-c2",
    "examSlots": [
      "C2"
    ],
    "stem": "Thứ nguyên của động lượng là gì?",
    "image": null,
    "options": {
      "a": "$ML^2T^{-2}$",
      "b": "$MLT^{-1}$",
      "c": "$MLT^{-2}$",
      "d": "$LT^{-1}$"
    },
    "answer": "b",
    "explanation": "Động lượng $\\vec{p} = m\\vec{v}$, nên $[p] = [m][v] = M \\cdot LT^{-1} = MLT^{-1}$. Chọn B.",
    "difficulty": "cb",
    "source": "de-minh-hoa"
  },
  {
    "id": "DMH-C2.2",
    "topicId": "bo-sung-c2",
    "examSlots": [
      "C2"
    ],
    "stem": "Thứ nguyên của áp suất là gì?",
    "image": null,
    "options": {
      "a": "$MLT^{-2}$",
      "b": "$ML^2T^{-2}$",
      "c": "$M^{-1}LT^{-2}$",
      "d": "$ML^{-1}T^{-2}$"
    },
    "answer": "d",
    "explanation": "Áp suất $p = \\frac{F}{S}$, nên $[p] = \\frac{[F]}{[S]} = \\frac{MLT^{-2}}{L^2} = ML^{-1}T^{-2}$. Chọn D.",
    "difficulty": "cb",
    "source": "de-minh-hoa"
  },
  {
    "id": "DMH-C2.3",
    "topicId": "bo-sung-c2",
    "examSlots": [
      "C2"
    ],
    "stem": "Lực cản có dạng $F = k\\rho A v^2$, với $\\rho$ là khối lượng riêng và $A$ là diện tích. Nếu thay $v^2$ bằng $v^3$ mà vẫn giữ $F$, $\\rho$, $A$ cùng thứ nguyên cũ, hệ số mới có thứ nguyên nào?",
    "image": null,
    "options": {
      "a": "$L/T$",
      "b": "$T^2/L^2$",
      "c": "$T/L$",
      "d": "$1$"
    },
    "answer": "c",
    "explanation": "Vì $k$ ban đầu không thứ nguyên ($[k] = 1$), khi thay $v^2 \\to v^3$ ta cần $[k'][v] = 1 \\Rightarrow [k'] = [v]^{-1} = T/L$. Chọn C.",
    "difficulty": "vd",
    "source": "de-minh-hoa"
  },
  {
    "id": "DMH-C2.4",
    "topicId": "bo-sung-c2",
    "examSlots": [
      "C2"
    ],
    "stem": "Từ khối lượng riêng $\\rho$, gia tốc trọng trường $g$ và hệ số căng mặt ngoài $\\sigma$, tổ hợp nào có thứ nguyên chiều dài?",
    "image": null,
    "options": {
      "a": "$\\dfrac{\\sigma}{\\rho g}$",
      "b": "$\\sqrt{\\dfrac{\\sigma}{\\rho g}}$",
      "c": "$\\sqrt{\\dfrac{\\rho g}{\\sigma}}$",
      "d": "$\\dfrac{\\sigma\\rho}{g}$"
    },
    "answer": "b",
    "explanation": "Ta có $[\\sigma] = [F/l] = MT^{-2}$, $[\\rho] = ML^{-3}$, $[g] = LT^{-2} \\Rightarrow \\left[\\frac{\\sigma}{\\rho g}\\right] = \\frac{MT^{-2}}{ML^{-2}T^{-2}} = L^2$. Suy ra $\\sqrt{\\frac{\\sigma}{\\rho g}}$ có thứ nguyên chiều dài $L$. Chọn B.",
    "difficulty": "vd",
    "source": "de-minh-hoa"
  },
  {
    "id": "DMH-C25.1",
    "topicId": "bo-sung-c25",
    "examSlots": [
      "C25"
    ],
    "stem": "Trong phương trình van der Waals, tham số $a$ biểu thị ảnh hưởng nào?",
    "image": null,
    "options": {
      "a": "Thể tích riêng hữu hạn của các phân tử",
      "b": "Lực hút giữa các phân tử",
      "c": "Nhiệt dung phân tử",
      "d": "Khối lượng mol"
    },
    "answer": "b",
    "explanation": "Trong phương trình van der Waals $\\left(p + \\frac{a}{V^2}\\right)(V - b) = RT$, số hạng nội áp $\\frac{a}{V^2}$ (với tham số $a$) đặc trưng cho lực hút giữa các phân tử khí. Chọn B.",
    "difficulty": "cb",
    "source": "de-minh-hoa"
  },
  {
    "id": "DMH-C25.2",
    "topicId": "bo-sung-c25",
    "examSlots": [
      "C25"
    ],
    "stem": "Với một mol khí van der Waals, số hạng $V - b$ tính đến yếu tố nào?",
    "image": null,
    "options": {
      "a": "Năng lượng hút giữa các phân tử",
      "b": "Độ dẫn nhiệt của thành bình",
      "c": "Tốc độ căn quân phương",
      "d": "Thể tích loại trừ do kích thước hữu hạn của phân tử"
    },
    "answer": "d",
    "explanation": "Tham số $b$ là cộng tích (thể tích bị chiếm chỗ/loại trừ) do kích thước hữu hạn của các phân tử, nên thể tích tự do thực sự mà phân tử chuyển động là $V - b$. Chọn D.",
    "difficulty": "cb",
    "source": "de-minh-hoa"
  },
  {
    "id": "DMH-C25.3",
    "topicId": "bo-sung-c25",
    "examSlots": [
      "C25"
    ],
    "stem": "Giọt lỏng bán kính $r$ và bong bóng xà phòng bán kính $2r$ cùng có hệ số căng mặt ngoài $\\sigma$. Màng xà phòng rất mỏng. Tỉ số độ chênh áp trong–ngoài của giọt so với bong bóng bằng bao nhiêu?",
    "image": null,
    "options": {
      "a": "$4$",
      "b": "$2$",
      "c": "$\\dfrac{1}{2}$",
      "d": "$1$"
    },
    "answer": "d",
    "explanation": "Giọt lỏng có $1$ mặt cầu nên $\\Delta p_{\\text{giọt}} = \\frac{2\\sigma}{r}$; bong bóng xà phòng có $2$ mặt cầu bán kính $2r$ nên $\\Delta p_{\\text{bóng}} = \\frac{4\\sigma}{2r} = \\frac{2\\sigma}{r}$. Tỉ số $\\frac{\\Delta p_{\\text{giọt}}}{\\Delta p_{\\text{bóng}}} = 1$. Chọn D.",
    "difficulty": "vd",
    "source": "de-minh-hoa"
  },
  {
    "id": "DMH-C25.4",
    "topicId": "bo-sung-c25",
    "examSlots": [
      "C25"
    ],
    "stem": "Hai ống mao dẫn cùng bán kính đặt trong cùng chất lỏng ở cùng nhiệt độ. Góc tiếp xúc lần lượt là $0^\\circ$ và $60^\\circ$. Tỉ số chiều cao dâng $\\dfrac{h_1}{h_2}$ bằng bao nhiêu?",
    "image": null,
    "options": {
      "a": "$\\dfrac{1}{2}$",
      "b": "$1$",
      "c": "$\\sqrt{3}$",
      "d": "$2$"
    },
    "answer": "d",
    "explanation": "Theo công thức Jurin $h = \\frac{2\\sigma\\cos\\theta}{\\rho g r}$, vì $\\sigma, \\rho, g, r$ như nhau nên $\\frac{h_1}{h_2} = \\frac{\\cos 0^\\circ}{\\cos 60^\\circ} = \\frac{1}{0{,}5} = 2$. Chọn D.",
    "difficulty": "vd",
    "source": "de-minh-hoa"
  },
  {
    "id": "DMH-C27.1",
    "topicId": "bo-sung-c27",
    "examSlots": [
      "C27"
    ],
    "stem": "Biên độ dao động tắt dần giảm chủ yếu do nguyên nhân nào?",
    "image": null,
    "options": {
      "a": "Khối lượng vật luôn giảm",
      "b": "Lực cản làm tiêu hao cơ năng",
      "c": "Trọng lực liên tục tăng",
      "d": "Độ cứng lò xo luôn tăng"
    },
    "answer": "b",
    "explanation": "Trong dao động tắt dần, lực cản (ma sát) luôn sinh công âm chuyển hóa cơ năng thành nhiệt năng nên biên độ giảm dần theo thời gian. Chọn B.",
    "difficulty": "cb",
    "source": "de-minh-hoa"
  },
  {
    "id": "DMH-C27.2",
    "topicId": "bo-sung-c27",
    "examSlots": [
      "C27"
    ],
    "stem": "Một hệ có lực cản nhỏ chịu lực cưỡng bức tuần hoàn. Biên độ đạt cực đại khi tần số cưỡng bức ở đâu?",
    "image": null,
    "options": {
      "a": "Lớn tùy ý",
      "b": "Bằng không",
      "c": "Gần gấp đôi tần số riêng trong mọi trường hợp",
      "d": "Gần tần số riêng của hệ"
    },
    "answer": "d",
    "explanation": "Hiện tượng cộng hưởng cơ xảy ra khi tần số của ngoại lực cưỡng bức tiến gần bằng tần số dao động riêng của hệ, làm biên độ dao động đạt cực đại. Chọn D.",
    "difficulty": "cb",
    "source": "de-minh-hoa"
  },
  {
    "id": "DMH-C27.3",
    "topicId": "bo-sung-c27",
    "examSlots": [
      "C27"
    ],
    "stem": "Biên độ dao động tắt dần yếu sau $5$ chu kỳ còn $80\\%$. Sau $10$ chu kỳ, cơ năng tại điểm biên còn khoảng bao nhiêu phần trăm ban đầu? Giả sử bao biên giảm theo hàm mũ.",
    "image": null,
    "options": {
      "a": "$16\\%$",
      "b": "$80\\%$",
      "c": "$64\\%$",
      "d": "$41\\%$"
    },
    "answer": "d",
    "explanation": "Bao biên giảm theo hàm mũ nên sau $5$ chu kỳ $A_5 = 0{,}8A_0 \\Rightarrow$ sau $10$ chu kỳ $A_{10} = 0{,}8^2 A_0 = 0{,}64A_0$. Vì cơ năng $E \\propto A^2$ nên $\\frac{E_{10}}{E_0} = 0{,}64^2 = 0{,}4096 \\approx 41\\%$. Chọn D.",
    "difficulty": "vd",
    "source": "de-minh-hoa"
  },
  {
    "id": "DMH-C27.4",
    "topicId": "bo-sung-c27",
    "examSlots": [
      "C27"
    ],
    "stem": "Hệ cưỡng bức tuyến tính thỏa $x'' + 2\\beta x' + \\omega_0^2 x = f\\cos(\\omega t)$, với $0 < \\beta \\ll \\omega_0$. Tại cùng biên độ lực, tần số góc để biên độ li độ cực đại so với $\\omega_0$ thế nào?",
    "image": null,
    "options": {
      "a": "Nhỏ hơn $\\omega_0$ và tiến gần $\\omega_0$ khi $\\beta$ giảm",
      "b": "Lớn hơn $\\omega_0$ và tăng khi $\\beta$ giảm",
      "c": "Luôn bằng $\\omega_0$ với mọi $\\beta$",
      "d": "Bằng $\\beta$ khi $\\beta$ rất nhỏ"
    },
    "answer": "a",
    "explanation": "Biên độ cưỡng bức $A(\\omega) = \\frac{f}{\\sqrt{(\\omega_0^2 - \\omega^2)^2 + 4\\beta^2\\omega^2}}$ đạt cực đại khi $\\omega_{\\text{ch}} = \\sqrt{\\omega_0^2 - 2\\beta^2} < \\omega_0$, và $\\omega_{\\text{ch}} \\to \\omega_0$ khi $\\beta \\to 0$. Chọn A.",
    "difficulty": "vd",
    "source": "de-minh-hoa"
  },
  {
    "id": "DMH-C28.1",
    "topicId": "bo-sung-c28",
    "examSlots": [
      "C28"
    ],
    "stem": "Nguồn âm đứng yên phát tần số $680\\ \\text{Hz}$. Người nghe tiến lại gần nguồn với tốc độ $5\\ \\text{m/s}$ trong không khí đứng yên. Lấy tốc độ âm $c = 340\\ \\text{m/s}$. Tần số nghe được bằng bao nhiêu?",
    "image": null,
    "options": {
      "a": "$690\\ \\text{Hz}$",
      "b": "$680\\ \\text{Hz}$",
      "c": "$700\\ \\text{Hz}$",
      "d": "$670\\ \\text{Hz}$"
    },
    "answer": "a",
    "explanation": "Nguồn đứng yên ($v_s = 0$), người nghe tiến lại gần ($v_o = 5\\ \\text{m/s}$): $f' = f\\frac{c + v_o}{c} = 680 \\cdot \\frac{340 + 5}{340} = 690\\ \\text{Hz}$. Chọn A.",
    "difficulty": "cb",
    "source": "de-minh-hoa"
  },
  {
    "id": "DMH-C28.2",
    "topicId": "bo-sung-c28",
    "examSlots": [
      "C28"
    ],
    "stem": "Nguồn âm $500\\ \\text{Hz}$ tiến về người nghe đứng yên với tốc độ $34\\ \\text{m/s}$. Tốc độ âm trong không khí đứng yên là $340\\ \\text{m/s}$. Tần số nghe được gần nhất với giá trị nào?",
    "image": null,
    "options": {
      "a": "$500\\ \\text{Hz}$",
      "b": "$455\\ \\text{Hz}$",
      "c": "$450\\ \\text{Hz}$",
      "d": "$556\\ \\text{Hz}$"
    },
    "answer": "d",
    "explanation": "Nguồn tiến lại gần ($v_s = 34\\ \\text{m/s}$), người nghe đứng yên ($v_o = 0$): $f' = f\\frac{c}{c - v_s} = 500 \\cdot \\frac{340}{340 - 34} \\approx 555{,}6 \\approx 556\\ \\text{Hz}$. Chọn D.",
    "difficulty": "cb",
    "source": "de-minh-hoa"
  },
  {
    "id": "DMH-C28.3",
    "topicId": "bo-sung-c28",
    "examSlots": [
      "C28"
    ],
    "stem": "Nguồn âm tiến về người nghe với tốc độ $20\\ \\text{m/s}$. Người nghe chạy cùng chiều nguồn, ra xa nguồn với tốc độ $10\\ \\text{m/s}$. Không khí đứng yên, $c = 340\\ \\text{m/s}$, $f = 640\\ \\text{Hz}$. Tần số nghe được bằng bao nhiêu?",
    "image": null,
    "options": {
      "a": "$700\\ \\text{Hz}$",
      "b": "$680\\ \\text{Hz}$",
      "c": "$660\\ \\text{Hz}$",
      "d": "$620\\ \\text{Hz}$"
    },
    "answer": "c",
    "explanation": "Nguồn tiến lại gần ($v_s = 20\\ \\text{m/s}$, dấu trừ ở mẫu), người nghe chạy ra xa ($v_o = 10\\ \\text{m/s}$, dấu trừ ở tử): $f' = f\\frac{c - v_o}{c - v_s} = 640 \\cdot \\frac{340 - 10}{340 - 20} = 660\\ \\text{Hz}$. Chọn C.",
    "difficulty": "vd",
    "source": "de-minh-hoa"
  },
  {
    "id": "DMH-C28.4",
    "topicId": "bo-sung-c28",
    "examSlots": [
      "C28"
    ],
    "stem": "Máy phát và thu âm đứng yên cạnh nhau. Một tấm phản xạ tiến thẳng về máy với tốc độ $10\\ \\text{m/s}$. Không khí đứng yên, $c = 340\\ \\text{m/s}$, tần số phát $660\\ \\text{Hz}$. Tần số âm phản xạ máy thu được bằng bao nhiêu?",
    "image": null,
    "options": {
      "a": "$700\\ \\text{Hz}$",
      "b": "$640\\ \\text{Hz}$",
      "c": "$680\\ \\text{Hz}$",
      "d": "$620\\ \\text{Hz}$"
    },
    "answer": "a",
    "explanation": "Hiệu ứng Doppler kép qua tấm phản xạ tiến lại gần với tốc độ $v = 10\\ \\text{m/s}$: $f' = f\\frac{c + v}{c - v} = 660 \\cdot \\frac{340 + 10}{340 - 10} = 660 \\cdot \\frac{350}{330} = 700\\ \\text{Hz}$. Chọn A.",
    "difficulty": "vd",
    "source": "de-minh-hoa"
  }
]);
})();
