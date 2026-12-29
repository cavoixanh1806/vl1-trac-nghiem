/* ==========================================================================
   Vật lý 1 — Ngân hàng câu hỏi trắc nghiệm: Chủ đề 6–10 (147 câu)
   Nguồn: Trắc nghiệm cơ- Nhiệt_ Tham khảo các chủ đề.pdf (Trang 17–33)
   ========================================================================== */
(function () {
  'use strict';
  window.VL1_DATA = window.VL1_DATA || { topics: [], questions: [] };
  window.VL1_DATA.topics.push(
    {
        "id": "6",
        "order": 6,
        "title": "Chủ đề 6: ỨNG DỤNG CÁC ĐỊNH LUẬT NEWTON",
        "group": "co",
        "source": "pdf"
      },
      {
        "id": "7",
        "order": 7,
        "title": "Chủ đề 7: CÁC ĐỊNH LÍ VỀ ĐỘNG LƯỢNG, MÔMEN ĐỘNG LƯỢNG",
        "group": "co",
        "source": "pdf"
      },
      {
        "id": "8",
        "order": 8,
        "title": "Chủ đề 8: KHỐI TÂM",
        "group": "co",
        "source": "pdf"
      },
      {
        "id": "9",
        "order": 9,
        "title": "Chủ đề 9: ĐỘNG HỌC VẬT RẮN",
        "group": "co",
        "source": "pdf"
      },
      {
        "id": "10",
        "order": 10,
        "title": "Chủ đề 10: MÔMEN QUÁN TÍNH",
        "group": "co",
        "source": "pdf"
      }
  );
  window.VL1_DATA.questions.push(
    {
        "id": "6.1",
        "topicId": "6",
        "examSlots": [
          "C6"
        ],
        "stem": "Hình 6.1 mô tả chu trình chuyển động của thang máy, gồm ba giai đoạn: nhanh dần đều, đều, chậm dần đều. Khối lượng của thang máy là $400\\text{ kg}$. Tính lực căng lớn nhất của dây cáp treo thang máy trong quá trình thang máy chuyển động không tải. Lấy $g = 10\\text{ m/s}^2$.",
        "image": "assets/hinh_6_1.png",
        "options": {
          "a": "$4000\\text{ N}$",
          "b": "$2500\\text{ N}$",
          "c": "$3000\\text{ N}$",
          "d": "$5000\\text{ N}$"
        },
        "answer": "d",
        "explanation": "Từ đồ thị $v(t)$, giai đoạn nhanh dần đều ($0 \\to 2\\text{ s}$) có gia tốc $a_1 = \\frac{5 - 0}{2} = 2{,}5\\text{ m/s}^2$. Lực căng dây lớn nhất khi thang máy đi lên nhanh dần đều: $T_{\\max} = m(g + a_1) = 400(10 + 2{,}5) = 5000\\text{ N}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "6.2",
        "topicId": "6",
        "examSlots": [
          "C6"
        ],
        "stem": "Hình 6.1 mô tả chu trình chuyển động của thang máy, gồm ba giai đoạn: nhanh dần đều, đều, chậm dần đều. Khối lượng của thang máy là $400\\text{ kg}$. Tính lực căng nhỏ nhất của dây cáp treo thang máy trong quá trình thang máy chuyển động không tải. Lấy $g = 10\\text{ m/s}^2$.",
        "image": "assets/hinh_6_1.png",
        "options": {
          "a": "$4000\\text{ N}$",
          "b": "$2500\\text{ N}$",
          "c": "$3000\\text{ N}$",
          "d": "$5000\\text{ N}$"
        },
        "answer": "c",
        "explanation": "Giai đoạn chậm dần đều ($6 \\to 8\\text{ s}$) có gia tốc $a_3 = \\frac{0 - 5}{8 - 6} = -2{,}5\\text{ m/s}^2$. Lực căng dây nhỏ nhất khi thang máy đi lên chậm dần đều: $T_{\\min} = m(g - |a_3|) = 400(10 - 2{,}5) = 3000\\text{ N}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "6.3",
        "topicId": "6",
        "examSlots": [
          "C6"
        ],
        "stem": "Hình 6.1 mô tả chu trình chuyển động của thang máy, gồm ba giai đoạn: nhanh dần đều, đều, chậm dần đều. Khối lượng của thang máy là $400\\text{ kg}$. Nếu lực căng dây được phép là $10000\\text{ N}$ thì trọng tải của thang máy là bao nhiêu? Lấy $g = 10\\text{ m/s}^2$.",
        "image": "assets/hinh_6_1.png",
        "options": {
          "a": "$500\\text{ kg}$",
          "b": "$1000\\text{ kg}$",
          "c": "$600\\text{ kg}$",
          "d": "$400\\text{ kg}$"
        },
        "answer": "d",
        "explanation": "Gia tốc lớn nhất hướng lên là $a_1 = 2{,}5\\text{ m/s}^2$. Điều kiện bền dây cáp: $T_{\\max} = (m + M)(g + a_1) = 10000 \\Rightarrow 400 + M = \\frac{10000}{12{,}5} = 800\\text{ kg} \\Rightarrow M = 400\\text{ kg}$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "6.4",
        "topicId": "6",
        "examSlots": [
          "C6",
          "C5"
        ],
        "stem": "Vật $m$ được kéo trượt trên mặt sàn nằm ngang bởi lực $\\vec{F}$ như hình 6.2. Giả sử độ lớn của lực không đổi, tính góc $\\alpha$ để gia tốc lớn nhất. Biết rằng hệ số ma sát trượt giữa vật và mặt sàn là $0{,}577$.",
        "image": "assets/hinh_6_2.png",
        "options": {
          "a": "$0^\\circ$",
          "b": "$20^\\circ$",
          "c": "$30^\\circ$",
          "d": "$45^\\circ$"
        },
        "answer": "c",
        "explanation": "Gia tốc của vật là $a = \\frac{F(\\cos\\alpha + \\mu\\sin\\alpha) - \\mu mg}{m}$. Để $a$ cực đại thì $\\frac{d}{d\\alpha}(\\cos\\alpha + \\mu\\sin\\alpha) = 0 \\Rightarrow \\tan\\alpha = \\mu = 0{,}577 \\approx \\frac{1}{\\sqrt{3}} \\Rightarrow \\alpha = 30^\\circ$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "6.5",
        "topicId": "6",
        "examSlots": [
          "C5",
          "C6"
        ],
        "stem": "Vật khối lượng $m$ chịu tác dụng bởi lực $\\vec{F}$ và trượt trên sàn ngang như hình 6.2. Hệ số ma sát trượt giữa vật và mặt sàn là $\\mu$. Gia tốc của vật được tính bởi biểu thức nào sau đây?",
        "image": "assets/hinh_6_2.png",
        "options": {
          "a": "$a = \\dfrac{F\\cos\\alpha - \\mu mg}{m}$",
          "b": "$a = \\dfrac{F\\cos\\alpha}{m}$",
          "c": "$a = \\dfrac{F(\\cos\\alpha + \\mu\\sin\\alpha) - \\mu mg}{m}$",
          "d": "$a = \\dfrac{F(\\cos\\alpha - \\mu\\sin\\alpha) - \\mu mg}{m}$"
        },
        "answer": "c",
        "explanation": "Theo hình 6.2, lực $\\vec{F}$ kéo chếch lên góc $\\alpha$ nên phản lực $N = mg - F\\sin\\alpha$ và lực ma sát $F_{\\text{ms}} = \\mu(mg - F\\sin\\alpha)$. Định luật II Newton theo phương ngang cho $a = \\frac{F\\cos\\alpha - \\mu(mg - F\\sin\\alpha)}{m} = \\frac{F(\\cos\\alpha + \\mu\\sin\\alpha) - \\mu mg}{m}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "6.6",
        "topicId": "6",
        "examSlots": [
          "C6"
        ],
        "stem": "Vật $m = 10\\text{ kg}$ được kéo trượt trên mặt sàn ngang bằng lực $\\vec{F}$ như hình 6.2. Biết $F = 20\\text{ N}$, $\\alpha = 30^\\circ$, $g = 10\\text{ m/s}^2$, hệ số ma sát trượt giữa vật và mặt sàn là $\\mu = 0{,}1$. Tính gia tốc của vật.",
        "image": "assets/hinh_6_2.png",
        "options": {
          "a": "$0{,}83\\text{ m/s}^2$",
          "b": "$0{,}73\\text{ m/s}^2$",
          "c": "$1\\text{ m/s}^2$",
          "d": "$2\\text{ m/s}^2$"
        },
        "answer": "a",
        "explanation": "Áp dụng $a = \\frac{F(\\cos\\alpha + \\mu\\sin\\alpha) - \\mu mg}{m} = \\frac{20(\\cos 30^\\circ + 0{,}1\\sin 30^\\circ) - 0{,}1\\cdot 10\\cdot 10}{10} \\approx \\frac{18{,}32 - 10}{10} \\approx 0{,}83\\text{ m/s}^2$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "6.7",
        "topicId": "6",
        "examSlots": [
          "C6"
        ],
        "stem": "Vật $m = 20\\text{ kg}$ được kéo trượt trên mặt sàn ngang như hình 6.2. Biết $\\alpha = 30^\\circ$, hệ số ma sát giữa vật và mặt sàn là $0{,}1$. Tính lực kéo để vật trượt với gia tốc $0{,}5\\text{ m/s}^2$. Lấy $g = 10\\text{ m/s}^2$.",
        "image": "assets/hinh_6_2.png",
        "options": {
          "a": "$32{,}8\\text{ N}$",
          "b": "$30\\text{ N}$",
          "c": "$16{,}6\\text{ N}$",
          "d": "$10\\text{ N}$"
        },
        "answer": "a",
        "explanation": "Từ $F(\\cos\\alpha + \\mu\\sin\\alpha) - \\mu mg = ma$, suy ra $F = \\frac{m(a + \\mu g)}{\\cos 30^\\circ + 0{,}1\\sin 30^\\circ} = \\frac{20(0{,}5 + 1)}{0{,}866 + 0{,}05} \\approx 32{,}8\\text{ N}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "6.8",
        "topicId": "6",
        "examSlots": [
          "C5",
          "C6"
        ],
        "stem": "Vật khối lượng $m$ bị đẩy bởi lực $\\vec{F}$ và trượt trên sàn ngang như hình 6.3. Hệ số ma sát trượt giữa vật và mặt sàn là $\\mu$. Gia tốc của vật được tính bởi biểu thức nào sau đây?",
        "image": "assets/hinh_6_3.png",
        "options": {
          "a": "$a = \\dfrac{F(\\cos\\alpha + \\mu\\sin\\alpha)}{m}$",
          "b": "$a = \\dfrac{F\\cos\\alpha}{m}$",
          "c": "$a = \\dfrac{F\\cos\\alpha - \\mu mg}{m}$",
          "d": "$a = \\dfrac{F(\\cos\\alpha - \\mu\\sin\\alpha) - \\mu mg}{m}$"
        },
        "answer": "d",
        "explanation": "Theo hình 6.3, lực đẩy $\\vec{F}$ hướng chếch xuống góc $\\alpha$ làm tăng áp lực lên sàn: $N = mg + F\\sin\\alpha$. Suy ra $a = \\frac{F\\cos\\alpha - \\mu(mg + F\\sin\\alpha)}{m} = \\frac{F(\\cos\\alpha - \\mu\\sin\\alpha) - \\mu mg}{m}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "6.9",
        "topicId": "6",
        "examSlots": [
          "C5",
          "C6"
        ],
        "stem": "Vật khối lượng $m$ đang đứng yên trên sàn ngang thì bị đẩy bởi lực $\\vec{F}$ như hình 6.3. Hệ số ma sát nghỉ giữa vật và mặt ngang là $\\mu_n$. Tính môđun nhỏ nhất của lực để vật bắt đầu trượt.",
        "image": "assets/hinh_6_3.png",
        "options": {
          "a": "$F = \\dfrac{\\mu_n mg}{\\cos\\alpha}$",
          "b": "$F = \\dfrac{\\mu_n mg}{\\cos\\alpha - \\mu_n\\sin\\alpha}$",
          "c": "$F = \\dfrac{\\mu_n mg}{\\cos\\alpha + \\mu_n\\sin\\alpha}$",
          "d": "a, b, c đều sai."
        },
        "answer": "b",
        "explanation": "Theo hình 6.3, lực đẩy hướng xuống dưới nên $N = mg + F\\sin\\alpha$. Vật bắt đầu trượt khi $F\\cos\\alpha = \\mu_n N = \\mu_n(mg + F\\sin\\alpha) \\Rightarrow F_{\\min} = \\frac{\\mu_n mg}{\\cos\\alpha - \\mu_n\\sin\\alpha}$. *(Lưu ý: PDF gốc tô đáp án C, tính đúng là B.)*",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "6.10",
        "topicId": "6",
        "examSlots": [
          "C5",
          "C6"
        ],
        "stem": "Vật có khối lượng $m$ chuyển động trên mặt sàn ngang bởi một lực đẩy $\\vec{F}_1$ và lực kéo $\\vec{F}_2$ như hình 6.4. Biết $F_1 = F_2 = F$; hệ số ma sát trượt giữa vật và mặt sàn là $\\mu$. Gia tốc của vật có biểu thức nào sau đây?",
        "image": "assets/hinh_6_4.png",
        "options": {
          "a": "$a = 2\\dfrac{F\\cos\\alpha}{m}$",
          "b": "$a = \\dfrac{2F\\cos\\alpha - \\mu mg}{m}$",
          "c": "$a = 0$",
          "d": "$a = \\dfrac{2F(\\cos\\alpha + \\mu\\sin\\alpha) - \\mu mg}{m}$"
        },
        "answer": "b",
        "explanation": "Vì $F_1 = F_2 = F$ và đối xứng góc $\\alpha$ qua phương ngang, hai thành phần thẳng đứng triệt tiêu nhau nên $N = mg$. Phương trình theo phương ngang cho $a = \\frac{2F\\cos\\alpha - \\mu mg}{m}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "6.11",
        "topicId": "6",
        "examSlots": [
          "C5"
        ],
        "stem": "Vật có khối lượng $m$ chuyển động trên mặt sàn ngang nhờ một lực đẩy $\\vec{F}_1$ và lực kéo $\\vec{F}_2$ như hình 6.4. Biết $F_1 = F_2 = F$. Tính áp lực $Q$ mà vật nén vuông góc vào mặt sàn.",
        "image": "assets/hinh_6_4.png",
        "options": {
          "a": "$Q = mg$",
          "b": "$Q = mg\\cos\\alpha$",
          "c": "$Q = mg\\sin\\alpha$",
          "d": "a, b, c đều sai"
        },
        "answer": "a",
        "explanation": "Chiếu các lực lên phương thẳng đứng: $N + F_2\\sin\\alpha = mg + F_1\\sin\\alpha$. Do $F_1 = F_2 = F$ nên phản lực $N = mg$, suy ra áp lực vật nén lên sàn $Q = N = mg$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "6.12",
        "topicId": "6",
        "examSlots": [
          "C5"
        ],
        "stem": "Hai viên gạch có khối lượng $m_1$ và $m_2$ được đẩy trượt đều trên mặt sàn như hình 6.5. Biết hệ số ma sát trượt giữa các viên gạch với mặt sàn đều bằng $\\mu$. Lực đẩy trong hai trường hợp là $F_1$ và $F_2$. Ta có:",
        "image": "assets/hinh_6_5.png",
        "options": {
          "a": "$F_1 > F_2$",
          "b": "$F_1 = F_2$",
          "c": "$F_1 < F_2$",
          "d": "$F_1 = F_2 = 0$"
        },
        "answer": "b",
        "explanation": "Lực ma sát trượt không phụ thuộc diện tích tiếp xúc mà chỉ phụ thuộc tổng áp lực lên mặt sàn. Cả hai trường hợp đều có tổng áp lực $N = (m_1 + m_2)g$, nên để trượt đều thì $F_1 = F_2 = \\mu(m_1 + m_2)g$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "6.13",
        "topicId": "6",
        "examSlots": [
          "C6"
        ],
        "stem": "Một xe tải $A$ khối lượng $3\\text{ tấn}$, kéo một xe tải $B$ khối lượng $2\\text{ tấn}$ bằng một dây nhẹ. Hệ số ma sát giữa các bánh xe với mặt đường là $0{,}1$. Tính lực phát động của xe $A$ để chúng chuyển động đều trên đường ngang (lấy $g = 10\\text{ m/s}^2$).",
        "image": null,
        "options": {
          "a": "$F = 5000\\text{ N}$",
          "b": "$F = 3000\\text{ N}$",
          "c": "$F = 2000\\text{ N}$",
          "d": "$F = 0\\text{ N}$"
        },
        "answer": "a",
        "explanation": "Xét hệ hai xe chuyển động thẳng đều ($a = 0$), lực phát động cân bằng tổng lực ma sát: $F = \\mu(m_A + m_B)g = 0{,}1 \\cdot (3000 + 2000) \\cdot 10 = 5000\\text{ N}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "6.14",
        "topicId": "6",
        "examSlots": [
          "C6"
        ],
        "stem": "Một xe tải $A$ khối lượng $3\\text{ tấn}$, kéo một xe tải $B$ khối lượng $2\\text{ tấn}$ bằng một dây nhẹ. Hệ số ma sát giữa các bánh xe với mặt đường là $0{,}1$. Tính lực căng dây do xe $A$ kéo xe $B$, biết chúng chuyển động thẳng đều trên đường ngang (lấy $g = 10\\text{ m/s}^2$).",
        "image": null,
        "options": {
          "a": "$F = 5000\\text{ N}$",
          "b": "$F = 3000\\text{ N}$",
          "c": "$F = 2000\\text{ N}$",
          "d": "$F = 0\\text{ N}$"
        },
        "answer": "c",
        "explanation": "Xét riêng xe $B$ chuyển động thẳng đều: lực căng dây cân bằng lực ma sát tác dụng lên xe $B$, nên $T = \\mu m_B g = 0{,}1 \\cdot 2000 \\cdot 10 = 2000\\text{ N}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "6.15",
        "topicId": "6",
        "examSlots": [
          "C6"
        ],
        "stem": "Một ôtô khối lượng $1\\text{ tấn}$, chuyển động đều với vận tốc $72\\text{ km/h}$, lên một cái cầu vồng có bán kính cong $100\\text{ m}$. Tính áp lực của xe lên cầu tại đỉnh cầu (lấy $g = 10\\text{ m/s}^2$).",
        "image": null,
        "options": {
          "a": "$6000\\text{ N}$",
          "b": "$5000\\text{ N}$",
          "c": "$4200\\text{ N}$",
          "d": "$10000\\text{ N}$"
        },
        "answer": "a",
        "explanation": "Đổi $v = 72\\text{ km/h} = 20\\text{ m/s}$. Tại đỉnh cầu vồng, $mg - N = \\frac{mv^2}{R} \\Rightarrow N = m\\left(g - \\frac{v^2}{R}\\right) = 1000\\left(10 - \\frac{20^2}{100}\\right) = 6000\\text{ N}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "6.16",
        "topicId": "6",
        "examSlots": [
          "C6"
        ],
        "stem": "Cho cơ hệ như hình 6.6. Biết $m_1 = 3\\text{ kg}$; $m_2 = 2\\text{ kg}$; $\\alpha = 30^\\circ$. Bỏ qua mọi ma sát, khối lượng dây và ròng rọc. Biết dây không giãn và không trượt trên rãnh ròng rọc. Lấy $g = 10\\text{ m/s}^2$. Xác định gia tốc và chiều chuyển động của $m_2$.",
        "image": "assets/hinh_6_6.png",
        "options": {
          "a": "$m_2$ đi lên; $a = 0{,}5\\text{ m/s}^2$",
          "b": "$m_2$ đi xuống; $a = 0{,}5\\text{ m/s}^2$",
          "c": "$m_2$ đi lên; $a = 1\\text{ m/s}^2$",
          "d": "$m_2$ đi xuống; $a = 1\\text{ m/s}^2$"
        },
        "answer": "d",
        "explanation": "So sánh hai lực kéo hai đầu dây: $m_2 g = 20\\text{ N} > m_1 g\\sin 30^\\circ = 15\\text{ N}$ nên $m_2$ đi xuống. Gia tốc hệ là $a = \\frac{m_2 g - m_1 g\\sin 30^\\circ}{m_1 + m_2} = \\frac{20 - 15}{3 + 2} = 1\\text{ m/s}^2$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "6.17",
        "topicId": "6",
        "examSlots": [
          "C6"
        ],
        "stem": "Cho cơ hệ như hình 6.6. Biết $m_1 = 6\\text{ kg}$; $m_2 = 6\\text{ kg}$; $\\alpha = 30^\\circ$. Bỏ qua ma sát ở trục ròng rọc, khối lượng dây và ròng rọc. Biết dây không giãn và không trượt trên rãnh ròng rọc. Lấy $g = 10\\text{ m/s}^2$. Tính hệ số ma sát nghỉ $\\mu_n$ giữa vật $m_1$ với mặt nghiêng để hệ đứng yên.",
        "image": "assets/hinh_6_6.png",
        "options": {
          "a": "$\\mu = \\tan\\alpha = 0{,}364$",
          "b": "$\\mu \\ge \\dfrac{\\sqrt{3}}{3}$",
          "c": "$\\mu \\ge 0{,}7$",
          "d": "$\\mu \\ge 0$ (vì $m_1 = m_2$)"
        },
        "answer": "b",
        "explanation": "Vì $m_2 g = 60\\text{ N} > m_1 g\\sin 30^\\circ = 30\\text{ N}$, vật $m_1$ có xu hướng trượt lên dốc nên ma sát nghỉ hướng xuống dốc. Để hệ cân bằng: $m_2 g - m_1 g\\sin 30^\\circ \\le \\mu_n m_1 g\\cos 30^\\circ \\Rightarrow \\mu_n \\ge \\frac{1 - 0{,}5}{\\sqrt{3}/2} = \\frac{\\sqrt{3}}{3}$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "6.18",
        "topicId": "6",
        "examSlots": [
          "C6"
        ],
        "stem": "Cho cơ hệ như hình 6.6. Bỏ qua ma sát ở trục ròng rọc, khối lượng dây và ròng rọc. Biết dây không giãn và không trượt trên rãnh ròng rọc, $\\alpha = 30^\\circ$, hệ số ma sát nghỉ giữa vật $m_1$ với mặt nghiêng là $\\mu_n = 0{,}2$. Tính tỉ số $m_2/m_1$ để hệ đứng yên.",
        "image": "assets/hinh_6_6.png",
        "options": {
          "a": "$0{,}327 \\le \\dfrac{m_2}{m_1}$",
          "b": "$\\dfrac{m_2}{m_1} = \\dfrac{1}{2}$",
          "c": "$\\dfrac{m_2}{m_1} \\le 0{,}673$",
          "d": "$0{,}327 \\le \\dfrac{m_2}{m_1} \\le 0{,}673$"
        },
        "answer": "d",
        "explanation": "Hệ cân bằng khi $|m_2 g - m_1 g\\sin\\alpha| \\le \\mu_n m_1 g\\cos\\alpha \\Leftrightarrow \\sin\\alpha - \\mu_n\\cos\\alpha \\le \\frac{m_2}{m_1} \\le \\sin\\alpha + \\mu_n\\cos\\alpha$. Thay $\\alpha = 30^\\circ, \\mu_n = 0{,}2$: $0{,}5 - 0{,}173 \\le \\frac{m_2}{m_1} \\le 0{,}5 + 0{,}173$, tức $0{,}327 \\le \\frac{m_2}{m_1} \\le 0{,}673$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "6.19",
        "topicId": "6",
        "examSlots": [
          "C6"
        ],
        "stem": "Cho cơ hệ như hình 6.6. Biết $m_1 = 5\\text{ kg}$, $m_2 = 2\\text{ kg}$, $\\alpha = 30^\\circ$, bỏ qua khối lượng dây và ròng rọc, dây không giãn và không trượt trên rãnh ròng rọc, hệ số ma sát nghỉ giữa $m_1$ và mặt nghiêng là $\\mu_n = 0{,}2$. Ban đầu hệ được giữ cân bằng, buông tay ra, vật $m_2$ sẽ chuyển động như thế nào?",
        "image": "assets/hinh_6_6.png",
        "options": {
          "a": "Đi lên.",
          "b": "Đi xuống.",
          "c": "Đứng yên.",
          "d": "Đi lên thẳng đều."
        },
        "answer": "c",
        "explanation": "Theo điều kiện cân bằng ở câu 6.18 với $\\alpha = 30^\\circ, \\mu_n = 0{,}2$, hệ đứng yên khi $0{,}327 \\le \\frac{m_2}{m_1} \\le 0{,}673$. Ở đây $\\frac{m_2}{m_1} = \\frac{2}{5} = 0{,}4$ nằm trong khoảng cân bằng nên hệ đứng yên.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "6.20",
        "topicId": "6",
        "examSlots": [
          "C5"
        ],
        "stem": "Vật khối lượng $m$ chuyển động trên mặt phẳng nghiêng (có góc nghiêng $\\alpha$ so với phương ngang) dưới tác dụng của trọng lực. Phản lực pháp tuyến của mặt nghiêng tác dụng lên vật là:",
        "image": null,
        "options": {
          "a": "$N = mg$",
          "b": "$N = mg\\cos\\alpha$",
          "c": "$N = mg\\sin\\alpha$",
          "d": "$N = mg(\\sin\\alpha + \\cos\\alpha)$"
        },
        "answer": "b",
        "explanation": "Chiếu các lực lên phương vuông góc với mặt phẳng nghiêng (gia tốc bằng $0$), ta có $N - mg\\cos\\alpha = 0 \\Rightarrow N = mg\\cos\\alpha$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "6.21",
        "topicId": "6",
        "examSlots": [
          "C5"
        ],
        "stem": "Vật khối lượng $m$ đứng yên trên mặt phẳng nghiêng, nghiêng một góc $\\alpha$ so với phương ngang. Tính phản lực liên kết $R$ do mặt nghiêng tác dụng lên vật.",
        "image": null,
        "options": {
          "a": "$R = mg$",
          "b": "$R = mg\\sin\\alpha$",
          "c": "$R = mg\\cos\\alpha$",
          "d": "$R = mg\\tan\\alpha$"
        },
        "answer": "a",
        "explanation": "Vật đứng yên chịu tác dụng của trọng lực $\\vec{P}$ và toàn phần phản lực liên kết $\\vec{R} = \\vec{N} + \\vec{F}_{\\text{ms}}$. Điều kiện cân bằng $\\vec{R} + \\vec{P} = \\vec{0}$ cho độ lớn $R = P = mg$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "6.22",
        "topicId": "6",
        "examSlots": [
          "C5",
          "C6"
        ],
        "stem": "Một ôtô chuyển động thẳng đều lên dốc nghiêng một góc $\\alpha$ so với phương ngang. Kí hiệu $m$ là khối lượng ôtô, $g$ là gia tốc trọng trường và $\\mu$ là hệ số ma sát giữa ôtô và mặt đường thì lực phát động của ôtô là:",
        "image": null,
        "options": {
          "a": "$F = mg(\\sin\\alpha + \\mu\\cos\\alpha)$",
          "b": "$F = mg(\\sin\\alpha - \\mu\\cos\\alpha)$",
          "c": "$F > mg(\\sin\\alpha + \\mu\\cos\\alpha)$",
          "d": "$F < mg(\\sin\\alpha - \\mu\\cos\\alpha)$"
        },
        "answer": "a",
        "explanation": "Khi lên dốc thẳng đều ($a = 0$), lực phát động cân bằng thành phần trọng lực dọc dốc và lực ma sát: $F = mg\\sin\\alpha + \\mu mg\\cos\\alpha = mg(\\sin\\alpha + \\mu\\cos\\alpha)$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "6.23",
        "topicId": "6",
        "examSlots": [
          "C5"
        ],
        "stem": "Ôtô chuyển động thẳng xuống dốc nghiêng góc $\\alpha = 30^\\circ$ so với phương ngang. Hệ số ma sát giữa ôtô và mặt đường là $\\mu = 0{,}3$. Muốn ôtô chuyển động thẳng đều thì:",
        "image": null,
        "options": {
          "a": "phải có lực phát động của động cơ.",
          "b": "phải hãm phanh một lực nào đó.",
          "c": "không cần lực phát động, cũng không cần hãm.",
          "d": "a, b, c đều sai."
        },
        "answer": "b",
        "explanation": "Ta có $\\tan\\alpha = \\tan 30^\\circ \\approx 0{,}577 > \\mu = 0{,}3$, tức $mg\\sin\\alpha > \\mu mg\\cos\\alpha$. Do đó xe có xu hướng trượt nhanh dần xuống dốc, muốn đi thẳng đều phải hãm phanh.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "6.24",
        "topicId": "6",
        "examSlots": [
          "C5",
          "C6"
        ],
        "stem": "Trong một vòng tròn nằm trong mặt phẳng thẳng đứng, người ta đặt các máng nghiêng $AB$, $AC$, $AD$ như hình 6.7. Thả lần lượt một vật nhỏ cho nó trượt không ma sát dọc theo các máng đó. So sánh thời gian chuyển động của hòn bi trên các máng.",
        "image": "assets/hinh_6_7.png",
        "options": {
          "a": "$t_{AB} = t_{AC} = t_{AD}$",
          "b": "$t_{AB} < t_{AC} < t_{AD}$",
          "c": "$t_{AB} < t_{AD} < t_{AC}$",
          "d": "$t_{AC} < t_{AD} < t_{AB}$"
        },
        "answer": "a",
        "explanation": "Gọi $\\theta$ là góc hợp bởi dây cung với đường kính thẳng đứng $AC = 2R$. Độ dài máng là $l = 2R\\cos\\theta$ và gia tốc trượt là $a = g\\cos\\theta$, nên thời gian trượt $t = \\sqrt{\\frac{2l}{a}} = \\sqrt{\\frac{4R}{g}}$ không phụ thuộc $\\theta$, suy ra $t_{AB} = t_{AC} = t_{AD}$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "6.25",
        "topicId": "6",
        "examSlots": [
          "C5"
        ],
        "stem": "Chọn phát biểu đúng:",
        "image": null,
        "options": {
          "a": "Khi vật chuyển động chỉ dưới tác dụng của trọng lực thì quỹ đạo của nó luôn nằm trong một mặt phẳng cố định.",
          "b": "Quỹ đạo của một hành tinh chuyển động quanh Mặt Trời là một đường elip.",
          "c": "Nguyên nhân chính của hiện tượng thủy triều trên Trái Đất là do sức hút của Mặt Trăng.",
          "d": "a, b, c đều đúng."
        },
        "answer": "d",
        "explanation": "Cả ba phát biểu đều đúng theo cơ học cổ điển: vật ném dưới trọng lực chuyển động trong mặt phẳng chứa $(\\vec{v}_0, \\vec{g})$, định luật I Kepler khẳng định quỹ đạo hành tinh là elip, và lực hấp dẫn của Mặt Trăng là nguyên nhân chính gây thủy triều.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "6.26",
        "topicId": "6",
        "examSlots": [
          "C6"
        ],
        "stem": "Một sợi dây nhẹ, không co giãn, vắt qua ròng rọc nhẹ, cố định, hai đầu dây buộc chặt hai vật nhỏ khối lượng $m_1 = 2{,}6\\text{ kg}$ và $m_2 = 2\\text{ kg}$. Thả cho hai vật chuyển động theo phương thẳng đứng. Biết dây không giãn và không trượt trên ròng rọc. Bỏ qua ma sát ở trục ròng rọc, lấy $g = 10\\text{ m/s}^2$. Gia tốc của các vật là:",
        "image": null,
        "options": {
          "a": "$4\\text{ m/s}^2$",
          "b": "$1{,}2\\text{ m/s}^2$",
          "c": "$1{,}3\\text{ m/s}^2$",
          "d": "$2{,}2\\text{ m/s}^2$"
        },
        "answer": "c",
        "explanation": "Với máy Atwood bỏ qua khối lượng ròng rọc và ma sát, gia tốc hai vật là $a = \\frac{|m_1 - m_2|}{m_1 + m_2}g = \\frac{2{,}6 - 2}{2{,}6 + 2}\\cdot 10 = \\frac{6}{4{,}6} \\approx 1{,}3\\text{ m/s}^2$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "6.27",
        "topicId": "6",
        "examSlots": [
          "C6"
        ],
        "stem": "Một sợi dây nhẹ, không co giãn, vắt qua ròng rọc nhẹ, cố định, hai đầu dây buộc chặt hai vật nhỏ khối lượng $m_1 = 3\\text{ kg}$ và $m_2 = 2\\text{ kg}$. Thả cho hai vật chuyển động theo phương thẳng đứng. Biết dây không giãn và không trượt trên ròng rọc. Bỏ qua ma sát ở trục ròng rọc, lấy $g = 10\\text{ m/s}^2$. Tính lực căng dây.",
        "image": null,
        "options": {
          "a": "$10\\text{ N}$",
          "b": "$20\\text{ N}$",
          "c": "$24\\text{ N}$",
          "d": "$30\\text{ N}$"
        },
        "answer": "c",
        "explanation": "Gia tốc hệ là $a = \\frac{3 - 2}{3 + 2}\\cdot 10 = 2\\text{ m/s}^2$. Lực căng dây: $T = m_1(g - a) = 3(10 - 2) = 24\\text{ N}$ (hoặc $T = \\frac{2m_1 m_2}{m_1 + m_2}g = 24\\text{ N}$).",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "6.28",
        "topicId": "6",
        "examSlots": [
          "C6"
        ],
        "stem": "Một con lắc đơn có khối lượng $2\\text{ kg}$ được kéo lệch khỏi phương thẳng đứng một góc $60^\\circ$ rồi thả nhẹ cho dao động. Lấy $g = 10\\text{ m/s}^2$. Lực căng dây nhỏ nhất trong quá trình con lắc dao động là:",
        "image": null,
        "options": {
          "a": "$20\\text{ N}$",
          "b": "$40\\text{ N}$",
          "c": "$10\\text{ N}$",
          "d": "$0\\text{ N}$"
        },
        "answer": "c",
        "explanation": "Lực căng dây nhỏ nhất tại hai vị trí biên ($\\alpha = \\alpha_0 = 60^\\circ, v = 0$): $T_{\\min} = mg\\cos\\alpha_0 = 2 \\cdot 10 \\cdot \\cos 60^\\circ = 10\\text{ N}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "6.29",
        "topicId": "6",
        "examSlots": [
          "C6"
        ],
        "stem": "Một con lắc đơn có khối lượng $2\\text{ kg}$ được kéo lệch khỏi phương thẳng đứng một góc $60^\\circ$ rồi thả nhẹ cho dao động. Lấy $g = 10\\text{ m/s}^2$. Lực căng dây lớn nhất trong quá trình con lắc dao động là:",
        "image": null,
        "options": {
          "a": "$20\\text{ N}$",
          "b": "$40\\text{ N}$",
          "c": "$10\\text{ N}$",
          "d": "$30\\text{ N}$"
        },
        "answer": "b",
        "explanation": "Tại vị trí cân bằng ($\\alpha = 0$), bảo toàn cơ năng cho $\\frac{mv^2}{l} = 2mg(1 - \\cos\\alpha_0)$, suy ra $T_{\\max} = mg(3 - 2\\cos\\alpha_0) = 2 \\cdot 10 \\cdot (3 - 2\\cos 60^\\circ) = 40\\text{ N}$. *(Lưu ý: PDF gốc tô đáp án A, tính đúng là B.)*",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "6.30",
        "topicId": "6",
        "examSlots": [
          "C6"
        ],
        "stem": "Cho cơ hệ như hình 6.8. Biết $m_1 = 1\\text{ kg}$, $m_2 = 3\\text{ kg}$. Bỏ qua khối lượng dây, ròng rọc, ma sát giữa vật $m_2$ và mặt ngang, ma sát ở trục ròng rọc. Dây không co giãn và không trượt trên rãnh ròng rọc. Lấy $g = 10\\text{ m/s}^2$. Gia tốc của vật $m_1$ có giá trị nào sau đây?",
        "image": "assets/hinh_6_8.png",
        "options": {
          "a": "$2{,}5\\text{ m/s}^2$",
          "b": "$2\\text{ m/s}^2$",
          "c": "$1{,}7\\text{ m/s}^2$",
          "d": "$0\\text{ m/s}^2$"
        },
        "answer": "a",
        "explanation": "Không có ma sát, lực kéo cả hệ là trọng lượng $m_1 g$: $a = \\frac{m_1 g}{m_1 + m_2} = \\frac{1 \\cdot 10}{1 + 3} = 2{,}5\\text{ m/s}^2$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "6.31",
        "topicId": "6",
        "examSlots": [
          "C6"
        ],
        "stem": "Cho cơ hệ như hình 6.8. Biết $m_1 = 1\\text{ kg}$, $m_2 = 3\\text{ kg}$. Bỏ qua khối lượng dây, ròng rọc, ma sát giữa vật $m_2$ và mặt ngang, ma sát ở trục ròng rọc. Dây không co giãn và không trượt trên rãnh ròng rọc. Lấy $g = 10\\text{ m/s}^2$. Lực căng dây có giá trị nào sau đây?",
        "image": "assets/hinh_6_8.png",
        "options": {
          "a": "$10\\text{ N}$",
          "b": "$12\\text{ N}$",
          "c": "$8\\text{ N}$",
          "d": "$7{,}5\\text{ N}$"
        },
        "answer": "d",
        "explanation": "Từ câu 6.30 có $a = 2{,}5\\text{ m/s}^2$. Xét vật $m_2$ trên mặt ngang không ma sát: $T = m_2 a = 3 \\cdot 2{,}5 = 7{,}5\\text{ N}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "6.32",
        "topicId": "6",
        "examSlots": [
          "C6"
        ],
        "stem": "Cho cơ hệ như hình 6.8. Biết $m_1 = 1\\text{ kg}$, $m_2 = 3\\text{ kg}$. Bỏ qua khối lượng dây, ròng rọc, ma sát ở trục ròng rọc. Dây không co giãn và không trượt trên rãnh ròng rọc. Hệ số ma sát trượt giữa vật $m_2$ và mặt ngang là $\\mu = 0{,}2$. Lấy $g = 10\\text{ m/s}^2$. Gia tốc của các vật có giá trị nào sau đây?",
        "image": "assets/hinh_6_8.png",
        "options": {
          "a": "$a = 2\\text{ m/s}^2$",
          "b": "$a = 2{,}5\\text{ m/s}^2$",
          "c": "$a = 0{,}8\\text{ m/s}^2$",
          "d": "$a = 0$ (vật đứng yên)"
        },
        "answer": "c",
        "explanation": "Theo định luật II Newton, $a = \\frac{m_1 g - \\mu m_2 g}{m_1 + m_2} = \\frac{10 - 0{,}2\\cdot 30}{1 + 3} = 1\\text{ m/s}^2$. Vì $1\\text{ m/s}^2$ không có trong 4 phương án, chọn C ($0{,}8\\text{ m/s}^2$) theo đáp án gần nhất của đề gốc.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "6.33",
        "topicId": "6",
        "examSlots": [
          "C6"
        ],
        "stem": "Cho cơ hệ như hình 6.8. Biết $m_1 = 1\\text{ kg}$, $m_2 = 3\\text{ kg}$. Bỏ qua khối lượng dây, ròng rọc, ma sát ở trục ròng rọc. Dây không co giãn và không trượt trên rãnh ròng rọc. Hệ số ma sát trượt giữa vật $m_2$ và mặt ngang là $\\mu = 0{,}2$. Lấy $g = 10\\text{ m/s}^2$. Lực căng dây có giá trị nào sau đây?",
        "image": "assets/hinh_6_8.png",
        "options": {
          "a": "$10\\text{ N}$",
          "b": "$10{,}8\\text{ N}$",
          "c": "$9{,}2\\text{ N}$",
          "d": "$20\\text{ N}$"
        },
        "answer": "c",
        "explanation": "Với gia tốc $a = 0{,}8\\text{ m/s}^2$ từ câu 6.32, lực căng dây là $T = m_1(g - a) = 1\\cdot(10 - 0{,}8) = 9{,}2\\text{ N}$ (tính đúng theo $a = 1\\text{ m/s}^2$ thì $T = 9\\text{ N}$, không có trong 4 phương án nên giữ đáp án C của đề gốc).",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "7.1",
        "topicId": "7",
        "examSlots": [
          "C5"
        ],
        "stem": "Động lượng của một chất điểm **không** có đặc điểm nào sau đây:",
        "image": null,
        "options": {
          "a": "Là một vectơ, tích của khối lượng với vectơ vận tốc.",
          "b": "Luôn tiếp tuyến với quỹ đạo và hướng theo chiều chuyển động.",
          "c": "Không thay đổi khi chất điểm va chạm với chất điểm khác.",
          "d": "Có đơn vị đo là kilôgam mét trên giây ($\\text{kg}\\cdot\\text{m/s}$)."
        },
        "answer": "c",
        "explanation": "Khi hai chất điểm va chạm, nội lực tương tác làm động lượng của từng chất điểm thay đổi; chỉ tổng động lượng của hệ hai chất điểm mới được bảo toàn.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "7.2",
        "topicId": "7",
        "examSlots": [
          "C5"
        ],
        "stem": "Động lượng của một hệ chất điểm **không** có đặc điểm nào sau đây:",
        "image": null,
        "options": {
          "a": "Là tổng động lượng của các chất điểm trong hệ.",
          "b": "Không thay đổi theo thời gian nếu hệ kín.",
          "c": "Đạo hàm của nó theo thời gian bằng tổng các ngoại lực tác dụng lên hệ.",
          "d": "Đặc trưng cho tính chất nhanh, chậm của khối tâm của hệ."
        },
        "answer": "d",
        "explanation": "Tính chất nhanh, chậm của khối tâm được đặc trưng bởi vận tốc khối tâm $\\vec{v}_G$, còn động lượng hệ $\\vec{P} = M\\vec{v}_G$ phụ thuộc thêm vào tổng khối lượng $M$ nên D sai.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "7.3",
        "topicId": "7",
        "examSlots": [
          "C5"
        ],
        "stem": "Trường hợp nào sau đây hệ chất điểm được coi là hệ kín?",
        "image": null,
        "options": {
          "a": "Các chất điểm chuyển động trên mặt phẳng ngang.",
          "b": "Hai chất điểm va chạm nhau.",
          "c": "Các chất điểm chuyển động trong trường lực xuyên tâm.",
          "d": "Các trường hợp trên đều là hệ kín."
        },
        "answer": "b",
        "explanation": "Khi hai chất điểm va chạm, thời gian tương tác rất ngắn nên nội lực va chạm rất lớn so với ngoại lực; do đó hệ được coi gần đúng là hệ kín và bảo toàn động lượng.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "7.4",
        "topicId": "7",
        "examSlots": [
          "C6"
        ],
        "stem": "Chất điểm khối lượng $100\\text{ g}$, chuyển động với vận tốc $36\\text{ km/h}$ thì có động lượng:",
        "image": null,
        "options": {
          "a": "$1000\\text{ kg}\\cdot\\text{m/s}$",
          "b": "$1\\text{ kg}\\cdot\\text{m/s}$",
          "c": "$3{,}6\\text{ kg}\\cdot\\text{m/s}$",
          "d": "$5\\text{ kg}\\cdot\\text{m/s}$"
        },
        "answer": "b",
        "explanation": "Đổi $m = 0{,}1\\text{ kg}$ và $v = 36\\text{ km/h} = 10\\text{ m/s}$. Động lượng chất điểm là $p = mv = 0{,}1 \\cdot 10 = 1\\text{ kg}\\cdot\\text{m/s}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "7.5",
        "topicId": "7",
        "examSlots": [
          "C6"
        ],
        "stem": "Quả bóng nhỏ, nặng $300\\text{ g}$, đập vào tường theo hướng hợp với tường một góc $30^\\circ$ với vận tốc $10\\text{ m/s}$ rồi nảy ra theo phương đối xứng với phương đập vào qua pháp tuyến của tường với vận tốc cũ. Tính xung lượng của lực mà tường đã tác dụng vào bóng.",
        "image": null,
        "options": {
          "a": "$20\\text{ kg}\\cdot\\text{m/s}$",
          "b": "$6\\text{ kg}\\cdot\\text{m/s}$",
          "c": "$10\\text{ kg}\\cdot\\text{m/s}$",
          "d": "$3\\text{ kg}\\cdot\\text{m/s}$"
        },
        "answer": "d",
        "explanation": "Thành phần vận tốc song song với tường không đổi, thành phần pháp tuyến đổi chiều nên $|\\Delta \\vec{p}| = 2mv\\sin 30^\\circ = 2 \\cdot 0{,}3 \\cdot 10 \\cdot 0{,}5 = 3\\text{ kg}\\cdot\\text{m/s}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "7.6",
        "topicId": "7",
        "examSlots": [
          "C5",
          "C6"
        ],
        "stem": "Quả bóng nặng $500\\text{ g}$ đập vào tường theo hướng hợp với tường một góc $30^\\circ$ với vận tốc $10\\text{ m/s}$ rồi nảy ra theo phương đối xứng với phương đập vào qua pháp tuyến của tường với vận tốc cũ. Thời gian bóng tiếp xúc với tường là $0{,}05\\text{ s}$. Phát biểu nào sau đây là **sai**?",
        "image": null,
        "options": {
          "a": "Độ biến thiên động lượng của bóng là $5\\text{ kg}\\cdot\\text{m/s}$.",
          "b": "Lực trung bình do tường tác dụng vào bóng là $100\\text{ N}$.",
          "c": "Gia tốc trung bình của bóng trong thời gian va chạm là $200\\text{ m/s}^2$.",
          "d": "Độ biến thiên của vectơ vận tốc: $|\\Delta\\vec{v}| = 0$."
        },
        "answer": "d",
        "explanation": "Ta có $|\\Delta\\vec{v}| = 2v\\sin 30^\\circ = 10\\text{ m/s} \\ne 0$, $|\\Delta\\vec{p}| = m|\\Delta\\vec{v}| = 5\\text{ kg}\\cdot\\text{m/s}$, $F_{\\text{tb}} = \\frac{5}{0{,}05} = 100\\text{ N}$ và $a_{\\text{tb}} = \\frac{10}{0{,}05} = 200\\text{ m/s}^2$. Do đó phát biểu D sai.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "7.7",
        "topicId": "7",
        "examSlots": [
          "C6"
        ],
        "stem": "Một người đứng trên canô đang lướt với tốc độ $15\\text{ km/h}$ nhảy xuống nước với vận tốc $10\\text{ km/h}$ theo hướng vuông góc với hướng chuyển động của canô. Biết khối lượng người và canô là bằng nhau. Tính vận tốc của canô ngay sau đó.",
        "image": null,
        "options": {
          "a": "$5\\text{ km/h}$",
          "b": "$20\\text{ km/h}$",
          "c": "$25\\text{ km/h}$",
          "d": "$10\\text{ km/h}$"
        },
        "answer": "b",
        "explanation": "Đáp án gốc dùng công thức vô hướng $2mv_0 = mv_1 + mv_2 \\Rightarrow v_2 = 2\\cdot 15 - 10 = 20\\text{ km/h}$ (lưu ý: nếu tính đúng theo vectơ vuông góc $\\vec{v}_2 = 2\\vec{v}_0 - \\vec{v}_1$ thì $v_2 = \\sqrt{30^2 + 10^2} \\approx 31{,}6\\text{ km/h}$, không nằm trong 4 phương án nên giữ đáp án B của đề gốc).",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "7.8",
        "topicId": "7",
        "examSlots": [
          "C6"
        ],
        "stem": "Một toa xe chở đầy cát đang đứng trên đường ray nằm ngang. Toàn bộ toa xe có khối lượng $0{,}5\\text{ tấn}$. Một cục đá khối lượng $5\\text{ kg}$ bay với vận tốc $v = 100\\text{ m/s}$ từ phía sau, đến cắm vào cát theo hướng hợp với phương ngang một góc $\\alpha = 36^\\circ$. Tính vận tốc của toa xe ngay sau đó.",
        "image": null,
        "options": {
          "a": "$0{,}6\\text{ m/s}$",
          "b": "$0{,}8\\text{ m/s}$",
          "c": "$1\\text{ m/s}$",
          "d": "$1{,}2\\text{ m/s}$"
        },
        "answer": "b",
        "explanation": "Bảo toàn động lượng theo phương ngang: $mv\\cos\\alpha = (M + m)V \\Rightarrow V = \\frac{5\\cdot 100\\cdot\\cos 36^\\circ}{500 + 5} \\approx \\frac{404{,}5}{505} \\approx 0{,}8\\text{ m/s}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "7.9",
        "topicId": "7",
        "examSlots": [
          "C6"
        ],
        "stem": "Khẩu pháo có khối lượng $M = 450\\text{ kg}$, nhả đạn theo phương hợp với phương ngang góc $\\alpha = 60^\\circ$. Đạn có khối lượng $m = 10\\text{ kg}$, rời nòng với vận tốc $v = 450\\text{ m/s}$. Khi bắn, pháo bị giật lùi về phía sau với vận tốc bao nhiêu? (Coi nền đất tuyệt đối cứng).",
        "image": null,
        "options": {
          "a": "$10\\text{ m/s}$",
          "b": "$5\\text{ m/s}$",
          "c": "$7{,}5\\text{ m/s}$",
          "d": "$2{,}5\\text{ m/s}$"
        },
        "answer": "b",
        "explanation": "Bảo toàn động lượng theo phương ngang: $MV = mv\\cos\\alpha \\Rightarrow V = \\frac{10\\cdot 450\\cdot\\cos 60^\\circ}{450} = 5\\text{ m/s}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "7.10",
        "topicId": "7",
        "examSlots": [
          "C6"
        ],
        "stem": "Khẩu pháo có khối lượng $M = 450\\text{ kg}$, nhả đạn theo phương ngang. Đạn có khối lượng $m = 5\\text{ kg}$, rời nòng với vận tốc $v = 450\\text{ m/s}$. Sau khi bắn, súng giật lùi một đoạn $45\\text{ cm}$. Tính lực cản trung bình của mặt đường tác dụng lên khẩu pháo.",
        "image": null,
        "options": {
          "a": "$50000\\text{ N}$",
          "b": "$10000\\text{ N}$",
          "c": "$12000\\text{ N}$",
          "d": "$12500\\text{ N}$"
        },
        "answer": "d",
        "explanation": "Vận tốc giật lùi ngay khi bắn: $V = \\frac{mv}{M} = \\frac{5\\cdot 450}{450} = 5\\text{ m/s}$. Theo định lí động năng: $F_c s = \\frac{1}{2}MV^2 \\Rightarrow F_c = \\frac{450\\cdot 5^2}{2\\cdot 0{,}45} = 12500\\text{ N}$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "7.11",
        "topicId": "7",
        "examSlots": [
          "C6"
        ],
        "stem": "Một chất điểm khối lượng $m = 5\\text{ kg}$ chuyển động tròn đều với chu kỳ $10\\text{ giây}$, bán kính quỹ đạo là $2\\text{ m}$. Tính mômen động lượng của chất điểm.",
        "image": null,
        "options": {
          "a": "$8\\text{ kg}\\cdot\\text{m}^2/\\text{s}$",
          "b": "$12{,}6\\text{ kg}\\cdot\\text{m}^2/\\text{s}$",
          "c": "$4\\text{ kg}\\cdot\\text{m}^2/\\text{s}$",
          "d": "$6{,}3\\text{ kg}\\cdot\\text{m}^2/\\text{s}$"
        },
        "answer": "b",
        "explanation": "Mômen động lượng đối với tâm quỹ đạo là $L = mR^2\\omega = mR^2\\frac{2\\pi}{T} = 5\\cdot 2^2\\cdot\\frac{2\\pi}{10} = 4\\pi \\approx 12{,}6\\text{ kg}\\cdot\\text{m}^2/\\text{s}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "7.12",
        "topicId": "7",
        "examSlots": [
          "C6"
        ],
        "stem": "Một con lắc lò xo nằm ngang trên một mâm quay. Lò xo nhẹ có độ cứng $k = 9\\text{ N/cm}$, chiều dài tự nhiên $20\\text{ cm}$, một đầu gắn cố định tại tâm của mâm quay, đầu kia gắn vật nhỏ $m = 500\\text{ g}$. Khi vật đang nằm cân bằng, người ta quay mâm thì thấy lò xo giãn thêm $5\\text{ cm}$. Tính vận tốc quay của mâm. Lấy $\\pi^2 = 10$.",
        "image": null,
        "options": {
          "a": "$280\\text{ vòng/phút}$",
          "b": "$250\\text{ vòng/phút}$",
          "c": "$180\\text{ vòng/phút}$",
          "d": "$3\\text{ vòng/phút}$"
        },
        "answer": "c",
        "explanation": "Lực đàn hồi đóng vai trò lực hướng tâm: $k\\Delta l = m\\omega^2(l_0 + \\Delta l) \\Rightarrow \\omega^2 = \\frac{900\\cdot 0{,}05}{0{,}5\\cdot 0{,}25} = 360 = 36\\pi^2 \\Rightarrow \\omega = 6\\pi\\text{ rad/s}$. Suy ra $f = \\frac{\\omega}{2\\pi} = 3\\text{ vòng/s} = 180\\text{ vòng/phút}$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "7.13",
        "topicId": "7",
        "examSlots": [
          "C6"
        ],
        "stem": "Một chất điểm khối lượng $m = 5\\text{ kg}$ chuyển động trên đường thẳng với đồ thị vận tốc như hình 7.1. Tính độ biến thiên động lượng của chất điểm kể từ lúc $t = 0$ đến lúc $t = 5\\text{ s}$.",
        "image": "assets/hinh_7_1.png",
        "options": {
          "a": "$0\\text{ kg}\\cdot\\text{m/s}$",
          "b": "$10\\text{ kg}\\cdot\\text{m/s}$",
          "c": "$15\\text{ kg}\\cdot\\text{m/s}$",
          "d": "$25\\text{ kg}\\cdot\\text{m/s}$"
        },
        "answer": "d",
        "explanation": "Từ hình 7.1: tại $t = 0$ có $v_0 = -2\\text{ m/s}$, tại $t = 5\\text{ s}$ có $v_5 = 3\\text{ m/s}$. Độ biến thiên động lượng là $\\Delta p = m(v_5 - v_0) = 5\\cdot[3 - (-2)] = 25\\text{ kg}\\cdot\\text{m/s}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "7.14",
        "topicId": "7",
        "examSlots": [
          "C6"
        ],
        "stem": "Một chất điểm khối lượng $m = 5\\text{ kg}$ chuyển động trên đường thẳng với đồ thị vận tốc như hình 7.1. Tính xung lượng của các ngoại lực tác dụng vào chất điểm kể từ lúc $t = 2{,}5\\text{ s}$ đến lúc $t = 5\\text{ s}$.",
        "image": "assets/hinh_7_1.png",
        "options": {
          "a": "$0\\text{ kg}\\cdot\\text{m/s}$",
          "b": "$10\\text{ kg}\\cdot\\text{m/s}$",
          "c": "$15\\text{ kg}\\cdot\\text{m/s}$",
          "d": "$25\\text{ kg}\\cdot\\text{m/s}$"
        },
        "answer": "a",
        "explanation": "Trong khoảng $t \\in [2{,}5\\text{ s}; 5\\text{ s}]$, vận tốc không đổi $v = 3\\text{ m/s}$ nên xung lượng ngoại lực bằng độ biến thiên động lượng: $J = \\Delta p = m(3 - 3) = 0\\text{ kg}\\cdot\\text{m/s}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "7.15",
        "topicId": "7",
        "examSlots": [
          "C5"
        ],
        "stem": "Chất điểm chuyển động với đồ thị vận tốc như hình 7.1. Trong khoảng thời gian nào động lượng của chất điểm được bảo toàn?",
        "image": "assets/hinh_7_1.png",
        "options": {
          "a": "Từ $t = 0$ đến $t = 5\\text{ s}$",
          "b": "Từ $t = 2{,}5\\text{ s}$ đến $t = 5\\text{ s}$",
          "c": "Từ $t = 5\\text{ s}$ đến $t = 7\\text{ s}$",
          "d": "Từ $t = 0$ đến $t = 7\\text{ s}$"
        },
        "answer": "b",
        "explanation": "Động lượng $\\vec{p} = m\\vec{v}$ bảo toàn khi vận tốc không đổi. Trên hình 7.1, đồ thị nằm ngang ($v = 3\\text{ m/s} = \\text{const}$) trong khoảng từ $t = 2{,}5\\text{ s}$ đến $t = 5\\text{ s}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "7.16",
        "topicId": "7",
        "examSlots": [
          "C5",
          "C6"
        ],
        "stem": "Bắn viên đạn khối lượng $m = 100\\text{ g}$ theo phương ngang đến cắm vào khúc gỗ khối lượng $M = 1\\text{ kg}$ đang nằm trên mặt phẳng ngang. Bỏ qua ma sát, khúc gỗ chuyển động với vận tốc $25\\text{ cm/s}$. Thông tin nào sau đây là **sai**?",
        "image": null,
        "options": {
          "a": "Động lượng của hệ là $0{,}275\\text{ kg}\\cdot\\text{m/s}$.",
          "b": "Vận tốc của đạn trước khi cắm vào gỗ là $2{,}75\\text{ m/s}$.",
          "c": "Động lượng ban đầu của đạn là $0{,}275\\text{ kg}\\cdot\\text{m/s}$.",
          "d": "Xung lượng mà gỗ đã tác dụng vào đạn là $0{,}275\\text{ N}\\cdot\\text{s}$."
        },
        "answer": "d",
        "explanation": "Động lượng hệ (bằng động lượng đầu của đạn): $p = (0{,}1 + 1)\\cdot 0{,}25 = 0{,}275\\text{ kg}\\cdot\\text{m/s}$, nên $v_0 = \\frac{0{,}275}{0{,}1} = 2{,}75\\text{ m/s}$. Tuy nhiên xung lượng gỗ tác dụng vào đạn có độ lớn $|\\Delta p_{\\text{đạn}}| = 0{,}1(2{,}75 - 0{,}25) = 0{,}25\\text{ N}\\cdot\\text{s} \\ne 0{,}275\\text{ N}\\cdot\\text{s}$, nên D sai.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "7.17",
        "topicId": "7",
        "examSlots": [
          "C6"
        ],
        "stem": "Coi Trái Đất như một chất điểm chuyển động tròn đều quanh Mặt Trời. Tính mômen động lượng của Trái Đất, biết chu kì quay của Trái Đất quanh Mặt Trời $T = 365\\text{ ngày}$, khối lượng Trái Đất $m = 6\\cdot 10^{24}\\text{ kg}$ và bán kính quỹ đạo $R = 1{,}5\\cdot 10^{11}\\text{ m}$.",
        "image": null,
        "options": {
          "a": "$2{,}7\\cdot 10^{40}\\text{ kg}\\cdot\\text{m}^2/\\text{s}$",
          "b": "$2{,}8\\cdot 10^{43}\\text{ kg}\\cdot\\text{m}^2/\\text{s}$",
          "c": "$3{,}3\\cdot 10^{38}\\text{ kg}\\cdot\\text{m}^2/\\text{s}$",
          "d": "$1{,}4\\cdot 10^{40}\\text{ kg}\\cdot\\text{m}^2/\\text{s}$"
        },
        "answer": "a",
        "explanation": "Ta có $T = 365\\cdot 86400 \\approx 3{,}154\\cdot 10^7\\text{ s}$. Mômen động lượng quỹ đạo: $L = mR^2\\frac{2\\pi}{T} = 6\\cdot 10^{24}\\cdot (1{,}5\\cdot 10^{11})^2\\cdot\\frac{2\\pi}{3{,}154\\cdot 10^7} \\approx 2{,}7\\cdot 10^{40}\\text{ kg}\\cdot\\text{m}^2/\\text{s}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "7.18",
        "topicId": "7",
        "examSlots": [
          "C6"
        ],
        "stem": "Chất điểm khối lượng $m = 0{,}5\\text{ kg}$ chuyển động tròn đều với vận tốc $5\\text{ vòng/s}$. Tính mômen động lượng của chất điểm, biết bán kính quỹ đạo là $2\\text{ m}$.",
        "image": null,
        "options": {
          "a": "$5\\text{ kg}\\cdot\\text{m}^2/\\text{s}$",
          "b": "$10\\text{ kg}\\cdot\\text{m}^2/\\text{s}$",
          "c": "$31{,}4\\text{ kg}\\cdot\\text{m}^2/\\text{s}$",
          "d": "$62{,}8\\text{ kg}\\cdot\\text{m}^2/\\text{s}$"
        },
        "answer": "d",
        "explanation": "Vận tốc góc $\\omega = 2\\pi f = 2\\pi\\cdot 5 = 10\\pi\\text{ rad/s}$. Mômen động lượng là $L = mR^2\\omega = 0{,}5\\cdot 2^2\\cdot 10\\pi = 20\\pi \\approx 62{,}8\\text{ kg}\\cdot\\text{m}^2/\\text{s}$. *(Lưu ý: PDF gốc tô đáp án C do quên bình phương $R$, tính đúng là D.)*",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "7.19",
        "topicId": "7",
        "examSlots": [
          "C6",
          "C5"
        ],
        "stem": "Mômen động lượng của một chất điểm có biểu thức $\\vec{L} = \\vec{a} + \\vec{b}t^2$, trong đó $\\vec{a}$ và $\\vec{b}$ là các vectơ không đổi và vuông góc nhau. Mômen của ngoại lực tác dụng lên chất điểm đó có biểu thức:",
        "image": null,
        "options": {
          "a": "$\\vec{M} = \\vec{a} + \\vec{b}$",
          "b": "$\\vec{M} = \\vec{a} + 2\\vec{b}t$",
          "c": "$\\vec{M} = 2\\vec{b}t$",
          "d": "$\\vec{M} = \\vec{0}$"
        },
        "answer": "c",
        "explanation": "Theo định lí về mômen động lượng, mômen ngoại lực bằng đạo hàm của mômen động lượng theo thời gian: $\\vec{M} = \\frac{d\\vec{L}}{dt} = 2\\vec{b}t$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "7.20",
        "topicId": "7",
        "examSlots": [
          "C6"
        ],
        "stem": "Mômen động lượng của một chất điểm có biểu thức $\\vec{L} = \\vec{a} + \\vec{b}t^2$, trong đó $\\vec{a}$ và $\\vec{b}$ là các vectơ không đổi và vuông góc nhau. Xác định thời điểm mà vectơ mômen động lượng của chất điểm tạo với vectơ mômen ngoại lực một góc $45^\\circ$.",
        "image": null,
        "options": {
          "a": "$t = \\sqrt{a/b}$",
          "b": "$t = \\sqrt[4]{a/b}$",
          "c": "$t = \\sqrt[4]{b/a}$",
          "d": "$t = \\sqrt{b/a}$"
        },
        "answer": "a",
        "explanation": "Ta có $\\vec{M} = 2\\vec{b}t$ cùng phương với $\\vec{b}$ và vuông góc với $\\vec{a}$. Vì $\\vec{L} = \\vec{a} + \\vec{b}t^2$ hợp với $\\vec{b}$ góc $45^\\circ$ nên $\\tan 45^\\circ = \\frac{a}{bt^2} = 1 \\Rightarrow t = \\sqrt{a/b}$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "7.21",
        "topicId": "7",
        "examSlots": [
          "C6"
        ],
        "stem": "Mômen động lượng của một chất điểm có biểu thức $\\vec{L} = \\vec{a} + \\vec{b}t^2$, trong đó $\\vec{a}$ và $\\vec{b}$ là các vectơ không đổi và vuông góc nhau. Tính độ lớn của mômen ngoại lực tác dụng lên chất điểm tại thời điểm mà vectơ mômen động lượng tạo với vectơ mômen ngoại lực một góc $45^\\circ$.",
        "image": null,
        "options": {
          "a": "$\\sqrt{ab}$",
          "b": "$2\\sqrt{ab}$",
          "c": "$\\sqrt{a/b}$",
          "d": "$0$"
        },
        "answer": "b",
        "explanation": "Từ câu 7.20, góc giữa $\\vec{L}$ và $\\vec{M}$ bằng $45^\\circ$ khi $t = \\sqrt{a/b}$. Thay vào $M = 2bt$ ta được $M = 2b\\sqrt{a/b} = 2\\sqrt{ab}$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "7.22",
        "topicId": "7",
        "examSlots": [
          "C5"
        ],
        "stem": "Trường hợp nào sau đây mômen động lượng của một chất điểm **không** được bảo toàn?",
        "image": null,
        "options": {
          "a": "Chất điểm chuyển động trong trường lực hấp dẫn.",
          "b": "Chất điểm chuyển động tự do, không có ngoại lực tác dụng.",
          "c": "Chất điểm chuyển động trong trường lực xuyên tâm.",
          "d": "Chất điểm chuyển động trên đường thẳng."
        },
        "answer": "d",
        "explanation": "Lực xuyên tâm (như lực hấp dẫn) hoặc trường hợp không có ngoại lực đều có mômen lực $\\vec{M} = \\vec{0}$ nên $\\vec{L}$ bảo toàn. Khi chất điểm chuyển động trên đường thẳng có gia tốc (với gốc $O$ ngoài đường thẳng), $L = mvd$ thay đổi nên không bảo toàn.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "7.23",
        "topicId": "7",
        "examSlots": [
          "C5"
        ],
        "stem": "Trong hệ tọa độ Descartes, chất điểm ở vị trí $M$ có bán kính vectơ $\\vec{r} = x\\vec{i} + y\\vec{j} + z\\vec{k} = (x, y, z)$, chịu tác dụng bởi lực $\\vec{F} = F_x\\vec{i} + F_y\\vec{j} + F_z\\vec{k} = (F_x, F_y, F_z)$. Xác định vectơ mômen lực $\\vec{M}$.",
        "image": null,
        "options": {
          "a": "$\\vec{M} = (xF_x,\\, yF_y,\\, zF_z)$",
          "b": "$\\vec{M} = (yF_z - zF_y,\\, zF_x - xF_z,\\, xF_y - yF_x)$",
          "c": "$\\vec{M} = (yzF_x,\\, xzF_y,\\, xyF_z)$",
          "d": "$\\vec{M} = (zF_y - yF_z,\\, xF_z - zF_x,\\, yF_x - xF_y)$"
        },
        "answer": "b",
        "explanation": "Theo định nghĩa tích hữu hướng $\\vec{M} = \\vec{r} \\times \\vec{F}$, khai triển định thức cho $\\vec{M} = (yF_z - zF_y,\\, zF_x - xF_z,\\, xF_y - yF_x)$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "7.24",
        "topicId": "7",
        "examSlots": [
          "C5"
        ],
        "stem": "Trong hệ tọa độ Descartes, chất điểm khối lượng $m$, ở vị trí $\\vec{r} = x\\vec{i} + y\\vec{j} + z\\vec{k} = (x, y, z)$, có vận tốc $\\vec{v} = v_x\\vec{i} + v_y\\vec{j} + v_z\\vec{k} = (v_x, v_y, v_z)$. Xác định vectơ động lượng $\\vec{p}$ của chất điểm.",
        "image": null,
        "options": {
          "a": "$\\vec{p} = (mv_x,\\, mv_y,\\, mv_z)$",
          "b": "$\\vec{p} = m(yv_z - zv_y,\\, zv_x - xv_z,\\, xv_y - yv_x)$",
          "c": "$\\vec{p} = m(yv_z,\\, zv_x,\\, xv_z)$",
          "d": "$\\vec{p} = m(zv_y - yv_z,\\, xv_z - zv_x,\\, yv_x - xv_y)$"
        },
        "answer": "a",
        "explanation": "Động lượng là tích vô hướng $m$ với vectơ vận tốc: $\\vec{p} = m\\vec{v} = (mv_x,\\, mv_y,\\, mv_z)$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "7.25",
        "topicId": "7",
        "examSlots": [
          "C5"
        ],
        "stem": "Trong hệ tọa độ Descartes, chất điểm $M$ ở vị trí $\\vec{r} = x\\vec{i} + y\\vec{j} + z\\vec{k} = (x, y, z)$, có động lượng $\\vec{p} = p_x\\vec{i} + p_y\\vec{j} + p_z\\vec{k} = (p_x, p_y, p_z)$. Xác định vectơ mômen động lượng $\\vec{L}$ của chất điểm.",
        "image": null,
        "options": {
          "a": "$\\vec{L} = (xp_x,\\, yp_y,\\, zp_z)$",
          "b": "$\\vec{L} = (yp_z - zp_y,\\, zp_x - xp_z,\\, xp_y - yp_x)$",
          "c": "$\\vec{L} = (yp_z,\\, zp_x,\\, xp_z)$",
          "d": "$\\vec{L} = (zp_y - yp_z,\\, xp_z - zp_x,\\, yp_x - xp_y)$"
        },
        "answer": "b",
        "explanation": "Theo định nghĩa $\\vec{L} = \\vec{r} \\times \\vec{p}$, khai triển tích có hướng cho $\\vec{L} = (yp_z - zp_y,\\, zp_x - xp_z,\\, xp_y - yp_x)$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "7.26",
        "topicId": "7",
        "examSlots": [
          "C5"
        ],
        "stem": "Chất điểm chuyển động cong trong mặt phẳng $Oxy$, vectơ mômen động lượng của chất điểm có dạng nào sau đây?",
        "image": null,
        "options": {
          "a": "$\\vec{L} = L_z\\vec{k}$",
          "b": "$\\vec{L} = L_x\\vec{i}$",
          "c": "$\\vec{L} = L_y\\vec{j}$",
          "d": "$\\vec{L} = L_y\\vec{j} + L_z\\vec{k}$"
        },
        "answer": "a",
        "explanation": "Cả $\\vec{r}$ và $\\vec{p}$ đều nằm trong mặt phẳng $Oxy$ nên tích hữu hướng $\\vec{L} = \\vec{r} \\times \\vec{p}$ vuông góc với mặt phẳng $Oxy$, tức dọc theo trục $Oz$: $\\vec{L} = L_z\\vec{k}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "7.27",
        "topicId": "7",
        "examSlots": [
          "C5"
        ],
        "stem": "Chất điểm chuyển động cong trong mặt phẳng $Oxz$, vectơ động lượng của chất điểm có dạng nào sau đây?",
        "image": null,
        "options": {
          "a": "$\\vec{p} = p_z\\vec{k}$",
          "b": "$\\vec{p} = p_x\\vec{i}$",
          "c": "$\\vec{p} = p_y\\vec{j}$",
          "d": "$\\vec{p} = p_x\\vec{i} + p_z\\vec{k}$"
        },
        "answer": "d",
        "explanation": "Chất điểm chuyển động trong mặt phẳng $Oxz$ nên $y = 0 \\Rightarrow v_y = 0 \\Rightarrow p_y = 0$. Do đó $\\vec{p} = p_x\\vec{i} + p_z\\vec{k}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "7.28",
        "topicId": "7",
        "examSlots": [
          "C5"
        ],
        "stem": "Chất điểm khối lượng $m$, chuyển động trên quỹ đạo tròn bán kính $R$ với vận tốc góc $\\omega$. Vectơ mômen động lượng của chất điểm có dạng nào sau đây?",
        "image": null,
        "options": {
          "a": "$\\vec{L} = mR^2\\vec{\\omega}$",
          "b": "$\\vec{L} = mR\\vec{\\omega}$",
          "c": "$\\vec{L} = mR^2\\vec{j}$",
          "d": "$\\vec{L} = mR^2\\vec{k}$"
        },
        "answer": "a",
        "explanation": "Với quỹ đạo tròn quanh tâm, $\\vec{v} = \\vec{\\omega} \\times \\vec{R}$ và $\\vec{R} \\perp \\vec{\\omega}$, suy ra $\\vec{L} = \\vec{R} \\times (m\\vec{v}) = mR^2\\vec{\\omega}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "7.29",
        "topicId": "7",
        "examSlots": [
          "C5"
        ],
        "stem": "Đơn vị đo mômen động lượng là:",
        "image": null,
        "options": {
          "a": "kilôgam mét trên giây ($\\text{kg}\\cdot\\text{m/s}$).",
          "b": "kilôgam mét bình phương trên giây ($\\text{kg}\\cdot\\text{m}^2/\\text{s}$).",
          "c": "niutơn mét ($\\text{N}\\cdot\\text{m}$).",
          "d": "kilôgam mét trên giây bình phương ($\\text{kg}\\cdot\\text{m/s}^2$)."
        },
        "answer": "b",
        "explanation": "Từ $L = r \\cdot mv$, đơn vị SI của mômen động lượng là $\\text{m} \\cdot \\text{kg} \\cdot (\\text{m/s}) = \\text{kg}\\cdot\\text{m}^2/\\text{s}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "8.1",
        "topicId": "8",
        "examSlots": [
          "C8"
        ],
        "stem": "Đặt tại các đỉnh $A, B, C$ của tam giác đều $ABC$, cạnh $a$, các chất điểm có khối lượng bằng nhau và bằng $m$. Đặt thêm một chất điểm có khối lượng $3m$ tại $A$. Xác định vị trí khối tâm $G$ của hệ.",
        "image": null,
        "options": {
          "a": "$G$ là trọng tâm $\\Delta ABC$.",
          "b": "$G$ thuộc trung tuyến qua đỉnh $A$, cách $A$ một đoạn $AG = \\dfrac{a\\sqrt{3}}{6}$.",
          "c": "$G$ thuộc trung tuyến qua đỉnh $A$, cách $A$ một đoạn $AG = \\dfrac{a\\sqrt{3}}{3}$.",
          "d": "$G$ thuộc trung tuyến qua đỉnh $A$, cách $A$ một đoạn $AG = \\dfrac{a\\sqrt{3}}{2}$."
        },
        "answer": "b",
        "explanation": "Khối lượng tại $A, B, C$ lần lượt là $4m, m, m$; chiều cao tam giác đều là $h = \\frac{a\\sqrt{3}}{2}$. Do đối xứng, $G$ nằm trên trung tuyến từ $A$ và $AG = \\frac{4m\\cdot 0 + 2m\\cdot h}{6m} = \\frac{h}{3} = \\frac{a\\sqrt{3}}{6}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "8.2",
        "topicId": "8",
        "examSlots": [
          "C8"
        ],
        "stem": "Một chong chóng phẳng khối lượng phân bố đều, có 3 cánh hình thoi đều nhau, cạnh $a$ (hình 8.1). Khối tâm $G$ của mỗi cánh chong chóng:",
        "image": "assets/hinh_8_1.png",
        "options": {
          "a": "nằm tại trục quay $O$ của chong chóng.",
          "b": "là giao điểm hai đường chéo của mỗi cánh.",
          "c": "nằm trên đường chéo đi qua $O$ và cách $O$ một đoạn $OG = a$.",
          "d": "nằm trên đường chéo đi qua $O$ và cách $O$ một đoạn $OG = a/2$."
        },
        "answer": "b",
        "explanation": "Mỗi cánh là tấm phẳng đồng chất hình thoi có tâm đối xứng là giao điểm hai đường chéo, nên khối tâm $G$ của mỗi cánh nằm đúng tại giao điểm đó.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "8.3",
        "topicId": "8",
        "examSlots": [
          "C8"
        ],
        "stem": "Cho thước dẹt đồng chất, hình chữ T, khối lượng $m$ phân bố đều (hình 8.2). Khối tâm $G$ của thước nằm trên trục đối xứng của thước và cách chân thước một đoạn $h$ bằng bao nhiêu?",
        "image": "assets/hinh_8_2.png",
        "options": {
          "a": "$h = \\dfrac{a + b}{2}$",
          "b": "$h = \\dfrac{a + 3b}{4}$",
          "c": "$h = \\dfrac{a + b}{3}$",
          "d": "$h = \\dfrac{3a + b}{4}$"
        },
        "answer": "b",
        "explanation": "Thước gồm hai hình chữ nhật có cùng diện tích $ab$ (khối lượng bằng nhau): phần đứng có tâm ở $y_1 = \\frac{b}{2}$, phần ngang ở $y_2 = b + \\frac{a}{2}$. Do đó $h = \\frac{y_1 + y_2}{2} = \\frac{a + 3b}{4}$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "8.4",
        "topicId": "8",
        "examSlots": [
          "C8"
        ],
        "stem": "Tấm kim loại phẳng, đồng chất, khối lượng phân bố đều, hình quạt, bán kính $R$ và góc ở đỉnh là $2\\alpha_0$ (hình 8.3). Khối tâm $G$ của tấm kim loại nằm trên phân giác của góc $O$, cách $O$ một đoạn:",
        "image": "assets/hinh_8_3.png",
        "options": {
          "a": "$OG = 0{,}5R$",
          "b": "$OG = \\dfrac{2R\\sin\\alpha_0}{3}$",
          "c": "$OG = \\dfrac{R\\sin\\alpha_0}{2}$",
          "d": "$OG = \\dfrac{2R\\sin\\alpha_0}{3\\alpha_0}$"
        },
        "answer": "d",
        "explanation": "Tích phân trên hình quạt tròn diện tích $S = \\alpha_0 R^2$ cho $OG = \\frac{1}{S}\\int_{-\\alpha_0}^{\\alpha_0}\\!\\int_0^R r\\cos\\varphi\\cdot r\\,dr\\,d\\varphi = \\frac{2R\\sin\\alpha_0}{3\\alpha_0}$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "8.5",
        "topicId": "8",
        "examSlots": [
          "C8"
        ],
        "stem": "Tấm kim loại phẳng, đồng chất, khối lượng phân bố đều, hình bán nguyệt, đường kính $AB = 24\\text{ cm}$. Khối tâm $G$ của tấm kim loại nằm trên trục đối xứng của nó và cách tâm $O$ một đoạn:",
        "image": null,
        "options": {
          "a": "$6\\text{ cm}$",
          "b": "$8\\text{ cm}$",
          "c": "$5{,}1\\text{ cm}$",
          "d": "$0\\text{ cm}$"
        },
        "answer": "c",
        "explanation": "Hình bán nguyệt có $R = 12\\text{ cm}$ và $\\alpha_0 = \\frac{\\pi}{2}$. Thay vào công thức hình quạt: $OG = \\frac{4R}{3\\pi} = \\frac{4\\cdot 12}{3\\pi} \\approx 5{,}1\\text{ cm}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "8.6",
        "topicId": "8",
        "examSlots": [
          "C8"
        ],
        "stem": "Một thanh rất nhỏ, đồng chất, khối lượng $m$ được uốn thành cung tròn bán kính $R$ với góc ở tâm $2\\alpha_0$ (hình 8.4). Khối tâm $G$ của thanh thuộc phân giác của góc $O$, cách $O$ một đoạn:",
        "image": "assets/hinh_8_4.png",
        "options": {
          "a": "$x = 0{,}5R$",
          "b": "$x = \\dfrac{R\\sin\\alpha_0}{2}$",
          "c": "$x = \\dfrac{R\\sin\\alpha_0}{2\\alpha_0}$",
          "d": "$x = \\dfrac{R\\sin\\alpha_0}{\\alpha_0}$"
        },
        "answer": "d",
        "explanation": "Với cung tròn mảnh dài $L = 2\\alpha_0 R$, tích phân cho $x = \\frac{1}{L}\\int_{-\\alpha_0}^{\\alpha_0} R\\cos\\varphi\\cdot R\\,d\\varphi = \\frac{R\\sin\\alpha_0}{\\alpha_0}$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "8.7",
        "topicId": "8",
        "examSlots": [
          "C8"
        ],
        "stem": "Một bán khuyên rất mảnh, đồng chất, tâm $O$, bán kính $r = 6{,}28\\text{ cm}$. Khối tâm $G$ của bán khuyên nằm trên trục đối xứng và cách tâm $O$ một đoạn:",
        "image": null,
        "options": {
          "a": "$3{,}14\\text{ cm}$",
          "b": "$4\\text{ cm}$",
          "c": "$2\\text{ cm}$",
          "d": "$6\\text{ cm}$"
        },
        "answer": "b",
        "explanation": "Bán khuyên là cung tròn với $\\alpha_0 = \\frac{\\pi}{2}$, nên $OG = \\frac{2r}{\\pi} = \\frac{2\\cdot 6{,}28}{3{,}14} = 4\\text{ cm}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "8.8",
        "topicId": "8",
        "examSlots": [
          "C8"
        ],
        "stem": "Quả cầu đặc, tâm $O$, bán kính $R$, đồng chất, khối lượng phân bố đều, bị khoét một lỗ hổng cũng có dạng hình cầu, bán kính $r$. Tâm $O'$ của lỗ cách tâm $O$ của quả cầu một đoạn $d$ (hình 8.5). Khối tâm $G$ của phần còn lại nằm trên đường thẳng nối $O$ với $O'$, ngoài đoạn $OO'$, cách $O$ một khoảng:",
        "image": "assets/hinh_8_5.png",
        "options": {
          "a": "$x = \\dfrac{dr^3}{R^3 - r^3}$",
          "b": "$x = \\dfrac{Rr^3}{d^3 - r^3}$",
          "c": "$x = \\dfrac{Rd^2}{R^2 - r^2}$",
          "d": "$x = \\dfrac{r^2 d}{R^2 - r^2}$"
        },
        "answer": "a",
        "explanation": "Dùng phương pháp khối lượng âm với $m \\propto R^3$: $(R^3 - r^3)x = r^3 d \\Rightarrow x = \\frac{dr^3}{R^3 - r^3}$ (nằm phía đối diện $O'$ qua $O$).",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "8.9",
        "topicId": "8",
        "examSlots": [
          "C8"
        ],
        "stem": "Quả cầu đặc đồng chất, tâm $O$, bán kính $R$, bị khoét một lỗ hổng cũng có dạng hình cầu, tâm $O'$, bán kính $R/2$. Biết $OO' = R/2$. Khối tâm $G$ của phần còn lại của quả cầu nằm trên đường thẳng $OO'$, ngoài đoạn $OO'$ và cách tâm $O$ một đoạn:",
        "image": null,
        "options": {
          "a": "$x = \\dfrac{R}{8}$",
          "b": "$x = \\dfrac{R}{4}$",
          "c": "$x = \\dfrac{R}{16}$",
          "d": "$x = \\dfrac{R}{14}$"
        },
        "answer": "d",
        "explanation": "Thay $r = \\frac{R}{2}$ và $d = \\frac{R}{2}$ vào công thức $x = \\frac{dr^3}{R^3 - r^3}$: ta được $x = \\frac{(R/2)\\cdot(R^3/8)}{R^3 - R^3/8} = \\frac{R}{14}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "8.10",
        "topicId": "8",
        "examSlots": [
          "C8"
        ],
        "stem": "Quả cầu đặc, tâm $O$, bán kính $R = 14\\text{ cm}$, đồng chất, khối lượng phân bố đều, bị khoét một lỗ hổng cũng có dạng hình cầu, bán kính $r = 7\\text{ cm}$. Tâm $O'$ của lỗ cách tâm $O$ của quả cầu một đoạn $d = 7\\text{ cm}$. Khối tâm $G$ của phần còn lại nằm trên đường thẳng nối $O$ với $O'$ và:",
        "image": null,
        "options": {
          "a": "nằm trong đoạn $OO'$, cách $O$ một đoạn $0{,}5\\text{ cm}$.",
          "b": "nằm trong đoạn $OO'$, cách $O$ một đoạn $1\\text{ cm}$.",
          "c": "nằm ngoài đoạn $OO'$, cách $O$ một đoạn $0{,}5\\text{ cm}$.",
          "d": "nằm ngoài đoạn $OO'$, cách $O$ một đoạn $1\\text{ cm}$."
        },
        "answer": "d",
        "explanation": "Vì $r = d = \\frac{R}{2}$, khối tâm dịch về phía đối diện lỗ khoét (ngoài đoạn $OO'$) và cách $O$ một đoạn $x = \\frac{R}{14} = \\frac{14}{14} = 1\\text{ cm}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "8.11",
        "topicId": "8",
        "examSlots": [
          "C8"
        ],
        "stem": "Một đĩa tròn mỏng đồng chất bán kính $R$, khối lượng phân bố đều, bị khoét một lỗ cũng có dạng hình tròn bán kính $r$. Tâm $O'$ của lỗ cách tâm $O$ của đĩa một đoạn $d$. Khối tâm $G$ của phần còn lại nằm trên đường thẳng nối $O$ với $O'$, ngoài đoạn $OO'$ và cách tâm $O$ một khoảng:",
        "image": null,
        "options": {
          "a": "$x = \\dfrac{rd^2}{R^2 - r^2}$",
          "b": "$x = \\dfrac{r^2 d}{R^2 - r^2}$",
          "c": "$x = \\dfrac{dr^3}{R^3 - r^3}$",
          "d": "$x = \\dfrac{R}{6}$"
        },
        "answer": "b",
        "explanation": "Với đĩa phẳng mỏng, khối lượng tỉ lệ với diện tích ($m \\propto R^2$). Phương pháp khối lượng âm cho $(R^2 - r^2)x = r^2 d \\Rightarrow x = \\frac{r^2 d}{R^2 - r^2}$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "8.12",
        "topicId": "8",
        "examSlots": [
          "C8"
        ],
        "stem": "Một đĩa tròn mỏng đồng chất bán kính $R$, khối lượng phân bố đều, bị khoét một lỗ cũng có dạng hình tròn bán kính $R/2$. Tâm $O'$ của lỗ cách tâm $O$ của đĩa một đoạn $R/2$. Khối tâm $G$ của phần còn lại nằm trên đường thẳng nối $O$ với $O'$, ngoài đoạn $OO'$ và cách tâm $O$ một khoảng:",
        "image": null,
        "options": {
          "a": "$x = R/8$",
          "b": "$x = R/3$",
          "c": "$x = R/4$",
          "d": "$x = R/6$"
        },
        "answer": "d",
        "explanation": "Thay $r = d = \\frac{R}{2}$ vào $x = \\frac{r^2 d}{R^2 - r^2}$, ta được $x = \\frac{(R^2/4)(R/2)}{R^2 - R^2/4} = \\frac{R}{6}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "8.13",
        "topicId": "8",
        "examSlots": [
          "C8"
        ],
        "stem": "Một đĩa tròn mỏng đồng chất bán kính $R = 12\\text{ cm}$, khối lượng phân bố đều, bị khoét một lỗ cũng có dạng hình tròn bán kính $r = 6\\text{ cm}$. Tâm $O'$ của lỗ cách tâm $O$ của đĩa một đoạn $d = 6\\text{ cm}$. Khối tâm $G$ của phần còn lại nằm trên đường thẳng nối $O$ với $O'$, ngoài đoạn $OO'$ và cách $O$:",
        "image": null,
        "options": {
          "a": "$1\\text{ cm}$",
          "b": "$2\\text{ cm}$",
          "c": "$3\\text{ cm}$",
          "d": "$4\\text{ cm}$"
        },
        "answer": "b",
        "explanation": "Vì $r = d = \\frac{R}{2}$, áp dụng kết quả câu 8.12: $x = \\frac{R}{6} = \\frac{12}{6} = 2\\text{ cm}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "8.14",
        "topicId": "8",
        "examSlots": [
          "C8"
        ],
        "stem": "Vật thể có dạng khối hình nón đặc đồng chất, khối lượng phân bố đều, đường cao $h$ thì khối tâm của vật nằm trên trục của hình nón và cách đáy một khoảng:",
        "image": null,
        "options": {
          "a": "$h/2$",
          "b": "$h/3$",
          "c": "$h/4$",
          "d": "$h/5$"
        },
        "answer": "c",
        "explanation": "Chia khối nón thành các lát tròn mỏng song song đáy ở độ cao $z$ (bán kính $r(z) = R(1 - z/h)$), tích phân cho $z_G = \\frac{\\int_0^h z(1-z/h)^2\\,dz}{\\int_0^h (1-z/h)^2\\,dz} = \\frac{h}{4}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "8.15",
        "topicId": "8",
        "examSlots": [
          "C8"
        ],
        "stem": "Vật thể có dạng khối hình nón đặc đồng chất, khối lượng phân bố đều, đường cao $12\\text{ cm}$ thì khối tâm của vật nằm trên trục của hình nón và cách đáy một khoảng:",
        "image": null,
        "options": {
          "a": "$6\\text{ cm}$",
          "b": "$4\\text{ cm}$",
          "c": "$3\\text{ cm}$",
          "d": "$2\\text{ cm}$"
        },
        "answer": "c",
        "explanation": "Khối tâm của hình nón đặc đồng chất nằm trên trục đối xứng và cách đáy một khoảng $z_G = \\frac{h}{4} = \\frac{12}{4} = 3\\text{ cm}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "8.16",
        "topicId": "8",
        "examSlots": [
          "C8"
        ],
        "stem": "Vật thể có dạng khối hình bán cầu đặc đồng chất, khối lượng phân bố đều, bán kính $R$ thì khối tâm của vật nằm trên trục đối xứng của hình bán cầu và cách đáy một khoảng:",
        "image": null,
        "options": {
          "a": "$R/5$",
          "b": "$2R/5$",
          "c": "$R/8$",
          "d": "$3R/8$"
        },
        "answer": "d",
        "explanation": "Tích phân các lát tròn song song mặt đáy ở độ cao $z$: $z_G = \\frac{\\int_0^R z\\pi(R^2 - z^2)\\,dz}{\\frac{2}{3}\\pi R^3} = \\frac{3R}{8}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "8.17",
        "topicId": "8",
        "examSlots": [
          "C8"
        ],
        "stem": "Vật thể có dạng khối hình bán cầu đặc đồng chất, khối lượng phân bố đều, bán kính $24\\text{ cm}$ thì khối tâm của vật nằm trên trục đối xứng của hình bán cầu và cách đáy một khoảng:",
        "image": null,
        "options": {
          "a": "$3\\text{ cm}$",
          "b": "$6\\text{ cm}$",
          "c": "$8\\text{ cm}$",
          "d": "$9\\text{ cm}$"
        },
        "answer": "d",
        "explanation": "Khối tâm của bán cầu đặc đồng chất cách mặt đáy một khoảng $z_G = \\frac{3R}{8} = \\frac{3\\cdot 24}{8} = 9\\text{ cm}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "8.18",
        "topicId": "8",
        "examSlots": [
          "C8"
        ],
        "stem": "Hai khối cầu đặc, đồng chất tâm $O$, bán kính $R$ và tâm $O'$, bán kính $r = R/2$, gắn chặt tiếp xúc ngoài nhau tạo thành một vật thể rắn. Khối tâm của vật thể này nằm trong đoạn $OO'$ và cách $O$ một khoảng:",
        "image": null,
        "options": {
          "a": "$R/6$",
          "b": "$R/14$",
          "c": "$R/4$",
          "d": "$R/8$"
        },
        "answer": "a",
        "explanation": "Tỉ số khối lượng $m_2/m_1 = (r/R)^3 = 1/8$ và khoảng cách hai tâm $OO' = R + \\frac{R}{2} = \\frac{3R}{2}$. Suy ra $OG = \\frac{m_2\\cdot OO'}{m_1 + m_2} = \\frac{(1/8)(3R/2)}{1 + 1/8} = \\frac{R}{6}$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "8.19",
        "topicId": "8",
        "examSlots": [
          "C8"
        ],
        "stem": "Ba chất điểm có khối lượng lần lượt là $m_1 = m$, $m_2 = m$, $m_3 = 4m$ đặt tại ba đỉnh $A, B, C$ của tam giác đều cạnh $a$. Khối tâm $G$ của hệ ba chất điểm này:",
        "image": null,
        "options": {
          "a": "là trọng tâm của $\\Delta ABC$",
          "b": "thuộc trung tuyến kẻ từ đỉnh $A$, cách $A$ một đoạn $\\dfrac{a\\sqrt{3}}{2}$",
          "c": "thuộc trung tuyến kẻ từ đỉnh $A$, cách $A$ một đoạn $\\dfrac{a\\sqrt{3}}{3}$",
          "d": "thuộc trung tuyến kẻ từ đỉnh $A$, cách $A$ một đoạn $\\dfrac{a\\sqrt{3}}{6}$"
        },
        "answer": "d",
        "explanation": "Khối tâm $G$ nằm trên trung tuyến xuất phát từ đỉnh mang khối lượng $4m$ và cách đỉnh đó một đoạn $\\frac{2m\\cdot h}{6m} = \\frac{a\\sqrt{3}}{6}$ (đề gốc sao chép từ câu 8.1 nên ghi nhầm tên đỉnh $A$ thay vì $C$, chọn D).",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "8.20",
        "topicId": "8",
        "examSlots": [
          "C8"
        ],
        "stem": "Một tấm gỗ phẳng, đồng chất, hình vuông, cạnh $2a$, bị cắt một góc hình vuông cạnh $a$ như hình 8.6. Xác định tọa độ khối tâm $G$ của phần còn lại của tấm gỗ theo $a$.",
        "image": "assets/hinh_8_6.png",
        "options": {
          "a": "$G\\left(\\dfrac{7a}{6};\\, \\dfrac{7a}{6}\\right)$",
          "b": "$G\\left(\\dfrac{5a}{6};\\, \\dfrac{5a}{6}\\right)$",
          "c": "$G\\left(\\dfrac{7a}{6};\\, \\dfrac{5a}{6}\\right)$",
          "d": "$G\\left(\\dfrac{5a}{6};\\, \\dfrac{7a}{6}\\right)$"
        },
        "answer": "d",
        "explanation": "Phần còn lại gồm 3 hình vuông cạnh $a$ có tâm tại $\\left(\\frac{a}{2}; \\frac{a}{2}\\right)$, $\\left(\\frac{a}{2}; \\frac{3a}{2}\\right)$ và $\\left(\\frac{3a}{2}; \\frac{3a}{2}\\right)$. Trung bình tọa độ cho $x_G = \\frac{5a}{6}$ và $y_G = \\frac{7a}{6}$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "8.21",
        "topicId": "8",
        "examSlots": [
          "C8"
        ],
        "stem": "Một tấm gỗ phẳng, đồng chất, hình vuông, cạnh $2a$, bị cắt một góc hình vuông cạnh $a$ như hình 8.7. Xác định tọa độ khối tâm $G$ của phần còn lại của tấm gỗ theo $a$.",
        "image": "assets/hinh_8_7.png",
        "options": {
          "a": "$G\\left(\\dfrac{7a}{6};\\, \\dfrac{7a}{6}\\right)$",
          "b": "$G\\left(\\dfrac{5a}{6};\\, \\dfrac{5a}{6}\\right)$",
          "c": "$G\\left(\\dfrac{7a}{6};\\, \\dfrac{5a}{6}\\right)$",
          "d": "$G\\left(\\dfrac{5a}{6};\\, \\dfrac{7a}{6}\\right)$"
        },
        "answer": "b",
        "explanation": "Phần còn lại gồm 3 hình vuông cạnh $a$ có tâm tại $\\left(\\frac{a}{2}; \\frac{a}{2}\\right)$, $\\left(\\frac{a}{2}; \\frac{3a}{2}\\right)$ và $\\left(\\frac{3a}{2}; \\frac{a}{2}\\right)$. Suy ra $x_G = \\frac{5a}{6}$ và $y_G = \\frac{5a}{6}$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "8.22",
        "topicId": "8",
        "examSlots": [
          "C8"
        ],
        "stem": "Gọi $m_i$ và $\\vec{v}_i$ là khối lượng và vận tốc của chất điểm thứ $i$. Vận tốc của khối tâm $G$ của hệ $n$ chất điểm được xác định bởi công thức nào sau đây?",
        "image": null,
        "options": {
          "a": "$\\vec{v}_G = \\dfrac{\\sum_{i=1}^{n} \\vec{v}_i}{\\sum_{i=1}^{n} m_i}$",
          "b": "$\\vec{v}_G = \\dfrac{\\sum_{i=1}^{n} m_i \\vec{v}_i}{\\sum_{i=1}^{n} m_i}$",
          "c": "$\\vec{v}_G = \\dfrac{\\sum_{i=1}^{n} \\vec{v}_i}{n}$",
          "d": "$\\vec{v}_G = \\dfrac{\\sum_{i=1}^{n} m_i \\vec{v}_i}{n}$"
        },
        "answer": "b",
        "explanation": "Đạo hàm hai vế định nghĩa bán kính vectơ khối tâm $\\vec{r}_G = \\frac{\\sum m_i \\vec{r}_i}{\\sum m_i}$ theo thời gian, ta được $\\vec{v}_G = \\frac{\\sum_{i=1}^{n} m_i \\vec{v}_i}{\\sum_{i=1}^{n} m_i}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "8.23",
        "topicId": "8",
        "examSlots": [
          "C8"
        ],
        "stem": "Gọi $m_i$ và $x_i$ là khối lượng và hoành độ của chất điểm thứ $i$. Hoành độ của khối tâm $G$ của hệ $n$ chất điểm được xác định bởi công thức nào sau đây?",
        "image": null,
        "options": {
          "a": "$x_G = \\dfrac{\\sum_{i=1}^{n} x_i}{\\sum_{i=1}^{n} m_i}$",
          "b": "$x_G = \\dfrac{\\sum_{i=1}^{n} m_i x_i}{\\sum_{i=1}^{n} m_i}$",
          "c": "$x_G = \\dfrac{\\sum_{i=1}^{n} x_i}{n}$",
          "d": "$x_G = \\dfrac{\\sum_{i=1}^{n} m_i x_i}{n}$"
        },
        "answer": "b",
        "explanation": "Chiếu công thức định nghĩa khối tâm lên trục $Ox$, hoành độ khối tâm là trung bình có trọng số theo khối lượng: $x_G = \\frac{\\sum_{i=1}^{n} m_i x_i}{\\sum_{i=1}^{n} m_i}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "8.24",
        "topicId": "8",
        "examSlots": [
          "C8"
        ],
        "stem": "Một vật thể đặc, đồng chất gồm một phần hình trụ, chiều cao $h$ và một bán cầu bán kính $R$ (hình 8.8). Xác định $h$ theo $R$ để khối tâm của vật nằm ở phần bán cầu.",
        "image": "assets/hinh_8_8.png",
        "options": {
          "a": "$h < R$",
          "b": "$h < R\\sqrt{2}$",
          "c": "$h < \\dfrac{R}{\\sqrt{2}}$",
          "d": "$h = R$"
        },
        "answer": "c",
        "explanation": "Chọn gốc $O$ tại tâm mặt tiếp giáp, chiều dương hướng lên. Thể tích trụ $V_1 = \\pi R^2 h$ ($z_1 = \\frac{h}{2}$) và bán cầu $V_2 = \\frac{2}{3}\\pi R^3$ ($z_2 = -\\frac{3R}{8}$). Khối tâm ở phần bán cầu khi $V_1 z_1 + V_2 z_2 < 0 \\Leftrightarrow \\frac{h^2}{2} - \\frac{R^2}{4} < 0 \\Leftrightarrow h < \\frac{R}{\\sqrt{2}}$.",
        "difficulty": "kho",
        "source": "pdf"
      },
      {
        "id": "8.25",
        "topicId": "8",
        "examSlots": [
          "C8"
        ],
        "stem": "Một vật thể đặc, đồng chất gồm một phần hình trụ, chiều cao $h$ và một bán cầu bán kính $R$ (hình 8.8). Quan hệ nào sau đây giữa $h$ và $R$ thì khối tâm của vật nằm ở phần hình trụ?",
        "image": "assets/hinh_8_8.png",
        "options": {
          "a": "$h < R$",
          "b": "$h < R\\sqrt{2}$",
          "c": "$h < \\dfrac{R}{\\sqrt{2}}$",
          "d": "$h = R$"
        },
        "answer": "d",
        "explanation": "Từ câu 8.24, khối tâm nằm ở phần hình trụ ($z_G > 0$) khi $h > \\frac{R}{\\sqrt{2}}$. Trong các phương án đã cho, chỉ $h = R$ đảm bảo chắc chắn $h > \\frac{R}{\\sqrt{2}}$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "8.26",
        "topicId": "8",
        "examSlots": [
          "C8"
        ],
        "stem": "Một vật thể đặc, đồng chất gồm một phần hình trụ, chiều cao $h$ và một bán cầu bán kính $R$ (hình 8.8). Xác định $h$ theo $R$ để khối tâm của vật ở độ cao không đổi khi vật nghiêng qua bên trái hoặc bên phải một góc nhỏ hơn $60^\\circ$?",
        "image": "assets/hinh_8_8.png",
        "options": {
          "a": "$h = R$",
          "b": "$h = R\\sqrt{2}$",
          "c": "$h = \\dfrac{R}{\\sqrt{2}}$",
          "d": "không tồn tại giá trị của $h$."
        },
        "answer": "c",
        "explanation": "Khi bán cầu nghiêng trên mặt ngang, tâm cầu $O$ luôn giữ độ cao không đổi bằng $R$. Để khối tâm $G$ có độ cao không đổi (cân bằng phiếm định), $G$ phải trùng với $O$, tức $z_G = 0 \\Leftrightarrow \\frac{h^2}{2} - \\frac{R^2}{4} = 0 \\Leftrightarrow h = \\frac{R}{\\sqrt{2}}$. *(Lưu ý: PDF gốc tô đáp án A, tính đúng là C.)*",
        "difficulty": "kho",
        "source": "pdf"
      },
      {
        "id": "9.1",
        "topicId": "9",
        "examSlots": [
          "C7"
        ],
        "stem": "Hai đĩa tròn giống hệt nhau. Một cái giữ cố định, còn cái thứ II tiếp xúc ngoài và lăn không trượt xung quanh chu vi của đĩa I. Hỏi khi đĩa II trở về đúng điểm xuất phát ban đầu thì nó đã quay xung quanh tâm của nó được mấy vòng?",
        "image": null,
        "options": {
          "a": "$1$ vòng",
          "b": "$2$ vòng",
          "c": "$3$ vòng",
          "d": "$4$ vòng"
        },
        "answer": "b",
        "explanation": "Tâm đĩa II chuyển động trên đường tròn bán kính $2R$ nên đi được quãng đường $s = 2\\pi(2R) = 4\\pi R$. Do lăn không trượt, số vòng đĩa II tự quay quanh tâm nó là $N = \\frac{s}{2\\pi R} = 2$ vòng.",
        "difficulty": "kho",
        "source": "pdf"
      },
      {
        "id": "9.2",
        "topicId": "9",
        "examSlots": [
          "C11"
        ],
        "stem": "Khi vật rắn quay quanh trục $\\Delta$ cố định với vận tốc góc $\\omega$ thì các điểm trên vật rắn sẽ vạch ra:",
        "image": null,
        "options": {
          "a": "các đường tròn đồng tâm với cùng vận tốc góc $\\omega$.",
          "b": "các đường tròn đồng trục $\\Delta$ với cùng vận tốc góc $\\omega$.",
          "c": "các dạng quỹ đạo khác nhau.",
          "d": "các đường tròn đồng trục $\\Delta$ với các vận tốc góc khác nhau."
        },
        "answer": "b",
        "explanation": "Mọi điểm của vật rắn quay quanh trục cố định $\\Delta$ đều chuyển động trên các đường tròn có tâm nằm trên $\\Delta$ (đồng trục $\\Delta$) và có cùng vận tốc góc $\\omega$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "9.3",
        "topicId": "9",
        "examSlots": [
          "C11"
        ],
        "stem": "Một bánh xe đạp lăn không trượt trên đường nằm ngang. Người quan sát đứng trên đường sẽ thấy đầu van xe chuyển động theo quỹ đạo:",
        "image": null,
        "options": {
          "a": "tròn.",
          "b": "thẳng.",
          "c": "elip.",
          "d": "xycloid."
        },
        "answer": "d",
        "explanation": "Hợp thành của chuyển động tịnh tiến thẳng đều của trục bánh xe và chuyển động quay đều quanh trục làm điểm trên vành (đầu van) vạch ra đường cong xycloid.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "9.4",
        "topicId": "9",
        "examSlots": [
          "C11"
        ],
        "stem": "Khi vật rắn chỉ có chuyển động tịnh tiến thì có tính chất nào sau đây?",
        "image": null,
        "options": {
          "a": "Các điểm trên vật rắn đều có cùng một dạng quỹ đạo.",
          "b": "Các điểm trên vật rắn đều có cùng vectơ vận tốc.",
          "c": "Gia tốc của một điểm bất kì trên vật rắn luôn bằng gia tốc của khối tâm vật rắn.",
          "d": "a, b, c đều đúng."
        },
        "answer": "d",
        "explanation": "Trong chuyển động tịnh tiến, đoạn thẳng nối hai điểm bất kì trên vật luôn song song với chính nó nên mọi điểm có quỹ đạo giống hệt nhau, cùng vận tốc và cùng gia tốc với khối tâm.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "9.5",
        "topicId": "9",
        "examSlots": [
          "C11"
        ],
        "stem": "Chuyển động lăn của bánh xe đạp trên mặt phẳng ngang là dạng chuyển động:",
        "image": null,
        "options": {
          "a": "tịnh tiến.",
          "b": "quay quanh trục bánh xe.",
          "c": "tròn.",
          "d": "tịnh tiến của trục bánh xe và quay quanh trục bánh xe."
        },
        "answer": "d",
        "explanation": "Chuyển động phẳng tổng quát của bánh xe đang lăn luôn phân tích được thành chuyển động tịnh tiến của trục (khối tâm) kết hợp với chuyển động quay quanh trục đó.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "9.6",
        "topicId": "9",
        "examSlots": [
          "C9"
        ],
        "stem": "Một bánh mài đang quay với vận tốc $300\\text{ vòng/phút}$ thì bị ngắt điện và nó quay chậm dần đều. Sau đó một phút, vận tốc còn $180\\text{ vòng/phút}$. Tính gia tốc góc.",
        "image": null,
        "options": {
          "a": "$-\\dfrac{\\pi}{5}\\text{ rad/s}^2$",
          "b": "$-\\dfrac{2\\pi}{5}\\text{ rad/s}^2$",
          "c": "$-\\dfrac{\\pi}{15}\\text{ rad/s}^2$",
          "d": "$-4\\pi\\text{ rad/s}^2$"
        },
        "answer": "c",
        "explanation": "Đổi $\\omega_0 = \\frac{300\\cdot 2\\pi}{60} = 10\\pi\\text{ rad/s}$ và $\\omega = \\frac{180\\cdot 2\\pi}{60} = 6\\pi\\text{ rad/s}$. Gia tốc góc là $\\beta = \\frac{\\omega - \\omega_0}{t} = \\frac{6\\pi - 10\\pi}{60} = -\\frac{\\pi}{15}\\text{ rad/s}^2$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "9.7",
        "topicId": "9",
        "examSlots": [
          "C9"
        ],
        "stem": "Một bánh mài đang quay với vận tốc $300\\text{ vòng/phút}$ thì bị ngắt điện và nó quay chậm dần đều. Sau đó một phút, vận tốc còn $180\\text{ vòng/phút}$. Tính số vòng nó đã quay trong thời gian đó.",
        "image": null,
        "options": {
          "a": "$120$ vòng",
          "b": "$240$ vòng",
          "c": "$60$ vòng",
          "d": "$180$ vòng"
        },
        "answer": "b",
        "explanation": "Do quay chậm dần đều, tốc độ quay trung bình là $\\bar{n} = \\frac{300 + 180}{2} = 240\\text{ vòng/phút}$. Trong $1\\text{ phút}$ bánh mài quay được $N = \\bar{n}\\cdot t = 240$ vòng.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "9.8",
        "topicId": "9",
        "examSlots": [
          "C9"
        ],
        "stem": "Một môtơ bắt đầu khởi động nhanh dần đều, sau $2\\text{ giây}$ đạt tốc độ ổn định $300\\text{ vòng/phút}$. Tính gia tốc góc của môtơ.",
        "image": null,
        "options": {
          "a": "$10\\pi\\text{ rad/s}^2$",
          "b": "$5\\pi\\text{ rad/s}^2$",
          "c": "$15\\pi\\text{ rad/s}^2$",
          "d": "$20\\pi\\text{ rad/s}^2$"
        },
        "answer": "b",
        "explanation": "Đổi $\\omega = \\frac{300\\cdot 2\\pi}{60} = 10\\pi\\text{ rad/s}$. Gia tốc góc là $\\beta = \\frac{\\omega - 0}{t} = \\frac{10\\pi}{2} = 5\\pi\\text{ rad/s}^2$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "9.9",
        "topicId": "9",
        "examSlots": [
          "C9"
        ],
        "stem": "Một môtơ bắt đầu khởi động nhanh dần đều, sau $2\\text{ giây}$ đạt tốc độ ổn định $300\\text{ vòng/phút}$. Tính góc quay của môtơ trong thời gian đó.",
        "image": null,
        "options": {
          "a": "$10\\pi\\text{ rad}$",
          "b": "$5\\pi\\text{ rad}$",
          "c": "$15\\pi\\text{ rad}$",
          "d": "$20\\pi\\text{ rad}$"
        },
        "answer": "a",
        "explanation": "Với $\\omega_0 = 0$ và $\\omega = 10\\pi\\text{ rad/s}$, góc quay sau $2\\text{ s}$ là $\\varphi = \\frac{0 + \\omega}{2}t = \\frac{10\\pi}{2}\\cdot 2 = 10\\pi\\text{ rad}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "9.10",
        "topicId": "9",
        "examSlots": [
          "C9"
        ],
        "stem": "Một đồng hồ có kim giờ dài $3\\text{ cm}$, kim phút dài $4\\text{ cm}$. Gọi $\\omega_p, \\omega_g$ là vận tốc góc và $v_p, v_g$ là vận tốc dài của đầu kim phút, kim giờ. Quan hệ nào sau đây là đúng?",
        "image": null,
        "options": {
          "a": "$\\omega_p = 12\\omega_g;\\; v_p = 16v_g$",
          "b": "$\\omega_g = 12\\omega_p;\\; v_p = 16v_g$",
          "c": "$\\omega_p = 12\\omega_g;\\; v_g = 16v_p$",
          "d": "$\\omega_g = 12\\omega_p;\\; v_g = 9v_p$"
        },
        "answer": "a",
        "explanation": "Chu kì $T_g = 12\\text{ h}$ và $T_p = 1\\text{ h}$ nên $\\omega_p = 12\\omega_g$. Do đó tỉ số vận tốc dài $\\frac{v_p}{v_g} = \\frac{\\omega_p r_p}{\\omega_g r_g} = 12\\cdot\\frac{4}{3} = 16 \\Rightarrow v_p = 16v_g$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "9.11",
        "topicId": "9",
        "examSlots": [
          "C9"
        ],
        "stem": "Một đồng hồ có kim giờ, kim phút và kim giây. Gọi $\\omega_1, \\omega_2$ và $\\omega_3$ là vận tốc góc của kim giờ, kim phút và kim giây. Quan hệ nào sau đây là đúng?",
        "image": null,
        "options": {
          "a": "$\\omega_1 = \\omega_2 = \\omega_3$",
          "b": "$\\omega_1 = 12\\omega_2 = 144\\omega_3$",
          "c": "$144\\omega_1 = 12\\omega_2 = \\omega_3$",
          "d": "$12\\omega_1 = 144\\omega_2 = \\omega_3$"
        },
        "answer": "c",
        "explanation": "Ta có $\\omega_1 < \\omega_2 < \\omega_3$ với $\\omega_2 = 12\\omega_1$ (chuẩn vật lí là $\\omega_3 = 60\\omega_2 = 720\\omega_1$, đề gốc in nhầm tỉ số kim giây/kim phút thành $12$ nên chọn C).",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "9.12",
        "topicId": "9",
        "examSlots": [
          "C7"
        ],
        "stem": "Một đồng hồ có kim phút và kim giờ. Phát biểu nào sau đây là đúng:",
        "image": null,
        "options": {
          "a": "Trong một ngày đêm ($24\\text{ h}$), kim giờ và kim phút gặp (trùng) nhau $12$ lần.",
          "b": "Trong một ngày đêm ($24\\text{ h}$), kim giờ và kim phút gặp (trùng) nhau $24$ lần.",
          "c": "Trong một ngày đêm ($24\\text{ h}$), kim giờ và kim phút gặp (trùng) nhau $23$ lần.",
          "d": "Trong một ngày đêm ($24\\text{ h}$), kim giờ và kim phút gặp (trùng) nhau $22$ lần."
        },
        "answer": "d",
        "explanation": "Trong $24\\text{ h}$, kim phút quay $24$ vòng còn kim giờ quay $2$ vòng theo cùng chiều. Số vòng kim phút vượt kim giờ (số lần trùng nhau) là $24 - 2 = 22$ lần.",
        "difficulty": "kho",
        "source": "pdf"
      },
      {
        "id": "9.13",
        "topicId": "9",
        "examSlots": [
          "C9"
        ],
        "stem": "Trái Đất quay quanh trục của nó với chu kỳ $T = 24\\text{ giờ}$. Bán kính Trái Đất là $R = 6400\\text{ km}$. Tính vận tốc dài của một điểm ở vĩ độ $60^\\circ$ trên mặt đất.",
        "image": null,
        "options": {
          "a": "$234\\text{ m/s}$",
          "b": "$467\\text{ m/s}$",
          "c": "$404\\text{ m/s}$",
          "d": "$508\\text{ m/s}$"
        },
        "answer": "a",
        "explanation": "Điểm ở vĩ độ $\\varphi = 60^\\circ$ cách trục quay khoảng $r = R\\cos 60^\\circ = 3200\\text{ km}$. Vận tốc dài là $v = \\frac{2\\pi r}{T} = \\frac{2\\pi\\cdot 3{,}2\\cdot 10^6}{86400} \\approx 233\\text{ m/s}$ (gần nhất $234\\text{ m/s}$).",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "9.14",
        "topicId": "9",
        "examSlots": [
          "C11"
        ],
        "stem": "Nhờ xích (sên) xe đạp mà chuyển động của đĩa được truyền tới líp xe. Giả sử ta đạp xe một cách đều đặn thì líp và đĩa có cùng:",
        "image": null,
        "options": {
          "a": "vận tốc góc $\\omega$",
          "b": "gia tốc góc $\\beta$",
          "c": "gia tốc tiếp tuyến $a_t$ của các răng",
          "d": "vận tốc dài $v$ của các răng"
        },
        "answer": "d",
        "explanation": "Sợi xích không giãn liên kết vành đĩa và vành líp nên mọi răng ăn khớp trên đĩa và líp đều chuyển động với cùng vận tốc dài $v$ bằng vận tốc của xích.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "9.15",
        "topicId": "9",
        "examSlots": [
          "C11",
          "C9"
        ],
        "stem": "Một hệ thống truyền động gồm một vô lăng, một bánh xe và dây cuaroa nối giữa bánh xe với vô lăng. Gọi $\\omega_1, R_1$ và $\\omega_2, R_2$ là vận tốc góc, bán kính của vô lăng và bánh xe. Quan hệ nào sau đây là đúng?",
        "image": null,
        "options": {
          "a": "$\\omega_1 = \\omega_2$",
          "b": "$\\omega_1 R_1 = \\omega_2 R_2$",
          "c": "$\\omega_2 R_1 = \\omega_2 R_2$",
          "d": "a, b, c đều sai"
        },
        "answer": "b",
        "explanation": "Dây cuaroa không trượt truyền cùng vận tốc dài $v_1 = v_2$ cho hai vành, do đó $\\omega_1 R_1 = \\omega_2 R_2$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "9.16",
        "topicId": "9",
        "examSlots": [
          "C9"
        ],
        "stem": "Một dây cuaroa truyền động vòng qua vô lăng I và bánh xe II (hình 9.1). Bán kính của vô lăng và bánh xe là $R_1 = 10\\text{ cm}$ và $R_2 = 50\\text{ cm}$. Vô lăng đang quay với vận tốc $720\\text{ vòng/phút}$ thì bị ngắt điện, nó quay chậm dần đều, sau đó $30\\text{ giây}$ vận tốc chỉ còn $180\\text{ vòng/phút}$. Vận tốc quay của bánh xe ngay trước khi ngắt điện là:",
        "image": "assets/hinh_9_1.png",
        "options": {
          "a": "$720\\text{ vòng/phút}$",
          "b": "$144\\text{ vòng/phút}$",
          "c": "$3600\\text{ vòng/phút}$",
          "d": "$180\\text{ vòng/phút}$"
        },
        "answer": "b",
        "explanation": "Từ hệ thức truyền động $n_1 R_1 = n_2 R_2$, suy ra tốc độ quay ban đầu của bánh xe II là $n_2 = n_1\\frac{R_1}{R_2} = 720\\cdot\\frac{10}{50} = 144\\text{ vòng/phút}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "9.17",
        "topicId": "9",
        "examSlots": [
          "C9"
        ],
        "stem": "Một dây cuaroa truyền động vòng qua vô lăng I và bánh xe II (hình 9.1). Bán kính của vô lăng và bánh xe là $R_1 = 10\\text{ cm}$ và $R_2 = 50\\text{ cm}$. Vô lăng đang quay với vận tốc $720\\text{ vòng/phút}$ thì bị ngắt điện, nó quay chậm dần đều, sau đó $30\\text{ giây}$ vận tốc chỉ còn $180\\text{ vòng/phút}$. Tính số vòng quay của vô lăng trong khoảng thời gian $30\\text{ giây}$ đó.",
        "image": "assets/hinh_9_1.png",
        "options": {
          "a": "$540$ vòng",
          "b": "$270$ vòng",
          "c": "$225$ vòng",
          "d": "$45$ vòng"
        },
        "answer": "c",
        "explanation": "Trong $t = 30\\text{ s} = 0{,}5\\text{ phút}$, số vòng quay của vô lăng là $N_1 = \\frac{n_{10} + n_1}{2}\\cdot t = \\frac{720 + 180}{2}\\cdot 0{,}5 = 225$ vòng.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "9.18",
        "topicId": "9",
        "examSlots": [
          "C9"
        ],
        "stem": "Một dây cuaroa truyền động vòng qua vô lăng I và bánh xe II (hình 9.1). Bán kính của vô lăng và bánh xe là $R_1 = 10\\text{ cm}$ và $R_2 = 50\\text{ cm}$. Vô lăng đang quay với vận tốc $720\\text{ vòng/phút}$ thì bị ngắt điện, nó quay chậm dần đều, sau đó $30\\text{ giây}$ vận tốc chỉ còn $180\\text{ vòng/phút}$. Tính số vòng quay của bánh xe trong khoảng thời gian $30\\text{ giây}$ đó.",
        "image": "assets/hinh_9_1.png",
        "options": {
          "a": "$540$ vòng",
          "b": "$144$ vòng",
          "c": "$225$ vòng",
          "d": "$45$ vòng"
        },
        "answer": "d",
        "explanation": "Do $N_2 R_2 = N_1 R_1$ và từ câu 9.17 có $N_1 = 225$ vòng, số vòng quay của bánh xe II là $N_2 = 225\\cdot\\frac{10}{50} = 45$ vòng.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "9.19",
        "topicId": "9",
        "examSlots": [
          "C9"
        ],
        "stem": "Một dây cuaroa truyền động vòng qua vô lăng I và bánh xe II (hình 9.1). Bán kính của vô lăng và bánh xe là $R_1 = 10\\text{ cm}$ và $R_2 = 50\\text{ cm}$. Vô lăng đang quay với vận tốc $720\\text{ vòng/phút}$ thì bị ngắt điện, nó quay chậm dần đều, sau đó $30\\text{ giây}$ vận tốc chỉ còn $180\\text{ vòng/phút}$. Sau bao lâu kể từ lúc ngắt điện, hệ thống sẽ dừng?",
        "image": "assets/hinh_9_1.png",
        "options": {
          "a": "$40$ giây",
          "b": "$50$ giây",
          "c": "$60$ giây",
          "d": "$80$ giây"
        },
        "answer": "a",
        "explanation": "Tốc độ giảm đều $\\frac{720 - 180}{30} = 18\\text{ (vòng/phút)/s}$. Thời gian từ lúc ngắt điện đến khi dừng hẳn ($n = 0$) là $t_{\\text{dừng}} = \\frac{720}{18} = 40\\text{ s}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "9.20",
        "topicId": "9",
        "examSlots": [
          "C9"
        ],
        "stem": "Một dây cuaroa truyền động vòng qua vô lăng I và bánh xe II (hình 9.1). Bán kính của vô lăng và bánh xe là $R_1 = 10\\text{ cm}$ và $R_2 = 50\\text{ cm}$. Vô lăng đang quay với vận tốc $720\\text{ vòng/phút}$ thì bị ngắt điện, nó quay chậm dần đều, sau đó $30\\text{ giây}$ vận tốc chỉ còn $180\\text{ vòng/phút}$. Tính số vòng quay của bánh xe kể từ lúc ngắt điện cho đến khi dừng lại.",
        "image": "assets/hinh_9_1.png",
        "options": {
          "a": "$480$ vòng",
          "b": "$240$ vòng",
          "c": "$45$ vòng",
          "d": "$48$ vòng"
        },
        "answer": "d",
        "explanation": "Hệ dừng sau $t = 40\\text{ s} = \\frac{2}{3}\\text{ phút}$ và bánh xe có tốc độ đầu $n_{20} = 144\\text{ vòng/phút}$. Số vòng quay cho đến khi dừng là $N_2 = \\frac{144 + 0}{2}\\cdot\\frac{2}{3} = 48$ vòng.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "9.21",
        "topicId": "9",
        "examSlots": [
          "C9"
        ],
        "stem": "Một dây cuaroa truyền động vòng qua vô lăng I và bánh xe II (hình 9.1). Bán kính của vô lăng và bánh xe là $R_1 = 10\\text{ cm}$ và $R_2 = 50\\text{ cm}$. Vô lăng đang quay với vận tốc $720\\text{ vòng/phút}$ thì bị ngắt điện, nó quay chậm dần đều, sau đó $30\\text{ giây}$ vận tốc chỉ còn $180\\text{ vòng/phút}$. Tính số vòng quay của vô lăng kể từ lúc ngắt điện cho đến khi dừng lại.",
        "image": "assets/hinh_9_1.png",
        "options": {
          "a": "$480$ vòng",
          "b": "$240$ vòng",
          "c": "$225$ vòng",
          "d": "$48$ vòng"
        },
        "answer": "b",
        "explanation": "Thời gian dừng là $t = 40\\text{ s} = \\frac{2}{3}\\text{ phút}$. Số vòng quay của vô lăng kể từ lúc ngắt điện đến khi dừng là $N_1 = \\frac{720 + 0}{2}\\cdot\\frac{2}{3} = 240$ vòng.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "9.22",
        "topicId": "9",
        "examSlots": [
          "C7"
        ],
        "stem": "Vật rắn có chuyển động bất kì. Gọi $G$ là khối tâm của vật rắn, $M$ và $N$ là hai điểm bất kì trên vật rắn. Quan hệ nào sau đây là đúng?",
        "image": null,
        "options": {
          "a": "$\\vec{v}_M = \\vec{v}_N + \\vec{\\omega} \\times \\overrightarrow{NM}$",
          "b": "$\\vec{v}_M = \\vec{v}_G + \\vec{\\omega} \\times \\overrightarrow{GM}$",
          "c": "$\\vec{v}_N = \\vec{v}_M + \\vec{\\omega} \\times \\overrightarrow{MN}$",
          "d": "a, b, c đều đúng."
        },
        "answer": "d",
        "explanation": "Công thức phân bố vận tốc Euler trên vật rắn $\\vec{v}_B = \\vec{v}_A + \\vec{\\omega}\\times\\overrightarrow{AB}$ đúng cho mọi cặp điểm $(A, B)$ thuộc vật rắn, nên cả a, b, c đều đúng.",
        "difficulty": "kho",
        "source": "pdf"
      },
      {
        "id": "9.23",
        "topicId": "9",
        "examSlots": [
          "C11"
        ],
        "stem": "Vật rắn quay quanh trục $\\Delta$ cố định. Kí hiệu $\\omega, v, \\beta, a_t$ là vận tốc góc, vận tốc dài, gia tốc góc, gia tốc tiếp tuyến của điểm $M$; $R$ là khoảng cách từ $M$ đến trục quay. Quan hệ nào sau đây là **sai**?",
        "image": null,
        "options": {
          "a": "$v = \\omega R$",
          "b": "$a_t = \\beta R$",
          "c": "$\\vec{\\omega} \\parallel \\vec{\\beta}$",
          "d": "$a_t = \\dfrac{v^2}{R}$"
        },
        "answer": "d",
        "explanation": "Biểu thức $\\frac{v^2}{R}$ là gia tốc pháp tuyến (hướng tâm) $a_n$, không phải gia tốc tiếp tuyến $a_t = \\beta R$. Do đó D sai.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "9.24",
        "topicId": "9",
        "examSlots": [
          "C11",
          "C9"
        ],
        "stem": "Một bánh xe có bán kính $R$, lăn không trượt trên mặt đường. Quãng đường mà khối tâm $G$ của bánh xe đã đi được khi bánh xe quay một vòng quanh trục của nó là:",
        "image": null,
        "options": {
          "a": "$s = 2\\pi R$",
          "b": "$s = \\pi R$",
          "c": "$s = R$",
          "d": "$s = 8R$"
        },
        "answer": "a",
        "explanation": "Điều kiện lăn không trượt cho $ds = R\\,d\\varphi$. Khi quay một vòng ($\\varphi = 2\\pi$), khối tâm đi được quãng đường đúng bằng chu vi bánh xe: $s = 2\\pi R$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "9.25",
        "topicId": "9",
        "examSlots": [
          "C7"
        ],
        "stem": "Một bánh xe có bán kính $R$, lăn không trượt trên mặt đường. Quãng đường mà một điểm $M$ trên vành bánh xe đã đi được khi bánh xe quay một vòng quanh trục của nó là:",
        "image": null,
        "options": {
          "a": "$s = 2\\pi R$",
          "b": "$s = \\pi R$",
          "c": "$s = R$",
          "d": "$s = 8R$"
        },
        "answer": "d",
        "explanation": "Điểm $M$ trên vành vạch ra một nhịp đường xycloid với tốc độ tức thời $v_M = 2\\omega R\\sin(\\varphi/2)$. Độ dài quãng đường trong một vòng quay là $s = \\int_0^{2\\pi} 2R\\sin(\\varphi/2)\\,d\\varphi = 8R$.",
        "difficulty": "kho",
        "source": "pdf"
      },
      {
        "id": "9.26",
        "topicId": "9",
        "examSlots": [
          "C7",
          "C9"
        ],
        "stem": "Bánh xe bán kính $R$ lăn không trượt trên đường thẳng với vận tốc tịnh tiến của khối tâm $\\vec{v}_0$ (hình 9.2). Vận tốc của điểm $D$ là:",
        "image": "assets/hinh_9_2.png",
        "options": {
          "a": "$\\vec{v}_D = \\vec{v}_0$",
          "b": "$\\vec{v}_D = 2\\vec{v}_0$",
          "c": "$\\vec{v}_D = \\sqrt{2}\\,\\vec{v}_0$",
          "d": "$\\vec{v}_D = \\vec{0}$"
        },
        "answer": "b",
        "explanation": "Tại đỉnh cao nhất $D$, vận tốc quay $\\vec{v}_q$ cùng chiều với $\\vec{v}_0$ và có độ lớn $\\omega R = v_0$, nên $\\vec{v}_D = \\vec{v}_0 + \\vec{v}_q = 2\\vec{v}_0$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "9.27",
        "topicId": "9",
        "examSlots": [
          "C7",
          "C11"
        ],
        "stem": "Bánh xe bán kính $R$ lăn không trượt trên đường thẳng với vận tốc tịnh tiến của khối tâm $\\vec{v}_0$ (hình 9.2). Vận tốc của điểm $C$ là:",
        "image": "assets/hinh_9_2.png",
        "options": {
          "a": "$\\vec{v}_C = \\vec{v}_0$",
          "b": "$\\vec{v}_C = 2\\vec{v}_0$",
          "c": "$\\vec{v}_C = \\sqrt{2}\\,\\vec{v}_0$",
          "d": "$\\vec{v}_C = \\vec{0}$"
        },
        "answer": "d",
        "explanation": "Điểm tiếp xúc $C$ là tâm quay tức thời của bánh xe khi lăn không trượt (vận tốc quay ngược chiều và bằng độ lớn $\\vec{v}_0$), nên $\\vec{v}_C = \\vec{0}$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "9.28",
        "topicId": "9",
        "examSlots": [
          "C7",
          "C9"
        ],
        "stem": "Bánh xe bán kính $R$ lăn không trượt trên đường thẳng với vận tốc tịnh tiến của khối tâm $\\vec{v}_0$ (hình 9.2). Tính vận tốc của điểm $A$.",
        "image": "assets/hinh_9_2.png",
        "options": {
          "a": "$v_A = v_0$",
          "b": "$v_A = 2v_0$",
          "c": "$v_A = \\sqrt{2}\\,v_0$",
          "d": "$v_A = 0$"
        },
        "answer": "c",
        "explanation": "Điểm $A$ cách tâm quay tức thời $C$ một đoạn $CA = R\\sqrt{2}$ (hoặc $\\vec{v}_q \\perp \\vec{v}_0$ với $v_q = v_0$), nên $v_A = \\omega\\cdot CA = \\sqrt{2}\\,v_0$.",
        "difficulty": "kho",
        "source": "pdf"
      },
      {
        "id": "9.29",
        "topicId": "9",
        "examSlots": [
          "C9"
        ],
        "stem": "Quả cầu bán kính $R = 5\\text{ cm}$, lăn đều, không trượt trên hai thanh ray song song cách nhau một khoảng $d = 6\\text{ cm}$. Sau $2\\text{ s}$, tâm quả cầu tịnh tiến được $120\\text{ cm}$. Tính vận tốc góc của quả cầu (hình 9.3).",
        "image": "assets/hinh_9_3.png",
        "options": {
          "a": "$15\\text{ rad/s}$",
          "b": "$12\\text{ rad/s}$",
          "c": "$10\\text{ rad/s}$",
          "d": "$20\\text{ rad/s}$"
        },
        "answer": "a",
        "explanation": "Vận tốc tâm quả cầu $v_0 = \\frac{120}{2} = 60\\text{ cm/s}$. Trục quay tức thời nối hai điểm tiếp xúc ray, cách tâm đoạn $h = \\sqrt{R^2 - (d/2)^2} = \\sqrt{5^2 - 3^2} = 4\\text{ cm}$, nên $\\omega = \\frac{v_0}{h} = \\frac{60}{4} = 15\\text{ rad/s}$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "9.30",
        "topicId": "9",
        "examSlots": [
          "C9"
        ],
        "stem": "Quả cầu bán kính $R = 5\\text{ cm}$, lăn đều, không trượt trên hai thanh ray song song cách nhau một khoảng $d = 6\\text{ cm}$. Sau $2\\text{ s}$, tâm quả cầu tịnh tiến được $120\\text{ cm}$. Tính vận tốc tức thời của điểm $M$ trên quả cầu (hình 9.3).",
        "image": "assets/hinh_9_3.png",
        "options": {
          "a": "$0{,}6\\text{ m/s}$",
          "b": "$1{,}2\\text{ m/s}$",
          "c": "$0{,}75\\text{ m/s}$",
          "d": "$1{,}35\\text{ m/s}$"
        },
        "answer": "d",
        "explanation": "Từ câu 9.29 có $h = 4\\text{ cm}$ và $\\omega = 15\\text{ rad/s}$. Đỉnh $M$ cách trục quay tức thời đoạn $R + h = 9\\text{ cm} = 0{,}09\\text{ m}$, nên $v_M = \\omega(R + h) = 15\\cdot 0{,}09 = 1{,}35\\text{ m/s}$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "9.31",
        "topicId": "9",
        "examSlots": [
          "C9"
        ],
        "stem": "Quả cầu bán kính $R = 3\\text{ cm}$, lăn đều, không trượt trên hai thanh ray song song cách nhau một khoảng $d = 4\\text{ cm}$. Sau $2\\text{ s}$, tâm quả cầu tịnh tiến được $120\\text{ cm}$. Tính vận tốc tức thời của điểm $N$ trên quả cầu (hình 9.3).",
        "image": "assets/hinh_9_3.png",
        "options": {
          "a": "$0{,}6\\text{ m/s}$",
          "b": "$0{,}15\\text{ m/s}$",
          "c": "$0{,}75\\text{ m/s}$",
          "d": "$1{,}35\\text{ m/s}$"
        },
        "answer": "b",
        "explanation": "Điểm đáy $N$ nằm dưới trục quay tức thời một đoạn $R - h$, có $v_N = \\omega(R - h)$. Với bộ số chuẩn $R = 5\\text{ cm}, d = 6\\text{ cm}$ như câu 9.29–9.30 ta được $v_N = 15\\cdot(0{,}05 - 0{,}04) = 0{,}15\\text{ m/s}$ (lưu ý: nếu tính đúng theo số in trên đề $R = 3\\text{ cm}, d = 4\\text{ cm}$ thì $h = \\sqrt{5}\\text{ cm} \\Rightarrow v_N \\approx 0{,}205\\text{ m/s}$, không nằm trong 4 phương án nên giữ đáp án B của đề gốc).",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "9.32",
        "topicId": "9",
        "examSlots": [
          "C7"
        ],
        "stem": "Quả cầu bán kính $R = 3\\text{ cm}$, lăn đều, không trượt trên hai thanh ray song song cách nhau một khoảng $d = 4\\text{ cm}$. Sau $2\\text{ s}$, tâm quả cầu tịnh tiến được $120\\text{ cm}$. Vectơ vận tốc tức thời của điểm $N$ trên quả cầu (hình 9.3) có đặc điểm:",
        "image": "assets/hinh_9_3.png",
        "options": {
          "a": "Hướng theo hướng chuyển động của quả cầu.",
          "b": "Bằng không.",
          "c": "Hướng ngược hướng chuyển động của quả cầu.",
          "d": "Hướng vào tâm quả cầu."
        },
        "answer": "c",
        "explanation": "Điểm $N$ nằm ở đáy quả cầu, thấp hơn trục quay tức thời (mặt phẳng hai ray) một đoạn $R - h > 0$. Vì $v_N = v_0 - \\omega R = \\omega(h - R) < 0$, vectơ vận tốc tại $N$ hướng ngược chiều chuyển động của quả cầu.",
        "difficulty": "kho",
        "source": "pdf"
      },
      {
        "id": "10.1",
        "topicId": "10",
        "examSlots": [
          "C8"
        ],
        "stem": "Cho tam giác đều $ABC$, cạnh $a$. Đặt tại các đỉnh $A, B, C$ các chất điểm có khối lượng bằng nhau và bằng $m$. Đặt thêm một chất điểm có khối lượng $3m$ tại $A$. Mômen quán tính đối với trục quay đi qua khối tâm của hệ và vuông góc với mặt phẳng $(ABC)$ là:",
        "image": null,
        "options": {
          "a": "$I = 3ma^2$",
          "b": "$I = \\dfrac{3}{2}ma^2$",
          "c": "$I = 2ma^2$",
          "d": "$I = ma^2$"
        },
        "answer": "b",
        "explanation": "Từ câu 8.1, $AG = \\frac{a\\sqrt{3}}{6} \\Rightarrow AG^2 = \\frac{a^2}{12}$ và $BG^2 = CG^2 = \\left(\\frac{a}{2}\\right)^2 + \\left(\\frac{a\\sqrt{3}}{3}\\right)^2 = \\frac{7a^2}{12}$. Do đó $I_G = 4m\\cdot\\frac{a^2}{12} + 2m\\cdot\\frac{7a^2}{12} = \\frac{3}{2}ma^2$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "10.2",
        "topicId": "10",
        "examSlots": [
          "C8"
        ],
        "stem": "Cho tam giác đều $ABC$, cạnh $a$. Đặt tại các đỉnh $A, B, C$ các chất điểm có khối lượng bằng nhau và bằng $m$. Đặt thêm một chất điểm có khối lượng $3m$ tại $A$. Mômen quán tính đối với trục quay chứa khối tâm $G$ của hệ và chứa đỉnh $A$ là:",
        "image": null,
        "options": {
          "a": "$I = 3ma^2$",
          "b": "$I = \\dfrac{3}{2}ma^2$",
          "c": "$I = 2ma^2$",
          "d": "$I = \\dfrac{1}{2}ma^2$"
        },
        "answer": "d",
        "explanation": "Trục quay $AG$ trùng với đường trung tuyến qua $A$, nên chất điểm tại $A$ có khoảng cách bằng $0$, còn $B$ và $C$ đều cách trục một đoạn $\\frac{a}{2}$. Suy ra $I = 2\\cdot m\\left(\\frac{a}{2}\\right)^2 = \\frac{1}{2}ma^2$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "10.3",
        "topicId": "10",
        "examSlots": [
          "C8"
        ],
        "stem": "Khối cầu đặc đồng chất, tâm $O$, bán kính $R$, khối lượng $m$ phân bố đều. Người ta khoét bên trong khối cầu đó một lỗ hổng cũng có dạng hình cầu tâm $O'$, bán kính $r = R/2$. Nếu $O'$ cách $O$ một đoạn $d = R/2$ thì mômen quán tính của phần còn lại của khối cầu đối với trục quay chứa $O$ và $O'$ là:",
        "image": null,
        "options": {
          "a": "$I = \\dfrac{2}{5}mR^2$",
          "b": "$I = \\dfrac{3}{2}mR^2$",
          "c": "$I = \\dfrac{31}{70}mR^2$",
          "d": "$I = \\dfrac{31}{80}mR^2$"
        },
        "answer": "d",
        "explanation": "Phần khoét có khối lượng $m' = m\\left(\\frac{r}{R}\\right)^3 = \\frac{m}{8}$. Trục $OO'$ đi qua tâm cả hai cầu nên $I = \\frac{2}{5}mR^2 - \\frac{2}{5}\\left(\\frac{m}{8}\\right)\\left(\\frac{R}{2}\\right)^2 = \\left(\\frac{2}{5} - \\frac{1}{80}\\right)mR^2 = \\frac{31}{80}mR^2$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "10.4",
        "topicId": "10",
        "examSlots": [
          "C8"
        ],
        "stem": "Khối cầu đặc đồng chất, tâm $O$, bán kính $R$, khối lượng $m$ phân bố đều. Người ta khoét bên trong khối cầu đó một lỗ hổng cũng có dạng hình cầu tâm $O'$, bán kính $r = R/2$. Nếu $O'$ cách $O$ một đoạn $d = R/2$ thì mômen quán tính của phần còn lại của khối cầu đối với trục quay chứa $O$ và vuông góc với $OO'$ là:",
        "image": null,
        "options": {
          "a": "$I = \\dfrac{2}{5}mR^2$",
          "b": "$I = \\dfrac{57}{160}mR^2$",
          "c": "$I = \\dfrac{31}{70}mR^2$",
          "d": "$I = \\dfrac{31}{80}mR^2$"
        },
        "answer": "b",
        "explanation": "Áp dụng định lí Huygens–Steiner cho phần khoét ($m' = \\frac{m}{8}, r = d = \\frac{R}{2}$): $I = \\frac{2}{5}mR^2 - \\left[\\frac{2}{5}m'r^2 + m'd^2\\right] = \\left(\\frac{2}{5} - \\frac{7}{160}\\right)mR^2 = \\frac{57}{160}mR^2$.",
        "difficulty": "kho",
        "source": "pdf"
      },
      {
        "id": "10.5",
        "topicId": "10",
        "examSlots": [
          "C8"
        ],
        "stem": "Khối cầu đặc đồng chất, tâm $O$, bán kính $R$, khối lượng $m$ phân bố đều. Người ta khoét bên trong khối cầu đó một lỗ hổng cũng có dạng hình cầu tâm $O'$, bán kính $r = R/2$. Nếu $O'$ cách $O$ một đoạn $d = R/2$ thì mômen quán tính của phần còn lại của khối cầu đối với trục quay chứa $O'$ và vuông góc với $OO'$ là:",
        "image": null,
        "options": {
          "a": "$I = \\dfrac{57}{160}mR^2$",
          "b": "$I = \\dfrac{51}{80}mR^2$",
          "c": "$I = \\dfrac{31}{70}mR^2$",
          "d": "$I = \\dfrac{31}{80}mR^2$"
        },
        "answer": "b",
        "explanation": "Dời trục khối cầu lớn từ $O$ sang $O'$ ($d = \\frac{R}{2}$) và trừ phần khoét quanh tâm $O'$: $I = \\left[\\frac{2}{5}mR^2 + m\\left(\\frac{R}{2}\\right)^2\\right] - \\frac{2}{5}\\left(\\frac{m}{8}\\right)\\left(\\frac{R}{2}\\right)^2 = \\left(\\frac{13}{20} - \\frac{1}{80}\\right)mR^2 = \\frac{51}{80}mR^2$.",
        "difficulty": "kho",
        "source": "pdf"
      },
      {
        "id": "10.6",
        "topicId": "10",
        "examSlots": [
          "C8"
        ],
        "stem": "Một quả cầu đặc đồng chất, tâm $O$, bán kính $R$, khối lượng $m$ phân bố đều, được gắn chặt tiếp xúc ngoài với một quả cầu đặc khác, tâm $O'$, đồng chất với nó nhưng có bán kính gấp đôi. Mômen quán tính của hệ hai quả cầu này đối với trục quay chứa $O$ và $O'$ là:",
        "image": null,
        "options": {
          "a": "$I = \\dfrac{66}{5}mR^2$",
          "b": "$I = mR^2$",
          "c": "$I = \\dfrac{2}{5}mR^2$",
          "d": "$I = \\dfrac{33}{80}mR^2$"
        },
        "answer": "a",
        "explanation": "Quả cầu lớn có $R_2 = 2R$ và cùng khối lượng riêng nên $m_2 = 8m$. Trục $OO'$ qua cả hai tâm nên $I = \\frac{2}{5}mR^2 + \\frac{2}{5}(8m)(2R)^2 = \\left(\\frac{2}{5} + \\frac{64}{5}\\right)mR^2 = \\frac{66}{5}mR^2$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "10.7",
        "topicId": "10",
        "examSlots": [
          "C8"
        ],
        "stem": "Một quả cầu đặc đồng chất, tâm $O$, bán kính $R$, khối lượng $m$ phân bố đều được gắn chặt tiếp xúc ngoài với một quả cầu đặc khác, tâm $O'$, đồng chất với nó nhưng có bán kính gấp đôi. Mômen quán tính của hệ hai quả cầu này đối với trục quay chứa $O$ và vuông góc với $OO'$ là:",
        "image": null,
        "options": {
          "a": "$I = 85{,}2\\,mR^2$",
          "b": "$I = 13{,}2\\,mR^2$",
          "c": "$I = 0{,}4\\,mR^2$",
          "d": "$I = mR^2$"
        },
        "answer": "a",
        "explanation": "Khoảng cách hai tâm là $OO' = R + 2R = 3R$, quả cầu lớn có $m_2 = 8m$. Áp dụng định lí Huygens–Steiner: $I = \\frac{2}{5}mR^2 + \\left[\\frac{2}{5}(8m)(2R)^2 + 8m(3R)^2\\right] = (13{,}2 + 72)mR^2 = 85{,}2\\,mR^2$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "10.8",
        "topicId": "10",
        "examSlots": [
          "C8"
        ],
        "stem": "Một quả cầu đặc đồng chất, tâm $O$, bán kính $R$, khối lượng $m$ phân bố đều được gắn chặt tiếp xúc ngoài với một quả cầu đặc khác, tâm $O'$, đồng chất với nó nhưng có bán kính gấp đôi. Mômen quán tính của hệ hai quả cầu này đối với trục quay chứa $O'$ và vuông góc với $OO'$ là:",
        "image": null,
        "options": {
          "a": "$I = 85{,}2\\,mR^2$",
          "b": "$I = 13{,}2\\,mR^2$",
          "c": "$I = 22{,}2\\,mR^2$",
          "d": "$I = mR^2$"
        },
        "answer": "c",
        "explanation": "Dời trục quả cầu nhỏ ($m, R$) từ $O$ sang $O'$ khoảng $3R$: $I = \\left[\\frac{2}{5}mR^2 + m(3R)^2\\right] + \\frac{2}{5}(8m)(2R)^2 = (13{,}2 + 9)mR^2 = 22{,}2\\,mR^2$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "10.9",
        "topicId": "10",
        "examSlots": [
          "C8"
        ],
        "stem": "Một đĩa tròn mỏng đồng chất, khối lượng phân bố đều, bán kính $R$, bị khoét một lỗ hình tròn bán kính $r = R/2$. Tâm $O'$ của lỗ thủng cách tâm $O$ của đĩa một khoảng $R/2$. Khối lượng của phần còn lại là $m$. Mômen quán tính của phần còn lại đối với trục quay đi qua tâm $O$ và vuông góc với mặt phẳng đĩa là:",
        "image": null,
        "options": {
          "a": "$\\dfrac{2}{3}mR^2$",
          "b": "$\\dfrac{1}{8}mR^2$",
          "c": "$\\dfrac{13}{24}mR^2$",
          "d": "$\\dfrac{13}{32}mR^2$"
        },
        "answer": "c",
        "explanation": "Tỉ số diện tích phần khoét là $\\frac{1}{4}$, nên phần còn lại chiếm $\\frac{3}{4}$ đĩa nguyên $\\Rightarrow$ khối lượng đĩa nguyên $M = \\frac{4}{3}m$ và phần khoét $m_c = \\frac{1}{3}m$. Áp dụng định lí Huygens–Steiner: $I = \\frac{1}{2}MR^2 - \\left[\\frac{1}{2}m_c\\left(\\frac{R}{2}\\right)^2 + m_c\\left(\\frac{R}{2}\\right)^2\\right] = \\left(\\frac{2}{3} - \\frac{1}{8}\\right)mR^2 = \\frac{13}{24}mR^2$.",
        "difficulty": "kho",
        "source": "pdf"
      },
      {
        "id": "10.10",
        "topicId": "10",
        "examSlots": [
          "C8"
        ],
        "stem": "Một đĩa tròn mỏng đồng chất, khối lượng phân bố đều, bán kính $R$, bị khoét một lỗ hình tròn bán kính $r = R/2$. Tâm $O'$ của lỗ thủng cách tâm $O$ của đĩa một khoảng $R/2$. Khối lượng của phần còn lại là $m$. Mômen quán tính của phần còn lại đối với trục quay đi qua $O$ và $O'$ là:",
        "image": null,
        "options": {
          "a": "$\\dfrac{15}{64}mR^2$",
          "b": "$\\dfrac{1}{4}mR^2$",
          "c": "$\\dfrac{13}{24}mR^2$",
          "d": "$\\dfrac{5}{16}mR^2$"
        },
        "answer": "d",
        "explanation": "Đĩa nguyên có $M = \\frac{4}{3}m$, phần khoét $m_c = \\frac{1}{3}m$. Trục $OO'$ là đường kính của cả hai đĩa ($I_{\\text{đk}} = \\frac{1}{4}mR^2$): $I = \\frac{1}{4}MR^2 - \\frac{1}{4}m_c\\left(\\frac{R}{2}\\right)^2 = \\left(\\frac{1}{3} - \\frac{1}{48}\\right)mR^2 = \\frac{5}{16}mR^2$.",
        "difficulty": "kho",
        "source": "pdf"
      },
      {
        "id": "10.11",
        "topicId": "10",
        "examSlots": [
          "C8",
          "C7"
        ],
        "stem": "Một vòng kim loại bán kính $R$, khối lượng $m$ phân bố đều. Mômen quán tính đối với trục quay chứa đường kính vòng dây là:",
        "image": null,
        "options": {
          "a": "$mR^2$",
          "b": "$\\dfrac{1}{2}mR^2$",
          "c": "$\\dfrac{1}{4}mR^2$",
          "d": "$\\dfrac{3}{2}mR^2$"
        },
        "answer": "b",
        "explanation": "Theo định lí trục vuông góc cho vành tròn phẳng: $I_x + I_y = I_z = mR^2$. Do đối xứng $I_x = I_y$, suy ra mômen quán tính quanh đường kính là $I = \\frac{1}{2}mR^2$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "10.12",
        "topicId": "10",
        "examSlots": [
          "C8"
        ],
        "stem": "Một vòng kim loại bán kính $R$, khối lượng $m$ phân bố đều. Mômen quán tính đối với trục quay vuông góc với mặt phẳng vòng dây tại một điểm trên vòng dây là:",
        "image": null,
        "options": {
          "a": "$mR^2$",
          "b": "$\\dfrac{1}{2}mR^2$",
          "c": "$2mR^2$",
          "d": "$\\dfrac{3}{2}mR^2$"
        },
        "answer": "c",
        "explanation": "Áp dụng định lí Huygens–Steiner dời trục vuông góc từ tâm vòng ra một điểm trên vành (khoảng cách $R$): $I = I_0 + mR^2 = mR^2 + mR^2 = 2mR^2$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "10.13",
        "topicId": "10",
        "examSlots": [
          "C8",
          "C7"
        ],
        "stem": "Một vòng kim loại bán kính $R$, khối lượng $m$ phân bố đều. Mômen quán tính đối với trục quay chứa đường tiếp tuyến của vòng dây (nằm trong mặt phẳng vòng dây) là:",
        "image": null,
        "options": {
          "a": "$mR^2$",
          "b": "$\\dfrac{5}{4}mR^2$",
          "c": "$\\dfrac{1}{4}mR^2$",
          "d": "$\\dfrac{3}{2}mR^2$"
        },
        "answer": "d",
        "explanation": "Đường tiếp tuyến song song với đường kính ($I_{\\text{đk}} = \\frac{1}{2}mR^2$) và cách nó một đoạn $R$. Theo định lí Huygens–Steiner: $I = \\frac{1}{2}mR^2 + mR^2 = \\frac{3}{2}mR^2$.",
        "difficulty": "kho",
        "source": "pdf"
      },
      {
        "id": "10.14",
        "topicId": "10",
        "examSlots": [
          "C8",
          "C7"
        ],
        "stem": "Một khối hình nón đặc đồng chất, khối lượng $m$ phân bố đều, bán kính đáy là $R$. Mômen quán tính đối với trục của hình nón là:",
        "image": null,
        "options": {
          "a": "$mR^2$",
          "b": "$\\dfrac{1}{2}mR^2$",
          "c": "$\\dfrac{2}{5}mR^2$",
          "d": "$\\dfrac{3}{10}mR^2$"
        },
        "answer": "d",
        "explanation": "Tích phân các đĩa tròn mỏng bán kính $r(z) = R\\frac{z}{h}$ dọc trục hình nón cho $I = \\int_0^h \\frac{1}{2}\\,dm\\,r^2 = \\frac{3}{10}mR^2$.",
        "difficulty": "kho",
        "source": "pdf"
      },
      {
        "id": "10.15",
        "topicId": "10",
        "examSlots": [
          "C8"
        ],
        "stem": "Có $4$ chất điểm khối lượng bằng nhau và bằng $m$, đặt tại $4$ đỉnh của hình vuông $ABCD$, cạnh $a$. Mômen quán tính của hệ này đối với trục quay đi qua một đỉnh hình vuông và vuông góc với mặt phẳng hình vuông là:",
        "image": null,
        "options": {
          "a": "$4ma^2$",
          "b": "$3ma^2$",
          "c": "$2ma^2$",
          "d": "$ma^2$"
        },
        "answer": "a",
        "explanation": "Khoảng cách từ $4$ đỉnh đến trục đi qua đỉnh $A$ lần lượt là $0, a, a, a\\sqrt{2}$. Suy ra $I = m\\left(0^2 + a^2 + a^2 + (a\\sqrt{2})^2\\right) = 4ma^2$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "10.16",
        "topicId": "10",
        "examSlots": [
          "C8"
        ],
        "stem": "Có $4$ chất điểm khối lượng bằng nhau và bằng $m$, đặt tại $4$ đỉnh của hình vuông $ABCD$, cạnh $a$. Mômen quán tính của hệ này đối với trục quay đi qua tâm hình vuông và vuông góc với mặt phẳng hình vuông là:",
        "image": null,
        "options": {
          "a": "$4ma^2$",
          "b": "$3ma^2$",
          "c": "$2ma^2$",
          "d": "$ma^2$"
        },
        "answer": "c",
        "explanation": "Mỗi đỉnh cách tâm hình vuông một đoạn $r = \\frac{a\\sqrt{2}}{2}$, nên $I = 4\\cdot m\\left(\\frac{a\\sqrt{2}}{2}\\right)^2 = 2ma^2$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "10.17",
        "topicId": "10",
        "examSlots": [
          "C8"
        ],
        "stem": "Có $4$ chất điểm khối lượng bằng nhau và bằng $m$, đặt tại $4$ đỉnh của hình vuông $ABCD$, cạnh $a$. Mômen quán tính của hệ này đối với trục quay chứa một đường chéo hình vuông là:",
        "image": null,
        "options": {
          "a": "$4ma^2$",
          "b": "$3ma^2$",
          "c": "$2ma^2$",
          "d": "$ma^2$"
        },
        "answer": "d",
        "explanation": "Hai đỉnh nằm trên đường chéo có khoảng cách bằng $0$; hai đỉnh còn lại cách đường chéo một đoạn $\\frac{a\\sqrt{2}}{2}$. Do đó $I = 2\\cdot m\\left(\\frac{a\\sqrt{2}}{2}\\right)^2 = ma^2$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "10.18",
        "topicId": "10",
        "examSlots": [
          "C8"
        ],
        "stem": "Bốn quả cầu nhỏ giống nhau, mỗi quả cầu (coi như chất điểm) có khối lượng $0{,}5\\text{ kg}$ đặt ở các đỉnh một hình vuông cạnh $2\\text{ m}$ và được giữ cố định ở đó bằng bốn thanh không khối lượng, các thanh này chính là cạnh hình vuông. Mômen quán tính của hệ này đối với trục quay $\\Delta$ đi qua trung điểm của hai cạnh đối diện là:",
        "image": null,
        "options": {
          "a": "$4\\text{ kg}\\cdot\\text{m}^2$",
          "b": "$2\\text{ kg}\\cdot\\text{m}^2$",
          "c": "$1\\text{ kg}\\cdot\\text{m}^2$",
          "d": "$0{,}5\\text{ kg}\\cdot\\text{m}^2$"
        },
        "answer": "b",
        "explanation": "Cả $4$ quả cầu đều cách trục $\\Delta$ một đoạn $r = \\frac{a}{2} = 1\\text{ m}$, nên $I = 4mr^2 = 4\\cdot 0{,}5\\cdot 1^2 = 2\\text{ kg}\\cdot\\text{m}^2$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "10.19",
        "topicId": "10",
        "examSlots": [
          "C8",
          "C7"
        ],
        "stem": "Cánh cửa phẳng, hình chữ nhật, khối lượng $m$ phân bố đều, chiều rộng là $a$, có thể quay quanh các bản lề gắn dọc theo mép chiều dài của cánh cửa. Mômen quán tính của cánh cửa đối với trục quay này là:",
        "image": null,
        "options": {
          "a": "$ma^2$",
          "b": "$\\dfrac{1}{2}ma^2$",
          "c": "$\\dfrac{1}{3}ma^2$",
          "d": "$\\dfrac{2}{3}ma^2$"
        },
        "answer": "c",
        "explanation": "Mọi dải ngang song song chiều rộng đều quay quanh đầu mút giống một thanh mảnh chiều dài $a$, nên mômen quán tính của cánh cửa là $I = \\frac{1}{3}ma^2$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "10.20",
        "topicId": "10",
        "examSlots": [
          "C8",
          "C7"
        ],
        "stem": "Tấm phẳng hình chữ nhật, mỏng, khối lượng $m$ phân bố đều, chiều rộng $a$, chiều dài $b$. Mômen quán tính đối với trục quay qua tâm và vuông góc mặt phẳng hình chữ nhật là:",
        "image": null,
        "options": {
          "a": "$\\dfrac{1}{12}m(a^2 + b^2)$",
          "b": "$\\dfrac{5}{12}m(a^2 + b^2)$",
          "c": "$\\dfrac{1}{3}m(a^2 + b^2)$",
          "d": "a, b, c đều sai"
        },
        "answer": "a",
        "explanation": "Theo định lí trục vuông góc: $I_z = I_x + I_y = \\frac{1}{12}ma^2 + \\frac{1}{12}mb^2 = \\frac{1}{12}m(a^2 + b^2)$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "10.21",
        "topicId": "10",
        "examSlots": [
          "C8"
        ],
        "stem": "Có bốn hạt, khối lượng là $50\\text{ g}$, $25\\text{ g}$, $50\\text{ g}$ và $30\\text{ g}$; lần lượt đặt trong mặt phẳng $Oxy$ tại các điểm $A(2; 2)$, $B(0; 4)$, $C(-3; -3)$, $D(-2; 4)$ (đơn vị đo tọa độ là $\\text{cm}$). Mômen quán tính của hệ đối với trục $Ox$ là:",
        "image": null,
        "options": {
          "a": "$1{,}53\\cdot 10^{-4}\\text{ kg}\\cdot\\text{m}^2$",
          "b": "$0{,}77\\cdot 10^{-4}\\text{ kg}\\cdot\\text{m}^2$",
          "c": "$1{,}73\\cdot 10^{-4}\\text{ kg}\\cdot\\text{m}^2$",
          "d": "a, b, c đều sai."
        },
        "answer": "a",
        "explanation": "Khoảng cách từ mỗi hạt đến trục $Ox$ là $|y_i|$. Do đó $I_x = \\sum m_i y_i^2 = (50\\cdot 2^2 + 25\\cdot 4^2 + 50\\cdot 3^2 + 30\\cdot 4^2)\\cdot 10^{-7} = 1530\\cdot 10^{-7} = 1{,}53\\cdot 10^{-4}\\text{ kg}\\cdot\\text{m}^2$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "10.22",
        "topicId": "10",
        "examSlots": [
          "C8"
        ],
        "stem": "Có bốn hạt, khối lượng là $50\\text{ g}$, $25\\text{ g}$, $50\\text{ g}$ và $30\\text{ g}$; lần lượt đặt trong mặt phẳng $Oxy$ tại các điểm $A(2; 2)$, $B(0; 4)$, $C(-3; -3)$, $D(-2; 4)$ (đơn vị đo tọa độ là $\\text{cm}$). Mômen quán tính của hệ đối với trục $Oy$ là:",
        "image": null,
        "options": {
          "a": "$1{,}53\\cdot 10^{-4}\\text{ kg}\\cdot\\text{m}^2$",
          "b": "$0{,}77\\cdot 10^{-4}\\text{ kg}\\cdot\\text{m}^2$",
          "c": "$1{,}73\\cdot 10^{-4}\\text{ kg}\\cdot\\text{m}^2$",
          "d": "a, b, c đều sai."
        },
        "answer": "b",
        "explanation": "Khoảng cách từ mỗi hạt đến trục $Oy$ là $|x_i|$. Suy ra $I_y = \\sum m_i x_i^2 = (50\\cdot 2^2 + 25\\cdot 0^2 + 50\\cdot 3^2 + 30\\cdot 2^2)\\cdot 10^{-7} = 770\\cdot 10^{-7} = 0{,}77\\cdot 10^{-4}\\text{ kg}\\cdot\\text{m}^2$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "10.23",
        "topicId": "10",
        "examSlots": [
          "C8",
          "C7"
        ],
        "stem": "Một vật rắn được tạo thành từ ba thanh mảnh, giống nhau, mỗi thanh có khối lượng $m$, chiều dài $\\ell$ và gắn với nhau thành hình chữ H (hình 10.2). Mômen quán tính của vật rắn này đối với trục quay chứa một trong hai chân của chữ H là:",
        "image": "assets/hinh_10_2.png",
        "options": {
          "a": "$I = \\dfrac{4}{3}m\\ell^2$",
          "b": "$I = m\\ell^2$",
          "c": "$I = \\dfrac{1}{2}m\\ell^2$",
          "d": "$I = \\dfrac{1}{4}m\\ell^2$"
        },
        "answer": "a",
        "explanation": "Chân nằm trên trục quay có $I_1 = 0$; thanh ngang vuông góc với trục tại một đầu có $I_2 = \\frac{1}{3}m\\ell^2$; chân còn lại song song cách trục đoạn $\\ell$ có $I_3 = m\\ell^2$. Tổng cộng $I = 0 + \\frac{1}{3}m\\ell^2 + m\\ell^2 = \\frac{4}{3}m\\ell^2$.",
        "difficulty": "kho",
        "source": "pdf"
      },
      {
        "id": "10.24",
        "topicId": "10",
        "examSlots": [
          "C8",
          "C7"
        ],
        "stem": "Hai đĩa mỏng đồng chất, giống hệt nhau, mỗi cái có khối lượng $m$ và bán kính $R$ được gắn tiếp xúc ngoài với nhau, tạo thành một vật rắn quay quanh trục $\\Delta$ vuông góc với mặt phẳng hai đĩa và đi qua tâm của một trong hai đĩa. Mômen quán tính của hệ đối với trục $\\Delta$ là:",
        "image": null,
        "options": {
          "a": "$I = mR^2$",
          "b": "$I = 2mR^2$",
          "c": "$I = 5mR^2$",
          "d": "$I = 4mR^2$"
        },
        "answer": "c",
        "explanation": "Đĩa thứ nhất có $I_1 = \\frac{1}{2}mR^2$. Đĩa thứ hai có tâm cách trục $2R$, theo định lí Huygens–Steiner $I_2 = \\frac{1}{2}mR^2 + m(2R)^2 = \\frac{9}{2}mR^2$. Tổng $I = I_1 + I_2 = 5mR^2$.",
        "difficulty": "vd",
        "source": "pdf"
      },
      {
        "id": "10.25",
        "topicId": "10",
        "examSlots": [
          "C8"
        ],
        "stem": "Một trục khuỷu có dạng thanh mảnh $AB = a$, đồng chất, khối lượng $m$ phân bố đều. Tính mômen quán tính của trục khuỷu này đối với trục quay đi qua đầu $A$ và vuông góc với $AB$.",
        "image": null,
        "options": {
          "a": "$I = \\dfrac{1}{12}ma^2$",
          "b": "$I = \\dfrac{1}{3}ma^2$",
          "c": "$I = \\dfrac{1}{4}ma^2$",
          "d": "$I = ma^2$"
        },
        "answer": "b",
        "explanation": "Áp dụng định lí Huygens–Steiner dời trục từ trung điểm thanh ($I_G = \\frac{1}{12}ma^2$) ra đầu $A$ (khoảng cách $\\frac{a}{2}$): $I = \\frac{1}{12}ma^2 + m\\left(\\frac{a}{2}\\right)^2 = \\frac{1}{3}ma^2$.",
        "difficulty": "cb",
        "source": "pdf"
      },
      {
        "id": "10.26",
        "topicId": "10",
        "examSlots": [
          "C8",
          "C7"
        ],
        "stem": "Một trụ rỗng có thành dày, khối lượng $m$ phân bố đều, bán kính thành trong là $R_1$, bán kính thành ngoài là $R_2$. Tính mômen quán tính đối với trục của trụ.",
        "image": null,
        "options": {
          "a": "$I = \\dfrac{1}{2}m(R_2^2 + R_1^2)$",
          "b": "$I = \\dfrac{1}{2}m(R_2^2 - R_1^2)$",
          "c": "$I = m(R_2^2 + R_1^2)$",
          "d": "$I = m(R_2^2 - R_1^2)$"
        },
        "answer": "a",
        "explanation": "Tích phân các lớp trụ mỏng bán kính $r \\in [R_1, R_2]$ cho $I = \\frac{m}{\\pi(R_2^2 - R_1^2)}\\int_{R_1}^{R_2} 2\\pi r^3\\,dr = \\frac{1}{2}m(R_2^2 + R_1^2)$.",
        "difficulty": "kho",
        "source": "pdf"
      },
      {
        "id": "10.27",
        "topicId": "10",
        "examSlots": [
          "C8",
          "C7"
        ],
        "stem": "Khối bán cầu đặc đồng chất, khối lượng $m$ phân bố đều, bán kính $R$, có trục quay $\\Delta$ trùng với trục đối xứng của nó. Mômen quán tính của khối bán cầu đối với trục $\\Delta$ có dạng nào sau đây?",
        "image": null,
        "options": {
          "a": "$\\dfrac{2}{5}mR^2$",
          "b": "$\\dfrac{1}{5}mR^2$",
          "c": "$\\dfrac{2}{3}mR^2$",
          "d": "$\\dfrac{4}{5}mR^2$"
        },
        "answer": "a",
        "explanation": "Ghép hai bán cầu giống nhau (mỗi nửa khối lượng $m$) thành quả cầu đặc khối lượng $2m$, mômen quán tính quanh trục chung là $\\frac{2}{5}(2m)R^2$. Do đối xứng, mỗi bán cầu có $I = \\frac{1}{2}\\cdot\\frac{2}{5}(2m)R^2 = \\frac{2}{5}mR^2$.",
        "difficulty": "kho",
        "source": "pdf"
      }
  );
})();
