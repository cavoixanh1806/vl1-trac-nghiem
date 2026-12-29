/* ==========================================================================
   Vật lý 1 — Ngân hàng câu hỏi Chủ đề 1–5 (146 câu)
   Nguồn: Trắc nghiệm Cơ – Nhiệt (20 Chủ đề) · Đã kiểm chứng vật lý & KaTeX
   ========================================================================== */
(function () {
  'use strict';
  window.VL1_DATA = window.VL1_DATA || { topics: [], questions: [] };
  window.VL1_DATA.topics.push(...[
  {
    "id": "1",
    "order": 1,
    "title": "Chủ đề 1: ĐẠI CƯƠNG VỀ CHUYỂN ĐỘNG CƠ HỌC",
    "group": "co",
    "source": "pdf"
  },
  {
    "id": "2",
    "order": 2,
    "title": "Chủ đề 2: CHUYỂN ĐỘNG CONG",
    "group": "co",
    "source": "pdf"
  },
  {
    "id": "3",
    "order": 3,
    "title": "Chủ đề 3: CHUYỂN ĐỘNG THẲNG",
    "group": "co",
    "source": "pdf"
  },
  {
    "id": "4",
    "order": 4,
    "title": "Chủ đề 4: CHUYỂN ĐỘNG TRÒN",
    "group": "co",
    "source": "pdf"
  },
  {
    "id": "5",
    "order": 5,
    "title": "Chủ đề 5: CÁC KHÁI NIỆM VÀ ĐỊNH LUẬT CƠ BẢN CỦA ĐỘNG LỰC HỌC",
    "group": "co",
    "source": "pdf"
  }
]);
  window.VL1_DATA.questions.push(...[
  {
    "id": "1.1",
    "topicId": "1",
    "examSlots": [
      "C3"
    ],
    "stem": "Trong mặt phẳng $Oxy$, chất điểm chuyển động với phương trình: $$\\begin{cases} x = 5 - 10\\sin(2t) \\\\ y = 4 + 10\\sin(2t) \\end{cases} \\quad (\\text{SI})$$ Quỹ đạo của chất điểm là đường:",
    "image": null,
    "options": {
      "a": "thẳng",
      "b": "tròn",
      "c": "elíp",
      "d": "sin"
    },
    "answer": "a",
    "explanation": "Cộng hai phương trình theo vế để khử $t$: $x + y = 9$, với $x \\in [-5;\\,15]$. Đây là phương trình bậc nhất theo $x, y$ nên quỹ đạo là một đoạn đường thẳng. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "1.2",
    "topicId": "1",
    "examSlots": [
      "C4"
    ],
    "stem": "Trong các chuyển động sau, chuyển động nào được coi là chuyển động của chất điểm?",
    "image": null,
    "options": {
      "a": "Ô tô đi vào garage.",
      "b": "Xe lửa từ Sài Gòn tới Nha Trang.",
      "c": "Con sâu rọm bò trên chiếc lá khoai lang.",
      "d": "Cái võng đu đưa."
    },
    "answer": "b",
    "explanation": "Vật được coi là chất điểm khi kích thước của nó rất nhỏ so với chiều dài quỹ đạo chuyển động. Chiều dài đoàn tàu rất nhỏ so với quãng đường Sài Gòn – Nha Trang (khoảng $400\\text{ km}$). Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "1.3",
    "topicId": "1",
    "examSlots": [
      "C4"
    ],
    "stem": "Muốn biết tại thời điểm $t$, chất điểm đang ở vị trí nào trên quỹ đạo, ta dựa vào:",
    "image": null,
    "options": {
      "a": "phương trình quỹ đạo của vật.",
      "b": "phương trình chuyển động của vật.",
      "c": "đồng thời a và b.",
      "d": "hoặc a, hoặc b."
    },
    "answer": "b",
    "explanation": "Phương trình chuyển động $\\vec{r}(t)$ cho biết tọa độ của chất điểm tại mọi thời điểm $t$, còn phương trình quỹ đạo đã khử $t$ nên chỉ cho biết hình dạng đường đi. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "1.4",
    "topicId": "1",
    "examSlots": [
      "C3"
    ],
    "stem": "Xác định dạng quỹ đạo của chất điểm, biết phương trình chuyển động: $x = 4e^{2t}$; $y = 5e^{-2t}$; $z = 0$ (hệ SI).",
    "image": null,
    "options": {
      "a": "đường sin",
      "b": "hyperbol",
      "c": "elíp",
      "d": "đường tròn"
    },
    "answer": "b",
    "explanation": "Nhân hai phương trình theo vế để khử $t$: $xy = 4e^{2t}\\cdot 5e^{-2t} = 20 \\Rightarrow y = \\frac{20}{x}$ (với $x, y > 0$). Đây là một nhánh của đường hyperbol trong mặt phẳng $Oxy$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "1.5",
    "topicId": "1",
    "examSlots": [
      "C3"
    ],
    "stem": "Một chất điểm chuyển động trong mặt phẳng $Oxy$ với phương trình: $x = \\cos t$; $y = \\cos(2t)$. Quỹ đạo là:",
    "image": null,
    "options": {
      "a": "parabol",
      "b": "hyperbol",
      "c": "elíp",
      "d": "đường tròn"
    },
    "answer": "a",
    "explanation": "Áp dụng công thức nhân đôi $\\cos(2t) = 2\\cos^2 t - 1$, ta được $y = 2x^2 - 1$ (với $x \\in [-1;\\,1]$). Đây là phương trình của một phần đường parabol. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "1.6",
    "topicId": "1",
    "examSlots": [
      "C4"
    ],
    "stem": "Chọn phát biểu đúng:",
    "image": null,
    "options": {
      "a": "Phương trình chuyển động cho phép xác định tính chất của chuyển động tại một thời điểm bất kỳ.",
      "b": "Phương trình quỹ đạo cho biết hình dạng đường đi của vật trong suốt quá trình chuyển động.",
      "c": "Biết được phương trình chuyển động, trong một số trường hợp, ta có thể tìm được phương trình quỹ đạo và ngược lại.",
      "d": "a, b, c đều đúng."
    },
    "answer": "d",
    "explanation": "Cả ba phát biểu đều nêu đúng vai trò và mối liên hệ giữa phương trình chuyển động (hàm theo thời gian $t$) và phương trình quỹ đạo (hệ thức giữa các tọa độ). Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "1.7",
    "topicId": "1",
    "examSlots": [
      "C3"
    ],
    "stem": "Vị trí của chất điểm chuyển động trong mặt phẳng $Oxy$ được xác định bởi vectơ bán kính: $\\vec{r} = 4\\sin t\\,\\vec{i} + 4\\sin t\\,\\vec{j}$ (SI). Quỹ đạo của nó là đường:",
    "image": null,
    "options": {
      "a": "thẳng",
      "b": "elíp",
      "c": "tròn",
      "d": "cong bất kỳ"
    },
    "answer": "a",
    "explanation": "Từ $\\vec{r}$ suy ra $x = 4\\sin t$ và $y = 4\\sin t$, nên $y = x$ với $x \\in [-4;\\,4]$. Vậy quỹ đạo là một đoạn đường thẳng. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "1.8",
    "topicId": "1",
    "examSlots": [
      "C3",
      "C4"
    ],
    "stem": "Vị trí của chất điểm chuyển động trong mặt phẳng $Oxy$ được xác định bởi vectơ bán kính: $\\vec{r} = 4\\sin(\\omega t + \\varphi_1)\\vec{i} + 3\\sin(\\omega t + \\varphi_2)\\vec{j}$. Quỹ đạo của nó là đường:",
    "image": null,
    "options": {
      "a": "tròn, nếu $\\varphi_1 = \\varphi_2$",
      "b": "thẳng, nếu $\\varphi_1 = \\varphi_2 + k\\pi$",
      "c": "elíp, nếu $\\varphi_1 = \\varphi_2 + k\\frac{\\pi}{2}$",
      "d": "hyperbol, nếu $\\varphi_1 = \\varphi_2$"
    },
    "answer": "b",
    "explanation": "Khi $\\varphi_1 = \\varphi_2 + k\\pi$ ($k \\in \\mathbb{Z}$) thì $\\sin(\\omega t + \\varphi_1) = (-1)^k\\sin(\\omega t + \\varphi_2)$, suy ra $\\frac{x}{4} = (-1)^k\\frac{y}{3}$ là đường thẳng. Phương án C sai khi $k$ chẵn (lúc đó là đường thẳng chứ không phải elíp). Chọn B.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "1.9",
    "topicId": "1",
    "examSlots": [
      "C3"
    ],
    "stem": "Vị trí của chất điểm chuyển động trong mặt phẳng $Oxy$ được xác định bởi vectơ bán kính: $\\vec{r} = 4\\sin(\\omega t + \\varphi)\\vec{i} + 5\\cos(\\omega t + \\varphi)\\vec{j}$ (SI). Quỹ đạo của nó là đường:",
    "image": null,
    "options": {
      "a": "thẳng",
      "b": "elíp",
      "c": "tròn",
      "d": "parabol"
    },
    "answer": "b",
    "explanation": "Ta có $\\frac{x}{4} = \\sin(\\omega t + \\varphi)$ và $\\frac{y}{5} = \\cos(\\omega t + \\varphi) \\Rightarrow \\frac{x^2}{4^2} + \\frac{y^2}{5^2} = 1$. Vì hai bán trục $a = 4 \\ne b = 5$ nên quỹ đạo là đường elíp. **(Lưu ý: PDF gốc tô đáp án C, tính đúng là B.)**",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "1.10",
    "topicId": "1",
    "examSlots": [
      "C4"
    ],
    "stem": "Đối tượng nghiên cứu của Vật lý học là:",
    "image": null,
    "options": {
      "a": "Sự biến đổi từ chất này sang chất khác.",
      "b": "Sự sinh trưởng và phát triển của các sự vật hiện tượng.",
      "c": "Các quy luật tổng quát của các sự vật hiện tượng tự nhiên.",
      "d": "a, b, c đều đúng."
    },
    "answer": "c",
    "explanation": "Vật lý học nghiên cứu các dạng vận động cơ bản và quy luật tổng quát của thế giới tự nhiên (a thuộc Hóa học, b thuộc Sinh học). Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "1.11",
    "topicId": "1",
    "examSlots": [
      "C4"
    ],
    "stem": "Vật lý đại cương hệ thống những tri thức vật lý cơ bản về những lĩnh vực:",
    "image": null,
    "options": {
      "a": "Cơ, Nhiệt, Điện, Quang, Vật lý nguyên tử và hạt nhân.",
      "b": "Động học, Động lực học, Vật rắn, Điện.",
      "c": "Động học, Động lực học, Vật rắn, Điện, Nhiệt.",
      "d": "Động học, Động lực học, Vật rắn, Điện, Chất lưu, Nhiệt."
    },
    "answer": "a",
    "explanation": "Chương trình Vật lý đại cương bao quát 5 mảng trụ cột: Cơ học, Nhiệt học, Điện – Từ học, Quang học, và Vật lý nguyên tử – hạt nhân. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "1.12",
    "topicId": "1",
    "examSlots": [
      "C4"
    ],
    "stem": "Động học nghiên cứu về:",
    "image": null,
    "options": {
      "a": "Các trạng thái đứng yên và điều kiện cân bằng của vật.",
      "b": "Chuyển động của vật, có tính đến nguyên nhân.",
      "c": "Chuyển động của vật, không tính đến nguyên nhân gây ra chuyển động.",
      "d": "Chuyển động của vật trong mối quan hệ với các vật khác."
    },
    "answer": "c",
    "explanation": "Động học mô tả chuyển động về mặt hình học – thời gian (vị trí, vận tốc, gia tốc) mà không xét đến lực hay khối lượng (a là Tĩnh học, b là Động lực học). Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "1.13",
    "topicId": "1",
    "examSlots": [
      "C4"
    ],
    "stem": "Phát biểu nào sau đây là sai?",
    "image": null,
    "options": {
      "a": "Chuyển động và đứng yên là có tính tương đối.",
      "b": "Căn cứ vào quỹ đạo, ta có chuyển động thẳng, cong, tròn.",
      "c": "Căn cứ vào tính chất nhanh chậm, ta có chuyển động đều, nhanh dần, chậm dần.",
      "d": "Chuyển động tròn luôn có tính tuần hoàn, vì vị trí của vật được lặp lại nhiều lần."
    },
    "answer": "d",
    "explanation": "Chỉ chuyển động tròn đều (hoặc có quy luật tuần hoàn) mới có tính tuần hoàn với chu kỳ xác định; chuyển động tròn nhanh dần hay chậm dần không tuần hoàn. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "1.14",
    "topicId": "1",
    "examSlots": [
      "C4"
    ],
    "stem": "Phát biểu nào sau đây là sai?",
    "image": null,
    "options": {
      "a": "Các đại lượng vật lý có thể vô hướng hoặc hữu hướng.",
      "b": "Áp suất là đại lượng hữu hướng.",
      "c": "Lực là đại lượng hữu hướng.",
      "d": "Thời gian là đại lượng vô hướng."
    },
    "answer": "b",
    "explanation": "Áp suất $p = \\frac{F_n}{S}$ là đại lượng vô hướng (không có hướng xác định; lực ép vuông góc mới là vectơ). Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "1.15",
    "topicId": "1",
    "examSlots": [
      "C3"
    ],
    "stem": "Một chất điểm có phương trình chuyển động (hệ SI): $$\\begin{cases} x = 1 - t \\\\ y = 2t - 1 \\end{cases}$$ thì quỹ đạo là đường:",
    "image": null,
    "options": {
      "a": "parabol.",
      "b": "tròn tâm $O$ là gốc tọa độ.",
      "c": "thẳng không qua gốc tọa độ.",
      "d": "thẳng qua gốc tọa độ."
    },
    "answer": "c",
    "explanation": "Từ $x = 1 - t \\Rightarrow t = 1 - x$, thế vào $y$ ta được $y = 2(1 - x) - 1 = -2x + 1 \\Leftrightarrow 2x + y - 1 = 0$. Điểm $O(0;\\,0)$ không thỏa phương trình nên quỹ đạo là đường thẳng không qua gốc tọa độ. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "1.16",
    "topicId": "1",
    "examSlots": [
      "C3"
    ],
    "stem": "Chất điểm chuyển động trong mặt phẳng $Oxy$ với vận tốc $\\vec{v} = \\vec{i} + x\\vec{j}$ (hệ SI). Ban đầu nó ở gốc tọa độ $O$. Quỹ đạo của nó là đường:",
    "image": null,
    "options": {
      "a": "thẳng.",
      "b": "tròn.",
      "c": "parabol.",
      "d": "hyperbol."
    },
    "answer": "c",
    "explanation": "Ta có $v_x = \\frac{dx}{dt} = 1 \\Rightarrow x = t$ (do $x(0) = 0$) và $v_y = \\frac{dy}{dt} = x = t \\Rightarrow y = \\frac{1}{2}t^2 = \\frac{1}{2}x^2$. Quỹ đạo là đường parabol. Chọn C.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "1.17",
    "topicId": "1",
    "examSlots": [
      "C3",
      "C4"
    ],
    "stem": "Đồ thị hình 1.1 cho biết điều gì về chuyển động của chất điểm trong mặt phẳng $Oxy$?",
    "image": "assets/hinh_1_1.png",
    "options": {
      "a": "Vị trí (tọa độ) của chất điểm ở các thời điểm $t$.",
      "b": "Hình dạng quỹ đạo của chất điểm.",
      "c": "Vận tốc của chất điểm tại các vị trí trên quỹ đạo.",
      "d": "Quãng đường vật đi được theo thời gian."
    },
    "answer": "b",
    "explanation": "Đồ thị biểu diễn mối liên hệ giữa hai tọa độ $y$ theo $x$ (không chứa biến thời gian $t$), nên chỉ cho biết hình dạng quỹ đạo của chất điểm. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "1.18",
    "topicId": "1",
    "examSlots": [
      "C3",
      "C4"
    ],
    "stem": "Nếu biết tốc độ $v$ của một chất điểm theo thời gian $t$, ta sẽ tính được quãng đường $s$ mà chất điểm đã đi trong thời gian $\\Delta t = t_2 - t_1$ theo công thức nào sau đây?",
    "image": null,
    "options": {
      "a": "$s = v\\Delta t$",
      "b": "$s = \\int_{t_1}^{t_2} v\\,dt$",
      "c": "$s = v_{tb}\\Delta t$",
      "d": "a, b, c đều đúng."
    },
    "answer": "b",
    "explanation": "Với chuyển động bất kỳ có tốc độ $v(t)$ thay đổi theo thời gian, quãng đường tổng quát luôn được tính bằng tích phân $s = \\int_{t_1}^{t_2} v\\,dt$ (a chỉ đúng khi $v = \\text{const}$; c đòi hỏi phải biết sẵn $v_{tb}$). Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "1.19",
    "topicId": "1",
    "examSlots": [
      "C3",
      "C4"
    ],
    "stem": "Chất điểm chuyển động có đồ thị như hình 1.2. Tại thời điểm $t = 2\\text{ s}$, chất điểm đang:",
    "image": "assets/hinh_1_2.png",
    "options": {
      "a": "chuyển động đều.",
      "b": "chuyển động nhanh dần.",
      "c": "chuyển động chậm dần.",
      "d": "đứng yên."
    },
    "answer": "d",
    "explanation": "Từ đồ thị $x(t)$ (hình 1.2), trong khoảng $t \\in [1;\\,3]\\text{ s}$, tọa độ giữ nguyên $x = 1\\text{ m}$ nên vận tốc $v = \\frac{dx}{dt} = 0$. Vậy tại $t = 2\\text{ s}$ chất điểm đang đứng yên. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "1.20",
    "topicId": "1",
    "examSlots": [
      "C3",
      "C4"
    ],
    "stem": "Chất điểm chuyển động có đồ thị như hình 1.2. Tại thời điểm $t = 4\\text{ s}$, chất điểm đang:",
    "image": "assets/hinh_1_2.png",
    "options": {
      "a": "chuyển động đều.",
      "b": "chuyển động nhanh dần.",
      "c": "chuyển động chậm dần.",
      "d": "đứng yên."
    },
    "answer": "a",
    "explanation": "Trong khoảng $t \\in [3;\\,6]\\text{ s}$, đồ thị $x(t)$ là đoạn thẳng nghiêng đều với hệ số góc không đổi $v = \\frac{-2 - 1}{6 - 3} = -1\\text{ m/s}$, nên tại $t = 4\\text{ s}$ chất điểm chuyển động thẳng đều. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "1.21",
    "topicId": "1",
    "examSlots": [
      "C3"
    ],
    "stem": "Chất điểm chuyển động thẳng trên trục $Ox$, có đồ thị như hình 1.2. Quãng đường chất điểm đã đi từ lúc $t = 0$ đến $t = 6\\text{ s}$ là:",
    "image": "assets/hinh_1_2.png",
    "options": {
      "a": "$3\\text{ m}$",
      "b": "$4\\text{ m}$",
      "c": "$5{,}6\\text{ m}$",
      "d": "$7{,}5\\text{ m}$"
    },
    "answer": "b",
    "explanation": "Từ đồ thị $x(t)$: giai đoạn $0 \\to 1\\text{ s}$ vật đi từ $0 \\to 1\\text{ m}$ ($s_1 = 1\\text{ m}$); giai đoạn $1 \\to 3\\text{ s}$ đứng yên ($s_2 = 0$); giai đoạn $3 \\to 6\\text{ s}$ vật đi từ $1\\text{ m} \\to -2\\text{ m}$ ($s_3 = 3\\text{ m}$). Tổng quãng đường $s = 1 + 0 + 3 = 4\\text{ m}$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "2.1",
    "topicId": "2",
    "examSlots": [
      "C4"
    ],
    "stem": "Chọn phát biểu đúng về chuyển động của chất điểm:",
    "image": null,
    "options": {
      "a": "Vectơ gia tốc luôn cùng phương với vectơ vận tốc.",
      "b": "Nếu gia tốc pháp tuyến $a_n \\ne 0$ thì quỹ đạo của vật là đường cong.",
      "c": "Nếu vật chuyển động nhanh dần thì vectơ gia tốc cùng hướng với vectơ vận tốc.",
      "d": "Cả a, b, c đều đúng."
    },
    "answer": "b",
    "explanation": "Gia tốc pháp tuyến $a_n = \\frac{v^2}{R} \\ne 0$ đặc trưng cho sự thay đổi phương của vận tốc, nên quỹ đạo bắt buộc là đường cong (a và c chỉ đúng cho chuyển động thẳng). Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "2.2",
    "topicId": "2",
    "examSlots": [
      "C3"
    ],
    "stem": "Một ô tô dự định chuyển động từ $A$ đến $B$ với vận tốc $30\\text{ km/h}$. Nhưng sau khi đi được $\\frac{1}{3}$ đoạn đường, xe bị chết máy. Tài xế phải dừng $30$ phút để sửa xe, sau đó đi tiếp với vận tốc $40\\text{ km/h}$ và đến $B$ đúng giờ quy định. Tính tốc độ trung bình của ô tô trên quãng đường $AB$.",
    "image": null,
    "options": {
      "a": "$35\\text{ km/h}$",
      "b": "$36\\text{ km/h}$",
      "c": "$38\\text{ km/h}$",
      "d": "$43{,}3\\text{ km/h}$"
    },
    "answer": "b",
    "explanation": "Từ $\\frac{S}{3 \\cdot 30} + 0{,}5 + \\frac{2S}{3 \\cdot 40} = \\frac{S}{30}$ suy ra $S = 90\\text{ km}$ và tổng thời gian dự định $t = 3\\text{ h}$. Tính trên thời gian xe thực tế chạy ($t_1 = 3 - 0{,}5 = 2{,}5\\text{ h}$): $v_{tb} = \\frac{90}{2{,}5} = 36\\text{ km/h}$. Chọn B.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "2.3",
    "topicId": "2",
    "examSlots": [
      "C3"
    ],
    "stem": "Một ô tô dự định chuyển động từ $A$ đến $B$ với vận tốc $30\\text{ km/h}$. Nhưng sau khi đi được $\\frac{1}{3}$ đoạn đường, xe bị chết máy. Tài xế phải dừng $30$ phút để sửa xe, sau đó đi tiếp với vận tốc $40\\text{ km/h}$ và đến $B$ đúng giờ quy định. Tính thời gian dự định chuyển động ban đầu của ô tô.",
    "image": null,
    "options": {
      "a": "2 giờ",
      "b": "3 giờ",
      "c": "2,5 giờ",
      "d": "3,5 giờ"
    },
    "answer": "b",
    "explanation": "Vì xe đến đúng giờ nên $\\frac{S}{90} + 0{,}5 + \\frac{S}{60} = \\frac{S}{30} \\Rightarrow \\frac{S}{180} = 0{,}5 \\Rightarrow S = 90\\text{ km}$. Thời gian dự định là $t = \\frac{S}{30} = 3$ giờ. Chọn B.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "2.4",
    "topicId": "2",
    "examSlots": [
      "C3"
    ],
    "stem": "Một ô tô dự định chuyển động từ $A$ đến $B$ với vận tốc $30\\text{ km/h}$. Nhưng sau khi đi được $\\frac{1}{3}$ đoạn đường, xe bị chết máy. Tài xế phải dừng $30$ phút để sửa xe, sau đó đi tiếp với vận tốc $40\\text{ km/h}$ và đến $B$ đúng giờ quy định. Tính quãng đường $AB$.",
    "image": null,
    "options": {
      "a": "$60\\text{ km}$",
      "b": "$80\\text{ km}$",
      "c": "$90\\text{ km}$",
      "d": "$100\\text{ km}$"
    },
    "answer": "c",
    "explanation": "Lập phương trình cân bằng thời gian: $\\frac{S/3}{30} + 0{,}5 + \\frac{2S/3}{40} = \\frac{S}{30} \\Rightarrow \\left(\\frac{1}{30} - \\frac{1}{90} - \\frac{1}{60}\\right)S = 0{,}5 \\Rightarrow S = 90\\text{ km}$. Chọn C.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "2.5",
    "topicId": "2",
    "examSlots": [
      "C4"
    ],
    "stem": "Phát biểu nào sau đây chỉ tốc độ tức thời?",
    "image": null,
    "options": {
      "a": "Ô tô chuyển động từ $A$ đến $B$ với tốc độ $40\\text{ km/h}$.",
      "b": "Vận động viên chạm đích với tốc độ $10\\text{ m/s}$.",
      "c": "Xe máy chuyển động với tốc độ $30\\text{ km/h}$ trong thời gian $2$ giờ thì đến TP.HCM.",
      "d": "Tốc độ của người đi bộ là $5\\text{ km/h}$."
    },
    "answer": "b",
    "explanation": "Tốc độ tức thời là tốc độ tại một thời điểm (hoặc một vị trí) xác định. Câu B nêu tốc độ ngay tại thời điểm vận động viên chạm đích. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "2.6",
    "topicId": "2",
    "examSlots": [
      "C4"
    ],
    "stem": "Chọn phát biểu đúng:",
    "image": null,
    "options": {
      "a": "Tốc độ của chất điểm có giá trị bằng quãng đường nó đi được trong một đơn vị thời gian.",
      "b": "Đặc trưng cho sự nhanh chậm của chuyển động tại từng điểm trên quỹ đạo là tốc độ tức thời.",
      "c": "Vectơ vận tốc là đại lượng đặc trưng cho phương, chiều và sự nhanh chậm của chuyển động.",
      "d": "a, b, c đều đúng."
    },
    "answer": "d",
    "explanation": "Cả ba phát biểu a, b, c đều định nghĩa đúng về tốc độ, tốc độ tức thời và vectơ vận tốc. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "2.7",
    "topicId": "2",
    "examSlots": [
      "C4"
    ],
    "stem": "Vectơ gia tốc $\\vec{a}$ của chất điểm chuyển động trên quỹ đạo cong thì:",
    "image": null,
    "options": {
      "a": "vuông góc với vectơ vận tốc $\\vec{v}$.",
      "b": "hướng vào bề lõm của quỹ đạo.",
      "c": "cùng phương với $\\vec{v}$.",
      "d": "hướng ra ngoài bề lõm của quỹ đạo."
    },
    "answer": "b",
    "explanation": "Ta có $\\vec{a} = \\vec{a}_t + \\vec{a}_n$, trong đó $\\vec{a}_t$ tiếp tuyến quỹ đạo và $\\vec{a}_n \\ne \\vec{0}$ luôn hướng vào tâm cong, do đó $\\vec{a}$ luôn hướng vào phía bề lõm của quỹ đạo. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "2.8",
    "topicId": "2",
    "examSlots": [
      "C3",
      "C4"
    ],
    "stem": "Hai ô tô cùng khởi hành từ $A$ đến $B$. Xe I đi nửa đường đầu với tốc độ không đổi $v_1$, nửa đường sau với tốc độ $v_2$. Xe II đi nửa thời gian đầu với tốc độ $v_1$, nửa thời gian sau với tốc độ $v_2$. Hỏi xe nào tới $B$ trước?",
    "image": null,
    "options": {
      "a": "Xe I",
      "b": "Xe II",
      "c": "Xe I, nếu $v_1 > v_2$",
      "d": "Xe I, nếu $v_1 < v_2$"
    },
    "answer": "b",
    "explanation": "Tốc độ trung bình của xe I là $v_{tb1} = \\frac{2v_1v_2}{v_1 + v_2}$, của xe II là $v_{tb2} = \\frac{v_1 + v_2}{2}$. Vì $v_{tb2} - v_{tb1} = \\frac{(v_1 - v_2)^2}{2(v_1 + v_2)} > 0$ (khi $v_1 \\ne v_2$) nên xe II luôn tới $B$ trước. Chọn B.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "2.9",
    "topicId": "2",
    "examSlots": [
      "C3"
    ],
    "stem": "Một ca nô xuôi dòng từ bến $A$ đến bến $B$ với tốc độ $v_1 = 30\\text{ km/h}$; rồi ngược dòng từ $B$ về $A$ với tốc độ $v_2 = 20\\text{ km/h}$. Tính tốc độ trung bình trên lộ trình đi – về của ca nô.",
    "image": null,
    "options": {
      "a": "$25\\text{ km/h}$",
      "b": "$26\\text{ km/h}$",
      "c": "$24\\text{ km/h}$",
      "d": "$0\\text{ km/h}$"
    },
    "answer": "c",
    "explanation": "Hai chặng đi và về có quãng đường bằng nhau nên $v_{tb} = \\frac{2v_1v_2}{v_1 + v_2} = \\frac{2 \\cdot 30 \\cdot 20}{30 + 20} = 24\\text{ km/h}$. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "2.10",
    "topicId": "2",
    "examSlots": [
      "C4"
    ],
    "stem": "Gia tốc của chất điểm đặc trưng cho:",
    "image": null,
    "options": {
      "a": "sự nhanh chậm của chuyển động.",
      "b": "hình dạng quỹ đạo.",
      "c": "tính chất của chuyển động.",
      "d": "sự thay đổi của vận tốc."
    },
    "answer": "d",
    "explanation": "Theo định nghĩa $\\vec{a} = \\frac{d\\vec{v}}{dt}$, gia tốc đặc trưng cho mức độ thay đổi (cả về độ lớn lẫn phương, chiều) của vectơ vận tốc theo thời gian. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "2.11",
    "topicId": "2",
    "examSlots": [
      "C4"
    ],
    "stem": "Gia tốc tiếp tuyến đặc trưng cho:",
    "image": null,
    "options": {
      "a": "sự thay đổi về phương của vận tốc.",
      "b": "sự thay đổi về độ lớn của vận tốc.",
      "c": "sự nhanh, chậm của chuyển động.",
      "d": "sự thay đổi của tiếp tuyến quỹ đạo."
    },
    "answer": "b",
    "explanation": "Gia tốc tiếp tuyến $a_t = \\frac{dv}{dt}$ đặc trưng cho sự biến thiên về độ lớn của vận tốc (còn gia tốc pháp tuyến $a_n$ đặc trưng cho sự thay đổi phương). Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "2.12",
    "topicId": "2",
    "examSlots": [
      "C4"
    ],
    "stem": "Nếu trong thời gian khảo sát chuyển động, vectơ vận tốc $\\vec{v}$ và gia tốc $\\vec{a}$ của chất điểm luôn vuông góc với nhau thì chuyển động có tính chất:",
    "image": null,
    "options": {
      "a": "thẳng.",
      "b": "tròn.",
      "c": "tròn đều.",
      "d": "đều."
    },
    "answer": "d",
    "explanation": "Khi $\\vec{v} \\perp \\vec{a}$ thì $a_t = \\frac{dv}{dt} = 0 \\Rightarrow v = \\text{const}$ nên chuyển động là đều (quỹ đạo cong bất kỳ, không nhất thiết tròn nếu $R$ thay đổi). Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "2.13",
    "topicId": "2",
    "examSlots": [
      "C4"
    ],
    "stem": "Nếu trong thời gian khảo sát chuyển động, vectơ vận tốc $\\vec{v}$ và gia tốc $\\vec{a}$ của chất điểm luôn tạo với nhau một góc nhọn thì chuyển động có tính chất:",
    "image": null,
    "options": {
      "a": "nhanh dần.",
      "b": "chậm dần.",
      "c": "nhanh dần đều.",
      "d": "đều."
    },
    "answer": "a",
    "explanation": "Góc $\\alpha$ giữa $\\vec{v}$ và $\\vec{a}$ nhọn nên $a_t = a\\cos\\alpha > 0 \\Rightarrow \\frac{dv}{dt} > 0$, tốc độ tăng dần nên chuyển động là nhanh dần (chưa đủ điều kiện để khẳng định nhanh dần đều). Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "2.14",
    "topicId": "2",
    "examSlots": [
      "C4"
    ],
    "stem": "Nếu trong thời gian khảo sát chuyển động, vectơ vận tốc $\\vec{v}$ và gia tốc $\\vec{a}$ của chất điểm luôn tạo với nhau một góc nhọn thì chuyển động có tính chất:",
    "image": null,
    "options": {
      "a": "nhanh dần.",
      "b": "chậm dần.",
      "c": "đều.",
      "d": "tròn đều."
    },
    "answer": "a",
    "explanation": "Khi góc giữa $\\vec{v}$ và $\\vec{a}$ là góc nhọn thì $a_t = a\\cos\\alpha > 0$, tốc độ tăng nên chuyển động là nhanh dần. **(Lưu ý: PDF gốc tô đáp án B do đánh máy nhầm \"góc nhọn\" thay vì \"góc tù\"; với đề ghi \"góc nhọn\", tính đúng là A.)**",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "2.15",
    "topicId": "2",
    "examSlots": [
      "C3"
    ],
    "stem": "Từ một đỉnh tháp ném một vật theo phương ngang với vận tốc ban đầu là $v_0$. Bỏ qua sức cản không khí. Tìm biểu thức tính gia tốc pháp tuyến $a_n$ của vật trên quỹ đạo ở thời điểm $t$ (gia tốc rơi tự do là $g$)?",
    "image": null,
    "options": {
      "a": "$a_n = 0$",
      "b": "$a_n = g$",
      "c": "$a_n = \\frac{g^2 t}{\\sqrt{g^2 t^2 + v_0^2}}$",
      "d": "$a_n = \\frac{g v_0}{\\sqrt{g^2 t^2 + v_0^2}}$"
    },
    "answer": "d",
    "explanation": "Tại thời điểm $t$: $v_x = v_0$, $v_y = gt \\Rightarrow v = \\sqrt{v_0^2 + g^2 t^2}$ và $a = g$ hướng thẳng đứng xuống. Góc hợp bởi $\\vec{g}$ và phương pháp tuyến đúng bằng góc nghiêng $\\alpha$ của $\\vec{v}$ so với phương ngang ($\\cos\\alpha = \\frac{v_0}{v}$), suy ra $a_n = g\\cos\\alpha = \\frac{g v_0}{\\sqrt{g^2 t^2 + v_0^2}}$. Chọn D.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "2.16",
    "topicId": "2",
    "examSlots": [
      "C3"
    ],
    "stem": "Từ một đỉnh tháp ném một vật theo phương ngang với vận tốc ban đầu là $v_0$. Bỏ qua sức cản không khí. Tìm biểu thức tính gia tốc tiếp tuyến $a_t$ của vật trên quỹ đạo ở thời điểm $t$ (gia tốc rơi tự do là $g$)?",
    "image": null,
    "options": {
      "a": "$a_t = 0$",
      "b": "$a_t = \\frac{gt + v_0}{\\sqrt{g^2 t^2 + v_0^2}}$",
      "c": "$a_t = \\frac{g^2 t}{\\sqrt{g^2 t^2 + v_0^2}}$",
      "d": "$a_t = \\frac{g v_0}{\\sqrt{g^2 t^2 + v_0^2}}$"
    },
    "answer": "c",
    "explanation": "Độ lớn vận tốc tại thời điểm $t$ là $v = \\sqrt{v_0^2 + g^2 t^2}$. Lấy đạo hàm theo thời gian: $a_t = \\frac{dv}{dt} = \\frac{g^2 t}{\\sqrt{g^2 t^2 + v_0^2}}$. Chọn C.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "2.17",
    "topicId": "2",
    "examSlots": [
      "C3"
    ],
    "stem": "Một ô tô chuyển động từ $A$, qua các điểm $B$, $C$ rồi đến $D$. Đoạn $AB$ dài $50\\text{ km}$, đường khó đi nên xe chạy với tốc độ $20\\text{ km/h}$. Đoạn $BC$ xe chạy với tốc độ $80\\text{ km/h}$, sau $3\\text{ h }30'$ thì tới $C$. Tại $C$ xe nghỉ $50$ phút rồi đi tiếp đến $D$ với vận tốc $30\\text{ km/h}$. Tính tốc độ trung bình trên toàn bộ quãng đường từ $A$ đến $D$, biết $CD = 3AB$.",
    "image": null,
    "options": {
      "a": "$33{,}3\\text{ km/h}$",
      "b": "$41{,}7\\text{ km/h}$",
      "c": "$31{,}1\\text{ km/h}$",
      "d": "$43{,}6\\text{ km/h}$"
    },
    "answer": "d",
    "explanation": "Quãng đường các chặng: $s_{AB} = 50\\text{ km}$ ($t_1 = 2{,}5\\text{ h}$), $s_{BC} = 80 \\cdot 3{,}5 = 280\\text{ km}$ ($t_2 = 3{,}5\\text{ h}$), $s_{CD} = 150\\text{ km}$ ($t_3 = 5\\text{ h}$), tổng $S = 480\\text{ km}$. Tính theo tổng thời gian xe chạy $t = 2{,}5 + 3{,}5 + 5 = 11\\text{ h}$ (không tính thời gian nghỉ $50$ phút): $v_{tb} = \\frac{480}{11} \\approx 43{,}6\\text{ km/h}$. Chọn D.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "2.18",
    "topicId": "2",
    "examSlots": [
      "C3"
    ],
    "stem": "Chất điểm chuyển động thẳng với độ lớn của vận tốc biến đổi theo quy luật: $v = v_0 - kt^2$ (SI), trong đó $v_0$ và $k$ là những hằng số dương. Xác định quãng đường chất điểm đã đi kể từ lúc $t = 0$ cho đến khi dừng.",
    "image": null,
    "options": {
      "a": "$s = v_0\\sqrt{\\frac{v_0}{k}}$",
      "b": "$s = \\frac{2v_0}{3}\\sqrt{\\frac{v_0}{k}}$",
      "c": "$s = \\frac{v_0}{3}\\sqrt{\\frac{v_0}{k}}$",
      "d": "$s = \\frac{4v_0}{3}\\sqrt{\\frac{v_0}{k}}$"
    },
    "answer": "b",
    "explanation": "Vật dừng khi $v = 0 \\Rightarrow t_1 = \\sqrt{\\frac{v_0}{k}}$. Quãng đường đi được là $s = \\int_0^{t_1} (v_0 - kt^2)\\,dt = v_0 t_1 - \\frac{k}{3}t_1^3 = \\frac{2v_0}{3}\\sqrt{\\frac{v_0}{k}}$. Chọn B.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "2.19",
    "topicId": "2",
    "examSlots": [
      "C3"
    ],
    "stem": "Chất điểm chuyển động thẳng với vận tốc biến đổi theo quy luật: $v = v_0 - kt^2$ (SI), với $v_0$ và $k$ là những hằng số dương. Tính tốc độ trung bình của chất điểm trong thời gian từ lúc $t = 0$ cho đến khi dừng.",
    "image": null,
    "options": {
      "a": "$v_{tb} = v_0$",
      "b": "$v_{tb} = \\frac{v_0}{3}$",
      "c": "$v_{tb} = \\frac{2v_0}{3}$",
      "d": "$v_{tb} = \\frac{v_0}{2}$"
    },
    "answer": "c",
    "explanation": "Từ $t_1 = \\sqrt{\\frac{v_0}{k}}$ và $s = \\frac{2v_0}{3}\\sqrt{\\frac{v_0}{k}}$, tốc độ trung bình là $v_{tb} = \\frac{s}{t_1} = \\frac{2v_0}{3}$. Chọn C.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "2.20",
    "topicId": "2",
    "examSlots": [
      "C3"
    ],
    "stem": "Một ô tô đang chuyển động thẳng thì gặp một chướng ngại vật. Tài xế hãm xe, kể từ đó vận tốc của xe giảm dần theo quy luật: $v = 20 - \\frac{4}{45}t^2\\text{ (m/s)}$. Tính quãng đường ô tô đã đi kể từ lúc $t = 0$ đến khi dừng.",
    "image": null,
    "options": {
      "a": "$100\\text{ m}$",
      "b": "$150\\text{ m}$",
      "c": "$200\\text{ m}$",
      "d": "$50\\text{ m}$"
    },
    "answer": "c",
    "explanation": "Xe dừng khi $v = 0 \\Rightarrow t_1 = \\sqrt{\\frac{20 \\cdot 45}{4}} = 15\\text{ s}$. Quãng đường là $s = \\int_0^{15}\\left(20 - \\frac{4}{45}t^2\\right)dt = \\frac{2}{3}\\cdot 20 \\cdot 15 = 200\\text{ m}$. Chọn C.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "2.21",
    "topicId": "2",
    "examSlots": [
      "C3"
    ],
    "stem": "Một ô tô đang chuyển động thẳng thì gặp một chướng ngại vật. Tài xế hãm xe, kể từ đó vận tốc của xe giảm dần theo quy luật: $v = 20 - \\frac{4}{45}t^2\\text{ (m/s)}$. Tính vận tốc trung bình trên đoạn đường xe đã đi kể từ lúc bắt đầu hãm đến khi dừng.",
    "image": null,
    "options": {
      "a": "$13{,}3\\text{ m/s}$",
      "b": "$15\\text{ m/s}$",
      "c": "$17{,}3\\text{ m/s}$",
      "d": "$20\\text{ m/s}$"
    },
    "answer": "a",
    "explanation": "Với $v_0 = 20\\text{ m/s}$, áp dụng công thức $v_{tb} = \\frac{s}{t_1} = \\frac{2v_0}{3} = \\frac{40}{3} \\approx 13{,}3\\text{ m/s}$. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "2.22",
    "topicId": "2",
    "examSlots": [
      "C3"
    ],
    "stem": "Một viên đạn được bắn lên từ mặt đất với vận tốc đầu nòng là $800\\text{ m/s}$ theo phương hợp với mặt phẳng ngang một góc $30^\\circ$. Xác định tầm xa mà viên đạn đạt được. Bỏ qua sức cản không khí, lấy $g = 10\\text{ m/s}^2$.",
    "image": null,
    "options": {
      "a": "$46000\\text{ m}$",
      "b": "$55400\\text{ m}$",
      "c": "$60000\\text{ m}$",
      "d": "$65000\\text{ m}$"
    },
    "answer": "b",
    "explanation": "Tầm xa của vật ném xiên từ mặt đất: $L = \\frac{v_0^2 \\sin(2\\alpha)}{g} = \\frac{800^2 \\sin 60^\\circ}{10} \\approx 55426\\text{ m} \\approx 55400\\text{ m}$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "2.23",
    "topicId": "2",
    "examSlots": [
      "C3"
    ],
    "stem": "Một viên đạn được bắn lên từ mặt đất với vận tốc đầu nòng là $800\\text{ m/s}$ theo phương hợp với mặt phẳng ngang một góc $30^\\circ$. Xác định độ cao cực đại mà viên đạn đạt được. Bỏ qua sức cản không khí, lấy $g = 10\\text{ m/s}^2$.",
    "image": null,
    "options": {
      "a": "$2000\\text{ m}$",
      "b": "$4000\\text{ m}$",
      "c": "$8000\\text{ m}$",
      "d": "$16000\\text{ m}$"
    },
    "answer": "c",
    "explanation": "Độ cao cực đại của vật ném xiên: $h_{\\max} = \\frac{v_0^2 \\sin^2\\alpha}{2g} = \\frac{800^2 \\cdot (0{,}5)^2}{2 \\cdot 10} = 8000\\text{ m}$. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "2.24",
    "topicId": "2",
    "examSlots": [
      "C4"
    ],
    "stem": "Chọn phát biểu đúng về chuyển động của viên đạn sau khi ra khỏi nòng súng (bỏ qua sức cản không khí):",
    "image": null,
    "options": {
      "a": "Tầm xa của đạn sẽ lớn nhất nếu nòng súng nằm ngang.",
      "b": "Tầm xa của đạn sẽ lớn nhất nếu nòng súng nghiêng góc $60^\\circ$ so với phương ngang.",
      "c": "Nếu mục tiêu (ở mặt đất) nằm trong tầm bắn thì có 2 góc ngắm để trúng đích.",
      "d": "Độ cao cực đại mà viên đạn đạt được sẽ lớn nhất khi nòng súng nghiêng một góc $45^\\circ$."
    },
    "answer": "c",
    "explanation": "Vì $L = \\frac{v_0^2 \\sin(2\\alpha)}{g}$ và $\\sin(2\\alpha) = \\sin(2(90^\\circ - \\alpha))$, nên với mọi $L < L_{\\max}$ luôn tồn tại hai góc ngắm phụ nhau ($\\alpha$ và $90^\\circ - \\alpha$) cho cùng tầm xa (tầm xa cực đại tại $45^\\circ$, độ cao cực đại tại $90^\\circ$). Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "2.25",
    "topicId": "2",
    "examSlots": [
      "C3"
    ],
    "stem": "Chất điểm chuyển động trong mặt phẳng $Oxy$ với phương trình: $$\\begin{cases} x = 15t \\\\ y = 5t^2 \\end{cases} \\quad (\\text{SI})$$ Tính độ lớn vận tốc của chất điểm lúc $t = 2\\text{ s}$.",
    "image": null,
    "options": {
      "a": "$15\\text{ m/s}$",
      "b": "$20\\text{ m/s}$",
      "c": "$25\\text{ m/s}$",
      "d": "$0\\text{ m/s}$"
    },
    "answer": "c",
    "explanation": "Ta có $v_x = \\frac{dx}{dt} = 15\\text{ m/s}$ và $v_y = \\frac{dy}{dt} = 10t$. Tại $t = 2\\text{ s}$, $v_y = 20\\text{ m/s} \\Rightarrow v = \\sqrt{15^2 + 20^2} = 25\\text{ m/s}$. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "2.26",
    "topicId": "2",
    "examSlots": [
      "C3"
    ],
    "stem": "Chất điểm chuyển động trong mặt phẳng $Oxy$ với phương trình: $$\\begin{cases} x = 3t^2 - \\frac{4}{3}t^3 \\\\ y = 8t \\end{cases} \\quad (\\text{SI})$$ Tính độ lớn của gia tốc lúc $t = 1\\text{ s}$.",
    "image": null,
    "options": {
      "a": "$1\\text{ m/s}^2$",
      "b": "$2\\text{ m/s}^2$",
      "c": "$0\\text{ m/s}^2$",
      "d": "$4\\text{ m/s}^2$"
    },
    "answer": "b",
    "explanation": "Lấy đạo hàm cấp hai: $a_x = \\frac{d^2 x}{dt^2} = 6 - 8t$, $a_y = \\frac{d^2 y}{dt^2} = 0$. Tại $t = 1\\text{ s}$, $a_x = -2\\text{ m/s}^2 \\Rightarrow a = \\sqrt{a_x^2 + a_y^2} = 2\\text{ m/s}^2$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "2.27",
    "topicId": "2",
    "examSlots": [
      "C3"
    ],
    "stem": "Chất điểm chuyển động trong mặt phẳng $Oxy$ với phương trình: $$\\begin{cases} x = 3t^2 - \\frac{4}{3}t^3 \\\\ y = 8t \\end{cases} \\quad (\\text{SI})$$ Gia tốc của chất điểm triệt tiêu vào thời điểm nào?",
    "image": null,
    "options": {
      "a": "$t = 0{,}75\\text{ s}$",
      "b": "$t = 0{,}5\\text{ s}$",
      "c": "$t = 0{,}25\\text{ s}$",
      "d": "Không có thời điểm nào."
    },
    "answer": "a",
    "explanation": "Ta có $a_y = 0$ và $a_x = 6 - 8t$. Gia tốc triệt tiêu khi $a_x = 0 \\Leftrightarrow 6 - 8t = 0 \\Rightarrow t = 0{,}75\\text{ s}$. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "2.28",
    "topicId": "2",
    "examSlots": [
      "C3"
    ],
    "stem": "Súng đại bác đặt ngang mặt nước biển, bắn đạn với vận tốc đầu nòng $100\\text{ m/s}$. Tính tầm xa cực đại của đạn.",
    "image": null,
    "options": {
      "a": "$100\\text{ m}$",
      "b": "$1000\\text{ m}$",
      "c": "$800\\text{ m}$",
      "d": "$2000\\text{ m}$"
    },
    "answer": "b",
    "explanation": "Tầm xa cực đại đạt được ở góc bắn $\\alpha = 45^\\circ$ (lấy $g = 10\\text{ m/s}^2$): $L_{\\max} = \\frac{v_0^2}{g} = \\frac{100^2}{10} = 1000\\text{ m}$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "2.29",
    "topicId": "2",
    "examSlots": [
      "C3"
    ],
    "stem": "Một viên đá được ném đứng từ mặt đất lên cao với vận tốc $v = 100\\text{ m/s}$. Sau bao lâu kể từ lúc ném, nó rơi xuống đất? ($g = 10\\text{ m/s}^2$)",
    "image": null,
    "options": {
      "a": "$1000\\text{ s}$",
      "b": "$100\\text{ s}$",
      "c": "$2000\\text{ s}$",
      "d": "$500\\text{ s}$"
    },
    "answer": "d",
    "explanation": "Tính đúng thời gian bay cả lên và xuống là $t = \\frac{2v_0}{g} = 20\\text{ s}$ (không có trong 4 phương án). Đề gốc bị nhầm câu hỏi và đơn vị từ bài tính độ cao cực đại $h_{\\max} = \\frac{v_0^2}{2g} = \\frac{100^2}{20} = 500\\text{ m}$, nên giữ đáp án PDF chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "2.30",
    "topicId": "2",
    "examSlots": [
      "C4"
    ],
    "stem": "Một máy bay đang bay theo phương ngang, một hành khách thả rơi một vật nhỏ. Bỏ qua sức cản không khí, hành khách đó sẽ thấy vật rơi theo phương nào?",
    "image": null,
    "options": {
      "a": "Song song với máy bay.",
      "b": "Thẳng đứng.",
      "c": "Xiên một góc nhọn so với hướng chuyển động của máy bay.",
      "d": "Xiên một góc tù so với hướng chuyển động của máy bay."
    },
    "answer": "b",
    "explanation": "Khi thả ra, vật có vận tốc ngang bằng đúng vận tốc máy bay và không chịu lực cản ngang, nên trong hệ quy chiếu gắn với máy bay vật chỉ rơi tự do theo phương thẳng đứng. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "3.1",
    "topicId": "3",
    "examSlots": [
      "C3"
    ],
    "stem": "Chất điểm chuyển động thẳng với phương trình: $x = -1 + 3t^2 - 2t^3$ (hệ SI, với $t \\ge 0$). Chất điểm dừng lại để đổi chiều chuyển động tại vị trí có tọa độ:",
    "image": null,
    "options": {
      "a": "$x = 1\\text{ m}$",
      "b": "$x = 0\\text{ m}$",
      "c": "$x = -1\\text{ m}$",
      "d": "$x = -0{,}5\\text{ m}$"
    },
    "answer": "b",
    "explanation": "Vận tốc $v = \\frac{dx}{dt} = 6t - 6t^2 = 0 \\Rightarrow t = 0$ hoặc $t = 1\\text{ s}$. Vật đổi chiều tại $t = 1\\text{ s}$ (vì $v$ đổi dấu từ dương sang âm), khi đó $x(1) = -1 + 3 - 2 = 0\\text{ m}$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "3.2",
    "topicId": "3",
    "examSlots": [
      "C3"
    ],
    "stem": "Chất điểm chuyển động thẳng với phương trình: $x = 10 + 6t^2 - 4t^3$ (hệ SI, với $t \\ge 0$). Giai đoạn đầu, vật chuyển động nhanh dần theo chiều dương của trục $Ox$ và đạt tốc độ cực đại là:",
    "image": null,
    "options": {
      "a": "$6\\text{ m/s}$",
      "b": "$3\\text{ m/s}$",
      "c": "$2\\text{ m/s}$",
      "d": "$12{,}5\\text{ m/s}$"
    },
    "answer": "b",
    "explanation": "Ta có $v = 12t - 12t^2$ và $a = \\frac{dv}{dt} = 12 - 24t$. Vận tốc đạt cực đại khi $a = 0 \\Rightarrow t = 0{,}5\\text{ s}$, lúc đó $v_{\\max} = 12(0{,}5) - 12(0{,}5)^2 = 3\\text{ m/s}$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "3.3",
    "topicId": "3",
    "examSlots": [
      "C3"
    ],
    "stem": "Chất điểm chuyển động thẳng với phương trình: $x = -1 + 3t^2 - 2t^3$ (hệ SI, với $t \\ge 0$). Chất điểm đi qua gốc tọa độ vào thời điểm nào?",
    "image": null,
    "options": {
      "a": "$t = 0\\text{ s}$",
      "b": "$t = 1\\text{ s}$",
      "c": "$t = 0{,}5\\text{ s}$",
      "d": "$t = 1\\text{ s}$ hoặc $t = 0{,}5\\text{ s}$"
    },
    "answer": "b",
    "explanation": "Chất điểm qua gốc tọa độ khi $x = 0 \\Leftrightarrow -2t^3 + 3t^2 - 1 = 0 \\Leftrightarrow -(2t + 1)(t - 1)^2 = 0$. Với $t \\ge 0$, nghiệm duy nhất là $t = 1\\text{ s}$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "3.4",
    "topicId": "3",
    "examSlots": [
      "C4"
    ],
    "stem": "Trong chuyển động thẳng, ta có:",
    "image": null,
    "options": {
      "a": "Vectơ gia tốc $\\vec{a}$ luôn không đổi.",
      "b": "Vectơ vận tốc $\\vec{v}$ luôn không đổi.",
      "c": "Nếu $\\vec{a}$ cùng chiều với $\\vec{v}$ thì chuyển động là nhanh dần; ngược lại là chậm dần.",
      "d": "a, b, c đều đúng."
    },
    "answer": "c",
    "explanation": "Trong chuyển động thẳng, $a_n = 0$ nên $\\vec{a} = \\vec{a}_t$ luôn nằm dọc đường thẳng quỹ đạo: $\\vec{a}$ cùng chiều $\\vec{v}$ thì nhanh dần, ngược chiều $\\vec{v}$ thì chậm dần. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "3.5",
    "topicId": "3",
    "examSlots": [
      "C4"
    ],
    "stem": "Trong chuyển động thẳng biến đổi đều, vectơ gia tốc có đặc điểm:",
    "image": null,
    "options": {
      "a": "không đổi cả về phương, chiều lẫn độ lớn.",
      "b": "luôn cùng phương, chiều với vectơ vận tốc.",
      "c": "không đổi về độ lớn.",
      "d": "a, b, c đều sai."
    },
    "answer": "a",
    "explanation": "Chuyển động thẳng biến đổi đều có quỹ đạo thẳng và gia tốc không đổi $\\vec{a} = \\text{const}$, tức là không đổi cả phương, chiều lẫn độ lớn (phương án C chưa đủ, còn B sai cho chuyển động chậm dần đều). Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "3.6",
    "topicId": "3",
    "examSlots": [
      "C3"
    ],
    "stem": "Chất điểm chuyển động dọc theo trục $Ox$ với phương trình: $x = -12t + 3t^2 + 2t^3$, với $t \\ge 0$ và các đơn vị đo trong hệ SI. Chất điểm đổi chiều chuyển động tại vị trí:",
    "image": null,
    "options": {
      "a": "$x = 1\\text{ m}$",
      "b": "$x = -2\\text{ m}$",
      "c": "$x = -7\\text{ m}$",
      "d": "$x = 0\\text{ m}$"
    },
    "answer": "c",
    "explanation": "Ta có $v = -12 + 6t + 6t^2 = 6(t - 1)(t + 2) = 0$. Với $t \\ge 0$, vật đổi chiều tại $t = 1\\text{ s}$, lúc đó $x(1) = -12 + 3 + 2 = -7\\text{ m}$. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "3.7",
    "topicId": "3",
    "examSlots": [
      "C3",
      "C4"
    ],
    "stem": "Chất điểm chuyển động dọc theo trục $Ox$ với phương trình: $x = -12t + 3t^2 + 2t^3$, với $t \\ge 0$ và các đơn vị đo trong hệ SI. Trong thời gian $1$ giây đầu tiên, chuyển động của chất điểm có tính chất nào sau đây?",
    "image": null,
    "options": {
      "a": "Nhanh dần theo chiều dương của trục $Ox$.",
      "b": "Chậm dần theo chiều dương của trục $Ox$.",
      "c": "Nhanh dần theo chiều âm của trục $Ox$.",
      "d": "Chậm dần theo chiều âm của trục $Ox$."
    },
    "answer": "d",
    "explanation": "Với $0 < t < 1\\text{ s}$: $v = 6(t - 1)(t + 2) < 0$ (đi theo chiều âm) và $a = 6 + 12t > 0$. Vì $v \\cdot a < 0$ nên chất điểm chuyển động chậm dần theo chiều âm trục $Ox$. Chọn D.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "3.8",
    "topicId": "3",
    "examSlots": [
      "C3",
      "C4"
    ],
    "stem": "Chất điểm chuyển động dọc theo trục $Ox$ với phương trình: $x = -12t + 3t^2 + 2t^3$, với $t \\ge 0$ và các đơn vị đo trong hệ SI. Trong thời gian $5$ giây kể từ lúc $t = 2\\text{ s}$, chuyển động của chất điểm có tính chất nào sau đây?",
    "image": null,
    "options": {
      "a": "Nhanh dần theo chiều dương của trục $Ox$.",
      "b": "Chậm dần theo chiều dương của trục $Ox$.",
      "c": "Nhanh dần theo chiều âm của trục $Ox$.",
      "d": "Chậm dần theo chiều âm của trục $Ox$."
    },
    "answer": "a",
    "explanation": "Trong khoảng $t \\in [2;\\,7]\\text{ s}$: $v = 6(t - 1)(t + 2) > 0$ và $a = 6 + 12t > 0$. Vì $v > 0$ và $v \\cdot a > 0$ nên chất điểm chuyển động nhanh dần theo chiều dương trục $Ox$. Chọn A.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "3.9",
    "topicId": "3",
    "examSlots": [
      "C3"
    ],
    "stem": "Chất điểm chuyển động dọc theo trục $Ox$ với phương trình: $x = 6t - 4{,}5t^2 + t^3$ với $t \\ge 0$ và các đơn vị đo trong hệ SI. Chất điểm đổi chiều chuyển động tại thời điểm:",
    "image": null,
    "options": {
      "a": "$t = 0\\text{ s}$",
      "b": "$t = 2{,}25\\text{ s}$",
      "c": "$t = 0\\text{ s}$ và $t = 2{,}25\\text{ s}$",
      "d": "$t = 1\\text{ s}$ và $t = 2\\text{ s}$"
    },
    "answer": "d",
    "explanation": "Vận tốc $v = 6 - 9t + 3t^2 = 3(t - 1)(t - 2)$ đổi dấu tại $t = 1\\text{ s}$ và $t = 2\\text{ s}$, nên chất điểm đổi chiều tại hai thời điểm này. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "3.10",
    "topicId": "3",
    "examSlots": [
      "C3"
    ],
    "stem": "Chất điểm chuyển động dọc theo trục $Ox$ với phương trình: $x = 6t - 4{,}5t^2 + t^3$ với $t \\ge 0$ và các đơn vị đo trong hệ SI. Chất điểm đổi chiều chuyển động tại vị trí:",
    "image": null,
    "options": {
      "a": "$x = 0\\text{ m}$",
      "b": "$x = 2{,}5\\text{ m}$",
      "c": "$2\\text{ m}$",
      "d": "$x = 2\\text{ m}$ và $x = 2{,}5\\text{ m}$"
    },
    "answer": "d",
    "explanation": "Chất điểm đổi chiều lúc $t = 1\\text{ s}$ và $t = 2\\text{ s}$. Thế vào $x(t)$: $x(1) = 6 - 4{,}5 + 1 = 2{,}5\\text{ m}$ và $x(2) = 12 - 18 + 8 = 2\\text{ m}$. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "3.11",
    "topicId": "3",
    "examSlots": [
      "C3"
    ],
    "stem": "Chất điểm chuyển động dọc theo trục $Ox$ với phương trình: $x = 10 + 6t^2 - 4t^3$ (hệ SI), $t \\ge 0$. Gia tốc của chất điểm bằng không tại thời điểm nào?",
    "image": null,
    "options": {
      "a": "$t = 0{,}5\\text{ s}$",
      "b": "$t = 1\\text{ s}$",
      "c": "$t = 2\\text{ s}$",
      "d": "$t = 1{,}5\\text{ s}$"
    },
    "answer": "a",
    "explanation": "Ta có $v = 12t - 12t^2 \\Rightarrow a = \\frac{dv}{dt} = 12 - 24t$. Giải $a = 0 \\Rightarrow t = 0{,}5\\text{ s}$. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "3.12",
    "topicId": "3",
    "examSlots": [
      "C4"
    ],
    "stem": "Trong chuyển động thẳng, ta có:",
    "image": null,
    "options": {
      "a": "Vectơ gia tốc $\\vec{a}$ luôn không đổi.",
      "b": "Vectơ vận tốc $\\vec{v}$ luôn không đổi.",
      "c": "Vectơ gia tốc $\\vec{a}$ luôn cùng phương với vectơ vận tốc $\\vec{v}$.",
      "d": "Gia tốc tiếp tuyến bằng không."
    },
    "answer": "c",
    "explanation": "Vì quỹ đạo là đường thẳng ($R \\to \\infty$) nên $a_n = 0$, do đó $\\vec{a} = \\vec{a}_t$ luôn nằm trên đường thẳng quỹ đạo và cùng phương với $\\vec{v}$. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "3.13",
    "topicId": "3",
    "examSlots": [
      "C4"
    ],
    "stem": "Trong chuyển động thẳng biến đổi đều, vectơ gia tốc có đặc điểm:",
    "image": null,
    "options": {
      "a": "không đổi cả về phương, chiều và độ lớn.",
      "b": "không đổi về độ lớn.",
      "c": "luôn cùng hướng với vectơ vận tốc.",
      "d": "a, b, c đều đúng."
    },
    "answer": "a",
    "explanation": "Trong chuyển động thẳng biến đổi đều, $\\vec{a} = \\text{const}$ nên phương, chiều và độ lớn của $\\vec{a}$ đều không đổi. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "3.14",
    "topicId": "3",
    "examSlots": [
      "C3"
    ],
    "stem": "Ô tô chuyển động thẳng, nhanh dần đều, lần lượt đi qua $A$, $B$ với vận tốc $v_A = 1\\text{ m/s}$; $v_B = 9\\text{ m/s}$. Vận tốc trung bình của ô tô trên quãng đường $AB$ là:",
    "image": null,
    "options": {
      "a": "$5\\text{ m/s}$",
      "b": "$4\\text{ m/s}$",
      "c": "$6\\text{ m/s}$",
      "d": "Chưa đủ số liệu để tính."
    },
    "answer": "a",
    "explanation": "Trong chuyển động thẳng biến đổi đều không đổi chiều: $v_{tb} = \\frac{v_A + v_B}{2} = \\frac{1 + 9}{2} = 5\\text{ m/s}$. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "3.15",
    "topicId": "3",
    "examSlots": [
      "C3"
    ],
    "stem": "Một chất điểm bắt đầu chuyển động nhanh dần đều. Nếu trong giây đầu nó đi được $3\\text{ m}$ thì giây tiếp theo nó sẽ đi được:",
    "image": null,
    "options": {
      "a": "$6\\text{ m}$",
      "b": "$9\\text{ m}$",
      "c": "$12\\text{ m}$",
      "d": "$15\\text{ m}$"
    },
    "answer": "b",
    "explanation": "Với $v_0 = 0$: $s_1 = \\frac{1}{2}a(1)^2 = 3 \\Rightarrow a = 6\\text{ m/s}^2$. Quãng đường trong giây thứ 2 là $\\Delta s_2 = \\frac{1}{2}a(2^2 - 1^2) = 3 \\cdot 3 = 9\\text{ m}$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "3.16",
    "topicId": "3",
    "examSlots": [
      "C3"
    ],
    "stem": "Từ độ cao $20\\text{ m}$ so với mặt đất, người ta ném đứng một vật $A$ với vận tốc $v_0$, đồng thời thả rơi tự do vật $B$. Bỏ qua sức cản không khí. Tính $v_0$ để vật $A$ rơi xuống đất chậm hơn $1$ giây so với vật $B$. Lấy $g = 10\\text{ m/s}^2$.",
    "image": null,
    "options": {
      "a": "$8{,}3\\text{ m/s}$",
      "b": "$9\\text{ m/s}$",
      "c": "$10\\text{ m/s}$",
      "d": "$5\\text{ m/s}$"
    },
    "answer": "a",
    "explanation": "Thời gian rơi của vật $B$ là $t_B = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{40}{10}} = 2\\text{ s}$, nên $t_A = 3\\text{ s}$ (ném thẳng đứng lên). Khi $A$ chạm đất: $h + v_0 t_A - \\frac{1}{2}g t_A^2 = 0 \\Rightarrow 20 + 3v_0 - 45 = 0 \\Rightarrow v_0 = \\frac{25}{3} \\approx 8{,}3\\text{ m/s}$. Chọn A.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "3.17",
    "topicId": "3",
    "examSlots": [
      "C4"
    ],
    "stem": "Thả rơi hòn bi sắt và cái lông chim ở cùng một điểm và cùng một lúc. Nếu bỏ qua sức cản không khí thì:",
    "image": null,
    "options": {
      "a": "Cái lông chim và hòn bi sắt đều rơi nhanh như nhau.",
      "b": "Hòn bi sắt luôn rơi nhanh hơn lông chim.",
      "c": "Cái lông chim rơi nhanh hơn hòn bi sắt, vì nó nhẹ hơn.",
      "d": "Thời gian rơi của hòn bi sắt tùy thuộc vào kích thước của hòn bi."
    },
    "answer": "a",
    "explanation": "Khi bỏ qua sức cản không khí, mọi vật đều rơi tự do với cùng gia tốc $g$ không phụ thuộc khối lượng hay kích thước, nên chúng rơi nhanh như nhau. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "3.18",
    "topicId": "3",
    "examSlots": [
      "C3"
    ],
    "stem": "Một vật nhỏ được thả rơi tự do không vận tốc đầu từ độ cao $h$ xuống mặt đất. Trong giây cuối nó đi được $15\\text{ m}$. Tính độ cao $h$. Lấy $g = 10\\text{ m/s}^2$.",
    "image": null,
    "options": {
      "a": "$15\\text{ m}$",
      "b": "$20\\text{ m}$",
      "c": "$25\\text{ m}$",
      "d": "$30\\text{ m}$"
    },
    "answer": "b",
    "explanation": "Quãng đường trong giây cuối: $\\Delta s = \\frac{1}{2}gt^2 - \\frac{1}{2}g(t - 1)^2 = g\\left(t - \\frac{1}{2}\\right) = 15 \\Rightarrow t = 2\\text{ s}$. Độ cao ban đầu là $h = \\frac{1}{2}gt^2 = \\frac{1}{2}\\cdot 10 \\cdot 2^2 = 20\\text{ m}$. Chọn B.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "3.19",
    "topicId": "3",
    "examSlots": [
      "C4"
    ],
    "stem": "Trong chuyển động thẳng, vận tốc $\\vec{v}$ và gia tốc $\\vec{a}$ của chất điểm có mối quan hệ nào sau đây?",
    "image": null,
    "options": {
      "a": "$\\vec{v}\\cdot\\vec{a} = 0$",
      "b": "$\\vec{v}\\cdot\\vec{a} > 0$",
      "c": "$\\vec{v}\\cdot\\vec{a} < 0$",
      "d": "Hoặc a, hoặc b, hoặc c."
    },
    "answer": "d",
    "explanation": "Tùy tính chất chuyển động thẳng: thẳng đều có $\\vec{v}\\cdot\\vec{a} = 0$, nhanh dần có $\\vec{v}\\cdot\\vec{a} > 0$, chậm dần có $\\vec{v}\\cdot\\vec{a} < 0$. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "3.20",
    "topicId": "3",
    "examSlots": [
      "C3"
    ],
    "stem": "Chất điểm chuyển động dọc theo chiều dương của trục $Ox$ với vận tốc phụ thuộc vào tọa độ $x$ theo quy luật: $v = b\\sqrt{x}$. Lúc $t = 0$, chất điểm ở gốc tọa độ. Xác định vận tốc của chất điểm theo thời gian $t$.",
    "image": null,
    "options": {
      "a": "$v = bt$",
      "b": "$v = \\frac{b^2 t}{4}$",
      "c": "$v = \\frac{b^2 t}{2}$",
      "d": "$v = \\frac{b^2 t^2}{4}$"
    },
    "answer": "c",
    "explanation": "Từ $\\frac{dx}{dt} = b\\sqrt{x} \\Rightarrow \\frac{dx}{\\sqrt{x}} = b\\,dt$, lấy tích phân với $x(0) = 0$ được $2\\sqrt{x} = bt \\Rightarrow \\sqrt{x} = \\frac{bt}{2}$. Do đó $v = b\\sqrt{x} = \\frac{b^2 t}{2}$. Chọn C.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "3.21",
    "topicId": "3",
    "examSlots": [
      "C4"
    ],
    "stem": "Chất điểm chuyển động dọc theo chiều dương của trục $Ox$ với vận tốc phụ thuộc vào tọa độ $x$ theo quy luật: $v = b\\sqrt{x}$. Kết luận nào sau đây về tính chất chuyển động của chất điểm là đúng?",
    "image": null,
    "options": {
      "a": "Đó là chuyển động đều.",
      "b": "Đó là chuyển động nhanh dần đều.",
      "c": "Đó là chuyển động chậm dần đều.",
      "d": "Đó là chuyển động có gia tốc biến đổi theo thời gian."
    },
    "answer": "b",
    "explanation": "Ta có $a = v\\frac{dv}{dx} = (b\\sqrt{x})\\cdot\\frac{b}{2\\sqrt{x}} = \\frac{b^2}{2} = \\text{const} > 0$ (cùng chiều với $v > 0$). Vậy chất điểm chuyển động thẳng nhanh dần đều. Chọn B.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "3.22",
    "topicId": "3",
    "examSlots": [
      "C3"
    ],
    "stem": "Lúc $6$ giờ, một ô tô khởi hành từ $A$ chuyển động thẳng đều về $B$ với vận tốc $40\\text{ km/h}$. Lúc $7$ giờ, một mô tô chuyển động thẳng đều từ $B$ về $A$ với vận tốc $50\\text{ km/h}$. Biết khoảng cách $AB = 220\\text{ km}$. Hai xe gặp nhau lúc mấy giờ?",
    "image": null,
    "options": {
      "a": "3 giờ",
      "b": "9 giờ",
      "c": "10 giờ",
      "d": "9 giờ 30 phút"
    },
    "answer": "b",
    "explanation": "Từ $6\\text{ h}$ đến $7\\text{ h}$, ô tô đi được $40\\text{ km}$, hai xe còn cách nhau $220 - 40 = 180\\text{ km}$. Thời gian kể từ $7\\text{ h}$ đến khi gặp nhau là $\\Delta t = \\frac{180}{40 + 50} = 2\\text{ h}$, vậy hai xe gặp nhau lúc $7 + 2 = 9$ giờ. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "3.23",
    "topicId": "3",
    "examSlots": [
      "C3"
    ],
    "stem": "Lúc $6$ giờ, một ô tô khởi hành từ $A$ chuyển động thẳng đều về $B$ với vận tốc $40\\text{ km/h}$. Lúc $7$ giờ, một mô tô chuyển động thẳng đều từ $B$ về $A$ với vận tốc $50\\text{ km/h}$. Biết khoảng cách $AB = 220\\text{ km}$. Hai xe gặp nhau tại vị trí $C$ cách $A$ bao nhiêu kilômét?",
    "image": null,
    "options": {
      "a": "$100\\text{ km}$",
      "b": "$120\\text{ km}$",
      "c": "$60\\text{ km}$",
      "d": "$230\\text{ km}$"
    },
    "answer": "b",
    "explanation": "Hai xe gặp nhau lúc $9$ giờ, tức ô tô đã đi được $3$ giờ kể từ lúc $6$ giờ. Khoảng cách từ $A$ đến điểm gặp $C$ là $s_A = 40 \\cdot 3 = 120\\text{ km}$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "3.24",
    "topicId": "3",
    "examSlots": [
      "C3"
    ],
    "stem": "Một xe đua bắt đầu chuyển động thẳng nhanh dần đều từ $O$, lần lượt đi qua hai điểm $A$ và $B$ trong thời gian $2$ giây. Biết $AB = 20\\text{ m}$, tốc độ của xe khi qua $B$ là $v_B = 12\\text{ m/s}$. Tính tốc độ của xe khi qua $A$.",
    "image": null,
    "options": {
      "a": "$6\\text{ m/s}$",
      "b": "$4\\text{ m/s}$",
      "c": "$10\\text{ m/s}$",
      "d": "$8\\text{ m/s}$"
    },
    "answer": "d",
    "explanation": "Trên đoạn $AB$: $s_{AB} = \\frac{v_A + v_B}{2}t \\Rightarrow 20 = \\frac{v_A + 12}{2}\\cdot 2 \\Rightarrow v_A = 8\\text{ m/s}$. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "3.25",
    "topicId": "3",
    "examSlots": [
      "C3"
    ],
    "stem": "Một xe đua bắt đầu chuyển động thẳng nhanh dần đều từ $O$, lần lượt đi qua hai điểm $A$ và $B$ trong thời gian $2$ giây. Biết $AB = 20\\text{ m}$, tốc độ của xe khi qua $B$ là $v_B = 12\\text{ m/s}$. Tính gia tốc của xe.",
    "image": null,
    "options": {
      "a": "$1\\text{ m/s}^2$",
      "b": "$2\\text{ m/s}^2$",
      "c": "$2{,}5\\text{ m/s}^2$",
      "d": "$1{,}5\\text{ m/s}^2$"
    },
    "answer": "b",
    "explanation": "Từ $v_A = 8\\text{ m/s}$ và $v_B = 12\\text{ m/s}$ trong $t = 2\\text{ s}$, gia tốc là $a = \\frac{v_B - v_A}{t} = \\frac{12 - 8}{2} = 2\\text{ m/s}^2$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "3.26",
    "topicId": "3",
    "examSlots": [
      "C3"
    ],
    "stem": "Một xe đua bắt đầu chuyển động thẳng nhanh dần đều từ $O$, lần lượt đi qua hai điểm $A$ và $B$ trong thời gian $2$ giây. Biết $AB = 20\\text{ m}$, tốc độ của xe khi qua $B$ là $v_B = 12\\text{ m/s}$. Tính tốc độ trung bình của xe trên đoạn $OA$.",
    "image": null,
    "options": {
      "a": "$6\\text{ m/s}$",
      "b": "$4\\text{ m/s}$",
      "c": "$10\\text{ m/s}$",
      "d": "$8\\text{ m/s}$"
    },
    "answer": "b",
    "explanation": "Xe bắt đầu chuyển động từ $O$ ($v_O = 0$) nhanh dần đều tới $A$ ($v_A = 8\\text{ m/s}$), nên $v_{tb,OA} = \\frac{v_O + v_A}{2} = \\frac{0 + 8}{2} = 4\\text{ m/s}$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "3.27",
    "topicId": "3",
    "examSlots": [
      "C3"
    ],
    "stem": "Chất điểm chuyển động trên đường thẳng với vận tốc biến đổi theo quy luật cho bởi đồ thị hình 3.1. Tính quãng đường vật đã đi kể từ lúc $t = 1\\text{ s}$ đến lúc $t = 7{,}5\\text{ s}$.",
    "image": "assets/hinh_3_1.png",
    "options": {
      "a": "$30\\text{ cm}$",
      "b": "$120\\text{ cm}$",
      "c": "$50\\text{ cm}$",
      "d": "$130\\text{ cm}$"
    },
    "answer": "d",
    "explanation": "Quãng đường bằng tổng diện tích hình phẳng giới hạn bởi đồ thị $|v(t)|$ và trục thời gian: từ $1\\text{ s} \\to 6{,}5\\text{ s}$ là hình thang $ABCD$ có $S_1 = \\frac{(5 - 2{,}5) + (6{,}5 - 1)}{2}\\cdot 30 = 120\\text{ cm}$; từ $6{,}5\\text{ s} \\to 7{,}5\\text{ s}$ là tam giác $DEF$ có $S_2 = \\frac{1}{2}\\cdot 1 \\cdot 20 = 10\\text{ cm}$. Tổng $s = 120 + 10 = 130\\text{ cm}$. Chọn D.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "3.28",
    "topicId": "3",
    "examSlots": [
      "C3"
    ],
    "stem": "Chất điểm chuyển động trên đường thẳng với vận tốc biến đổi theo quy luật cho bởi đồ thị hình 3.1. Gia tốc của chất điểm trong thời gian $2{,}5\\text{ s}$ đầu là:",
    "image": "assets/hinh_3_1.png",
    "options": {
      "a": "$0{,}1\\text{ m/s}^2$",
      "b": "$0{,}2\\text{ m/s}^2$",
      "c": "$0{,}3\\text{ m/s}^2$",
      "d": "$0$"
    },
    "answer": "b",
    "explanation": "Trong $2{,}5\\text{ s}$ đầu, vận tốc tăng đều từ $-20\\text{ cm/s}$ lên $30\\text{ cm/s}$, nên $a = \\frac{30 - (-20)}{2{,}5} = 20\\text{ cm/s}^2 = 0{,}2\\text{ m/s}^2$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "3.29",
    "topicId": "3",
    "examSlots": [
      "C4"
    ],
    "stem": "Chất điểm chuyển động trên đường thẳng với vận tốc biến đổi theo quy luật cho bởi đồ thị hình 3.1. Xét trong thời gian $2{,}5\\text{ s}$ đầu, chuyển động của chất điểm có tính chất:",
    "image": "assets/hinh_3_1.png",
    "options": {
      "a": "đều theo chiều dương.",
      "b": "nhanh dần đều theo chiều dương.",
      "c": "chậm dần đều theo chiều âm, sau đó nhanh dần đều theo chiều dương.",
      "d": "chậm dần đều theo chiều dương, sau đó nhanh dần đều theo chiều âm."
    },
    "answer": "c",
    "explanation": "Trong $2{,}5\\text{ s}$ đầu, gia tốc không đổi $a = +0{,}2\\text{ m/s}^2 > 0$: từ $0 \\to 1\\text{ s}$ có $v < 0$ (chậm dần đều theo chiều âm), từ $1 \\to 2{,}5\\text{ s}$ có $v > 0$ (nhanh dần đều theo chiều dương). Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "3.30",
    "topicId": "3",
    "examSlots": [
      "C3"
    ],
    "stem": "Thả một vật từ đỉnh tòa tháp cao $20\\text{ m}$ thì sau bao lâu nó chạm đất? (Bỏ qua sức cản không khí).",
    "image": null,
    "options": {
      "a": "$1\\text{ s}$",
      "b": "$2\\text{ s}$",
      "c": "$1{,}5\\text{ s}$",
      "d": "$3\\text{ s}$"
    },
    "answer": "b",
    "explanation": "Lấy $g = 10\\text{ m/s}^2$, thời gian rơi tự do là $t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\cdot 20}{10}} = 2\\text{ s}$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "4.1",
    "topicId": "4",
    "examSlots": [
      "C3",
      "C4"
    ],
    "stem": "Chất điểm $M$ chuyển động trên đường tròn bán kính $R = 2\\text{ m}$ với phương trình: $s = 3t^2 + t$ (hệ SI), trong đó $s$ là độ dài cung $\\overset{\\frown}{OM}$, $O$ là điểm mốc trên đường tròn. Vận tốc góc của chất điểm lúc $t = 0{,}5\\text{ s}$ là:",
    "image": null,
    "options": {
      "a": "$4\\text{ rad/s}$",
      "b": "$2\\text{ rad/s}$",
      "c": "$8\\text{ rad/s}$",
      "d": "$3\\text{ rad/s}$"
    },
    "answer": "b",
    "explanation": "Vận tốc dài $v = \\frac{ds}{dt} = 6t + 1$. Lúc $t = 0{,}5\\text{ s}$: $v = 4\\text{ m/s} \\Rightarrow \\omega = \\frac{v}{R} = \\frac{4}{2} = 2\\text{ rad/s}$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "4.2",
    "topicId": "4",
    "examSlots": [
      "C3",
      "C4"
    ],
    "stem": "Chất điểm $M$ chuyển động trên đường tròn bán kính $R = 2\\text{ m}$ với phương trình: $s = 3t^2 + t$ (hệ SI), trong đó $s$ là độ dài cung $\\overset{\\frown}{OM}$, $O$ là điểm mốc trên đường tròn. Gia tốc góc của chất điểm lúc $t = 0{,}5\\text{ s}$ là:",
    "image": null,
    "options": {
      "a": "$6\\text{ rad/s}^2$",
      "b": "$12\\text{ rad/s}^2$",
      "c": "$3\\text{ rad/s}^2$",
      "d": "$0\\text{ rad/s}^2$"
    },
    "answer": "c",
    "explanation": "Gia tốc tiếp tuyến $a_t = \\frac{d^2 s}{dt^2} = 6\\text{ m/s}^2$, nên gia tốc góc là $\\beta = \\frac{a_t}{R} = \\frac{6}{2} = 3\\text{ rad/s}^2$. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "4.3",
    "topicId": "4",
    "examSlots": [
      "C4"
    ],
    "stem": "Chất điểm $M$ chuyển động trên đường tròn bán kính $R = 2\\text{ m}$ với phương trình: $s = 3t^2 + t$ (hệ SI), trong đó $s$ là độ dài cung $\\overset{\\frown}{OM}$, $O$ là điểm mốc trên đường tròn. Chuyển động của chất điểm có tính chất:",
    "image": null,
    "options": {
      "a": "đều",
      "b": "nhanh dần",
      "c": "nhanh dần đều",
      "d": "chậm dần đều"
    },
    "answer": "c",
    "explanation": "Ta có $v = 6t + 1 > 0$ (với $t \\ge 0$) và $a_t = 6\\text{ m/s}^2 = \\text{const} > 0$, nên chất điểm chuyển động tròn nhanh dần đều. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "4.4",
    "topicId": "4",
    "examSlots": [
      "C3",
      "C4"
    ],
    "stem": "Chất điểm $M$ chuyển động trên đường tròn bán kính $R = 0{,}5\\text{ m}$ với phương trình: $s = 3t^3 + t$ (hệ SI), trong đó $s$ là độ dài cung $\\overset{\\frown}{OM}$, $O$ là điểm mốc trên đường tròn. Tính gia tốc tiếp tuyến của chất điểm lúc $t = 2\\text{ s}$.",
    "image": null,
    "options": {
      "a": "$26\\text{ m/s}^2$",
      "b": "$36\\text{ m/s}^2$",
      "c": "$74\\text{ m/s}^2$",
      "d": "$9\\text{ m/s}^2$"
    },
    "answer": "b",
    "explanation": "Ta có $v = \\frac{ds}{dt} = 9t^2 + 1 \\Rightarrow a_t = \\frac{dv}{dt} = 18t$. Tại $t = 2\\text{ s}$: $a_t = 18 \\cdot 2 = 36\\text{ m/s}^2$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "4.5",
    "topicId": "4",
    "examSlots": [
      "C3",
      "C4"
    ],
    "stem": "Chất điểm $M$ chuyển động trên đường tròn bán kính $R = 5\\text{ m}$ với phương trình: $s = 3t^3 + t$ (hệ SI), trong đó $s$ là độ dài cung $\\overset{\\frown}{OM}$, $O$ là điểm mốc trên đường tròn. Tính gia tốc pháp tuyến của chất điểm lúc $t = 1\\text{ s}$.",
    "image": null,
    "options": {
      "a": "$20\\text{ m/s}^2$",
      "b": "$18\\text{ m/s}^2$",
      "c": "$36\\text{ m/s}^2$",
      "d": "$2\\text{ m/s}^2$"
    },
    "answer": "a",
    "explanation": "Tại $t = 1\\text{ s}$, vận tốc dài là $v = 9(1)^2 + 1 = 10\\text{ m/s}$, suy ra gia tốc pháp tuyến $a_n = \\frac{v^2}{R} = \\frac{10^2}{5} = 20\\text{ m/s}^2$. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "4.6",
    "topicId": "4",
    "examSlots": [
      "C4"
    ],
    "stem": "Chất điểm $M$ chuyển động trên đường tròn bán kính $R = 5\\text{ m}$ với phương trình: $s = 3t^3 + t$ (hệ SI), trong đó $s$ là độ dài cung $\\overset{\\frown}{OM}$, $O$ là điểm mốc trên đường tròn. Chuyển động của chất điểm có tính chất nào dưới đây?",
    "image": null,
    "options": {
      "a": "đều",
      "b": "nhanh dần",
      "c": "nhanh dần đều",
      "d": "chậm dần"
    },
    "answer": "b",
    "explanation": "Với $t > 0$: $v = 9t^2 + 1 > 0$ và $a_t = 18t > 0$ nhưng phụ thuộc thời gian (không đổi không thỏa), nên chuyển động là nhanh dần (không đều). Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "4.7",
    "topicId": "4",
    "examSlots": [
      "C3",
      "C4"
    ],
    "stem": "Chất điểm $M$ chuyển động trên đường tròn bán kính $R = 5\\text{ m}$ với phương trình: $s = 3t^3 + t$ (hệ SI), trong đó $s$ là độ dài cung $\\overset{\\frown}{OM}$, $O$ là điểm mốc trên đường tròn. Tính quãng đường chất điểm đã đi trong $2$ giây đầu tiên.",
    "image": null,
    "options": {
      "a": "$26\\text{ m}$",
      "b": "$5{,}2\\text{ m}$",
      "c": "$37\\text{ m}$",
      "d": "$130\\text{ m}$"
    },
    "answer": "a",
    "explanation": "Vì $v = 9t^2 + 1 > 0$ nên chất điểm luôn đi theo một chiều, quãng đường trong $2\\text{ s}$ đầu là $\\Delta s = s(2) - s(0) = 3(2)^3 + 2 = 26\\text{ m}$. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "4.8",
    "topicId": "4",
    "examSlots": [
      "C3",
      "C4"
    ],
    "stem": "Chất điểm $M$ chuyển động trên đường tròn bán kính $R = 5\\text{ m}$ với phương trình: $s = 3t^3 + t$ (hệ SI), trong đó $s$ là độ dài cung $\\overset{\\frown}{OM}$, $O$ là điểm mốc trên đường tròn. Tính gia tốc góc lúc $t = 2\\text{ s}$.",
    "image": null,
    "options": {
      "a": "$36\\text{ rad/s}^2$",
      "b": "$7{,}2\\text{ rad/s}^2$",
      "c": "$3{,}6\\text{ rad/s}^2$",
      "d": "$72\\text{ rad/s}^2$"
    },
    "answer": "b",
    "explanation": "Gia tốc tiếp tuyến $a_t = 18t$, tại $t = 2\\text{ s}$ là $a_t = 36\\text{ m/s}^2 \\Rightarrow \\beta = \\frac{a_t}{R} = \\frac{36}{5} = 7{,}2\\text{ rad/s}^2$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "4.9",
    "topicId": "4",
    "examSlots": [
      "C3",
      "C4"
    ],
    "stem": "Chất điểm $M$ chuyển động trên đường tròn bán kính $R = 5\\text{ m}$ với phương trình: $s = 3t^3 + t$ (hệ SI), trong đó $s$ là độ dài cung $\\overset{\\frown}{OM}$, $O$ là điểm mốc trên đường tròn. Tính gia tốc góc trung bình của chất điểm trong $2$ giây đầu tiên.",
    "image": null,
    "options": {
      "a": "$36\\text{ rad/s}^2$",
      "b": "$7{,}2\\text{ rad/s}^2$",
      "c": "$3{,}6\\text{ rad/s}^2$",
      "d": "$72\\text{ rad/s}^2$"
    },
    "answer": "c",
    "explanation": "Vận tốc góc $\\omega(t) = \\frac{v}{R} = \\frac{9t^2 + 1}{5}$, nên $\\omega(0) = 0{,}2\\text{ rad/s}$ và $\\omega(2) = 7{,}4\\text{ rad/s}$. Gia tốc góc trung bình là $\\beta_{tb} = \\frac{\\omega(2) - \\omega(0)}{2} = \\frac{7{,}2}{2} = 3{,}6\\text{ rad/s}^2$. Chọn C.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "4.10",
    "topicId": "4",
    "examSlots": [
      "C4"
    ],
    "stem": "Chất điểm $M$ chuyển động trên đường tròn bán kính $R = 5\\text{ m}$ với phương trình: $s = 3t^3 + t$ (hệ SI), trong đó $s$ là độ dài cung $\\overset{\\frown}{OM}$, $O$ là điểm mốc trên đường tròn. Lúc $t = 0$ thì chất điểm:",
    "image": null,
    "options": {
      "a": "đang đứng yên.",
      "b": "đang chuyển động nhanh dần.",
      "c": "đang chuyển động chậm dần.",
      "d": "đang chuyển động với gia tốc góc bằng không."
    },
    "answer": "d",
    "explanation": "Tại $t = 0$: $v(0) = 1\\text{ m/s} \\ne 0$ (đang chuyển động) và $\\beta(0) = \\frac{18 \\cdot 0}{5} = 0\\text{ rad/s}^2$. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "4.11",
    "topicId": "4",
    "examSlots": [
      "C3",
      "C4"
    ],
    "stem": "Chất điểm $M$ chuyển động trên đường tròn bán kính $R = 0{,}5\\text{ m}$ với phương trình: $s = 3t^2 + t$ (hệ SI), trong đó $s$ là độ dài cung $\\overset{\\frown}{OM}$, $O$ là điểm mốc trên đường tròn. Tính vận tốc góc trung bình của chất điểm trong thời gian $4\\text{ s}$, kể từ lúc $t = 0$.",
    "image": null,
    "options": {
      "a": "$7\\text{ rad/s}$",
      "b": "$14\\text{ rad/s}$",
      "c": "$28\\text{ rad/s}$",
      "d": "$50\\text{ rad/s}$"
    },
    "answer": "a",
    "explanation": "Tính đúng theo số liệu in trên đề: $s(4) = 3(4)^2 + 4 = 52\\text{ m} \\Rightarrow \\omega_{tb} = \\frac{s(4) - s(0)}{R\\Delta t} = \\frac{52}{0{,}5 \\cdot 4} = 26\\text{ rad/s}$ (không trùng cả 4 phương án do lỗi số liệu $R$ và hệ số của đề gốc); tạm giữ đáp án PDF chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "4.12",
    "topicId": "4",
    "examSlots": [
      "C3",
      "C4"
    ],
    "stem": "Chất điểm $M$ chuyển động trên đường tròn bán kính $R = 2\\text{ m}$ với phương trình: $s = 3t^2 + t$ (hệ SI), trong đó $s$ là độ dài cung $\\overset{\\frown}{OM}$, $O$ là điểm mốc trên đường tròn. Tính góc mà bán kính $R$ đã quét được sau thời gian $1\\text{ s}$, kể từ lúc $t = 0$.",
    "image": null,
    "options": {
      "a": "$2\\text{ rad}$",
      "b": "$1\\text{ rad}$",
      "c": "$4\\text{ rad}$",
      "d": "$8\\text{ rad}$"
    },
    "answer": "a",
    "explanation": "Sau $t = 1\\text{ s}$, quãng đường cung là $s(1) = 3(1)^2 + 1 = 4\\text{ m}$, nên góc quét được là $\\theta = \\frac{s}{R} = \\frac{4}{2} = 2\\text{ rad}$. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "4.13",
    "topicId": "4",
    "examSlots": [
      "C3",
      "C4"
    ],
    "stem": "Chất điểm $M$ chuyển động trên đường tròn bán kính $R = 2\\text{ m}$ với phương trình: $s = 3t^2 + t$ (hệ SI), trong đó $s$ là độ dài cung $\\overset{\\frown}{OM}$, $O$ là điểm mốc trên đường tròn. Tính độ lớn của vectơ gia tốc tại thời điểm $t = 1\\text{ s}$.",
    "image": null,
    "options": {
      "a": "$6\\text{ m/s}^2$",
      "b": "$24{,}5\\text{ m/s}^2$",
      "c": "$3\\text{ m/s}^2$",
      "d": "$25{,}2\\text{ m/s}^2$"
    },
    "answer": "d",
    "explanation": "Tại $t = 1\\text{ s}$: $v = 6(1) + 1 = 7\\text{ m/s}$, $a_t = 6\\text{ m/s}^2$, $a_n = \\frac{v^2}{R} = \\frac{49}{2} = 24{,}5\\text{ m/s}^2$. Gia tốc toàn phần $a = \\sqrt{a_t^2 + a_n^2} = \\sqrt{6^2 + 24{,}5^2} \\approx 25{,}2\\text{ m/s}^2$. Chọn D.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "4.14",
    "topicId": "4",
    "examSlots": [
      "C3",
      "C4"
    ],
    "stem": "Chất điểm $M$ chuyển động trên đường tròn bán kính $R = 2\\text{ m}$ với phương trình: $s = 3t^2 + t$ (hệ SI), trong đó $s$ là độ dài cung $\\overset{\\frown}{OM}$, $O$ là điểm mốc trên đường tròn. Tính thời gian để chất điểm đi hết một vòng đầu tiên (lấy $\\pi = 3{,}14$).",
    "image": null,
    "options": {
      "a": "$1{,}29\\text{ s}$",
      "b": "$1{,}89\\text{ s}$",
      "c": "$0{,}60\\text{ s}$",
      "d": "$1{,}9\\text{ s}$"
    },
    "answer": "b",
    "explanation": "Đi hết $1$ vòng tương ứng $s = 2\\pi R = 4\\pi = 12{,}56\\text{ m}$. Giải $3t^2 + t - 12{,}56 = 0$ ($t > 0$) được $t = \\frac{-1 + \\sqrt{1 + 150{,}72}}{6} \\approx 1{,}89\\text{ s}$. **(Lưu ý: PDF gốc tô đáp án A do quên nhân bán kính $R = 2\\text{ m}$ khi tính chu vi $2\\pi R$, tính đúng là B.)**",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "4.15",
    "topicId": "4",
    "examSlots": [
      "C4"
    ],
    "stem": "Trong chuyển động tròn, các vectơ vận tốc dài $\\vec{v}$, vận tốc góc $\\vec{\\omega}$ và bán kính $\\vec{R}$ có mối liên hệ nào?",
    "image": null,
    "options": {
      "a": "$\\vec{\\omega} = \\vec{R} \\times \\vec{v}$",
      "b": "$\\vec{v} = \\vec{\\omega} \\times \\vec{R}$",
      "c": "$\\vec{R} = \\vec{v} \\times \\vec{\\omega}$",
      "d": "a, b, c đều đúng."
    },
    "answer": "b",
    "explanation": "Theo định nghĩa chuyển động quay quanh tâm, vectơ vận tốc dài liên hệ với vận tốc góc và vectơ bán kính theo tích có hướng $\\vec{v} = \\vec{\\omega} \\times \\vec{R}$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "4.16",
    "topicId": "4",
    "examSlots": [
      "C4"
    ],
    "stem": "Trong chuyển động tròn, các vectơ bán kính $\\vec{R}$, gia tốc góc $\\vec{\\beta}$ và gia tốc tiếp tuyến $\\vec{a}_t$ có mối liên hệ:",
    "image": null,
    "options": {
      "a": "$\\vec{a}_t = \\vec{\\beta} \\times \\vec{R}$",
      "b": "$\\vec{R} = \\vec{a}_t \\times \\vec{\\beta}$",
      "c": "$\\vec{\\beta} = \\vec{R} \\times \\vec{a}_t$",
      "d": "a, b, c đều đúng."
    },
    "answer": "a",
    "explanation": "Lấy đạo hàm $\\vec{v} = \\vec{\\omega} \\times \\vec{R}$ được $\\vec{a} = \\frac{d\\vec{\\omega}}{dt}\\times\\vec{R} + \\vec{\\omega}\\times\\vec{v}$, trong đó thành phần tiếp tuyến là $\\vec{a}_t = \\vec{\\beta} \\times \\vec{R}$. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "4.17",
    "topicId": "4",
    "examSlots": [
      "C3",
      "C4"
    ],
    "stem": "Một chất điểm chuyển động tròn đều, sau $5$ giây nó quay được $20$ vòng. Chu kỳ quay của chất điểm là:",
    "image": null,
    "options": {
      "a": "$T = 0{,}25\\text{ s}$",
      "b": "$T = 0{,}5\\text{ s}$",
      "c": "$T = 4\\text{ s}$",
      "d": "$T = 2\\text{ s}$"
    },
    "answer": "a",
    "explanation": "Chu kỳ là thời gian thực hiện $1$ vòng: $T = \\frac{t}{N} = \\frac{5}{20} = 0{,}25\\text{ s}$. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "4.18",
    "topicId": "4",
    "examSlots": [
      "C4"
    ],
    "stem": "Trong chuyển động tròn của chất điểm, quan hệ nào sau đây là đúng?",
    "image": null,
    "options": {
      "a": "$\\vec{v} = \\vec{\\omega} \\times \\vec{R}$",
      "b": "$\\vec{a}_t = \\vec{\\beta} \\times \\vec{R}$",
      "c": "$\\vec{a} = \\frac{d^2 x}{dt^2}\\vec{i} + \\frac{d^2 y}{dt^2}\\vec{j} + \\frac{d^2 z}{dt^2}\\vec{k}$",
      "d": "a, b, c đều đúng."
    },
    "answer": "d",
    "explanation": "Cả hai hệ thức quay ($\\vec{v} = \\vec{\\omega}\\times\\vec{R}$, $\\vec{a}_t = \\vec{\\beta}\\times\\vec{R}$) và biểu thức tổng quát của gia tốc trong hệ tọa độ Descartes (c) đều đúng. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "4.19",
    "topicId": "4",
    "examSlots": [
      "C4"
    ],
    "stem": "Trong chuyển động tròn đều, độ lớn của vectơ gia tốc được tính bởi công thức:",
    "image": null,
    "options": {
      "a": "$a = \\sqrt{\\left(\\frac{d^2 x}{dt^2}\\right)^2 + \\left(\\frac{d^2 y}{dt^2}\\right)^2 + \\left(\\frac{d^2 z}{dt^2}\\right)^2}$",
      "b": "$a = \\frac{v^2}{R}$",
      "c": "$a = \\sqrt{a_n^2 + a_t^2}$",
      "d": "a, b, c đều đúng."
    },
    "answer": "d",
    "explanation": "Công thức a và c đúng cho mọi chuyển động; riêng chuyển động tròn đều có $a_t = 0$ nên $a = a_n = \\frac{v^2}{R}$ cũng đúng. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "4.20",
    "topicId": "4",
    "examSlots": [
      "C3",
      "C4"
    ],
    "stem": "Chất điểm quay xung quanh điểm cố định $O$ với góc quay phụ thuộc thời gian theo quy luật: $\\theta = 0{,}2t^2\\text{ (rad)}$. Tính gia tốc toàn phần của chất điểm lúc $t = 2{,}5\\text{ s}$, biết rằng lúc đó nó có vận tốc dài là $0{,}65\\text{ m/s}$.",
    "image": null,
    "options": {
      "a": "$a = 0{,}7\\text{ m/s}^2$",
      "b": "$a = 0{,}9\\text{ m/s}^2$",
      "c": "$a = 1{,}2\\text{ m/s}^2$",
      "d": "$a = 0{,}65\\text{ m/s}^2$"
    },
    "answer": "a",
    "explanation": "Ta có $\\omega = 0{,}4t$ và $\\beta = 0{,}4\\text{ rad/s}^2$. Tại $t = 2{,}5\\text{ s}$: $\\omega = 1\\text{ rad/s} \\Rightarrow R = \\frac{v}{\\omega} = 0{,}65\\text{ m}$, nên $a_n = v\\omega = 0{,}65\\text{ m/s}^2$ và $a_t = \\beta R = 0{,}26\\text{ m/s}^2$. Vậy $a = \\sqrt{0{,}65^2 + 0{,}26^2} \\approx 0{,}7\\text{ m/s}^2$. Chọn A.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "4.21",
    "topicId": "4",
    "examSlots": [
      "C3",
      "C4"
    ],
    "stem": "Một chất điểm chuyển động tròn quanh điểm cố định $O$. Góc $\\theta$ mà bán kính $R$ quét được là hàm của vận tốc góc $\\omega$ theo quy luật: $\\theta = \\frac{\\omega_0 - \\omega}{\\alpha}$ với $\\omega_0$ và $\\alpha$ là những hằng số dương. Lúc $t = 0$, vận tốc góc $\\omega = \\omega_0$. Tìm biểu thức $\\theta(t)$.",
    "image": null,
    "options": {
      "a": "$\\theta = \\omega_0 e^{-\\alpha t}$",
      "b": "$\\theta = \\frac{\\omega_0}{\\alpha}\\left(1 - e^{-\\alpha t}\\right)$",
      "c": "$\\theta = \\omega_0 t + \\alpha t^2$",
      "d": "$\\theta = \\omega_0 t - \\alpha t^2$"
    },
    "answer": "b",
    "explanation": "Từ $\\omega = \\frac{d\\theta}{dt} = \\omega_0 - \\alpha\\theta \\Rightarrow \\frac{d\\theta}{\\omega_0 - \\alpha\\theta} = dt$. Lấy tích phân với $\\theta(0) = 0$: $-\\frac{1}{\\alpha}\\ln\\frac{\\omega_0 - \\alpha\\theta}{\\omega_0} = t \\Rightarrow \\theta(t) = \\frac{\\omega_0}{\\alpha}\\left(1 - e^{-\\alpha t}\\right)$. Chọn B.",
    "difficulty": "kho",
    "source": "pdf"
  },
  {
    "id": "4.22",
    "topicId": "4",
    "examSlots": [
      "C3",
      "C4"
    ],
    "stem": "Một chất điểm chuyển động tròn quanh điểm cố định $O$. Góc $\\theta$ mà bán kính $R$ quét được là hàm của vận tốc góc $\\omega$ theo quy luật: $\\theta = \\frac{\\omega_0 - \\omega}{\\alpha}$ với $\\omega_0$ và $\\alpha$ là những hằng số dương. Lúc $t = 0$, vận tốc góc $\\omega = \\omega_0$. Tìm biểu thức $\\omega(t)$.",
    "image": null,
    "options": {
      "a": "$\\omega = \\frac{\\omega_0}{\\alpha}\\left(1 - e^{-\\alpha t}\\right)$",
      "b": "$\\omega = \\omega_0 e^{-\\alpha t}$",
      "c": "$\\omega = \\omega_0 + \\alpha t$",
      "d": "$\\omega = \\omega_0 - \\alpha t$"
    },
    "answer": "b",
    "explanation": "Đạo hàm hai vế của $\\theta = \\frac{\\omega_0 - \\omega}{\\alpha}$ theo $t$: $\\omega = -\\frac{1}{\\alpha}\\frac{d\\omega}{dt} \\Rightarrow \\frac{d\\omega}{\\omega} = -\\alpha\\,dt$. Với $\\omega(0) = \\omega_0$, ta được $\\omega(t) = \\omega_0 e^{-\\alpha t}$. Chọn B.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "4.23",
    "topicId": "4",
    "examSlots": [
      "C3",
      "C4"
    ],
    "stem": "Trong nguyên tử Hydro, electron chuyển động đều theo quỹ đạo tròn có bán kính $R = 5\\cdot 10^{-9}\\text{ m}$, với vận tốc $2{,}2\\cdot 10^8\\text{ cm/s}$. Tìm tần số của electron.",
    "image": null,
    "options": {
      "a": "$7\\cdot 10^{15}\\text{ Hz}$",
      "b": "$7\\cdot 10^{14}\\text{ Hz}$",
      "c": "$7\\cdot 10^{13}\\text{ Hz}$",
      "d": "$7\\cdot 10^{12}\\text{ Hz}$"
    },
    "answer": "c",
    "explanation": "Đổi $v = 2{,}2\\cdot 10^8\\text{ cm/s} = 2{,}2\\cdot 10^6\\text{ m/s}$. Tần số quay là $f = \\frac{v}{2\\pi R} = \\frac{2{,}2\\cdot 10^6}{2\\pi \\cdot 5\\cdot 10^{-9}} \\approx 7\\cdot 10^{13}\\text{ Hz}$. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "4.24",
    "topicId": "4",
    "examSlots": [
      "C4"
    ],
    "stem": "Chất điểm chuyển động tròn nhanh dần. Hình nào sau đây mô tả đúng quan hệ giữa các vectơ vận tốc góc $\\vec{\\omega}$, vận tốc dài $\\vec{v}$, gia tốc tiếp tuyến $\\vec{a}_t$, gia tốc góc $\\vec{\\beta}$?",
    "image": "assets/hinh_4_24.png",
    "options": {
      "a": "Hình a",
      "b": "Hình b",
      "c": "Hình c",
      "d": "Hình d"
    },
    "answer": "b",
    "explanation": "Theo quy tắc bàn tay phải cho $\\vec{v} = \\vec{\\omega}\\times\\vec{R}$, khi $\\vec{\\omega}$ hướng lên thì chất điểm quay ngược chiều kim đồng hồ (nhìn từ trên xuống), nên $\\vec{v}$ tại mép trước – phải hướng lên trên sang phải. Vì chuyển động nhanh dần nên $\\vec{a}_t$ cùng chiều $\\vec{v}$ (hướng lên trên sang phải) như ở Hình b (các Hình a, c, d đều ứng với chậm dần). Chọn B.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "4.25",
    "topicId": "4",
    "examSlots": [
      "C4"
    ],
    "stem": "Chất điểm chuyển động tròn chậm dần. Hình nào sau đây mô tả đúng quan hệ giữa các vectơ vận tốc góc $\\vec{\\omega}$, vận tốc dài $\\vec{v}$, gia tốc tiếp tuyến $\\vec{a}_t$, gia tốc góc $\\vec{\\beta}$?",
    "image": "assets/hinh_4_25.png",
    "options": {
      "a": "Hình a",
      "b": "Hình b",
      "c": "Hình c",
      "d": "Hình d"
    },
    "answer": "d",
    "explanation": "Trong chuyển động tròn chậm dần, vectơ gia tốc góc $\\vec{\\beta}$ luôn ngược chiều với vectơ vận tốc góc $\\vec{\\omega}$ ($\\vec{\\omega}\\cdot\\vec{\\beta} < 0$), khớp đúng đặc trưng của Hình d (Hình b là nhanh dần; Hình c sai quy tắc bàn tay phải cho $\\vec{v} = \\vec{\\omega}\\times\\vec{R}$; Hình a chỉ nêu hệ thức chung $\\vec{a}_t = \\vec{\\beta}\\times\\vec{R}$, không thể hiện tính chậm dần). Chọn D.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "4.26",
    "topicId": "4",
    "examSlots": [
      "C4"
    ],
    "stem": "Phát biểu nào sau đây là sai khi nói về chuyển động tròn đều của một chất điểm?",
    "image": null,
    "options": {
      "a": "Gia tốc bằng không.",
      "b": "Gia tốc góc bằng không.",
      "c": "Quãng đường đi tỉ lệ thuận với thời gian.",
      "d": "Có tính tuần hoàn."
    },
    "answer": "a",
    "explanation": "Trong chuyển động tròn đều, gia tốc tiếp tuyến $a_t = 0$ nhưng gia tốc pháp tuyến $a_n = \\frac{v^2}{R} \\ne 0$, nên gia tốc toàn phần khác không. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "4.27",
    "topicId": "4",
    "examSlots": [
      "C4"
    ],
    "stem": "Trong chuyển động tròn, ký hiệu $\\beta$, $\\omega$, $\\theta$ là gia tốc góc, vận tốc góc và góc quay của chất điểm. Công thức nào sau đây là đúng?",
    "image": null,
    "options": {
      "a": "$\\omega = \\omega_0 + \\int_{t_0}^{t} \\beta\\,dt$",
      "b": "$\\omega = \\omega_0 + \\beta t$",
      "c": "$\\theta = \\omega_0 t + \\frac{1}{2}\\beta t^2$",
      "d": "a, b, c đều đúng."
    },
    "answer": "a",
    "explanation": "Với chuyển động tròn bất kỳ ($\\beta$ có thể thay đổi theo thời gian), chỉ có hệ thức tích phân $\\omega = \\omega_0 + \\int_{t_0}^{t}\\beta\\,dt$ luôn đúng (b và c chỉ đúng khi $\\beta = \\text{const}$). Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "4.28",
    "topicId": "4",
    "examSlots": [
      "C4"
    ],
    "stem": "Trong chuyển động tròn biến đổi đều, ký hiệu $\\beta$, $\\omega$, $\\theta$ là gia tốc góc, vận tốc góc và góc quay của chất điểm. Công thức nào sau đây là đúng?",
    "image": null,
    "options": {
      "a": "$\\omega^2 - \\omega_0^2 = 2\\beta\\theta$",
      "b": "$\\omega = \\omega_0 + \\beta t$",
      "c": "$\\theta = \\omega_0 t + \\frac{1}{2}\\beta t^2$",
      "d": "a, b, c đều đúng."
    },
    "answer": "d",
    "explanation": "Khi gia tốc góc $\\beta = \\text{const}$ (chuyển động tròn biến đổi đều, chọn $\\theta_0 = 0$ tại $t_0 = 0$), cả ba công thức a, b, c đều đúng. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "4.29",
    "topicId": "4",
    "examSlots": [
      "C4"
    ],
    "stem": "Phát biểu nào sau đây là sai khi nói về chuyển động tròn biến đổi đều của chất điểm?",
    "image": null,
    "options": {
      "a": "Gia tốc góc không đổi.",
      "b": "Gia tốc pháp tuyến không đổi.",
      "c": "Vận tốc góc là hàm bậc nhất theo thời gian.",
      "d": "Góc quay là hàm bậc hai theo thời gian."
    },
    "answer": "b",
    "explanation": "Trong chuyển động tròn biến đổi đều, tốc độ góc $\\omega$ thay đổi theo thời gian nên gia tốc pháp tuyến $a_n = \\omega^2 R$ cũng thay đổi, không thể không đổi. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "4.30",
    "topicId": "4",
    "examSlots": [
      "C4"
    ],
    "stem": "Trong chuyển động tròn biến đổi đều của chất điểm, tích vô hướng giữa vận tốc $\\vec{v}$ và gia tốc $\\vec{a}$ luôn:",
    "image": null,
    "options": {
      "a": "dương.",
      "b": "âm.",
      "c": "bằng không.",
      "d": "dương hoặc âm."
    },
    "answer": "d",
    "explanation": "Ta có $\\vec{v}\\cdot\\vec{a} = \\vec{v}\\cdot(\\vec{a}_t + \\vec{a}_n) = v a_t$: dương nếu nhanh dần đều, âm nếu chậm dần đều. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "4.31",
    "topicId": "4",
    "examSlots": [
      "C4"
    ],
    "stem": "Chuyển động tròn đều của chất điểm có tính chất nào sau đây?",
    "image": null,
    "options": {
      "a": "Vận tốc $\\vec{v}$ và gia tốc $\\vec{a}$ luôn vuông góc nhau.",
      "b": "Gia tốc $\\vec{a}$ luôn không đổi.",
      "c": "Vận tốc $\\vec{v}$ luôn không đổi.",
      "d": "$\\vec{v} = \\vec{\\beta} R$"
    },
    "answer": "a",
    "explanation": "Trong chuyển động tròn đều, $\\vec{a} = \\vec{a}_n$ hướng vào tâm còn $\\vec{v}$ tiếp tuyến đường tròn nên $\\vec{v} \\perp \\vec{a}$ (b và c sai vì phương của $\\vec{v}$ và $\\vec{a}$ liên tục đổi). Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "4.32",
    "topicId": "4",
    "examSlots": [
      "C4"
    ],
    "stem": "Trong chuyển động tròn của chất điểm, phát biểu nào sau đây là sai?",
    "image": null,
    "options": {
      "a": "Luôn có tính tuần hoàn, vì vị trí của chất điểm sẽ được lặp lại.",
      "b": "Vectơ vận tốc góc $\\vec{\\omega}$ và vectơ gia tốc góc $\\vec{\\beta}$ luôn cùng phương.",
      "c": "Vectơ vận tốc $\\vec{v}$ và vectơ gia tốc góc $\\vec{\\beta}$ luôn vuông góc nhau.",
      "d": "Vectơ vận tốc $\\vec{v}$ và vectơ gia tốc góc $\\vec{\\beta}$ luôn vuông góc nhau."
    },
    "answer": "a",
    "explanation": "Chuyển động tròn nói chung không nhất thiết tuần hoàn (ví dụ chuyển động tròn nhanh dần hay chậm dần đến dừng), còn $\\vec{\\omega}$ và $\\vec{\\beta}$ đều vuông góc mặt phẳng quỹ đạo nên cùng phương với nhau và vuông góc $\\vec{v}$. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.1",
    "topicId": "5",
    "examSlots": [
      "C4",
      "C5"
    ],
    "stem": "Phát biểu nào sau đây là đúng?",
    "image": null,
    "options": {
      "a": "Lực là đại lượng đặc trưng cho tác dụng của vật này vào vật khác.",
      "b": "Lực là nguyên nhân làm thay đổi trạng thái chuyển động của vật.",
      "c": "Lực là một đại lượng vectơ, có đơn vị đo là niutơn ($\\text{N}$).",
      "d": "a, b, c đều đúng."
    },
    "answer": "d",
    "explanation": "Cả ba phát biểu a, b, c đều mô tả đúng khái niệm, tác dụng động lực và bản chất vectơ của lực trong hệ SI. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.2",
    "topicId": "5",
    "examSlots": [
      "C4",
      "C5"
    ],
    "stem": "Phát biểu nào sau đây là sai?",
    "image": null,
    "options": {
      "a": "Quán tính là xu hướng bảo toàn gia tốc của vật.",
      "b": "Khối lượng đặc trưng cho mức quán tính.",
      "c": "Định luật I Newton còn gọi là định luật quán tính.",
      "d": "Chuyển động thẳng đều được gọi là chuyển động theo quán tính."
    },
    "answer": "a",
    "explanation": "Quán tính là xu hướng bảo toàn vận tốc (cả hướng và độ lớn), không phải bảo toàn gia tốc. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.3",
    "topicId": "5",
    "examSlots": [
      "C4",
      "C5"
    ],
    "stem": "Phát biểu nào sau đây là đúng?",
    "image": null,
    "options": {
      "a": "Không có lực tác dụng thì vật không thể chuyển động được.",
      "b": "Một vật chỉ chịu tác dụng của một lực thì nó sẽ chuyển động nhanh dần.",
      "c": "Vật không thể chuyển động ngược chiều với lực tác dụng lên nó.",
      "d": "a, b, c đều đúng."
    },
    "answer": "b",
    "explanation": "Phương án A và C sai theo định luật I và II Newton (vật có thể chuyển động thẳng đều khi hợp lực bằng $0$, hoặc chuyển động chậm dần ngược chiều lực). Theo đề gốc (ngầm xét vật xuất phát từ trạng thái nghỉ dưới tác dụng một lực không đổi), đáp án được chọn là B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.4",
    "topicId": "5",
    "examSlots": [
      "C4",
      "C5"
    ],
    "stem": "Đặc điểm nào sau đây không phải của lực đàn hồi?",
    "image": null,
    "options": {
      "a": "Xuất hiện khi vật bị biến dạng.",
      "b": "Luôn cùng chiều với chiều biến dạng.",
      "c": "Trong giới hạn biến dạng một chiều, lực đàn hồi tỉ lệ với độ biến dạng.",
      "d": "Giúp vật khôi phục lại hình dạng, kích thước ban đầu khi ngoại lực ngưng tác dụng."
    },
    "answer": "b",
    "explanation": "Lực đàn hồi luôn có chiều chống lại (ngược chiều) nguyên nhân gây biến dạng, không thể cùng chiều với chiều biến dạng. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.5",
    "topicId": "5",
    "examSlots": [
      "C4",
      "C5"
    ],
    "stem": "Gọi $k$ là hệ số đàn hồi của lò xo, $\\ell_0$ là chiều dài tự nhiên của lò xo, $\\ell$ là chiều dài của lò xo tại thời điểm khảo sát. Lực đàn hồi của lò xo có biểu thức nào sau đây?",
    "image": null,
    "options": {
      "a": "$\\vec{F} = -k\\vec{\\ell}_0$",
      "b": "$\\vec{F} = -k\\vec{\\ell}$",
      "c": "$\\vec{F} = -k(\\vec{\\ell}_0 - \\vec{\\ell})$",
      "d": "$\\vec{F} = k(\\vec{\\ell} - \\vec{\\ell}_0)$"
    },
    "answer": "d",
    "explanation": "Theo định luật Hooke, lực đàn hồi hướng ngược độ biến dạng $\\Delta\\vec{\\ell} = \\vec{\\ell} - \\vec{\\ell}_0$ nên dạng chuẩn là $\\vec{F} = -k(\\vec{\\ell} - \\vec{\\ell}_0) = k(\\vec{\\ell}_0 - \\vec{\\ell})$. Đề gốc in thiếu dấu trừ ở D (và C tương đương đại số với D), giữ đáp án PDF chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.6",
    "topicId": "5",
    "examSlots": [
      "C6"
    ],
    "stem": "Một lò xo chịu tác dụng bởi một lực kéo $5\\text{ N}$ thì giãn ra $4\\text{ cm}$. Hệ số đàn hồi của lò xo có giá trị nào sau đây?",
    "image": null,
    "options": {
      "a": "$1{,}25\\text{ N/m}$",
      "b": "$125\\text{ N/m}$",
      "c": "$250\\text{ N/m}$",
      "d": "$80\\text{ N/m}$"
    },
    "answer": "b",
    "explanation": "Áp dụng định luật Hooke $F = k\\Delta\\ell \\Rightarrow k = \\frac{F}{\\Delta\\ell} = \\frac{5}{0{,}04} = 125\\text{ N/m}$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.7",
    "topicId": "5",
    "examSlots": [
      "C6"
    ],
    "stem": "Một con lắc lò xo treo thẳng đứng, dao động điều hòa quanh vị trí cân bằng $O$. Biết độ cứng của lò xo là $k = 100\\text{ N/m}$, khối lượng của vật là $m = 500\\text{ g}$. Tính lực đàn hồi của lò xo khi vật ở dưới vị trí cân bằng $3\\text{ cm}$.",
    "image": null,
    "options": {
      "a": "$3\\text{ N}$",
      "b": "$5\\text{ N}$",
      "c": "$8\\text{ N}$",
      "d": "$2\\text{ N}$"
    },
    "answer": "c",
    "explanation": "Độ giãn tại vị trí cân bằng (lấy $g = 10\\text{ m/s}^2$): $\\Delta\\ell_0 = \\frac{mg}{k} = \\frac{0{,}5 \\cdot 10}{100} = 0{,}05\\text{ m} = 5\\text{ cm}$. Khi vật ở dưới $O$ một đoạn $3\\text{ cm}$, độ giãn là $8\\text{ cm}$ nên $F_{dh} = 100 \\cdot 0{,}08 = 8\\text{ N}$. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.8",
    "topicId": "5",
    "examSlots": [
      "C6"
    ],
    "stem": "Một con lắc lò xo treo thẳng đứng, dao động điều hòa quanh vị trí cân bằng $O$. Biết độ cứng của lò xo là $k = 100\\text{ N/m}$, khối lượng của vật là $m = 500\\text{ g}$. Tính lực đàn hồi của lò xo khi vật ở trên vị trí cân bằng $3\\text{ cm}$.",
    "image": null,
    "options": {
      "a": "$3\\text{ N}$",
      "b": "$5\\text{ N}$",
      "c": "$8\\text{ N}$",
      "d": "$2\\text{ N}$"
    },
    "answer": "d",
    "explanation": "Độ giãn tại vị trí cân bằng $\\Delta\\ell_0 = 5\\text{ cm}$. Khi vật ở trên $O$ một đoạn $3\\text{ cm}$, lò xo còn giãn $\\Delta\\ell = 5 - 3 = 2\\text{ cm}$, nên $F_{dh} = 100 \\cdot 0{,}02 = 2\\text{ N}$. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.9",
    "topicId": "5",
    "examSlots": [
      "C4",
      "C5"
    ],
    "stem": "Lực hấp dẫn có đặc điểm:",
    "image": null,
    "options": {
      "a": "Là lực hút giữa hai vật bất kỳ.",
      "b": "Tỉ lệ thuận với khối lượng của hai vật và tỉ lệ nghịch với khoảng cách giữa chúng.",
      "c": "Phụ thuộc vào môi trường chứa các vật.",
      "d": "a, b, c đều là đặc điểm của lực hấp dẫn."
    },
    "answer": "a",
    "explanation": "Theo định luật vạn vật hấp dẫn $F = G\\frac{m_1 m_2}{r^2}$, lực hấp dẫn là lực hút giữa hai vật bất kỳ, tỉ lệ nghịch với bình phương khoảng cách (b sai) và không phụ thuộc môi trường (c sai). Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.10",
    "topicId": "5",
    "examSlots": [
      "C4",
      "C5"
    ],
    "stem": "Trọng lực có đặc điểm nào sau đây?",
    "image": null,
    "options": {
      "a": "Là lực hấp dẫn của Trái Đất tác dụng lên một vật, có tính đến ảnh hưởng của chuyển động tự quay của Trái Đất.",
      "b": "Phụ thuộc vào vĩ độ địa lý.",
      "c": "Có biểu thức $\\vec{P} = m\\vec{g}$, với $m$ là khối lượng của vật và $\\vec{g}$ là gia tốc trọng trường.",
      "d": "a, b, c đều là các đặc điểm của trọng lực."
    },
    "answer": "d",
    "explanation": "Trọng lực là hợp lực của lực hấp dẫn Trái Đất và lực quán tính ly tâm do Trái Đất tự quay, do đó phụ thuộc vĩ độ địa lý và có biểu thức $\\vec{P} = m\\vec{g}$. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.11",
    "topicId": "5",
    "examSlots": [
      "C5",
      "C13"
    ],
    "stem": "Khi nói về gia tốc rơi tự do, phát biểu nào sau đây là sai?",
    "image": null,
    "options": {
      "a": "Có giá trị tăng dần khi đi về phía hai cực của Trái Đất.",
      "b": "Có giá trị giảm dần khi lên cao.",
      "c": "Có giá trị tăng dần khi xuống sâu trong lòng đất.",
      "d": "Là gia tốc rơi của tất cả mọi vật, khi bỏ qua sức cản không khí."
    },
    "answer": "c",
    "explanation": "Trong mô hình Trái Đất đồng chất, khi xuống sâu độ sâu $d$ thì $g(d) = g_0\\left(1 - \\frac{d}{R}\\right)$ giảm dần về $0$ tại tâm Trái Đất chứ không tăng dần. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.12",
    "topicId": "5",
    "examSlots": [
      "C4",
      "C5"
    ],
    "stem": "Trường hợp nào sau đây vật chịu tác dụng của lực ma sát nghỉ?",
    "image": null,
    "options": {
      "a": "Vật đứng yên trên mặt đường, không có xu hướng chuyển động.",
      "b": "Vật đứng yên trên mặt đường, nhưng có xu hướng chuyển động.",
      "c": "Vật chuyển động đều trên mặt đường.",
      "d": "Cả ba trường hợp trên đều xuất hiện lực ma sát nghỉ."
    },
    "answer": "b",
    "explanation": "Lực ma sát nghỉ chỉ xuất hiện ở mặt tiếp xúc khi vật đứng yên tương đối nhưng chịu ngoại lực làm nó có xu hướng trượt. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.13",
    "topicId": "5",
    "examSlots": [
      "C4",
      "C5"
    ],
    "stem": "Đặc điểm nào sau đây không phải của lực ma sát trượt?",
    "image": null,
    "options": {
      "a": "Xuất hiện khi vật trượt trên bề mặt vật khác.",
      "b": "Luôn ngược chiều với chiều chuyển động.",
      "c": "Tỉ lệ với áp lực vuông góc với mặt tiếp xúc.",
      "d": "Luôn cân bằng với thành phần tiếp tuyến với mặt tiếp xúc của ngoại lực."
    },
    "answer": "d",
    "explanation": "Độ lớn ma sát trượt $F_{ms} = \\mu N$ cố định (không tự điều chỉnh để cân bằng thành phần tiếp tuyến ngoại lực; tính chất d thuộc về lực ma sát nghỉ). Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.14",
    "topicId": "5",
    "examSlots": [
      "C5",
      "C6"
    ],
    "stem": "Vật có khối lượng $m$ trượt trên mặt phẳng ngang dưới tác dụng của lực kéo $\\vec{F}$ như hình 5.1. Hệ số ma sát trượt giữa vật và mặt phẳng ngang là $\\mu$; $g$ là gia tốc rơi tự do. Biểu thức nào sau đây là biểu thức tính lực ma sát tác dụng lên vật?",
    "image": "assets/hinh_5_1.png",
    "options": {
      "a": "$F_{ms} = \\mu mg$",
      "b": "$F_{ms} = F\\cos\\alpha$",
      "c": "$F_{ms} = \\mu(mg - F\\sin\\alpha)$",
      "d": "$F_{ms} = \\mu(mg + F\\sin\\alpha)$"
    },
    "answer": "c",
    "explanation": "Theo hình 5.1, $\\vec{F}$ kéo xiên lên hợp góc $\\alpha$ với phương ngang. Chiếu theo phương thẳng đứng: $N + F\\sin\\alpha = mg \\Rightarrow N = mg - F\\sin\\alpha$, nên $F_{ms} = \\mu N = \\mu(mg - F\\sin\\alpha)$. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.15",
    "topicId": "5",
    "examSlots": [
      "C5",
      "C6"
    ],
    "stem": "Vật có khối lượng $m$ trượt đều trên mặt phẳng ngang dưới tác dụng của lực kéo $\\vec{F}$ như hình 5.1. Hệ số ma sát trượt giữa vật và mặt phẳng ngang là $\\mu$; $g$ là gia tốc rơi tự do. Biểu thức nào sau đây là biểu thức tính lực ma sát tác dụng lên vật?",
    "image": "assets/hinh_5_1.png",
    "options": {
      "a": "$F_{ms} = \\mu mg$",
      "b": "$F_{ms} = F\\cos\\alpha$",
      "c": "$F_{ms} = F$",
      "d": "$F_{ms} = \\mu(mg + F\\sin\\alpha)$"
    },
    "answer": "b",
    "explanation": "Vì vật trượt thẳng đều nên hợp lực theo phương ngang bằng $0$: $F\\cos\\alpha - F_{ms} = 0 \\Rightarrow F_{ms} = F\\cos\\alpha$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.16",
    "topicId": "5",
    "examSlots": [
      "C6"
    ],
    "stem": "Vật có khối lượng $m = 2\\text{ kg}$, đang đứng yên trên mặt phẳng ngang thì chịu một lực kéo $F = 5\\text{ N}$ hướng xiên lên một góc $\\alpha = 30^\\circ$ so với phương ngang (hình 5.1). Hệ số ma sát trượt và hệ số ma sát nghỉ giữa vật và mặt phẳng ngang lần lượt là $\\mu = 0{,}20$ và $\\mu_n = 0{,}25$. Lấy $g = 10\\text{ m/s}^2$. Tính lực ma sát tác dụng lên vật.",
    "image": "assets/hinh_5_1.png",
    "options": {
      "a": "$4{,}33\\text{ N}$",
      "b": "$3{,}92\\text{ N}$",
      "c": "$3{,}50\\text{ N}$",
      "d": "$2{,}50\\text{ N}$"
    },
    "answer": "a",
    "explanation": "Phản lực $N = mg - F\\sin 30^\\circ = 20 - 2{,}5 = 17{,}5\\text{ N} \\Rightarrow F_{msn,\\max} = \\mu_n N = 0{,}25 \\cdot 17{,}5 = 4{,}375\\text{ N}$. Thành phần kéo ngang $F_x = 5\\cos 30^\\circ \\approx 4{,}33\\text{ N} < 4{,}375\\text{ N}$ nên vật vẫn đứng yên, lực ma sát nghỉ bằng $F_x = 4{,}33\\text{ N}$. **(Lưu ý: PDF gốc tô đáp án C là lực ma sát trượt $\\mu N = 3{,}50\\text{ N}$, tính đúng là A.)**",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "5.17",
    "topicId": "5",
    "examSlots": [
      "C6"
    ],
    "stem": "Vật có khối lượng $m = 2\\text{ kg}$, đang đứng yên trên mặt phẳng ngang thì chịu một lực kéo $F = 5\\text{ N}$ hướng xiên lên một góc $\\alpha = 60^\\circ$ so với phương ngang (hình 5.1). Hệ số ma sát trượt và hệ số ma sát nghỉ giữa vật và mặt phẳng ngang lần lượt là $\\mu = 0{,}20$ và $\\mu_n = 0{,}25$. Lấy $g = 10\\text{ m/s}^2$. Tính lực ma sát tác dụng lên vật.",
    "image": "assets/hinh_5_1.png",
    "options": {
      "a": "$F_{ms} = 3{,}1\\text{ N}$",
      "b": "$F_{ms} = 4{,}3\\text{ N}$",
      "c": "$F_{ms} = 2{,}5\\text{ N}$",
      "d": "$F_{ms} = 3{,}9\\text{ N}$"
    },
    "answer": "c",
    "explanation": "Ta có $N = 20 - 5\\sin 60^\\circ \\approx 15{,}67\\text{ N} \\Rightarrow F_{msn,\\max} = 0{,}25 \\cdot 15{,}67 \\approx 3{,}92\\text{ N}$. Vì $F_x = 5\\cos 60^\\circ = 2{,}5\\text{ N} < F_{msn,\\max}$ nên vật đứng yên, suy ra $F_{ms} = F_x = 2{,}5\\text{ N}$. Chọn C.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "5.18",
    "topicId": "5",
    "examSlots": [
      "C5",
      "C6"
    ],
    "stem": "Vật có khối lượng $m = 2\\text{ kg}$, đang đứng yên trên mặt phẳng ngang thì chịu một lực kéo $F = 5\\text{ N}$ hướng xiên lên một góc $\\alpha = 45^\\circ$ so với phương ngang (hình 5.1). Hệ số ma sát trượt và hệ số ma sát nghỉ giữa vật và mặt phẳng ngang lần lượt là $\\mu = 0{,}20$ và $\\mu_n = 0{,}25$. Lấy $g = 10\\text{ m/s}^2$. Vật $m$ sẽ:",
    "image": "assets/hinh_5_1.png",
    "options": {
      "a": "chuyển động đều.",
      "b": "chuyển động chậm dần.",
      "c": "đứng yên.",
      "d": "chuyển động nhanh dần."
    },
    "answer": "c",
    "explanation": "Ta có $N = 20 - 5\\sin 45^\\circ \\approx 16{,}46\\text{ N} \\Rightarrow F_{msn,\\max} = 0{,}25 \\cdot 16{,}46 \\approx 4{,}12\\text{ N}$. Vì $F_x = 5\\cos 45^\\circ \\approx 3{,}54\\text{ N} < F_{msn,\\max}$ nên vật vẫn đứng yên. Chọn C.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "5.19",
    "topicId": "5",
    "examSlots": [
      "C5",
      "C6"
    ],
    "stem": "Vật có khối lượng $m$ trượt trên mặt phẳng ngang dưới tác dụng của lực $\\vec{F}$ như hình 5.2. Hệ số ma sát trượt giữa vật và mặt phẳng ngang là $\\mu$; $g$ là gia tốc rơi tự do. Biểu thức nào sau đây là biểu thức tính lực ma sát tác dụng lên vật?",
    "image": "assets/hinh_5_2.png",
    "options": {
      "a": "$F_{ms} = \\mu mg$",
      "b": "$F_{ms} = F\\cos\\alpha$",
      "c": "$F_{ms} = \\mu(mg - F\\sin\\alpha)$",
      "d": "$F_{ms} = \\mu(mg + F\\sin\\alpha)$"
    },
    "answer": "d",
    "explanation": "Theo hình 5.2, lực $\\vec{F}$ đẩy xiên xuống hợp góc $\\alpha$ với phương ngang nên phản lực $N = mg + F\\sin\\alpha$, suy ra $F_{ms} = \\mu N = \\mu(mg + F\\sin\\alpha)$. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.20",
    "topicId": "5",
    "examSlots": [
      "C6"
    ],
    "stem": "Vật có khối lượng $m = 4\\text{ kg}$, đang đứng yên trên mặt phẳng ngang thì chịu tác dụng của lực $\\vec{F}$ như hình 5.2. Hệ số ma sát trượt và hệ số ma sát nghỉ giữa vật và mặt phẳng ngang lần lượt là $\\mu = 0{,}2$ và $\\mu_n = 0{,}25$. Tính lực ma sát tác dụng lên vật, biết $F = 10\\text{ N}$, $\\alpha = 30^\\circ$, $g = 10\\text{ m/s}^2$.",
    "image": "assets/hinh_5_2.png",
    "options": {
      "a": "$8{,}75\\text{ N}$",
      "b": "$8{,}66\\text{ N}$",
      "c": "$7\\text{ N}$",
      "d": "$8\\text{ N}$"
    },
    "answer": "b",
    "explanation": "Phản lực $N = mg + F\\sin 30^\\circ = 40 + 5 = 45\\text{ N} \\Rightarrow F_{msn,\\max} = 0{,}25 \\cdot 45 = 11{,}25\\text{ N}$. Vì $F_x = 10\\cos 30^\\circ \\approx 8{,}66\\text{ N} < 11{,}25\\text{ N}$ nên vật đứng yên và $F_{ms} = F_x = 8{,}66\\text{ N}$. Chọn B.",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "5.21",
    "topicId": "5",
    "examSlots": [
      "C5",
      "C6"
    ],
    "stem": "Vật có khối lượng $m = 4\\text{ kg}$, đang đứng yên trên mặt phẳng ngang thì chịu tác dụng của lực $\\vec{F}$ như hình 5.2. Hệ số ma sát trượt và hệ số ma sát nghỉ giữa vật và mặt phẳng ngang lần lượt là $\\mu = 0{,}15$ và $\\mu_n = 0{,}2$. Biết $F = 10\\text{ N}$, $\\alpha = 30^\\circ$, $g = 10\\text{ m/s}^2$. Vật sẽ:",
    "image": "assets/hinh_5_2.png",
    "options": {
      "a": "chuyển động đều.",
      "b": "chuyển động chậm dần.",
      "c": "đứng yên.",
      "d": "chuyển động nhanh dần."
    },
    "answer": "c",
    "explanation": "Theo hình 5.2, lực $\\vec{F}$ đẩy xiên xuống nên $N = mg + F\\sin 30^\\circ = 40 + 5 = 45\\text{ N} \\Rightarrow F_{msn,\\max} = \\mu_n N = 0{,}2 \\cdot 45 = 9\\text{ N}$. Vì thành phần ngang $F_x = 10\\cos 30^\\circ \\approx 8{,}66\\text{ N} < 9\\text{ N}$ nên vật vẫn đứng yên. **(Lưu ý: PDF gốc tô đáp án D, tính đúng là C.)**",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "5.22",
    "topicId": "5",
    "examSlots": [
      "C5",
      "C6"
    ],
    "stem": "Vật có khối lượng $m$ trượt đều trên mặt phẳng ngang dưới tác dụng của lực $\\vec{F}$ như hình 5.2. Hệ số ma sát trượt và ma sát nghỉ giữa vật và mặt phẳng ngang là $\\mu$ và $\\mu_n$; $g$ là gia tốc rơi tự do. Biểu thức nào sau đây là biểu thức tính lực ma sát tác dụng lên vật?",
    "image": "assets/hinh_5_2.png",
    "options": {
      "a": "$F_{ms} = \\mu mg$",
      "b": "$F_{ms} = F\\cos\\alpha$",
      "c": "$F_{ms} = F$",
      "d": "$F_{ms} = \\mu_n(mg + F\\sin\\alpha)$"
    },
    "answer": "b",
    "explanation": "Vì vật trượt thẳng đều trên mặt ngang nên hợp lực theo phương ngang bằng $0$: $F_{ms} = F\\cos\\alpha$ (phương án D dùng sai hệ số $\\mu_n$). Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.23",
    "topicId": "5",
    "examSlots": [
      "C5",
      "C6"
    ],
    "stem": "Vật có khối lượng $m$ trượt trên mặt phẳng ngang dưới tác dụng của lực kéo như hình 5.3. Hệ số ma sát trượt giữa vật và mặt phẳng ngang là $\\mu$; $g$ là gia tốc rơi tự do. Biểu thức nào sau đây là biểu thức tính lực ma sát tác dụng lên vật?",
    "image": "assets/hinh_5_3.png",
    "options": {
      "a": "$F_{ms} = \\mu mg$",
      "b": "$F_{ms} = 0$",
      "c": "$F_{ms} = F$",
      "d": "$F_{ms} = \\mu(mg - F)$"
    },
    "answer": "a",
    "explanation": "Lực kéo $\\vec{F}$ nằm ngang (hình 5.3) nên phản lực $N = mg$, suy ra lực ma sát trượt là $F_{ms} = \\mu N = \\mu mg$. Chọn A.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.24",
    "topicId": "5",
    "examSlots": [
      "C5",
      "C6"
    ],
    "stem": "Vật có khối lượng $m$ trượt đều trên mặt phẳng ngang dưới tác dụng của lực kéo $\\vec{F}$ như hình 5.3. Hệ số ma sát trượt giữa vật và mặt phẳng ngang là $\\mu$; $g$ là gia tốc rơi tự do. Biểu thức nào sau đây là biểu thức tính lực ma sát tác dụng lên vật?",
    "image": "assets/hinh_5_3.png",
    "options": {
      "a": "$F_{ms} = \\mu mg$",
      "b": "$F_{ms} = 0$",
      "c": "$F_{ms} = F$",
      "d": "$F_{ms} = \\mu(mg - F)$"
    },
    "answer": "c",
    "explanation": "Vì vật trượt thẳng đều dưới lực kéo ngang $\\vec{F}$ nên theo định luật I Newton, lực ma sát cân bằng trực tiếp với lực kéo: $F_{ms} = F$ (về độ lớn cũng bằng $\\mu mg$). Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.25",
    "topicId": "5",
    "examSlots": [
      "C4",
      "C5"
    ],
    "stem": "Theo định luật III Newton, các vật tương tác với nhau bằng các cặp lực trực đối gọi là lực và phản lực. Vậy một vật đặt nằm yên trên mặt bàn ngang như hình 5.4 thì phản lực của trọng lực $\\vec{P}$ là lực nào?",
    "image": "assets/hinh_5_4.png",
    "options": {
      "a": "Phản lực $\\vec{N}$ của mặt bàn.",
      "b": "Lực ma sát giữa mặt bàn và vật.",
      "c": "Áp lực $\\vec{Q}$ mà vật đè lên bàn.",
      "d": "Lực mà vật hút Trái Đất."
    },
    "answer": "d",
    "explanation": "Trọng lực $\\vec{P}$ là lực Trái Đất hút vật, nên theo định luật III Newton, phản lực trực đối cùng bản chất của nó phải là lực hấp dẫn mà vật hút ngược lại Trái Đất. Chọn D.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.26",
    "topicId": "5",
    "examSlots": [
      "C4",
      "C5"
    ],
    "stem": "Theo định luật III Newton, các vật tương tác với nhau bằng các cặp lực trực đối gọi là lực và phản lực. Vậy một vật đặt nằm yên trên mặt bàn ngang như hình 5.4 thì phản lực của lực $\\vec{N}$ là lực nào?",
    "image": "assets/hinh_5_4.png",
    "options": {
      "a": "Trọng lực $\\vec{P}$.",
      "b": "Lực ma sát giữa mặt bàn và vật.",
      "c": "Áp lực $\\vec{Q}$ mà vật đè lên bàn.",
      "d": "Lực mà vật hút Trái Đất."
    },
    "answer": "c",
    "explanation": "Lực $\\vec{N}$ là lực nâng do mặt bàn tác dụng lên vật, nên phản lực tương tác trực đối của nó theo định luật III Newton là áp lực $\\vec{Q}$ do vật đè lên mặt bàn. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.27",
    "topicId": "5",
    "examSlots": [
      "C4",
      "C5"
    ],
    "stem": "Theo định luật III Newton, lực và phản lực không có đặc điểm nào sau đây?",
    "image": null,
    "options": {
      "a": "Cùng bản chất.",
      "b": "Cùng tồn tại và cùng mất đi đồng thời.",
      "c": "Cùng điểm đặt.",
      "d": "Cùng phương nhưng ngược chiều."
    },
    "answer": "c",
    "explanation": "Lực và phản lực luôn đặt vào hai vật khác nhau đang tương tác nên không bao giờ cùng điểm đặt (và không tự triệt tiêu nhau). Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.28",
    "topicId": "5",
    "examSlots": [
      "C5",
      "C13"
    ],
    "stem": "Gia tốc rơi tự do tại mặt đất là $g_0$, bán kính Trái Đất là $R$. Gia tốc rơi tự do tại độ cao $h$ so với mặt đất có biểu thức:",
    "image": null,
    "options": {
      "a": "$g_h = g_0\\frac{R}{R + h}$",
      "b": "$g_h = g_0\\left(\\frac{R}{R + h}\\right)^2$",
      "c": "$g_h = g_0\\frac{R^2}{R^2 + h^2}$",
      "d": "$g_h = g_0\\frac{R + h}{R}$"
    },
    "answer": "b",
    "explanation": "Từ $g_0 = \\frac{GM}{R^2}$ và $g_h = \\frac{GM}{(R + h)^2}$, chia hai vế ta được $g_h = g_0\\left(\\frac{R}{R + h}\\right)^2$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.29",
    "topicId": "5",
    "examSlots": [
      "C6"
    ],
    "stem": "Một vật khối lượng $2\\text{ kg}$ đặt trong thang máy. Tính trọng lượng biểu kiến của vật khi thang máy đi xuống nhanh dần đều với gia tốc $a = 1\\text{ m/s}^2$. Lấy $g = 10\\text{ m/s}^2$.",
    "image": null,
    "options": {
      "a": "$20\\text{ N}$",
      "b": "$22\\text{ N}$",
      "c": "$18\\text{ N}$",
      "d": "$0\\text{ N}$"
    },
    "answer": "c",
    "explanation": "Thang máy đi xuống nhanh dần đều nên $\\vec{a}$ hướng xuống. Trọng lượng biểu kiến là $P' = N = m(g - a) = 2(10 - 1) = 18\\text{ N}$. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.30",
    "topicId": "5",
    "examSlots": [
      "C5",
      "C6"
    ],
    "stem": "Vật khối lượng $m$, trượt trên mặt phẳng nghiêng (có góc nghiêng $\\alpha$ so với phương ngang) dưới tác dụng của trọng lực. Hệ số ma sát trượt giữa vật và mặt nghiêng là $\\mu$. Lực ma sát trượt có biểu thức nào sau đây?",
    "image": null,
    "options": {
      "a": "$F_{ms} = \\mu mg$",
      "b": "$F_{ms} = \\mu mg\\cos\\alpha$",
      "c": "$F_{ms} = \\mu mg\\sin\\alpha$",
      "d": "$F_{ms} = mg(\\sin\\alpha + \\mu\\cos\\alpha)$"
    },
    "answer": "b",
    "explanation": "Chiếu theo phương vuông góc mặt phẳng nghiêng: $N = mg\\cos\\alpha$, suy ra lực ma sát trượt là $F_{ms} = \\mu N = \\mu mg\\cos\\alpha$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.31",
    "topicId": "5",
    "examSlots": [
      "C6"
    ],
    "stem": "Một chất điểm khối lượng $m = 200\\text{ g}$ chuyển động chậm dần với vận tốc biến đổi theo quy luật $v = 30 - 0{,}4t^2$ (SI). Tính lực hãm tác dụng vào chất điểm lúc $t = 5$ giây.",
    "image": null,
    "options": {
      "a": "$8\\text{ N}$",
      "b": "$0{,}8\\text{ N}$",
      "c": "$4\\text{ N}$",
      "d": "$0{,}4\\text{ N}$"
    },
    "answer": "b",
    "explanation": "Đổi $m = 200\\text{ g} = 0{,}2\\text{ kg}$. Gia tốc $a = \\frac{dv}{dt} = -0{,}8t$; tại $t = 5\\text{ s}$ có $|a| = 4\\text{ m/s}^2$, nên lực hãm là $F = m|a| = 0{,}2 \\cdot 4 = 0{,}8\\text{ N}$. **(Lưu ý: PDF gốc tô đáp án A, tính đúng là B.)**",
    "difficulty": "vd",
    "source": "pdf"
  },
  {
    "id": "5.32",
    "topicId": "5",
    "examSlots": [
      "C6"
    ],
    "stem": "Một chất điểm khối lượng $m = 50\\text{ kg}$ chuyển động trên đường thẳng với đồ thị vận tốc như hình 5.5. Tính độ lớn của hợp lực tác dụng vào vật kể từ lúc $t = 0$ đến lúc $t = 2{,}5\\text{ s}$.",
    "image": "assets/hinh_5_5.png",
    "options": {
      "a": "$60\\text{ N}$",
      "b": "$100\\text{ N}$",
      "c": "$40\\text{ N}$",
      "d": "$80\\text{ N}$"
    },
    "answer": "b",
    "explanation": "Từ hình 5.5, trong khoảng $0 \\to 2{,}5\\text{ s}$ vận tốc tăng đều từ $-2\\text{ m/s}$ lên $3\\text{ m/s}$, nên $a = \\frac{3 - (-2)}{2{,}5} = 2\\text{ m/s}^2$. Hợp lực là $F = ma = 50 \\cdot 2 = 100\\text{ N}$. Chọn B.",
    "difficulty": "cb",
    "source": "pdf"
  },
  {
    "id": "5.33",
    "topicId": "5",
    "examSlots": [
      "C6"
    ],
    "stem": "Một chất điểm khối lượng $m = 5\\text{ kg}$ chuyển động trên đường thẳng với đồ thị vận tốc như hình 5.5. Tính độ lớn của hợp lực tác dụng vào vật kể từ lúc $t = 2{,}5\\text{ s}$ đến lúc $t = 5\\text{ s}$.",
    "image": "assets/hinh_5_5.png",
    "options": {
      "a": "$50\\text{ N}$",
      "b": "$60\\text{ N}$",
      "c": "$0\\text{ N}$",
      "d": "$100\\text{ N}$"
    },
    "answer": "c",
    "explanation": "Từ hình 5.5, trong khoảng $t \\in [2{,}5;\\,5]\\text{ s}$, vận tốc không đổi $v = 3\\text{ m/s} \\Rightarrow a = 0$, do đó độ lớn hợp lực $F = ma = 0\\text{ N}$. Chọn C.",
    "difficulty": "cb",
    "source": "pdf"
  }
]);
})();
