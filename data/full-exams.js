/* ==========================================================================
   Vật lý 1 — 2 Đề Minh Họa Nâng Cao đầy đủ (Trắc nghiệm + Tự luận)
   Nguồn: Đề-Minh-Họa-số-5-NC.pdf (005NC) & Đề-Minh-Họa-số-6-NC.pdf (006NC)
   Cấu trúc mỗi đề:
     - Phần I: 28 câu trắc nghiệm × 0,25đ = 7,00 điểm
     - Phần II: 2 câu tự luận (4 ý: 29.1, 29.2, 30.1, 30.2 × 0,75đ) = 3,00 điểm
     - Tổng điểm: 10,00 điểm
   ========================================================================== */
(function () {
  'use strict';

  function mkMcq(number, slot, slotLabel, sectionId, examCode, stem, options, answer, explanation, difficulty) {
    return {
      index: number - 1,
      number: number,
      slot: slot,
      slotLabel: slotLabel,
      sectionId: sectionId,
      points: 0.25,
      isHard: difficulty === 'kho',
      substituted: false,
      question: {
        id: examCode + '-C' + number,
        topicId: 'de-' + examCode.toLowerCase(),
        group: sectionId === 'co' ? 'co' : 'nhiet',
        examSlots: [slot],
        stem: stem,
        image: null,
        images: [],
        options: options,
        answer: answer,
        explanation: explanation,
        difficulty: difficulty || 'vd',
        source: 'de-minh-hoa'
      }
    };
  }

  window.VL1_FULL_EXAMS = [
    // ========================================================================
    // ĐỀ MINH HỌA SỐ 5 (MÃ ĐỀ 005NC)
    // ========================================================================
    {
      id: 'nc5',
      code: '005NC',
      title: 'Đề minh họa số 5 (005NC)',
      shortTitle: 'Đề 005NC · TN + TL',
      description: 'Đầy đủ 28 câu trắc nghiệm (7,00đ) và 2 câu tự luận / 4 ý (3,00đ) từ Đề-Minh-Họa-số-5-NC.pdf, kèm lời giải & chấm điểm 10,00.',
      recommendedMinutes: 60,
      mcqPoints: 7,
      essayPoints: 3,
      mcq: [
        mkMcq(1, 'C1', 'Sai số', 'co', '005NC',
          'Đo $g$ bằng con lắc đơn, $g = \\dfrac{4\\pi^2 l}{T^2}$. Sai số tương đối giới hạn của $l$ và $T$ là $0{,}6\\%$ và $0{,}4\\%$. Theo xấp xỉ bậc nhất, sai số tương đối giới hạn của $g$ là bao nhiêu?',
          { a: '$0{,}2\\%$', b: '$1{,}4\\%$', c: '$1{,}0\\%$', d: '$0{,}8\\%$' },
          'b',
          'Bỏ hằng số $4\\pi^2$, lấy sai số tương đối bậc nhất: $\\delta_g = \\delta_l + 2\\delta_T = 0{,}6\\% + 2\\cdot 0{,}4\\% = 1{,}4\\%$. Chọn B.',
          'cb'
        ),
        mkMcq(2, 'C2', 'Thứ nguyên (Cơ + Nhiệt)', 'co', '005NC',
          'Lực cản có dạng $F = k\\rho A v^2$, với $\\rho$ là khối lượng riêng và $A$ là diện tích. Nếu thay $v^2$ bằng $v^3$ mà vẫn giữ $F, \\rho, A$ cùng thứ nguyên cũ, hệ số mới có thứ nguyên nào?',
          { a: '$L/T$', b: '$T^2/L^2$', c: '$T/L$', d: '$1$' },
          'c',
          'Ta có $[\\rho A v^2] = (ML^{-3})(L^2)(LT^{-1})^2 = MLT^{-2} = [F]$ nên $[k_{\\text{cũ}}] = 1$. Đổi thành $v^3$ thì $[k_{\\text{mới}}] = [v^{-1}] = T/L$. Chọn C.',
          'vd'
        ),
        mkMcq(3, 'C3', 'Đại lượng đặc trưng động học', 'co', '005NC',
          'Vật có $\\vec{r} = (3t,\\, 2t^2)$ trong hệ SI. Tại $t = 1\\text{ s}$, gia tốc tiếp tuyến bằng bao nhiêu?',
          { a: '$3{,}2\\text{ m/s}^2$', b: '$4\\text{ m/s}^2$', c: '$2{,}4\\text{ m/s}^2$', d: '$5\\text{ m/s}^2$' },
          'a',
          '$\\vec{v} = (3,\\, 4t) \\Rightarrow \\vec{v}(1) = (3,\\,4),\\ v = 5\\text{ m/s}$. $\\vec{a} = (0,\\,4)$. Do đó $a_t = \\dfrac{\\vec{v}\\cdot\\vec{a}}{v} = \\dfrac{0 + 16}{5} = 3{,}2\\text{ m/s}^2$. Chọn A.',
          'vd'
        ),
        mkMcq(4, 'C4', 'Lý thuyết cơ học vận dụng', 'co', '005NC',
          'Tại một thời điểm trên quỹ đạo cong, hợp lực khác không và vuông góc vận tốc. Kết luận nào chắc chắn đúng ngay lúc đó?',
          { a: 'Bán kính cong vô hạn', b: 'Đạo hàm của tốc độ bằng không', c: 'Gia tốc bằng không', d: 'Vật sẽ chuyển động tròn đều' },
          'b',
          '$\\vec{F} \\perp \\vec{v} \\Rightarrow \\vec{a} \\perp \\vec{v} \\Rightarrow a_t = \\dfrac{dv}{dt} = 0$. Chỉ kết luận được ngay lúc đó, chưa đủ để khẳng định vật chuyển động tròn đều mãi. Chọn B.',
          'vd'
        ),
        mkMcq(5, 'C5', 'Lý thuyết động lực học chất điểm', 'co', '005NC',
          'Một thùng đứng yên tương đối trên sàn xe tải khi xe tăng tốc sang phải trên đường ngang. Lực ngang duy nhất lên thùng là ma sát. Phát biểu nào đúng?',
          { a: 'Ma sát nghỉ hướng sang trái', b: 'Ma sát nghỉ luôn bằng $\\mu_s N$', c: 'Thùng không trượt nên ma sát bằng không', d: 'Ma sát nghỉ hướng sang phải và có thể nhỏ hơn giá trị cực đại' },
          'd',
          'Thùng có cùng gia tốc sang phải với xe nên hợp lực ngang hướng sang phải: $f_{ms\\,n} = ma \\le \\mu_s N$ (chỉ bằng $\\mu_s N$ khi sắp trượt). Chọn D.',
          'cb'
        ),
        mkMcq(6, 'C6', 'Bài tập động lực học tổng hợp', 'co', '005NC',
          'Vật $5\\text{ kg}$ đang trượt sang phải. Kéo vật bằng lực $25\\text{ N}$ chếch lên, $\\cos\\alpha = 0{,}8$ và $\\sin\\alpha = 0{,}6$. Hệ số ma sát trượt $0{,}2$, $g = 10\\text{ m/s}^2$. Gia tốc ngang bằng bao nhiêu?',
          { a: '$1{,}4\\text{ m/s}^2$', b: '$4{,}0\\text{ m/s}^2$', c: '$2{,}0\\text{ m/s}^2$', d: '$2{,}6\\text{ m/s}^2$' },
          'd',
          'Phản lực $N = mg - F\\sin\\alpha = 50 - 15 = 35\\text{ N} \\Rightarrow f_{ms} = 0{,}2\\cdot 35 = 7\\text{ N}$. Gia tốc $a = \\dfrac{F\\cos\\alpha - f_{ms}}{m} = \\dfrac{20 - 7}{5} = 2{,}6\\text{ m/s}^2$. Chọn D.',
          'vd'
        ),
        mkMcq(7, 'C7', 'Lý thuyết vận dụng — vật rắn, công, năng lượng', 'co', '005NC',
          'Một ngẫu lực tác dụng lên vật rắn tự do đang đứng yên. Nếu chỉ có ngẫu lực này, điều gì xảy ra?',
          { a: 'Cả khối tâm và trạng thái quay đều không đổi', b: 'Khối tâm đứng yên, mômen động lượng đối với khối tâm thay đổi', c: 'Mômen của ngẫu lực phụ thuộc vào gốc tính mômen', d: 'Khối tâm tăng tốc đều theo chiều một lực' },
          'b',
          'Ngẫu lực có tổng hợp lực $\\sum \\vec{F} = \\vec{0}$ nên khối tâm giữ nguyên trạng thái đứng yên, nhưng có tổng mômen $\\vec{M} \\neq \\vec{0}$ nên $\\dfrac{d\\vec{L}}{dt} = \\vec{M} \\neq \\vec{0}$. Chọn B.',
          'kho'
        ),
        mkMcq(8, 'C8', 'Khối tâm, mômen quán tính', 'co', '005NC',
          'Khoét khỏi đĩa đồng chất bán kính $R$ một lỗ tròn bán kính $R/2$, tâm lỗ ở $x = R/2$. Tâm đĩa ban đầu ở $x = 0$. Hoành độ khối tâm phần còn lại là bao nhiêu?',
          { a: '$R/6$', b: '$-R/4$', c: '$-R/8$', d: '$-R/6$' },
          'd',
          'Tỉ lệ khối lượng lỗ: $m_1 = \\dfrac{1}{4}m$, phần còn lại $m_2 = \\dfrac{3}{4}m$. Từ $0 = m_1 \\dfrac{R}{2} + m_2 x_G \\Rightarrow x_G = -\\dfrac{\\frac{1}{4}\\cdot\\frac{R}{2}}{\\frac{3}{4}} = -\\dfrac{R}{6}$. Chọn D.',
          'vd'
        ),
        mkMcq(9, 'C9', 'Chuyển động quay vật rắn', 'co', '005NC',
          'Hai đĩa đồng trục có mômen quán tính $I$ và $2I$. Đĩa thứ nhất quay tốc độ $\\omega$, đĩa thứ hai đứng yên. Sau khi ép tiếp xúc chúng quay cùng nhau. Bỏ qua mômen ngoại lực. Động năng cuối bằng bao nhiêu lần ban đầu?',
          { a: '$1/9$', b: '$1$', c: '$2/3$', d: '$1/3$' },
          'd',
          'Bảo toàn mômen động lượng: $I\\omega = (I + 2I)\\omega\' \\Rightarrow \\omega\' = \\dfrac{\\omega}{3}$. Suy ra $\\dfrac{K\'}{K} = \\dfrac{\\frac{1}{2}(3I)(\\omega/3)^2}{\\frac{1}{2}I\\omega^2} = \\dfrac{1}{3}$. Chọn D.',
          'vd'
        ),
        mkMcq(10, 'C10', 'PT quay vật rắn phối hợp động lực học', 'co', '005NC',
          'Bánh đà có $I = 2\\text{ kg}\\cdot\\text{m}^2$, ban đầu quay $10\\text{ rad/s}$. Mômen cản không đổi $4\\text{ N}\\cdot\\text{m}$ tác dụng đến khi dừng. Bánh đà quay thêm góc bao nhiêu?',
          { a: '$25\\text{ rad}$', b: '$50\\text{ rad}$', c: '$100\\text{ rad}$', d: '$5\\text{ rad}$' },
          'a',
          'Độ lớn gia tốc góc: $\\beta = \\dfrac{M_c}{I} = \\dfrac{4}{2} = 2\\text{ rad/s}^2$. Góc quay đến khi dừng: $\\varphi = \\dfrac{\\omega_0^2}{2\\beta} = \\dfrac{100}{4} = 25\\text{ rad}$. Chọn A.',
          'kho'
        ),
        mkMcq(11, 'C11', 'Lý thuyết — vật rắn, công, năng lượng', 'co', '005NC',
          'Trụ đặc lăn không trượt xuống dốc cố định nhờ trọng lực. Trong hệ quy chiếu mặt đất, vì sao ma sát nghỉ có thể tạo mômen đối với khối tâm mà công suất tức thời của lực này vẫn bằng không?',
          { a: 'Ma sát nghỉ có giá trị bằng không', b: 'Điểm đặt lực trên trụ tức thời có vận tốc bằng không', c: 'Mọi lực có mômen đều vuông góc vận tốc khối tâm', d: 'Khối tâm tức thời đứng yên' },
          'b',
          'Khi lăn không trượt, điểm tiếp xúc $P$ là tâm quay tức thời nên $\\vec{v}_P = \\vec{0}$, do đó công suất tức thời $P_{ms} = \\vec{f}_{ms}\\cdot\\vec{v}_P = 0$. Chọn B.',
          'vd'
        ),
        mkMcq(12, 'C12', 'Bài tập — công và năng lượng', 'co', '005NC',
          'Một vật $2\\text{ kg}$ có tốc độ đầu $2\\text{ m/s}$, đi từ $x = 0$ đến $2\\text{ m}$ dưới hợp lực $F_x = 6 - 2x$ (SI). Tốc độ cuối bằng bao nhiêu?',
          { a: '$\\sqrt{12}\\text{ m/s}$', b: '$6\\text{ m/s}$', c: '$4\\text{ m/s}$', d: '$\\sqrt{8}\\text{ m/s}$' },
          'a',
          'Công $A = \\int_0^2 (6 - 2x)\\,dx = [6x - x^2]_0^2 = 8\\text{ J}$. Định lý động năng: $\\frac{1}{2}mv^2 = \\frac{1}{2}mv_0^2 + A = 4 + 8 = 12\\text{ J} \\Rightarrow v = \\sqrt{12}\\text{ m/s}$. Chọn A.',
          'vd'
        ),
        mkMcq(13, 'C13', 'Trường hấp dẫn', 'co', '005NC',
          'Vệ tinh được chuyển từ quỹ đạo tròn bán kính $r$ sang quỹ đạo tròn bán kính $2r$. Cơ năng tăng bao nhiêu? $M$ là khối lượng hành tinh, $m$ là khối lượng vệ tinh.',
          { a: '$\\dfrac{GMm}{4r}$', b: '$\\dfrac{3GMm}{4r}$', c: '$\\dfrac{GMm}{r}$', d: '$\\dfrac{GMm}{2r}$' },
          'a',
          'Cơ năng quỹ đạo tròn $E = -\\dfrac{GMm}{2r}$. Do đó $\\Delta E = -\\dfrac{GMm}{4r} - \\left(-\\dfrac{GMm}{2r}\\right) = \\dfrac{GMm}{4r}$. Chọn A.',
          'vd'
        ),
        mkMcq(14, 'C14', 'LT thuyết ĐLHPT + Nguyên lý I', 'nhiet-lt', '005NC',
          'Hai bình chứa cùng loại khí lý tưởng ở cùng áp suất. Bình B có nhiệt độ tuyệt đối gấp đôi bình A. Mật độ phân tử và tốc độ căn quân phương của B so với A lần lượt bằng bao nhiêu lần?',
          { a: '$1/2$ và $\\sqrt{2}$', b: '$1$ và $\\sqrt{2}$', c: '$2$ và $\\sqrt{2}$', d: '$1/2$ và $2$' },
          'a',
          'Từ $p = n_0 k_B T = \\text{const} \\Rightarrow n_0 \\propto \\dfrac{1}{T} \\Rightarrow \\dfrac{n_{0B}}{n_{0A}} = \\dfrac{1}{2}$. Còn $v_c = \\sqrt{\\dfrac{3RT}{\\mu}} \\propto \\sqrt{T} \\Rightarrow \\dfrac{v_{cB}}{v_{cA}} = \\sqrt{2}$. Chọn A.',
          'cb'
        ),
        mkMcq(15, 'C15', 'LT thuyết ĐLHPT + Nguyên lý I', 'nhiet-lt', '005NC',
          'Khí lý tưởng giãn nở tự do vào chân không trong bình cách nhiệt. Nhận xét nào đúng sau khi cân bằng?',
          { a: 'Nhiệt độ tăng, nội năng tăng', b: 'Nhiệt độ giữ nguyên, entropy giữ nguyên', c: 'Nhiệt độ giữ nguyên, entropy tăng', d: 'Nhiệt độ giảm, entropy giữ nguyên' },
          'c',
          'Giãn tự do cách nhiệt có $Q = 0, A = 0 \\Rightarrow \\Delta U = 0 \\Rightarrow T = \\text{const}$. Đây là quá trình không thuận nghịch trong hệ cô lập nên $\\Delta S = nR\\ln\\dfrac{V_2}{V_1} > 0$. Chọn C.',
          'vd'
        ),
        mkMcq(16, 'C16', 'LT Nguyên lý II (dạng VD)', 'nhiet-lt', '005NC',
          'Một máy tuần hoàn lấy nhiệt $Q$ từ một nguồn, biến toàn bộ thành công. Tác nhân trở về trạng thái đầu. Nguyên lý nào loại trừ máy này?',
          { a: 'Cả hai nguyên lý đều cho phép', b: 'Nguyên lý II vì entropy toàn hệ cô lập sẽ giảm', c: 'Nguyên lý I vì nội năng phải tăng $Q$', d: 'Nguyên lý I vì công chu trình phải bằng không' },
          'b',
          'Nguyên lý I vẫn thỏa ($A = Q$, $\\Delta U = 0$). Tuy nhiên sau chu trình, entropy tác nhân không đổi còn entropy nguồn giảm $Q/T$, nên entropy hệ cô lập giảm — vi phạm Nguyên lý II (Kelvin–Planck). Chọn B.',
          'cb'
        ),
        mkMcq(17, 'C17', 'LT Nguyên lý II (dạng VD)', 'nhiet-lt', '005NC',
          'Một hệ kín được làm lạnh, entropy của hệ giảm. Tiêu chí nào cho phép quá trình xảy ra?',
          { a: 'Entropy môi trường bắt buộc giữ nguyên', b: 'Entropy môi trường tăng ít nhất bằng độ giảm entropy của hệ', c: 'Entropy hệ kín bắt buộc tăng', d: 'Entropy môi trường giảm bằng entropy hệ' },
          'b',
          'Theo nguyên lý tăng entropy cho hệ cô lập (hệ + môi trường): $\\Delta S_{\\text{hệ}} + \\Delta S_{\\text{mt}} \\ge 0 \\Rightarrow \\Delta S_{\\text{mt}} \\ge |\\Delta S_{\\text{hệ}}|$. Chọn B.',
          'cb'
        ),
        mkMcq(18, 'C18', 'PTTT khí lý tưởng & tốc độ chất khí', 'nhiet-bt', '005NC',
          'Khí lý tưởng thoát bớt khỏi bình cứng. Áp suất còn $75\\%$ ban đầu, tốc độ căn quân phương tăng $20\\%$. Số phân tử còn lại xấp xỉ bao nhiêu phần trăm ban đầu?',
          { a: '$90{,}0\\%$', b: '$108\\%$', c: '$62{,}5\\%$', d: '$52{,}1\\%$' },
          'd',
          '$v_c \\propto \\sqrt{T} \\Rightarrow \\dfrac{T\'}{T} = 1{,}2^2 = 1{,}44$. Bình cứng ($V = \\text{const}$) nên $\\dfrac{N\'}{N} = \\dfrac{p\'/p}{T\'/T} = \\dfrac{0{,}75}{1{,}44} \\approx 0{,}5208 = 52{,}1\\%$. Chọn D.',
          'vd'
        ),
        mkMcq(19, 'C19', 'Bài tập Nguyên lý I', 'nhiet-bt', '005NC',
          'Khí lý tưởng đơn nguyên tử giãn nở đẳng áp, thực hiện công $120\\text{ J}$, rồi được làm lạnh đẳng tích về nhiệt độ ban đầu. Nhiệt lượng đại số của cả hai bước bằng bao nhiêu?',
          { a: '$-120\\text{ J}$', b: '$0\\text{ J}$', c: '$120\\text{ J}$', d: '$300\\text{ J}$' },
          'c',
          'Cuối bước 2 nhiệt độ về lại ban đầu nên $\\Delta U_{\\text{tổng}} = 0$. Quá trình đẳng tích có $A_2 = 0$, nên tổng nhiệt lượng $Q = \\Delta U + A_1 + A_2 = 0 + 120 + 0 = 120\\text{ J}$. Chọn C.',
          'vd'
        ),
        mkMcq(20, 'C20', 'Bài tập Nguyên lý I', 'nhiet-bt', '005NC',
          'Một mol khí lý tưởng giãn đẳng nhiệt từ $V$ đến $2V$, rồi bị nén đẳng áp về $V$ ở áp suất cuối bước một. Nhiệt độ ban đầu $T$. Tổng công do khí thực hiện là bao nhiêu?',
          { a: '$RT(\\ln 2 - 1/2)$', b: '$RT(\\ln 2 - 1)$', c: '$RT\\ln 2$', d: '$RT(1 - \\ln 2)$' },
          'a',
          'Bước 1 (đẳng nhiệt): $A_1 = RT\\ln\\dfrac{2V}{V} = RT\\ln 2$. Bước 2 (đẳng áp ở $p_2 = \\dfrac{RT}{2V}$): $A_2 = p_2(V - 2V) = -\\dfrac{RT}{2}$. Tổng: $A = RT\\left(\\ln 2 - \\dfrac{1}{2}\\right)$. Chọn A.',
          'vd'
        ),
        mkMcq(21, 'C21', 'Bài tập quá trình đoạn nhiệt', 'nhiet-bt', '005NC',
          'Khí lý tưởng đơn nguyên tử giãn đoạn nhiệt thuận nghịch từ thể tích $V$ đến $8V$. Áp suất cuối bằng bao nhiêu lần ban đầu?',
          { a: '$1/4$', b: '$1/8$', c: '$1/32$', d: '$1/16$' },
          'c',
          'Khí đơn nguyên tử có $\\gamma = \\dfrac{5}{3}$. Từ $pV^\\gamma = \\text{const} \\Rightarrow \\dfrac{p_2}{p_1} = \\left(\\dfrac{V}{8V}\\right)^{5/3} = 8^{-5/3} = 2^{-5} = \\dfrac{1}{32}$. Chọn C.',
          'kho'
        ),
        mkMcq(22, 'C22', 'Bài tập Nguyên lý II — Máy nhiệt', 'nhiet-bt', '005NC',
          'Hai động cơ Carnot mắc nối tiếp giữa $600\\text{ K}$, $450\\text{ K}$ và $300\\text{ K}$. Toàn bộ nhiệt thải của động cơ trên cấp cho động cơ dưới. Hiệu suất chung bằng bao nhiêu?',
          { a: '$50\\%$', b: '$25\\%$', c: '$33{,}3\\%$', d: '$58{,}3\\%$' },
          'a',
          'Toàn bộ nhiệt thải động cơ 1 cấp cho động cơ 2 tương đương một động cơ Carnot duy nhất giữa $600\\text{ K}$ và $300\\text{ K}$: $H = 1 - \\dfrac{300}{600} = 0{,}5 = 50\\%$. Chọn A.',
          'vd'
        ),
        mkMcq(23, 'C23', 'Bài tập Nguyên lý II — Máy nhiệt', 'nhiet-bt', '005NC',
          'Máy lạnh lấy $900\\text{ J}$ từ nguồn $270\\text{ K}$ và thải sang nguồn $300\\text{ K}$ mỗi chu trình. Công tiêu thụ nhỏ nhất là bao nhiêu?',
          { a: '$300\\text{ J}$', b: '$90\\text{ J}$', c: '$100\\text{ J}$', d: '$810\\text{ J}$' },
          'c',
          'Hệ số làm lạnh cực đại (Carnot): $\\varepsilon_{\\max} = \\dfrac{T_2}{T_1 - T_2} = \\dfrac{270}{300 - 270} = 9$. Do đó $A_{\\min} = \\dfrac{Q_2}{\\varepsilon_{\\max}} = \\dfrac{900}{9} = 100\\text{ J}$. Chọn C.',
          'vd'
        ),
        mkMcq(24, 'C24', 'Biến thiên Entropy', 'nhiet-bt', '005NC',
          'Hai vật giống nhau có nhiệt dung $C$ không đổi, ban đầu ở $300\\text{ K}$ và $600\\text{ K}$, tiếp xúc trong hộp cách nhiệt. Entropy toàn hệ tăng bao nhiêu?',
          { a: '$C\\ln(3/2)$', b: '$0$', c: '$C\\ln(9/8)$', d: '$C\\ln 2$' },
          'c',
          'Nhiệt độ cân bằng: $T_{cb} = \\dfrac{300 + 600}{2} = 450\\text{ K}$. $\\Delta S = C\\ln\\dfrac{450}{300} + C\\ln\\dfrac{450}{600} = C\\ln\\dfrac{450^2}{300\\cdot 600} = C\\ln\\dfrac{9}{8}$. Chọn C.',
          'vd'
        ),
        mkMcq(25, 'C25', 'Khí thực / Chất lỏng', 'nhiet-bt', '005NC',
          'Giọt lỏng bán kính $r$ và bong bóng xà phòng bán kính $2r$ cùng có hệ số căng mặt ngoài $\\sigma$. Màng xà phòng rất mỏng. Tỉ số độ chênh áp trong–ngoài của giọt so với bong bóng bằng bao nhiêu?',
          { a: '$4$', b: '$2$', c: '$1/2$', d: '$1$' },
          'd',
          'Giọt lỏng có 1 mặt thoáng: $\\Delta p_{\\text{giọt}} = \\dfrac{2\\sigma}{r}$. Bong bóng có 2 mặt thoáng: $\\Delta p_{\\text{bóng}} = \\dfrac{4\\sigma}{2r} = \\dfrac{2\\sigma}{r}$. Tỉ số bằng $1$. Chọn D.',
          'vd'
        ),
        mkMcq(26, 'C26', 'Cơ học chất lưu', 'song-luu', '005NC',
          'Nước chảy ổn định trong ống ngang lý tưởng. Tiết diện đoạn hai bằng nửa đoạn một, tốc độ đoạn một là $2\\text{ m/s}$. Với $\\rho = 1000\\text{ kg/m}^3$, $p_1 - p_2$ bằng bao nhiêu?',
          { a: '$8\\text{ kPa}$', b: '$6\\text{ kPa}$', c: '$4\\text{ kPa}$', d: '$2\\text{ kPa}$' },
          'b',
          'Phương trình liên tục: $S_1 v_1 = S_2 v_2 \\Rightarrow v_2 = 2v_1 = 4\\text{ m/s}$. Bernoulli ống ngang: $p_1 - p_2 = \\frac{1}{2}\\rho(v_2^2 - v_1^2) = 500(16 - 4) = 6000\\text{ Pa} = 6\\text{ kPa}$. Chọn B.',
          'vd'
        ),
        mkMcq(27, 'C27', 'Dao động tắt dần / cộng hưởng', 'song-luu', '005NC',
          'Biên độ dao động tắt dần yếu sau $5$ chu kỳ còn $80\\%$. Sau $10$ chu kỳ, cơ năng tại điểm biên còn khoảng bao nhiêu phần trăm ban đầu? Giả sử bao biên giảm theo hàm mũ.',
          { a: '$16\\%$', b: '$80\\%$', c: '$64\\%$', d: '$41\\%$' },
          'd',
          'Sau $10$ chu kỳ biên độ còn $\\dfrac{A_{10}}{A_0} = 0{,}8^2 = 0{,}64$. Cơ năng tỉ lệ với $A^2$ nên $\\dfrac{W_{10}}{W_0} = 0{,}64^2 = 0{,}4096 \\approx 41\\%$. Chọn D.',
          'vd'
        ),
        mkMcq(28, 'C28', 'Hiệu ứng Doppler', 'song-luu', '005NC',
          'Nguồn âm tiến về người nghe với tốc độ $20\\text{ m/s}$. Người nghe chạy cùng chiều nguồn, ra xa nguồn với tốc độ $10\\text{ m/s}$. Không khí đứng yên, $c = 340\\text{ m/s}$, $f = 640\\text{ Hz}$. Tần số nghe được bằng bao nhiêu?',
          { a: '$700\\text{ Hz}$', b: '$680\\text{ Hz}$', c: '$660\\text{ Hz}$', d: '$620\\text{ Hz}$' },
          'c',
          'Người ra xa nguồn (tử dấu $-$), nguồn tiến lại gần (mẫu dấu $-$): $f\' = f\\dfrac{c - v_{\\text{nghe}}}{c - v_{\\text{nguồn}}} = 640\\cdot\\dfrac{340 - 10}{340 - 20} = 640\\cdot\\dfrac{330}{320} = 660\\text{ Hz}$. Chọn C.',
          'vd'
        )
      ],
      essays: [
        {
          id: '005NC-29.1',
          code: '29.1',
          groupLabel: 'Câu 29 · Cơ học',
          points: 0.75,
          stem: 'Vật $A$ ($4\\text{ kg}$) trượt trên bàn ngang, nối với vật $B$ ($2\\text{ kg}$) treo qua ròng rọc nhẹ bằng dây nhẹ, không dãn. Thả hệ từ nghỉ, $B$ đi xuống $1\\text{ m}$ rồi chạm đất. $A$ tiếp tục trượt. Hệ số ma sát trượt là $0{,}25$, $g = 10\\text{ m/s}^2$. $B$ không nảy lên.',
          parts: [
            {
              label: 'a',
              points: 0.25,
              prompt: 'Tìm gia tốc khi dây còn căng.',
              answer: '$a = \\dfrac{5}{3} \\approx 1{,}67\\text{ m/s}^2$',
              solution: 'Lực ma sát tác dụng lên $A$: $f_{ms} = \\mu m_A g = 0{,}25 \\cdot 4 \\cdot 10 = 10\\text{ N}$.\nPhương trình động lực học (chiều chuyển động): $T - f_{ms} = m_A a$ và $m_B g - T = m_B a$.\nCộng hai phương trình: $a = \\dfrac{m_B g - f_{ms}}{m_A + m_B} = \\dfrac{20 - 10}{4 + 2} = \\dfrac{5}{3} \\approx 1{,}67\\text{ m/s}^2$.'
            },
            {
              label: 'b',
              points: 0.25,
              prompt: 'Tìm lực căng dây trong giai đoạn này.',
              answer: '$T = \\dfrac{50}{3} \\approx 16{,}7\\text{ N}$',
              solution: 'Thay $a$ vào phương trình của vật $B$: $T = m_B(g - a) = 2\\left(10 - \\dfrac{5}{3}\\right) = \\dfrac{50}{3} \\approx 16{,}7\\text{ N}$.\n(Kiểm tra lại với $A$: $T = f_{ms} + m_A a = 10 + 4\\cdot\\dfrac{5}{3} = \\dfrac{50}{3}\\text{ N}$.)'
            },
            {
              label: 'c',
              points: 0.25,
              prompt: 'Tính quãng đường $A$ đi thêm sau khi $B$ chạm đất.',
              answer: '$s_{\\text{thêm}} = \\dfrac{2}{3} \\approx 0{,}67\\text{ m}$',
              solution: 'Khi $B$ chạm đất (đã đi $h = 1\\text{ m}$), bình phương vận tốc của $A$ là $v^2 = 2ah = 2\\cdot\\dfrac{5}{3}\\cdot 1 = \\dfrac{10}{3}\\text{ m}^2/\\text{s}^2$.\nSau đó dây chùng, $A$ chỉ chịu ma sát trượt nên gia tốc $a\' = -\\mu g = -2{,}5\\text{ m/s}^2$.\nQuãng đường đi thêm đến khi dừng: $s_{\\text{thêm}} = \\dfrac{v^2}{2|a\'|} = \\dfrac{10/3}{5} = \\dfrac{2}{3} \\approx 0{,}67\\text{ m}$.'
            }
          ]
        },
        {
          id: '005NC-29.2',
          code: '29.2',
          groupLabel: 'Câu 29 · Cơ học',
          points: 0.75,
          stem: 'Vệ tinh đang bay tròn ở bán kính $r$ quanh hành tinh khối lượng $M$. Một xung lực tiếp tuyến làm tốc độ tăng tức thời lên $\\sqrt{3/2}$ lần tốc độ tròn. Bỏ qua lực cản. Chọn thế năng bằng không ở vô cực.',
          parts: [
            {
              label: 'a',
              points: 0.25,
              prompt: 'Tìm cơ năng trên một đơn vị khối lượng sau xung lực.',
              answer: '$e = -\\dfrac{GM}{4r}$',
              solution: 'Tốc độ quỹ đạo tròn ban đầu: $v_0 = \\sqrt{\\dfrac{GM}{r}}$.\nSau xung lực: $v = \\sqrt{\\dfrac{3}{2}}\\,v_0 \\Rightarrow v^2 = \\dfrac{3GM}{2r}$.\nCơ năng riêng: $e = \\dfrac{1}{2}v^2 - \\dfrac{GM}{r} = \\dfrac{3GM}{4r} - \\dfrac{GM}{r} = -\\dfrac{GM}{4r}$. (Vì $e < 0$ nên quỹ đạo là elip.)'
            },
            {
              label: 'b',
              points: 0.25,
              prompt: 'Tính mômen động lượng trên một đơn vị khối lượng sau xung lực.',
              answer: '$\\ell = \\sqrt{\\dfrac{3GMr}{2}}$',
              solution: 'Vì xung lực theo phương tiếp tuyến ($\\vec{v} \\perp \\vec{r}$ ngay sau xung lực), mômen động lượng riêng là:\n$\\ell = r\\cdot v = r\\sqrt{\\dfrac{3GM}{2r}} = \\sqrt{\\dfrac{3GMr}{2}}$.'
            },
            {
              label: 'c',
              points: 0.25,
              prompt: 'Tìm khoảng cách xa nhất đến tâm hành tinh.',
              answer: '$r_{\\max} = 3r$',
              solution: 'Tại điểm cực viễn $r_{\\max}$, vận tốc cũng vuông góc bán kính nên $e = \\dfrac{\\ell^2}{2r_{\\max}^2} - \\dfrac{GM}{r_{\\max}}$.\nThay $e$ và $\\ell^2$: $-\\dfrac{GM}{4r} = \\dfrac{3GMr}{4r_{\\max}^2} - \\dfrac{GM}{r_{\\max}} \\iff r_{\\max}^2 - 4r\\,r_{\\max} + 3r^2 = 0$.\nGiải ra hai nghiệm $r_{\\min} = r$ và $r_{\\max} = 3r$.'
            }
          ]
        },
        {
          id: '005NC-30.1',
          code: '30.1',
          groupLabel: 'Câu 30 · Nhiệt học',
          points: 0.75,
          stem: 'Một mol khí lý tưởng đơn nguyên tử thực hiện chu trình $A(p_0, V_0) \\to B(2p_0, V_0) \\to C(p_0, 2V_0) \\to A$. Đoạn $BC$ là đường thẳng trên giản đồ $p\\text{–}V$, $CA$ đẳng áp. Cho $p_0 V_0 = 200\\text{ J}$.',
          parts: [
            {
              label: 'a',
              points: 0.25,
              prompt: 'Tính công do khí thực hiện trên $BC$.',
              answer: '$A_{BC} = 300\\text{ J}$',
              solution: 'Trên giản đồ $p\\text{–}V$, công $A_{BC}$ bằng diện tích hình thang dưới đoạn thẳng $BC$:\n$A_{BC} = \\dfrac{p_B + p_C}{2}(V_C - V_B) = \\dfrac{2p_0 + p_0}{2}(2V_0 - V_0) = \\dfrac{3}{2}p_0 V_0 = 1{,}5 \\cdot 200 = 300\\text{ J}$.'
            },
            {
              label: 'b',
              points: 0.25,
              prompt: 'Tính nhiệt lượng khí nhận trên $BC$.',
              answer: '$Q_{BC} = 300\\text{ J}$',
              solution: 'Khí đơn nguyên tử có $C_V = \\dfrac{3}{2}R$. Ta có $p_B V_B = 2p_0 V_0 = p_C V_C$, tức $T_B = T_C \\Rightarrow \\Delta U_{BC} = 0$.\nTheo Nguyên lý I: $Q_{BC} = \\Delta U_{BC} + A_{BC} = 0 + 300 = 300\\text{ J}$.'
            },
            {
              label: 'c',
              points: 0.25,
              prompt: 'Tính tổng nhiệt lượng đại số trong chu trình.',
              answer: '$Q_{\\text{ct}} = 100\\text{ J}$',
              solution: 'Chu trình đi theo chiều kim đồng hồ và kín nên $\\Delta U_{\\text{ct}} = 0 \\Rightarrow Q_{\\text{ct}} = A_{\\text{ct}}$ bằng diện tích tam giác $ABC$:\n$Q_{\\text{ct}} = \\dfrac{1}{2}(2p_0 - p_0)(2V_0 - V_0) = \\dfrac{1}{2}p_0 V_0 = 100\\text{ J}$.\n(Kiểm tra từng đoạn: $Q_{AB} = 300\\text{ J}$, $Q_{BC} = 300\\text{ J}$, $Q_{CA} = -500\\text{ J} \\Rightarrow$ tổng $100\\text{ J}$.)'
            }
          ]
        },
        {
          id: '005NC-30.2',
          code: '30.2',
          groupLabel: 'Câu 30 · Nhiệt học',
          points: 0.75,
          stem: 'Động cơ nhận $1500\\text{ J}$ từ nguồn nóng $600\\text{ K}$ và thải $900\\text{ J}$ sang nguồn lạnh $300\\text{ K}$ mỗi chu trình. Chỉ có hai nguồn trao đổi nhiệt với động cơ.',
          parts: [
            {
              label: 'a',
              points: 0.25,
              prompt: 'Tính hiệu suất thực tế.',
              answer: '$H = 40\\%$',
              solution: 'Công có ích mỗi chu trình: $A = Q_1 - Q_2\' = 1500 - 900 = 600\\text{ J}$.\nHiệu suất thực tế: $H = \\dfrac{A}{Q_1} = \\dfrac{600}{1500} = 0{,}40 = 40\\%$.'
            },
            {
              label: 'b',
              points: 0.25,
              prompt: 'Tính entropy sinh ra trong một chu trình.',
              answer: '$\\Delta S_{\\text{sinh}} = 0{,}5\\text{ J/K}$',
              solution: 'Sau một chu trình, entropy của tác nhân không đổi ($\\Delta S_{\\text{tn}} = 0$).\nEntropy sinh ra trong toàn hệ cô lập: $\\Delta S_{\\text{sinh}} = -\\dfrac{Q_1}{T_1} + \\dfrac{Q_2\'}{T_2} = -\\dfrac{1500}{600} + \\dfrac{900}{300} = -2{,}5 + 3{,}0 = 0{,}5\\text{ J/K}$.'
            },
            {
              label: 'c',
              points: 0.25,
              prompt: 'Cùng nhiệt lượng đầu vào và hai nguồn trên, động cơ thuận nghịch cho thêm bao nhiêu công?',
              answer: '$\\Delta A = 150\\text{ J}$',
              solution: 'Hiệu suất Carnot giữa $600\\text{ K}$ và $300\\text{ K}$: $H_C = 1 - \\dfrac{300}{600} = 50\\%$.\nCông của động cơ thuận nghịch: $A_C = 0{,}5 \\cdot 1500 = 750\\text{ J}$.\nPhần công tăng thêm: $\\Delta A = A_C - A = 750 - 600 = 150\\text{ J}$. (Đúng bằng $T_2\\,\\Delta S_{\\text{sinh}} = 300\\cdot 0{,}5$!)'
            }
          ]
        }
      ]
    },

    // ========================================================================
    // ĐỀ MINH HỌA SỐ 6 (MÃ ĐỀ 006NC)
    // ========================================================================
    {
      id: 'nc6',
      code: '006NC',
      title: 'Đề minh họa số 6 (006NC)',
      shortTitle: 'Đề 006NC · TN + TL',
      description: 'Đầy đủ 28 câu trắc nghiệm (7,00đ) và 2 câu tự luận / 4 ý (3,00đ) từ Đề-Minh-Họa-số-6-NC.pdf, kèm lời giải & chấm điểm 10,00.',
      recommendedMinutes: 60,
      mcqPoints: 7,
      essayPoints: 3,
      mcq: [
        mkMcq(1, 'C1', 'Sai số', 'co', '006NC',
          'Khối lượng riêng của trụ được tính từ $m, d, h$. Sai số tương đối giới hạn tương ứng là $0{,}5\\%,\\ 0{,}3\\%,\\ 0{,}4\\%$. Theo xấp xỉ bậc nhất, sai số tương đối giới hạn của khối lượng riêng bằng bao nhiêu?',
          { a: '$1{,}8\\%$', b: '$0{,}7\\%$', c: '$1{,}5\\%$', d: '$1{,}2\\%$' },
          'c',
          '$\\rho = \\dfrac{4m}{\\pi d^2 h} \\Rightarrow \\delta_\\rho = \\delta_m + 2\\delta_d + \\delta_h = 0{,}5\\% + 2\\cdot 0{,}3\\% + 0{,}4\\% = 1{,}5\\%$. Chọn C.',
          'cb'
        ),
        mkMcq(2, 'C2', 'Thứ nguyên (Cơ + Nhiệt)', 'co', '006NC',
          'Từ khối lượng riêng $\\rho$, gia tốc trọng trường $g$ và hệ số căng mặt ngoài $\\sigma$, tổ hợp nào có thứ nguyên chiều dài?',
          { a: '$\\dfrac{\\sigma}{\\rho g}$', b: '$\\sqrt{\\dfrac{\\sigma}{\\rho g}}$', c: '$\\sqrt{\\dfrac{\\rho g}{\\sigma}}$', d: '$\\dfrac{\\sigma \\rho}{g}$' },
          'b',
          'Ta có $[\\sigma] = MT^{-2}$, $[\\rho g] = (ML^{-3})(LT^{-2}) = ML^{-2}T^{-2} \\Rightarrow \\left[\\dfrac{\\sigma}{\\rho g}\\right] = L^2 \\Rightarrow \\left[\\sqrt{\\dfrac{\\sigma}{\\rho g}}\\right] = L$. Chọn B.',
          'vd'
        ),
        mkMcq(3, 'C3', 'Đại lượng đặc trưng động học', 'co', '006NC',
          'Chất điểm có $\\vec{r} = (3t,\\, 2t^2)$ trong hệ SI. Tại $t = 1\\text{ s}$, bán kính cong gần nhất với giá trị nào?',
          { a: '$10{,}42\\text{ m}$', b: '$2{,}40\\text{ m}$', c: '$6{,}25\\text{ m}$', d: '$5{,}21\\text{ m}$' },
          'a',
          'Tại $t = 1\\text{ s}$: $\\vec{v} = (3,\\,4) \\Rightarrow v = 5\\text{ m/s}$, $\\vec{a} = (0,\\,4)$. $a_n = \\dfrac{|v_x a_y - v_y a_x|}{v} = \\dfrac{12}{5} = 2{,}4\\text{ m/s}^2$. Do đó $R = \\dfrac{v^2}{a_n} = \\dfrac{25}{2{,}4} \\approx 10{,}42\\text{ m}$. Chọn A.',
          'vd'
        ),
        mkMcq(4, 'C4', 'Lý thuyết cơ học vận dụng', 'co', '006NC',
          'Hai vật có cùng vectơ vận tốc tại một thời điểm. Nếu sau đó chúng chịu cùng hợp lực không đổi khác không nhưng có khối lượng khác nhau thì kết luận nào đúng trong hệ quán tính?',
          { a: 'Chúng có cùng động lượng cuối', b: 'Độ biến thiên vận tốc bằng nhau', c: 'Độ biến thiên động lượng bằng nhau trong cùng khoảng thời gian', d: 'Chúng có cùng động năng ban đầu' },
          'c',
          'Theo định lý xung lượng – động lượng: $\\Delta\\vec{p} = \\vec{F}\\,\\Delta t$. Cùng $\\vec{F}$ và cùng $\\Delta t$ thì $\\Delta\\vec{p}$ bằng nhau, không phụ thuộc khối lượng. Chọn C.',
          'cb'
        ),
        mkMcq(5, 'C5', 'Lý thuyết động lực học chất điểm', 'co', '006NC',
          'Vật nằm yên trên mặt nêm nhẵn nghiêng lên về bên phải, trong hệ gắn với nêm đang gia tốc ngang. Để vật đứng yên tương đối, nêm phải gia tốc thế nào? Góc nghiêng là $\\alpha$.',
          { a: 'Sang phải, độ lớn $g\\cos\\alpha$', b: 'Sang phải, độ lớn $g\\tan\\alpha$', c: 'Sang trái, độ lớn $g\\sin\\alpha$', d: 'Sang trái, độ lớn $g\\tan\\alpha$' },
          'd',
          'Nêm nghiêng lên về bên phải nên phản lực $\\vec{N}$ hướng lên và sang trái. Để vật cân bằng tương đối, lực quán tính $\\vec{F}_{qt} = -m\\vec{a}$ phải hướng sang phải $\\Rightarrow \\vec{a}$ hướng sang trái, và $\\tan\\alpha = \\dfrac{F_{qt}}{mg} = \\dfrac{a}{g} \\Rightarrow a = g\\tan\\alpha$. Chọn D.',
          'vd'
        ),
        mkMcq(6, 'C6', 'Bài tập động lực học tổng hợp', 'co', '006NC',
          'Hai vật nối qua ròng rọc nhẹ, dây nhẹ không dãn. Vật $3\\text{ kg}$ trên bàn ngang có hệ số ma sát trượt $0{,}2$, vật $2\\text{ kg}$ đang đi xuống. Lấy $g = 10\\text{ m/s}^2$. Lực căng dây bằng bao nhiêu?',
          { a: '$8{,}4\\text{ N}$', b: '$20\\text{ N}$', c: '$14{,}4\\text{ N}$', d: '$11{,}6\\text{ N}$' },
          'c',
          '$f_{ms} = 0{,}2\\cdot 3\\cdot 10 = 6\\text{ N}$. Gia tốc hệ: $a = \\dfrac{20 - 6}{3 + 2} = 2{,}8\\text{ m/s}^2$. Lực căng dây: $T = m_2(g - a) = 2(10 - 2{,}8) = 14{,}4\\text{ N}$. Chọn C.',
          'vd'
        ),
        mkMcq(7, 'C7', 'Lý thuyết vận dụng — vật rắn, công, năng lượng', 'co', '006NC',
          'Hai lực song song cùng chiều, cùng độ lớn, tác dụng ở hai đầu thanh đồng chất và vuông góc thanh. Thanh tự do, ban đầu đứng yên. Ngay sau đó thanh thế nào?',
          { a: 'Khối tâm và gia tốc góc đều bằng không', b: 'Khối tâm đứng yên, gia tốc góc khác không', c: 'Thanh chỉ quay quanh một đầu', d: 'Khối tâm có gia tốc, gia tốc góc bằng không' },
          'd',
          'Tổng lực $\\sum F = 2F \\neq 0$ nên khối tâm có gia tốc $a = \\dfrac{2F}{m}$. Do tính đối xứng quanh khối tâm, hai mômen lực ngược chiều và cùng độ lớn nên $\\sum M_G = 0 \\Rightarrow \\beta = 0$. Chọn D.',
          'kho'
        ),
        mkMcq(8, 'C8', 'Khối tâm, mômen quán tính', 'co', '006NC',
          'Một thanh mảnh đồng chất khối lượng $M$, dài $L$, gắn thêm chất điểm $M$ ở một đầu. Mômen quán tính của hệ quanh trục qua khối tâm hệ, vuông góc thanh, là bao nhiêu?',
          { a: '$\\dfrac{5ML^2}{24}$', b: '$\\dfrac{7ML^2}{24}$', c: '$\\dfrac{ML^2}{6}$', d: '$\\dfrac{ML^2}{3}$' },
          'a',
          'Chọn gốc tại tâm thanh, chất điểm ở $x = \\dfrac{L}{2}$: $x_G = \\dfrac{0 + M(L/2)}{2M} = \\dfrac{L}{4}$. Áp dụng Huygens–Steiner: $I_G = \\left[\\dfrac{ML^2}{12} + M\\left(\\dfrac{L}{4}\\right)^2\\right] + M\\left(\\dfrac{L}{4}\\right)^2 = ML^2\\left(\\dfrac{1}{12} + \\dfrac{1}{8}\\right) = \\dfrac{5ML^2}{24}$. Chọn A.',
          'vd'
        ),
        mkMcq(9, 'C9', 'Chuyển động quay vật rắn', 'co', '006NC',
          'Một đĩa có mômen quán tính $I$ đang quay với tốc độ $\\omega$. Thả nhẹ một vành đồng trục có mômen quán tính $I$, ban đầu đứng yên, lên đĩa. Bỏ qua mômen ngoại lực. Nhiệt sinh ra đến khi hết trượt bằng bao nhiêu?',
          { a: '$\\dfrac{I\\omega^2}{2}$', b: '$\\dfrac{I\\omega^2}{4}$', c: '$0$', d: '$\\dfrac{I\\omega^2}{8}$' },
          'b',
          'Bảo toàn mômen động lượng: $I\\omega = 2I\\omega\' \\Rightarrow \\omega\' = \\dfrac{\\omega}{2}$. Nhiệt tỏa ra bằng độ giảm động năng: $Q = \\dfrac{1}{2}I\\omega^2 - \\dfrac{1}{2}(2I)\\left(\\dfrac{\\omega}{2}\\right)^2 = \\dfrac{I\\omega^2}{4}$. Chọn B.',
          'vd'
        ),
        mkMcq(10, 'C10', 'PT quay vật rắn phối hợp động lực học', 'co', '006NC',
          'Trụ đặc đồng chất lăn không trượt từ nghỉ xuống dốc, tâm hạ thấp $0{,}60\\text{ m}$. Lấy $g = 10\\text{ m/s}^2$. Tốc độ tâm ở chân dốc bằng bao nhiêu?',
          { a: '$\\sqrt{12}\\text{ m/s}$', b: '$\\sqrt{6}\\text{ m/s}$', c: '$\\sqrt{8}\\text{ m/s}$', d: '$2\\text{ m/s}$' },
          'c',
          'Trụ đặc có $I = \\dfrac{1}{2}mR^2$, $v = \\omega R$. Bảo toàn cơ năng: $mgh = \\dfrac{1}{2}mv^2 + \\dfrac{1}{2}I\\omega^2 = \\dfrac{3}{4}mv^2 \\Rightarrow v = \\sqrt{\\dfrac{4gh}{3}} = \\sqrt{\\dfrac{4\\cdot 10\\cdot 0{,}6}{3}} = \\sqrt{8}\\text{ m/s}$. Chọn C.',
          'kho'
        ),
        mkMcq(11, 'C11', 'Lý thuyết — vật rắn, công, năng lượng', 'co', '006NC',
          'Một vật chuyển động qua điểm tại đó hợp lực tức thời bằng không. Nhận xét nào chắc chắn đúng tại thời điểm đó?',
          { a: 'Cơ năng bảo toàn trên cả quỹ đạo', b: 'Công suất của hợp lực bằng không', c: 'Động năng bằng không', d: 'Mọi lực thành phần đều có công suất bằng không' },
          'b',
          'Công suất tức thời của hợp lực là $P = \\vec{F}_{\\text{hợp}}\\cdot\\vec{v}$. Khi $\\vec{F}_{\\text{hợp}} = \\vec{0}$ thì $P = 0$ (dù từng lực thành phần vẫn có thể sinh công bù nhau). Chọn B.',
          'vd'
        ),
        mkMcq(12, 'C12', 'Bài tập — công và năng lượng', 'co', '006NC',
          'Vật $1\\text{ kg}$ đi dọc trục $x$ trong trường thế $U(x) = 2x^2 - 4x$ (SI). Ở $x = 0$ vật có vận tốc $+2\\text{ m/s}$. Tọa độ điểm quay đầu đầu tiên là bao nhiêu?',
          { a: '$1 + \\sqrt{3}\\text{ m}$', b: '$\\sqrt{2}\\text{ m}$', c: '$2\\text{ m}$', d: '$1 + \\sqrt{2}\\text{ m}$' },
          'd',
          'Cơ năng $E = \\dfrac{1}{2}mv_0^2 + U(0) = 2 + 0 = 2\\text{ J}$. Tại điểm quay đầu, $v = 0 \\Rightarrow U(x) = E \\iff 2x^2 - 4x = 2 \\iff x^2 - 2x - 1 = 0$. Đi theo chiều dương nên nghiệm đầu tiên là $x = 1 + \\sqrt{2}\\text{ m}$. Chọn D.',
          'vd'
        ),
        mkMcq(13, 'C13', 'Trường hấp dẫn', 'co', '006NC',
          'Từ mặt hành tinh bán kính $R$, ném thẳng đứng một vật với tốc độ bằng $\\dfrac{1}{\\sqrt{2}}$ lần tốc độ thoát. Bỏ qua khí quyển và chuyển động quay của hành tinh. Độ cao cực đại so với mặt là bao nhiêu?',
          { a: '$R/2$', b: '$2R$', c: '$R$', d: '$3R$' },
          'c',
          'Tốc độ thoát $v_t = \\sqrt{\\dfrac{2GM}{R}} \\Rightarrow v = \\sqrt{\\dfrac{GM}{R}}$. Bảo toàn cơ năng: $\\dfrac{1}{2}mv^2 - \\dfrac{GMm}{R} = -\\dfrac{GMm}{r_{\\max}} \\Rightarrow -\\dfrac{GMm}{2R} = -\\dfrac{GMm}{r_{\\max}} \\Rightarrow r_{\\max} = 2R$. Độ cao $h = r_{\\max} - R = R$. Chọn C.',
          'vd'
        ),
        mkMcq(14, 'C14', 'LT thuyết ĐLHPT + Nguyên lý I', 'nhiet-lt', '006NC',
          'Một bình chứa hỗn hợp He và Ne lý tưởng đã cân bằng nhiệt. Mệnh đề nào đúng?',
          { a: 'Ne có động năng tịnh tiến trung bình lớn hơn', b: 'Áp suất riêng phần của hai loại nhất thiết bằng nhau', c: 'Hai loại phân tử có cùng động năng tịnh tiến trung bình, He có tốc độ căn quân phương lớn hơn', d: 'Hai loại có cùng tốc độ căn quân phương' },
          'c',
          'Cùng nhiệt độ $T$ thì $\\overline{w}_t = \\dfrac{3}{2}k_B T$ như nhau cho mọi khí lý tưởng. Khí He nhẹ hơn ($\\mu_{\\text{He}} < \\mu_{\\text{Ne}}$) nên $v_c = \\sqrt{\\dfrac{3RT}{\\mu}}$ lớn hơn. Chọn C.',
          'cb'
        ),
        mkMcq(15, 'C15', 'LT thuyết ĐLHPT + Nguyên lý I', 'nhiet-lt', '006NC',
          'Cùng một mẫu khí lý tưởng được đưa từ trạng thái $A$ đến $B$ theo hai đường khác nhau trong hai lần thí nghiệm. Nếu công do khí thực hiện trên đường 1 lớn hơn đường 2 một lượng $W$, nhiệt khí nhận chênh nhau thế nào?',
          { a: '$Q_1 - Q_2 = W$', b: '$Q_2 - Q_1 = W$', c: '$Q_1 - Q_2 = 2W$', d: '$Q_1 = Q_2$' },
          'a',
          'Nội năng là hàm trạng thái nên $\\Delta U_1 = \\Delta U_2 \\Rightarrow Q_1 - A_1 = Q_2 - A_2 \\Rightarrow Q_1 - Q_2 = A_1 - A_2 = W$. Chọn A.',
          'cb'
        ),
        mkMcq(16, 'C16', 'LT Nguyên lý II (dạng VD)', 'nhiet-lt', '006NC',
          'Một động cơ thực có hiệu suất bằng hiệu suất Carnot tính từ nhiệt độ hai nguồn duy nhất mà nó tiếp xúc. Kết quả nào bắt buộc đúng theo mô hình nhiệt động lực học?',
          { a: 'Nhiệt thải bằng không', b: 'Tác nhân phải là khí đơn nguyên tử', c: 'Công bằng nhiệt nhận', d: 'Entropy sinh ra mỗi chu trình bằng không' },
          'd',
          'Theo định lý Carnot, hiệu suất đạt đúng $H_C = 1 - \\dfrac{T_2}{T_1}$ khi và chỉ khi động cơ hoạt động thuận nghịch, tức entropy sinh ra mỗi chu trình $\\Delta S_{\\text{sinh}} = 0$. Chọn D.',
          'vd'
        ),
        mkMcq(17, 'C17', 'LT Nguyên lý II (dạng VD)', 'nhiet-lt', '006NC',
          'Trong một chu trình không thuận nghịch, xét cả tác nhân và môi trường tạo thành hệ cô lập. Kết luận nào đúng sau một chu trình?',
          { a: 'Entropy tác nhân về giá trị đầu, entropy môi trường tăng', b: 'Entropy toàn hệ giảm do tổn hao', c: 'Entropy tác nhân tăng, entropy môi trường không đổi', d: 'Cả hai entropy đều trở về giá trị đầu' },
          'a',
          'Entropy là hàm trạng thái nên sau 1 chu trình khép kín, tác nhân quay về giá trị đầu ($\\Delta S_{\\text{tn}} = 0$). Do không thuận nghịch nên $\\Delta S_{\\text{cô lập}} > 0 \\Rightarrow \\Delta S_{\\text{mt}} > 0$. Chọn A.',
          'cb'
        ),
        mkMcq(18, 'C18', 'PTTT khí lý tưởng & tốc độ chất khí', 'nhiet-bt', '006NC',
          'Bình cứng kín chứa số mol He và $\\text{O}_2$ bằng nhau ở cân bằng nhiệt. Thay toàn bộ He bằng cùng khối lượng $\\text{O}_2$ rồi đưa về nhiệt độ cũ. Cho $M_{\\text{He}} = 4$ và $M_{\\text{O}_2} = 32\\text{ g/mol}$. Áp suất mới bằng bao nhiêu lần ban đầu?',
          { a: '$9/8$', b: '$9/16$', c: '$1/2$', d: '$5/8$' },
          'b',
          'Ban đầu có $n$ mol He và $n$ mol $\\text{O}_2$ ($n_0 = 2n$). Khối lượng He là $4n\\text{ g}$, thay bằng $\\text{O}_2$ được $\\dfrac{4n}{32} = \\dfrac{n}{8}$ mol. Tổng mol mới: $n_1 = n + \\dfrac{n}{8} = \\dfrac{9n}{8}$. Vì $V, T$ không đổi: $\\dfrac{p_1}{p_0} = \\dfrac{9/8}{2} = \\dfrac{9}{16}$. Chọn B.',
          'vd'
        ),
        mkMcq(19, 'C19', 'Bài tập Nguyên lý I', 'nhiet-bt', '006NC',
          'Một mol khí lý tưởng đơn nguyên tử được nung đẳng tích để áp suất tăng gấp đôi từ trạng thái $(p, V)$, rồi giãn đẳng áp đến $2V$. Tổng nhiệt khí nhận là bao nhiêu?',
          { a: '$7pV/2$', b: '$9pV/2$', c: '$5pV$', d: '$13pV/2$' },
          'd',
          'Bước 1 đẳng tích $(p,V)\\to(2p,V)$: $Q_1 = \\dfrac{3}{2}(2pV - pV) = \\dfrac{3}{2}pV$. Bước 2 đẳng áp $(2p,V)\\to(2p,2V)$: $Q_2 = \\dfrac{5}{2}(4pV - 2pV) = 5pV$. Tổng: $Q = \\dfrac{13pV}{2}$. Chọn D.',
          'vd'
        ),
        mkMcq(20, 'C20', 'Bài tập Nguyên lý I', 'nhiet-bt', '006NC',
          'Một mol khí lý tưởng ban đầu ở $T, V$. Khí giãn đẳng áp đến $2V$, rồi nén đẳng nhiệt thuận nghịch về $V$. Công đại số do khí thực hiện trong hai bước bằng bao nhiêu?',
          { a: '$RT(2\\ln 2 - 1)$', b: '$RT(1 - 2\\ln 2)$', c: '$2RT\\ln 2$', d: '$RT(1 - \\ln 2)$' },
          'b',
          'Bước 1 (đẳng áp, $V\\to 2V$): $A_1 = p(2V - V) = pV = RT$, nhiệt độ cuối là $2T$. Bước 2 (đẳng nhiệt ở $2T$, $2V\\to V$): $A_2 = R(2T)\\ln\\dfrac{V}{2V} = -2RT\\ln 2$. Tổng: $A = RT(1 - 2\\ln 2)$. Chọn B.',
          'vd'
        ),
        mkMcq(21, 'C21', 'Bài tập quá trình đoạn nhiệt', 'nhiet-bt', '006NC',
          'Khí lý tưởng hai nguyên tử có $\\gamma = 1{,}4$ bị nén đoạn nhiệt thuận nghịch từ $32\\text{ L}$ còn $1\\text{ L}$, nhiệt độ đầu $300\\text{ K}$. Nhiệt độ cuối là bao nhiêu?',
          { a: '$1200\\text{ K}$', b: '$9600\\text{ K}$', c: '$600\\text{ K}$', d: '$1500\\text{ K}$' },
          'a',
          'Từ $TV^{\\gamma-1} = \\text{const}$: $T_2 = T_1\\left(\\dfrac{V_1}{V_2}\\right)^{0{,}4} = 300\\cdot 32^{2/5} = 300\\cdot 2^2 = 1200\\text{ K}$. Chọn A.',
          'kho'
        ),
        mkMcq(22, 'C22', 'Bài tập Nguyên lý II — Máy nhiệt', 'nhiet-bt', '006NC',
          'Động cơ nhận $2{,}0\\text{ kJ}$ mỗi chu trình từ nguồn $500\\text{ K}$, thải nhiệt cho nguồn $300\\text{ K}$. Nếu sinh công $0{,}90\\text{ kJ}$, đánh giá nào đúng?',
          { a: 'Có thể vì nhiệt thải dương', b: 'Không thể vì công phải bằng $0{,}80\\text{ kJ}$ với mọi động cơ', c: 'Không thể vì hiệu suất $45\\%$ vượt giới hạn $40\\%$', d: 'Có thể vì công nhỏ hơn nhiệt nhận' },
          'c',
          'Giới hạn Carnot giữa $500\\text{ K}$ và $300\\text{ K}$ là $H_C = 1 - \\dfrac{300}{500} = 40\\%$. Động cơ đề bài có $H = \\dfrac{0{,}90}{2{,}0} = 45\\% > 40\\%$, nên không thể tồn tại. Chọn C.',
          'cb'
        ),
        mkMcq(23, 'C23', 'Bài tập Nguyên lý II — Máy nhiệt', 'nhiet-bt', '006NC',
          'Một động cơ Carnot giữa $600\\text{ K}$ và $300\\text{ K}$ nhận $1200\\text{ J}$. Toàn bộ công dùng chạy máy lạnh Carnot giữa $250\\text{ K}$ và $300\\text{ K}$. Máy lạnh lấy được bao nhiêu nhiệt từ nguồn $250\\text{ K}$?',
          { a: '$1500\\text{ J}$', b: '$3000\\text{ J}$', c: '$3600\\text{ J}$', d: '$600\\text{ J}$' },
          'b',
          'Công của động cơ: $A = \\left(1 - \\dfrac{300}{600}\\right)\\cdot 1200 = 600\\text{ J}$. Hệ số làm lạnh: $\\varepsilon = \\dfrac{250}{300 - 250} = 5$. Nhiệt lấy từ nguồn lạnh: $Q_2 = \\varepsilon A = 5\\cdot 600 = 3000\\text{ J}$. Chọn B.',
          'vd'
        ),
        mkMcq(24, 'C24', 'Biến thiên Entropy', 'nhiet-bt', '006NC',
          'Một mol khí lý tưởng đơn nguyên tử chuyển từ $(T, V)$ sang $(2T, V/2)$. Độ biến thiên entropy của khí bằng bao nhiêu?',
          { a: '$\\dfrac{3R\\ln 2}{2}$', b: '$-\\dfrac{R\\ln 2}{2}$', c: '$\\dfrac{5R\\ln 2}{2}$', d: '$\\dfrac{R\\ln 2}{2}$' },
          'd',
          '$\\Delta S = C_V\\ln\\dfrac{T_2}{T_1} + R\\ln\\dfrac{V_2}{V_1} = \\dfrac{3}{2}R\\ln 2 + R\\ln\\dfrac{1}{2} = \\left(\\dfrac{3}{2} - 1\\right)R\\ln 2 = \\dfrac{R\\ln 2}{2}$. Chọn D.',
          'vd'
        ),
        mkMcq(25, 'C25', 'Khí thực / Chất lỏng', 'nhiet-bt', '006NC',
          'Hai ống mao dẫn cùng bán kính đặt trong cùng chất lỏng ở cùng nhiệt độ. Góc tiếp xúc lần lượt là $0^\\circ$ và $60^\\circ$. Tỉ số chiều cao dâng $h_1/h_2$ bằng bao nhiêu?',
          { a: '$1/2$', b: '$1$', c: '$\\sqrt{3}$', d: '$2$' },
          'd',
          'Từ $h = \\dfrac{2\\sigma\\cos\\theta}{\\rho g r}$, các yếu tố khác giống nhau nên $\\dfrac{h_1}{h_2} = \\dfrac{\\cos 0^\\circ}{\\cos 60^\\circ} = \\dfrac{1}{0{,}5} = 2$. Chọn D.',
          'cb'
        ),
        mkMcq(26, 'C26', 'Cơ học chất lưu', 'song-luu', '006NC',
          'Nước chảy ổn định trong ống lý tưởng. Đoạn hai cao hơn đoạn một $1\\text{ m}$ và có tiết diện gấp đôi. Tốc độ đoạn một là $4\\text{ m/s}$. Với $\\rho = 1000\\text{ kg/m}^3$, $g = 10\\text{ m/s}^2$, $p_2 - p_1$ bằng bao nhiêu?',
          { a: '$+4\\text{ kPa}$', b: '$-4\\text{ kPa}$', c: '$-16\\text{ kPa}$', d: '$+16\\text{ kPa}$' },
          'b',
          'Liên tục: $S_2 = 2S_1 \\Rightarrow v_2 = \\dfrac{v_1}{2} = 2\\text{ m/s}$. Bernoulli: $p_2 - p_1 = \\dfrac{1}{2}\\rho(v_1^2 - v_2^2) - \\rho g(z_2 - z_1) = 500(16 - 4) - 10000 = -4000\\text{ Pa} = -4\\text{ kPa}$. Chọn B.',
          'vd'
        ),
        mkMcq(27, 'C27', 'Dao động tắt dần / cộng hưởng', 'song-luu', '006NC',
          'Hệ cưỡng bức tuyến tính thỏa $x\'\' + 2\\beta x\' + \\omega_0^2 x = f\\cos(\\omega t)$, với $0 < \\beta \\ll \\omega_0$. Tại cùng biên độ lực, tần số góc để biên độ li độ cực đại so với $\\omega_0$ thế nào?',
          { a: 'Nhỏ hơn $\\omega_0$ và tiến gần $\\omega_0$ khi $\\beta$ giảm', b: 'Lớn hơn $\\omega_0$ và tăng khi $\\beta$ giảm', c: 'Luôn bằng $\\omega_0$ với mọi $\\beta$', d: 'Bằng $\\beta$ khi $\\beta$ rất nhỏ' },
          'a',
          'Đỉnh cộng hưởng li độ nằm tại $\\omega_{\\text{ch}} = \\sqrt{\\omega_0^2 - 2\\beta^2} < \\omega_0$. Khi giảm hệ số tắt dần $\\beta$, $\\omega_{\\text{ch}}$ tiến gần $\\omega_0$. Chọn A.',
          'vd'
        ),
        mkMcq(28, 'C28', 'Hiệu ứng Doppler', 'song-luu', '006NC',
          'Máy phát và thu âm đứng yên cạnh nhau. Một tấm phản xạ tiến thẳng về máy với tốc độ $10\\text{ m/s}$. Không khí đứng yên, $c = 340\\text{ m/s}$, tần số phát $660\\text{ Hz}$. Tần số âm phản xạ máy thu được bằng bao nhiêu?',
          { a: '$700\\text{ Hz}$', b: '$640\\text{ Hz}$', c: '$680\\text{ Hz}$', d: '$620\\text{ Hz}$' },
          'a',
          'Doppler kép: tấm chắn nhận $f_1 = f\\dfrac{c + v}{c}$, rồi phản xạ về máy thu $f_2 = f_1\\dfrac{c}{c - v} = f\\dfrac{c + v}{c - v} = 660\\cdot\\dfrac{350}{330} = 700\\text{ Hz}$. Chọn A.',
          'vd'
        )
      ],
      essays: [
        {
          id: '006NC-29.1',
          code: '29.1',
          groupLabel: 'Câu 29 · Cơ học',
          points: 0.75,
          stem: 'Một bánh xe bán kính $0{,}25\\text{ m}$ lăn không trượt trên sàn ngang. Khi bắt đầu hãm, tâm xe có tốc độ $4\\text{ m/s}$. Tâm chậm dần đều và đi thêm $4\\text{ m}$ rồi dừng. Xét trong hệ quy chiếu mặt sàn.',
          parts: [
            {
              label: 'a',
              points: 0.25,
              prompt: 'Tính độ lớn gia tốc góc khi hãm.',
              answer: '$|\\beta| = 8\\text{ rad/s}^2$',
              solution: 'Từ $v^2 - v_0^2 = 2a_G s \\Rightarrow 0 - 4^2 = 2a_G\\cdot 4 \\Rightarrow a_G = -2\\text{ m/s}^2$.\nVì bánh xe lăn không trượt nên độ lớn gia tốc góc: $|\\beta| = \\dfrac{|a_G|}{R} = \\dfrac{2}{0{,}25} = 8\\text{ rad/s}^2$.'
            },
            {
              label: 'b',
              points: 0.25,
              prompt: 'Tính góc bánh xe quay trong giây đầu khi hãm.',
              answer: '$\\varphi = 12\\text{ rad}$',
              solution: 'Tốc độ góc ban đầu: $\\omega_0 = \\dfrac{v_0}{R} = \\dfrac{4}{0{,}25} = 16\\text{ rad/s}$.\nGóc quay trong $t = 1\\text{ s}$ đầu: $\\varphi = \\omega_0 t + \\dfrac{1}{2}\\beta t^2 = 16\\cdot 1 - \\dfrac{1}{2}\\cdot 8\\cdot 1^2 = 12\\text{ rad}$.'
            },
            {
              label: 'c',
              points: 0.25,
              prompt: 'Tính độ lớn gia tốc của điểm trên vành đang tiếp xúc sàn ở cuối giây đầu.',
              answer: '$a_P = 16\\text{ m/s}^2$ (hướng thẳng đứng lên trên)',
              solution: 'Tại $t = 1\\text{ s}$: $v_G(1) = 4 - 2\\cdot 1 = 2\\text{ m/s} \\Rightarrow \\omega(1) = \\dfrac{2}{0{,}25} = 8\\text{ rad/s}$.\nĐiểm tiếp xúc $P$ có $\\vec{a}_P = \\vec{a}_G + \\vec{a}_{t,P/G} + \\vec{a}_{n,P/G}$.\nTheo phương ngang, $\\vec{a}_{t,P/G}$ có độ lớn $\\beta R = 2\\text{ m/s}^2$ ngược chiều $\\vec{a}_G$ nên triệt tiêu nhau. Chỉ còn gia tốc hướng tâm hướng lên: $a_P = \\omega^2 R = 8^2 \\cdot 0{,}25 = 16\\text{ m/s}^2$.'
            }
          ]
        },
        {
          id: '006NC-29.2',
          code: '29.2',
          groupLabel: 'Câu 29 · Cơ học',
          points: 0.75,
          stem: 'Vật $1\\text{ kg}$ trượt từ nghỉ từ độ cao $1{,}2\\text{ m}$ trên dốc nhẵn, đến đoạn ngang nhám và chạm ngay vào lò xo nhẹ chưa biến dạng, $k = 100\\text{ N/m}$. Ma sát trượt trên đoạn ngang là $2\\text{ N}$. Lấy $g = 10\\text{ m/s}^2$.',
          parts: [
            {
              label: 'a',
              points: 0.25,
              prompt: 'Tính động năng ngay khi chạm lò xo.',
              answer: '$K_0 = 12\\text{ J}$',
              solution: 'Dốc nhẵn không ma sát nên bảo toàn cơ năng: $K_0 = mgh = 1\\cdot 10\\cdot 1{,}2 = 12\\text{ J}$.'
            },
            {
              label: 'b',
              points: 0.25,
              prompt: 'Tìm độ nén lớn nhất.',
              answer: '$x_{\\max} = \\dfrac{-1 + \\sqrt{601}}{50} \\approx 0{,}47\\text{ m}$',
              solution: 'Định lý biến thiên cơ năng khi nén lò xo một đoạn $x$ rồi dừng:\n$0 - K_0 = -\\dfrac{1}{2}kx^2 - f_{ms}x \\iff 50x^2 + 2x - 12 = 0 \\iff 25x^2 + x - 6 = 0$.\nLấy nghiệm dương: $x_{\\max} = \\dfrac{-1 + \\sqrt{1 + 600}}{50} \\approx 0{,}470\\text{ m}$.'
            },
            {
              label: 'c',
              points: 0.25,
              prompt: 'Tính tốc độ khi lò xo trở lại chiều dài tự nhiên, giả sử vật trượt ngược ngay sau khi dừng.',
              answer: '$v \\approx 4{,}50\\text{ m/s}$',
              solution: 'Khi nén đến $x_{\\max}$, lực đàn hồi $kx_{\\max} \\approx 47\\text{ N} > f_{ms}$ nên vật bật ngược lại.\nÁp dụng định lý động năng cho cả quá trình nén và đẩy về vị trí lò xo không biến dạng:\n$\\dfrac{1}{2}mv^2 - K_0 = -2 f_{ms} x_{\\max} \\Rightarrow \\dfrac{1}{2}v^2 = 12 - 4\\cdot 0{,}4703 \\approx 10{,}12\\text{ J} \\Rightarrow v \\approx 4{,}50\\text{ m/s}$.'
            }
          ]
        },
        {
          id: '006NC-30.1',
          code: '30.1',
          groupLabel: 'Câu 30 · Nhiệt học',
          points: 0.75,
          stem: 'Một mol khí lý tưởng đơn nguyên tử ở $300\\text{ K}$ được nén đoạn nhiệt thuận nghịch từ $8\\text{ L}$ xuống $1\\text{ L}$, rồi làm lạnh đẳng tích về $300\\text{ K}$. Lấy $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$.',
          parts: [
            {
              label: 'a',
              points: 0.25,
              prompt: 'Tìm nhiệt độ cuối giai đoạn nén.',
              answer: '$T_2 = 1200\\text{ K}$',
              solution: 'Khí đơn nguyên tử có $\\gamma = \\dfrac{5}{3} \\Rightarrow \\gamma - 1 = \\dfrac{2}{3}$.\nQuá trình đoạn nhiệt thuận nghịch: $T_2 = T_1\\left(\\dfrac{V_1}{V_2}\\right)^{\\gamma-1} = 300\\cdot\\left(\\dfrac{8}{1}\\right)^{2/3} = 300\\cdot 4 = 1200\\text{ K}$.'
            },
            {
              label: 'b',
              points: 0.25,
              prompt: 'Tính công ngoại lực thực hiện lên khí trong giai đoạn nén.',
              answer: '$A_{\\text{ng}} = 11\\,218{,}5\\text{ J} \\approx 11{,}22\\text{ kJ}$',
              solution: 'Đoạn nhiệt có $Q_1 = 0$, nên công ngoại lực thực hiện lên khí bằng đúng độ tăng nội năng của khí:\n$A_{\\text{ng}} = \\Delta U_1 = nC_V(T_2 - T_1) = 1\\cdot\\dfrac{3}{2}\\cdot 8{,}31\\cdot(1200 - 300) = 11\\,218{,}5\\text{ J}$.'
            },
            {
              label: 'c',
              points: 0.25,
              prompt: 'Tìm nhiệt lượng đại số khí nhận trong cả hai giai đoạn.',
              answer: '$Q = -11\\,218{,}5\\text{ J} \\approx -11{,}22\\text{ kJ}$',
              solution: 'Giai đoạn 1 đoạn nhiệt: $Q_1 = 0$.\nGiai đoạn 2 làm lạnh đẳng tích từ $1200\\text{ K}$ về $300\\text{ K}$: $Q_2 = nC_V(T_3 - T_2) = \\dfrac{3}{2}\\cdot 8{,}31\\cdot(300 - 1200) = -11\\,218{,}5\\text{ J}$.\nTổng nhiệt lượng đại số khí nhận: $Q = Q_1 + Q_2 = -11\\,218{,}5\\text{ J}$ (tức khí tỏa ra $11{,}22\\text{ kJ}$).'
            }
          ]
        },
        {
          id: '006NC-30.2',
          code: '30.2',
          groupLabel: 'Câu 30 · Nhiệt học',
          points: 0.75,
          stem: 'Hai khối kim loại có nhiệt dung không đổi $C_1 = 200\\text{ J/K}$ và $C_2 = 100\\text{ J/K}$, ban đầu ở $400\\text{ K}$ và $250\\text{ K}$. Cho tiếp xúc trực tiếp trong hộp cách nhiệt. Bỏ qua nhiệt dung hộp.',
          parts: [
            {
              label: 'a',
              points: 0.25,
              prompt: 'Tìm nhiệt độ cân bằng.',
              answer: '$T_{cb} = 350\\text{ K}$',
              solution: 'Bảo toàn nhiệt lượng (hộp cách nhiệt): $C_1(T_1 - T_{cb}) = C_2(T_{cb} - T_2)$.\nSuy ra $T_{cb} = \\dfrac{C_1 T_1 + C_2 T_2}{C_1 + C_2} = \\dfrac{200\\cdot 400 + 100\\cdot 250}{200 + 100} = \\dfrac{105\\,000}{300} = 350\\text{ K}$.'
            },
            {
              label: 'b',
              points: 0.25,
              prompt: 'Tính độ biến thiên entropy của khối ban đầu nóng.',
              answer: '$\\Delta S_1 \\approx -26{,}71\\text{ J/K}$',
              solution: '$\\Delta S_1 = \\int_{400}^{350} \\dfrac{C_1\\,dT}{T} = C_1\\ln\\dfrac{T_{cb}}{T_1} = 200\\ln\\dfrac{350}{400} = 200\\ln(0{,}875) \\approx -26{,}71\\text{ J/K}$.'
            },
            {
              label: 'c',
              points: 0.25,
              prompt: 'Tính entropy sinh ra và kết luận về tính thuận nghịch.',
              answer: '$\\Delta S_{\\text{sinh}} \\approx 6{,}94\\text{ J/K}$ (không thuận nghịch)',
              solution: 'Độ biến thiên entropy khối lạnh: $\\Delta S_2 = C_2\\ln\\dfrac{T_{cb}}{T_2} = 100\\ln\\dfrac{350}{250} = 100\\ln(1{,}4) \\approx +33{,}65\\text{ J/K}$.\nEntropy sinh ra của hệ cô lập: $\\Delta S_{\\text{sinh}} = \\Delta S_1 + \\Delta S_2 = -26{,}71 + 33{,}65 \\approx +6{,}94\\text{ J/K} > 0$.\nKết luận: quá trình truyền nhiệt trực tiếp là **không thuận nghịch**.'
            }
          ]
        }
      ]
    }
  ];
})();
