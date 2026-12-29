/* ==========================================================================
   Temporary Self-Guarded Demo Fallback Dataset
   Automatically inert as soon as any real data/topics-*.js or supplement-exam.js
   populates window.VL1_DATA.questions.
   ========================================================================== */
(function () {
  if (
    window.VL1_DATA &&
    Array.isArray(window.VL1_DATA.questions) &&
    window.VL1_DATA.questions.length > 0
  ) {
    return;
  }

  window.VL1_DEMO_ACTIVE = true;
  window.VL1_DATA = {
    topics: [
      { id: '1', order: 1, title: 'Chủ đề 1: Động học chất điểm', group: 'co', source: 'pdf' },
      { id: '5', order: 5, title: 'Chủ đề 5: Động lực học chất điểm & Cơ hệ', group: 'co', source: 'pdf' },
      { id: '10', order: 10, title: 'Chủ đề 10: Chuyển động quay của vật rắn', group: 'co', source: 'pdf' },
      { id: '13', order: 13, title: 'Chủ đề 13: Công và Năng lượng', group: 'co', source: 'pdf' },
      { id: '16', order: 16, title: 'Chủ đề 16: Trường hấp dẫn', group: 'co', source: 'pdf' },
      { id: '17', order: 17, title: 'Chủ đề 17: Cơ học chất lưu', group: 'nhiet', source: 'pdf' },
      { id: '18', order: 18, title: 'Chủ đề 18: Thuyết động học phân tử khí lý tưởng', group: 'nhiet', source: 'pdf' },
      { id: '19', order: 19, title: 'Chủ đề 19: Nguyên lý I Nhiệt động lực học', group: 'nhiet', source: 'pdf' },
      { id: '20', order: 20, title: 'Chủ đề 20: Nguyên lý II & Entropy', group: 'nhiet', source: 'pdf' },
      { id: 'bo-sung-c1', order: 21, title: 'Bổ sung C1: Sai số phép đo', group: 'bo-sung', source: 'de-minh-hoa' },
      { id: 'bo-sung-c2', order: 22, title: 'Bổ sung C2: Thứ nguyên đại lượng', group: 'bo-sung', source: 'de-minh-hoa' },
      { id: 'bo-sung-c25', order: 23, title: 'Bổ sung C25: Khí thực & Chất lỏng', group: 'bo-sung', source: 'de-minh-hoa' },
      { id: 'bo-sung-c27', order: 24, title: 'Bổ sung C27: Dao động tắt dần & Cộng hưởng', group: 'bo-sung', source: 'de-minh-hoa' },
      { id: 'bo-sung-c28', order: 25, title: 'Bổ sung C28: Hiệu ứng Doppler', group: 'bo-sung', source: 'de-minh-hoa' }
    ],
    questions: [
      {
        id: 'DMH-C1.1',
        topicId: 'bo-sung-c1',
        examSlots: ['C1'],
        stem: 'Đo đường kính một viên bi thu được $d = (20{,}0 \\pm 0{,}2)\\text{ mm}$. Sai số tỉ đối của thể tích hình cầu $V = \\dfrac{\\pi d^3}{6}$ là bao nhiêu?',
        image: null,
        options: { a: '$1\\%$', b: '$2\\%$', c: '$3\\%$', d: '$6\\%$' },
        answer: 'c',
        explanation: 'Vì $V \\propto d^3$, sai số tỉ đối là $\\dfrac{\\Delta V}{V} = 3\\dfrac{\\Delta d}{d} = 3 \\cdot \\dfrac{0{,}2}{20{,}0} = 0{,}03 = 3\\%$.',
        difficulty: 'cb',
        source: 'de-minh-hoa'
      },
      {
        id: 'DMH-C2.1',
        topicId: 'bo-sung-c2',
        examSlots: ['C2'],
        stem: 'Thứ nguyên của mô men lực $M = rF\\sin\\theta$ trong hệ SI là:',
        image: null,
        options: {
          a: '$L M T^{-2}$',
          b: '$L^2 M T^{-2}$',
          c: '$L^2 M T^{-1}$',
          d: '$L M^2 T^{-2}$'
        },
        answer: 'b',
        explanation: 'Ta có $[F] = L M T^{-2}$ và $[r] = L$, suy ra $[M] = [r][F] = L^2 M T^{-2}$ (cùng thứ nguyên với công và năng lượng).',
        difficulty: 'cb',
        source: 'de-minh-hoa'
      },
      {
        id: '1.1',
        topicId: '1',
        examSlots: ['C3', 'C4'],
        stem: 'Một chất điểm chuyển động trên trục $Ox$ có phương trình $x(t) = 2t^3 - 6t^2 + 5$ (SI). Gia tốc của chất điểm tại thời điểm $t = 2\\text{ s}$ bằng:',
        image: null,
        options: { a: '$6\\text{ m/s}^2$', b: '$12\\text{ m/s}^2$', c: '$24\\text{ m/s}^2$', d: '$0\\text{ m/s}^2$' },
        answer: 'b',
        explanation: 'Vận tốc $v(t) = x\'(t) = 6t^2 - 12t$. Gia tốc $a(t) = v\'(t) = 12t - 12$. Tại $t = 2\\text{ s}$: $a(2) = 12\\cdot 2 - 12 = 12\\text{ m/s}^2$.',
        difficulty: 'cb',
        source: 'pdf'
      },
      {
        id: '1.2',
        topicId: '1',
        examSlots: ['C4'],
        stem: 'Trong chuyển động cong bất kỳ, gia tốc pháp tuyến $a_n$ đặc trưng cho sự biến đổi của đại lượng nào?',
        image: null,
        options: {
          a: 'Độ lớn của véc-tơ vận tốc',
          b: 'Phương của véc-tơ vận tốc',
          c: 'Cả phương và độ lớn vận tốc',
          d: 'Tốc độ góc của chuyển động'
        },
        answer: 'b',
        explanation: 'Gia tốc tiếp tuyến $a_t = \\dfrac{dv}{dt}$ đặc trưng cho sự biến đổi độ lớn vận tốc; gia tốc pháp tuyến $a_n = \\dfrac{v^2}{R}$ đặc trưng cho sự biến đổi phương của véc-tơ vận tốc.',
        difficulty: 'cb',
        source: 'pdf'
      },
      {
        id: '5.1',
        topicId: '5',
        examSlots: ['C5', 'C6'],
        stem: 'Hai vật khối lượng $m_1 = 2\\text{ kg}$ và $m_2 = 3\\text{ kg}$ nối với nhau qua dây không giãn vắt qua ròng rọc nhẹ không ma sát (máy Atwood). Lấy $g = 10\\text{ m/s}^2$. Gia tốc của hệ bằng:',
        image: null,
        options: { a: '$1{,}0\\text{ m/s}^2$', b: '$2{,}0\\text{ m/s}^2$', c: '$4{,}0\\text{ m/s}^2$', d: '$5{,}0\\text{ m/s}^2$' },
        answer: 'b',
        explanation: 'Áp dụng định luật II Newton cho hệ máy Atwood:\n$$a = \\frac{(m_2 - m_1)g}{m_1 + m_2} = \\frac{(3 - 2)\\cdot 10}{2 + 3} = 2{,}0\\text{ m/s}^2.$$',
        difficulty: 'cb',
        source: 'pdf'
      },
      {
        id: '5.2',
        topicId: '5',
        examSlots: ['C5'],
        stem: 'Phát biểu nào sau đây đúng về lực ma sát trượt tác dụng lên vật chuyển động trên mặt phẳng ngang?',
        image: null,
        options: {
          a: 'Phụ thuộc trực tiếp vào diện tích mặt tiếp xúc',
          b: 'Tỉ lệ thuận với phản lực pháp tuyến $N$',
          c: 'Luôn cùng chiều với véc-tơ vận tốc',
          d: 'Không phụ thuộc vào bản chất hai bề mặt'
        },
        answer: 'b',
        explanation: 'Độ lớn lực ma sát trượt $F_{\\text{ms}} = \\mu N$, tỉ lệ thuận với áp lực/phản lực pháp tuyến $N$ và hướng ngược chiều chuyển động tương đối.',
        difficulty: 'cb',
        source: 'pdf'
      },
      {
        id: '10.1',
        topicId: '10',
        examSlots: ['C8'],
        stem: 'Một thanh mảnh đồng chất khối lượng $m$, chiều dài $L$. Mô men quán tính của thanh đối với trục vuông góc với thanh đi qua một đầu thanh là:',
        image: null,
        options: {
          a: '$\\dfrac{1}{12}mL^2$',
          b: '$\\dfrac{1}{6}mL^2$',
          c: '$\\dfrac{1}{3}mL^2$',
          d: '$\\dfrac{1}{2}mL^2$'
        },
        answer: 'c',
        explanation: 'Theo định lý Huygens–Steiner: $I = I_G + md^2 = \\dfrac{1}{12}mL^2 + m\\left(\\dfrac{L}{2}\\right)^2 = \\dfrac{1}{3}mL^2$.',
        difficulty: 'cb',
        source: 'pdf'
      },
      {
        id: '10.2',
        topicId: '10',
        examSlots: ['C7', 'C9', 'C10'],
        stem: 'Một ròng rọc dạng đĩa tròn đồng chất khối lượng $M = 2\\text{ kg}$, bán kính $R$, treo vật $m = 1\\text{ kg}$ vào sợi dây quấn quanh ròng rọc. Thả nhẹ cho vật đi xuống, lấy $g = 10\\text{ m/s}^2$. Gia tốc của vật $m$ là:',
        image: null,
        options: { a: '$2{,}5\\text{ m/s}^2$', b: '$5{,}0\\text{ m/s}^2$', c: '$6{,}7\\text{ m/s}^2$', d: '$10\\text{ m/s}^2$' },
        answer: 'b',
        explanation: 'Hệ phương trình: $mg - T = ma$ và $TR = I\\beta = \\dfrac{1}{2}MR^2\\cdot\\dfrac{a}{R} \\Rightarrow T = \\dfrac{1}{2}Ma$.\nCộng hai vế: $a = \\dfrac{mg}{m + M/2} = \\dfrac{1\\cdot 10}{1 + 1} = 5{,}0\\text{ m/s}^2$.',
        difficulty: 'kho',
        source: 'pdf'
      },
      {
        id: '10.3',
        topicId: '10',
        examSlots: ['C9', 'C11'],
        stem: 'Khi tổng mô men ngoại lực tác dụng lên một hệ vật rắn đối với một trục cố định bằng không thì đại lượng nào sau đây được bảo toàn?',
        image: null,
        options: {
          a: 'Động năng quay của hệ',
          b: 'Mô men động lượng đối với trục đó',
          c: 'Vận tốc góc của từng vật',
          d: 'Mô men quán tính của hệ'
        },
        answer: 'b',
        explanation: 'Từ $\\dfrac{dL}{dt} = \\sum M_{\\text{ngoại}} = 0$ suy ra mô men động lượng $L = I\\omega = \\text{const}$.',
        difficulty: 'vd',
        source: 'pdf'
      },
      {
        id: '13.1',
        topicId: '13',
        examSlots: ['C12', 'C7'],
        stem: 'Một trụ đặc đồng chất khối lượng $m$, bán kính $R$ lăn không trượt trên mặt phẳng ngang với vận tốc khối tâm $v$. Động năng toàn phần của trụ là:',
        image: null,
        options: {
          a: '$\\dfrac{1}{2}mv^2$',
          b: '$\\dfrac{3}{4}mv^2$',
          c: '$\\dfrac{7}{10}mv^2$',
          d: '$mv^2$'
        },
        answer: 'b',
        explanation: 'Động năng toàn phần gồm tịnh tiến và quay: $W_d = \\dfrac{1}{2}mv^2 + \\dfrac{1}{2}I\\omega^2$. Với trụ đặc $I = \\dfrac{1}{2}mR^2$ và $\\omega = v/R$, suy ra $W_d = \\dfrac{1}{2}mv^2 + \\dfrac{1}{4}mv^2 = \\dfrac{3}{4}mv^2$.',
        difficulty: 'vd',
        source: 'pdf'
      },
      {
        id: '16.1',
        topicId: '16',
        examSlots: ['C13'],
        stem: 'Ở độ cao $h$ bằng bao nhiêu lần bán kính Trái Đất $R$ thì gia tốc rơi tự do giảm đi $4$ lần so với trên mặt đất?',
        image: null,
        options: { a: '$h = R$', b: '$h = 2R$', c: '$h = 3R$', d: '$h = 4R$' },
        answer: 'a',
        explanation: 'Ta có $\\dfrac{g_h}{g_0} = \\left(\\dfrac{R}{R+h}\\right)^2 = \\dfrac{1}{4} \\Rightarrow \\dfrac{R}{R+h} = \\dfrac{1}{2} \\Rightarrow h = R$.',
        difficulty: 'cb',
        source: 'pdf'
      },
      {
        id: '17.1',
        topicId: '17',
        examSlots: ['C26'],
        stem: 'Chất lỏng lý tưởng chảy ổn định trong ống nằm ngang có tiết diện thay đổi từ $S_1 = 20\\text{ cm}^2$ sang $S_2 = 10\\text{ cm}^2$. Nếu vận tốc tại $S_1$ là $v_1 = 1{,}5\\text{ m/s}$ thì vận tốc tại $S_2$ bằng:',
        image: null,
        options: { a: '$0{,}75\\text{ m/s}$', b: '$1{,}5\\text{ m/s}$', c: '$3{,}0\\text{ m/s}$', d: '$6{,}0\\text{ m/s}$' },
        answer: 'c',
        explanation: 'Theo phương trình liên tục $S_1 v_1 = S_2 v_2 \\Rightarrow v_2 = v_1 \\dfrac{S_1}{S_2} = 1{,}5 \\cdot \\dfrac{20}{10} = 3{,}0\\text{ m/s}$.',
        difficulty: 'cb',
        source: 'pdf'
      },
      {
        id: '18.1',
        topicId: '18',
        examSlots: ['C14', 'C18'],
        stem: 'Biểu thức vận tốc căn quân phương $v_{\\text{rms}}$ của các phân tử khí lý tưởng có khối lượng mol $\\mu$ ở nhiệt độ tuyệt đối $T$ là:',
        image: null,
        options: {
          a: '$\\sqrt{\\dfrac{2RT}{\\mu}}$',
          b: '$\\sqrt{\\dfrac{3RT}{\\mu}}$',
          c: '$\\sqrt{\\dfrac{8RT}{\\pi\\mu}}$',
          d: '$\\dfrac{3RT}{\\mu}$'
        },
        answer: 'b',
        explanation: 'Ba vận tốc đặc trưng của phân bố Maxwell: $v_{\\text{xs}} = \\sqrt{\\dfrac{2RT}{\\mu}} < \\bar{v} = \\sqrt{\\dfrac{8RT}{\\pi\\mu}} < v_{\\text{rms}} = \\sqrt{\\dfrac{3RT}{\\mu}}$.',
        difficulty: 'cb',
        source: 'pdf'
      },
      {
        id: '19.1',
        topicId: '19',
        examSlots: ['C15', 'C19', 'C20'],
        stem: 'Nung nóng đẳng áp $2\\text{ mol}$ khí lý tưởng lưỡng nguyên tử ($i = 5$) để nhiệt độ tăng thêm $\\Delta T = 100\\text{ K}$. Lấy $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$. Nhiệt lượng khí nhận được là:',
        image: null,
        options: { a: '$4155\\text{ J}$', b: '$5817\\text{ J}$', c: '$2908\\text{ J}$', d: '$1662\\text{ J}$' },
        answer: 'b',
        explanation: 'Quá trình đẳng áp: $Q = \\nu C_p \\Delta T = \\nu \\dfrac{i+2}{2} R \\Delta T = 2 \\cdot \\dfrac{7}{2} \\cdot 8{,}31 \\cdot 100 = 5817\\text{ J}$.',
        difficulty: 'cb',
        source: 'pdf'
      },
      {
        id: '19.2',
        topicId: '19',
        examSlots: ['C21'],
        stem: 'Một khối khí lý tưởng đơn nguyên tử ($\\gamma = 5/3$) giãn nở đoạn nhiệt sao cho thể tích tăng lên $8$ lần. Nhiệt độ tuyệt đối của khí giảm đi bao nhiêu lần?',
        image: null,
        options: { a: '$2$ lần', b: '$4$ lần', c: '$8$ lần', d: '$16$ lần' },
        answer: 'b',
        explanation: 'Phương trình Poisson: $T V^{\\gamma - 1} = \\text{const}$. Với $\\gamma - 1 = 2/3$, ta có $\\dfrac{T_1}{T_2} = \\left(\\dfrac{V_2}{V_1}\\right)^{2/3} = 8^{2/3} = 4$ lần.',
        difficulty: 'kho',
        source: 'pdf'
      },
      {
        id: '20.1',
        topicId: '20',
        examSlots: ['C16', 'C17', 'C22', 'C23'],
        stem: 'Một động cơ nhiệt lý tưởng hoạt động theo chu trình Carnot giữa nguồn nóng $T_1 = 600\\text{ K}$ và nguồn lạnh $T_2 = 300\\text{ K}$. Hiệu suất của động cơ là:',
        image: null,
        options: { a: '$25\\%$', b: '$50\\%$', c: '$66{,}7\\%$', d: '$75\\%$' },
        answer: 'b',
        explanation: 'Hiệu suất chu trình Carnot: $H = 1 - \\dfrac{T_2}{T_1} = 1 - \\dfrac{300}{600} = 0{,}5 = 50\\%$.',
        difficulty: 'cb',
        source: 'pdf'
      },
      {
        id: '20.2',
        topicId: '20',
        examSlots: ['C24'],
        stem: 'Độ biến thiên Entropy của $1\\text{ mol}$ khí lý tưởng giãn nở đẳng nhiệt thuận nghịch từ thể tích $V_1$ đến $V_2 = e \\cdot V_1$ là:',
        image: null,
        options: { a: '$0$', b: '$R$', c: '$\\dfrac{3}{2}R$', d: '$R\\ln 2$' },
        answer: 'b',
        explanation: 'Trong quá trình đẳng nhiệt: $\\Delta S = \\nu R \\ln\\dfrac{V_2}{V_1} = 1 \\cdot R \\cdot \\ln e = R$.',
        difficulty: 'vd',
        source: 'pdf'
      },
      {
        id: 'DMH-C25.1',
        topicId: 'bo-sung-c25',
        examSlots: ['C25'],
        stem: 'Một giọt chất lỏng hình cầu bán kính $R$, hệ số sức căng mặt ngoài $\\sigma$. Áp suất phụ Laplace bên trong giọt hướng về tâm có độ lớn:',
        image: null,
        options: {
          a: '$\\Delta p = \\dfrac{\\sigma}{R}$',
          b: '$\\Delta p = \\dfrac{2\\sigma}{R}$',
          c: '$\\Delta p = \\dfrac{4\\sigma}{R}$',
          d: '$\\Delta p = 2\\sigma R$'
        },
        answer: 'b',
        explanation: 'Với giọt chất lỏng (1 mặt thoáng hình cầu bán kính $R$), công thức Laplace cho $\\Delta p = \\dfrac{2\\sigma}{R}$. (Bong bóng xà phòng có 2 mặt thoáng mới là $\\dfrac{4\\sigma}{R}$.)',
        difficulty: 'cb',
        source: 'de-minh-hoa'
      },
      {
        id: 'DMH-C27.1',
        topicId: 'bo-sung-c27',
        examSlots: ['C27'],
        stem: 'Trong dao động tắt dần có hệ số cản nhỏ, biên độ dao động giảm theo thời gian theo quy luật nào?',
        image: null,
        options: {
          a: 'Giảm tuyến tính theo thời gian: $A(t) = A_0 - \\beta t$',
          b: 'Giảm theo hàm mũ: $A(t) = A_0 e^{-\\beta t}$',
          c: 'Giảm tỉ lệ nghịch với thời gian: $A(t) = \\dfrac{A_0}{1 + \\beta t}$',
          d: 'Không đổi nếu không có ngoại lực cưỡng bức'
        },
        answer: 'b',
        explanation: 'Nghiệm phương trình dao động tắt dần yếu $\\ddot{x} + 2\\beta\\dot{x} + \\omega_0^2 x = 0$ có dạng $x(t) = A_0 e^{-\\beta t}\\cos(\\omega t + \\varphi)$, biên độ suy giảm theo hàm mũ $e^{-\\beta t}$.',
        difficulty: 'cb',
        source: 'de-minh-hoa'
      },
      {
        id: 'DMH-C28.1',
        topicId: 'bo-sung-c28',
        examSlots: ['C28'],
        stem: 'Một nguồn âm phát tần số $f_0 = 640\\text{ Hz}$ chuyển động lại gần người quan sát đứng yên với vận tốc $v_s = 20\\text{ m/s}$. Biết vận tốc truyền âm trong không khí $v = 340\\text{ m/s}$. Tần số âm người quan sát nghe được là:',
        image: null,
        options: { a: '$600\\text{ Hz}$', b: '$640\\text{ Hz}$', c: '$680\\text{ Hz}$', d: '$720\\text{ Hz}$' },
        answer: 'c',
        explanation: 'Nguồn lại gần người quan sát đứng yên ($v_o = 0$):\n$$f = f_0 \\frac{v}{v - v_s} = 640 \\cdot \\frac{340}{340 - 20} = 680\\text{ Hz}.$$',
        difficulty: 'cb',
        source: 'de-minh-hoa'
      },
      {
        id: '1.3',
        topicId: '1',
        examSlots: ['C3'],
        stem: 'Véc-tơ vận tốc tức thời của chất điểm chuyển động cong luôn có phương:',
        image: null,
        options: {
          a: 'Trùng với bán kính cong tại điểm đang xét',
          b: 'Tiếp tuyến với quỹ đạo tại điểm đang xét',
          c: 'Vuông góc với quỹ đạo tại điểm đang xét',
          d: 'Trùng với phương của lực tổng hợp'
        },
        answer: 'b',
        explanation: 'Theo định nghĩa $\\vec{v} = \\dfrac{d\\vec{r}}{dt}$, véc-tơ vận tốc tức thời luôn tiếp tuyến với quỹ đạo và hướng theo chiều chuyển động.',
        difficulty: 'cb',
        source: 'pdf'
      },
      {
        id: '5.3',
        topicId: '5',
        examSlots: ['C6'],
        stem: 'Một vật khối lượng $m = 4\\text{ kg}$ trượt không ma sát xuống mặt phẳng nghiêng góc $\\alpha = 30^\\circ$ so với phương ngang. Lấy $g = 10\\text{ m/s}^2$. Gia tốc của vật là:',
        image: null,
        options: { a: '$2{,}5\\text{ m/s}^2$', b: '$5{,}0\\text{ m/s}^2$', c: '$8{,}66\\text{ m/s}^2$', d: '$10\\text{ m/s}^2$' },
        answer: 'b',
        explanation: 'Chiếu phương trình Newton lên phương dốc xuống: $a = g\\sin\\alpha = 10\\cdot\\sin 30^\\circ = 5{,}0\\text{ m/s}^2$.',
        difficulty: 'cb',
        source: 'pdf'
      },
      {
        id: '10.4',
        topicId: '10',
        examSlots: ['C9'],
        stem: 'Một bánh đà có mô men quán tính $I = 0{,}5\\text{ kg}\\cdot\\text{m}^2$ chịu tác dụng của mô men lực không đổi $M = 2\\text{ N}\\cdot\\text{m}$. Gia tốc góc $\\beta$ của bánh đà bằng:',
        image: null,
        options: { a: '$1\\text{ rad/s}^2$', b: '$2\\text{ rad/s}^2$', c: '$4\\text{ rad/s}^2$', d: '$8\\text{ rad/s}^2$' },
        answer: 'c',
        explanation: 'Phương trình động lực học vật rắn quay: $M = I\\beta \\Rightarrow \\beta = \\dfrac{M}{I} = \\dfrac{2}{0{,}5} = 4\\text{ rad/s}^2$.',
        difficulty: 'cb',
        source: 'pdf'
      },
      {
        id: '13.2',
        topicId: '13',
        examSlots: ['C11'],
        stem: 'Công của lực thế (như trọng lực, lực đàn hồi) khi chất điểm di chuyển theo một đường cong kín bằng:',
        image: null,
        options: { a: 'Bằng $0$', b: 'Luôn dương', c: 'Luôn âm', d: 'Phụ thuộc chiều dài đường cong' },
        answer: 'a',
        explanation: 'Công của lực thế chỉ phụ thuộc vị trí đầu và cuối ($A_{12} = W_{t1} - W_{t2}$), nên trên đường cong kín $A = 0$.',
        difficulty: 'cb',
        source: 'pdf'
      },
      {
        id: '13.3',
        topicId: '13',
        examSlots: ['C12'],
        stem: 'Một đĩa tròn đồng chất khối lượng $m = 2\\text{ kg}$, bán kính $R = 0{,}2\\text{ m}$ quay quanh trục đối xứng với vận tốc góc $\\omega = 10\\text{ rad/s}$. Động năng quay của đĩa bằng:',
        image: null,
        options: { a: '$1\\text{ J}$', b: '$2\\text{ J}$', c: '$4\\text{ J}$', d: '$8\\text{ J}$' },
        answer: 'b',
        explanation: 'Với đĩa tròn đặc $I = \\dfrac{1}{2}mR^2 = 0{,}04\\text{ kg}\\cdot\\text{m}^2$. Động năng quay $W_q = \\dfrac{1}{2}I\\omega^2 = \\dfrac{1}{2}\\cdot 0{,}04\\cdot 10^2 = 2\\text{ J}$.',
        difficulty: 'cb',
        source: 'pdf'
      },
      {
        id: '18.2',
        topicId: '18',
        examSlots: ['C14'],
        stem: 'Nội năng của $1\\text{ mol}$ khí lý tưởng có bậc tự do $i$ ở nhiệt độ tuyệt đối $T$ được xác định bởi:',
        image: null,
        options: {
          a: '$U = \\dfrac{i}{2}RT$',
          b: '$U = \\dfrac{i+2}{2}RT$',
          c: '$U = iRT$',
          d: '$U = \\dfrac{3}{2}kT$'
        },
        answer: 'a',
        explanation: 'Mỗi bậc tự do ứng với động năng trung bình $\\dfrac{1}{2}kT$, nên với $1\\text{ mol}$ khí lý tưởng $U = \\dfrac{i}{2}RT$.',
        difficulty: 'cb',
        source: 'pdf'
      },
      {
        id: '18.3',
        topicId: '18',
        examSlots: ['C18'],
        stem: 'Ở cùng nhiệt độ tuyệt đối $T$, tỉ số vận tốc căn quân phương của phân tử Hiđrô ($\\mu_1 = 2\\text{ g/mol}$) và Ôxi ($\\mu_2 = 32\\text{ g/mol}$) bằng:',
        image: null,
        options: { a: '$2$', b: '$4$', c: '$8$', d: '$16$' },
        answer: 'b',
        explanation: 'Vì $v_{\\text{rms}} = \\sqrt{\\dfrac{3RT}{\\mu}} \\propto \\dfrac{1}{\\sqrt{\\mu}}$, suy ra $\\dfrac{v_1}{v_2} = \\sqrt{\\dfrac{32}{2}} = 4$.',
        difficulty: 'cb',
        source: 'pdf'
      },
      {
        id: '19.3',
        topicId: '19',
        examSlots: ['C15', 'C19'],
        stem: 'Trong quá trình đẳng tích của khí lý tưởng, công $A$ mà khí thực hiện và độ biến thiên nội năng $\\Delta U$ thỏa mãn:',
        image: null,
        options: { a: '$A = 0,\\; \\Delta U = Q$', b: '$\\Delta U = 0,\\; Q = A$', c: '$Q = 0,\\; \\Delta U = -A$', d: '$A = p\\Delta V \\neq 0$' },
        answer: 'a',
        explanation: 'Quá trình đẳng tích $V = \\text{const} \\Rightarrow dV = 0 \\Rightarrow A = \\int p\\,dV = 0$. Theo Nguyên lý I: $Q = \\Delta U + A = \\Delta U$.',
        difficulty: 'cb',
        source: 'pdf'
      },
      {
        id: '19.4',
        topicId: '19',
        examSlots: ['C20'],
        stem: 'Nén đẳng nhiệt $1\\text{ mol}$ khí lý tưởng ở $T = 300\\text{ K}$ sao cho thể tích giảm $2$ lần. Biết $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$, $\\ln 2 \\approx 0{,}693$. Công mà khí thực hiện bằng:',
        image: null,
        options: { a: '$+1728\\text{ J}$', b: '$-1728\\text{ J}$', c: '$+2493\\text{ J}$', d: '$-2493\\text{ J}$' },
        answer: 'b',
        explanation: 'Công trong quá trình đẳng nhiệt: $A = \\nu RT\\ln\\dfrac{V_2}{V_1} = 1\\cdot 8{,}31\\cdot 300\\cdot\\ln(0{,}5) \\approx -1728\\text{ J}$ (khí bị nén nên $A < 0$).',
        difficulty: 'vd',
        source: 'pdf'
      },
      {
        id: '20.3',
        topicId: '20',
        examSlots: ['C16', 'C17'],
        stem: 'Theo Nguyên lý II Nhiệt động lực học, đối với một hệ cô lập thì Entropy $S$ của hệ trong mọi quá trình thực tế:',
        image: null,
        options: {
          a: 'Luôn giảm ($\\Delta S < 0$)',
          b: 'Không giảm ($\\Delta S \\ge 0$)',
          c: 'Luôn bằng không ($\\Delta S = 0$)',
          d: 'Tỉ lệ nghịch với nhiệt độ tuyệt đối'
        },
        answer: 'b',
        explanation: 'Nguyên lý tăng Entropy: trong hệ cô lập ($\\delta Q = 0$), $\\Delta S \\ge 0$ (dấu $=$ cho quá trình thuận nghịch, dấu $>$ cho quá trình bất thuận nghịch).',
        difficulty: 'vd',
        source: 'pdf'
      },
      {
        id: '20.4',
        topicId: '20',
        examSlots: ['C22', 'C23'],
        stem: 'Một máy lạnh lý tưởng hoạt động theo chu trình Carnot ngược giữa buồng lạnh $T_2 = 270\\text{ K}$ và môi trường $T_1 = 300\\text{ K}$. Hệ số làm lạnh $\\varepsilon$ của máy là:',
        image: null,
        options: { a: '$0{,}9$', b: '$9$', c: '$10$', d: '$11$' },
        answer: 'b',
        explanation: 'Hệ số làm lạnh của chu trình Carnot ngược: $\\varepsilon = \\dfrac{T_2}{T_1 - T_2} = \\dfrac{270}{300 - 270} = 9$.',
        difficulty: 'cb',
        source: 'pdf'
      }
    ]
  };
})();
