/* ==========================================================================
   Vật lý 1 — Cấu trúc đề thi chính thức (28 câu trắc nghiệm × 0,25đ = 7,00đ)
   Nguồn: cau-truc-de-thi-VL1.md (Bản chính — hợp nhất)
   Khớp chính xác 20 Chủ đề từ file PDF + 5 nhóm bổ sung Đề Minh Họa
   ========================================================================== */
(function () {
  'use strict';

  window.VL1_BLUEPRINT = [
    // --- Cơ học cơ bản (C1–C13 · 13 câu × 0,25đ = 3,25đ) ---
    {
      slot: 'C1',
      label: 'Sai số',
      group: 'co',
      points: 0.25,
      preferredTopics: ['bo-sung-c1'],
      isHard: false,
      supplementOnly: true
    },
    {
      slot: 'C2',
      label: 'Thứ nguyên (Cơ + Nhiệt)',
      group: 'co',
      points: 0.25,
      preferredTopics: ['bo-sung-c2'],
      isHard: false,
      supplementOnly: true
    },
    {
      slot: 'C3',
      label: 'Đại lượng đặc trưng động học (quỹ đạo, v, a, x)',
      group: 'co',
      points: 0.25,
      preferredTopics: ['1', '2', '3'],
      isHard: false,
      supplementOnly: false
    },
    {
      slot: 'C4',
      label: 'Lý thuyết cơ học vận dụng — động học, động lực học chất điểm',
      group: 'co',
      points: 0.25,
      preferredTopics: ['1', '2', '3', '4', '5'],
      isHard: false,
      supplementOnly: false
    },
    {
      slot: 'C5',
      label: 'Lý thuyết cơ học vận dụng — động lực học chất điểm & định luật bảo toàn',
      group: 'co',
      points: 0.25,
      preferredTopics: ['5', '6', '7'],
      isHard: false,
      supplementOnly: false
    },
    {
      slot: 'C6',
      label: 'Bài tập động lực học tổng hợp (cơ hệ)',
      group: 'co',
      points: 0.25,
      preferredTopics: ['5', '6', '7'],
      isHard: false,
      supplementOnly: false
    },
    {
      slot: 'C7',
      label: 'Lý thuyết vận dụng — vật rắn, công, năng lượng',
      group: 'co',
      points: 0.25,
      preferredTopics: ['9', '10', '11', '12', '13', '14'],
      isHard: true,
      supplementOnly: false
    },
    {
      slot: 'C8',
      label: 'Khối tâm, mô men quán tính (định lý Huygens)',
      group: 'co',
      points: 0.25,
      preferredTopics: ['8', '10'],
      isHard: false,
      supplementOnly: false
    },
    {
      slot: 'C9',
      label: 'Phương trình chuyển động quay của vật rắn',
      group: 'co',
      points: 0.25,
      preferredTopics: ['9', '11', '12'],
      isHard: false,
      supplementOnly: false
    },
    {
      slot: 'C10',
      label: 'PT quay của vật rắn phối hợp động lực học (ròng rọc / cơ hệ có khối lượng)',
      group: 'co',
      points: 0.25,
      preferredTopics: ['11', '12'],
      isHard: true,
      supplementOnly: false
    },
    {
      slot: 'C11',
      label: 'Lý thuyết — vật rắn, công, năng lượng',
      group: 'co',
      points: 0.25,
      preferredTopics: ['9', '11', '12', '13', '14'],
      isHard: false,
      supplementOnly: false
    },
    {
      slot: 'C12',
      label: 'Bài tập — công và năng lượng (động năng vật rắn quay)',
      group: 'co',
      points: 0.25,
      preferredTopics: ['13', '14', '16'],
      isHard: false,
      supplementOnly: false
    },
    {
      slot: 'C13',
      label: 'Trường hấp dẫn (gia tốc theo độ cao/sâu, vận tốc vũ trụ)',
      group: 'co',
      points: 0.25,
      preferredTopics: ['15'],
      isHard: false,
      supplementOnly: false
    },

    // --- Nhiệt học — Lý thuyết (C14–C17 · 4 câu × 0,25đ = 1,00đ) ---
    {
      slot: 'C14',
      label: 'Lý thuyết — Thuyết động lực học phân tử + Nguyên lý I',
      group: 'nhiet-lt',
      points: 0.25,
      preferredTopics: ['18', '19'],
      isHard: false,
      supplementOnly: false
    },
    {
      slot: 'C15',
      label: 'Lý thuyết — Nguyên lý I nhiệt động lực học',
      group: 'nhiet-lt',
      points: 0.25,
      preferredTopics: ['18', '19'],
      isHard: false,
      supplementOnly: false
    },
    {
      slot: 'C16',
      label: 'Lý thuyết — Nguyên lý II (Entropy, Carnot, máy nhiệt)',
      group: 'nhiet-lt',
      points: 0.25,
      preferredTopics: ['20'],
      isHard: false,
      supplementOnly: false
    },
    {
      slot: 'C17',
      label: 'Lý thuyết — Nguyên lý II dạng vận dụng',
      group: 'nhiet-lt',
      points: 0.25,
      preferredTopics: ['20'],
      isHard: false,
      supplementOnly: false
    },

    // --- Nhiệt học — Bài tập & tổng hợp (C18–C25 · 8 câu × 0,25đ = 2,00đ) ---
    {
      slot: 'C18',
      label: 'Bài tập — Phương trình trạng thái khí lí tưởng & các loại tốc độ chất khí',
      group: 'nhiet-bt',
      points: 0.25,
      preferredTopics: ['18'],
      isHard: false,
      supplementOnly: false
    },
    {
      slot: 'C19',
      label: 'Bài tập Nguyên lý I — quá trình nhiệt động cơ bản (đẳng áp / đẳng tích / đẳng nhiệt)',
      group: 'nhiet-bt',
      points: 0.25,
      preferredTopics: ['19'],
      isHard: false,
      supplementOnly: false
    },
    {
      slot: 'C20',
      label: 'Bài tập Nguyên lý I — phối hợp 2 quá trình cơ bản',
      group: 'nhiet-bt',
      points: 0.25,
      preferredTopics: ['19'],
      isHard: false,
      supplementOnly: false
    },
    {
      slot: 'C21',
      label: 'Bài tập — Quá trình đoạn nhiệt',
      group: 'nhiet-bt',
      points: 0.25,
      preferredTopics: ['19'],
      isHard: true,
      supplementOnly: false
    },
    {
      slot: 'C22',
      label: 'Bài tập Nguyên lý II — Máy nhiệt (động cơ nhiệt)',
      group: 'nhiet-bt',
      points: 0.25,
      preferredTopics: ['20'],
      isHard: false,
      supplementOnly: false
    },
    {
      slot: 'C23',
      label: 'Bài tập Nguyên lý II — Máy nhiệt (máy lạnh / chu trình Carnot)',
      group: 'nhiet-bt',
      points: 0.25,
      preferredTopics: ['20'],
      isHard: false,
      supplementOnly: false
    },
    {
      slot: 'C24',
      label: 'Biến thiên Entropy — tính ΔS (2 quá trình liên tục / nối tiếp)',
      group: 'nhiet-bt',
      points: 0.25,
      preferredTopics: ['20'],
      isHard: false,
      supplementOnly: false
    },
    {
      slot: 'C25',
      label: 'Khí thực / chất lỏng (thông số tới hạn, nhiệt, nội áp, chia tách giọt, mao dẫn)',
      group: 'nhiet-bt',
      points: 0.25,
      preferredTopics: ['bo-sung-c25'],
      isHard: false,
      supplementOnly: true
    },

    // --- Chất lưu & Dao động – Sóng (C26–C28 · 3 câu × 0,25đ = 0,75đ) ---
    {
      slot: 'C26',
      label: 'Cơ học chất lưu',
      group: 'chat-luu-song',
      points: 0.25,
      preferredTopics: ['17'],
      isHard: false,
      supplementOnly: false
    },
    {
      slot: 'C27',
      label: 'Dao động tắt dần / hiện tượng cộng hưởng',
      group: 'chat-luu-song',
      points: 0.25,
      preferredTopics: ['bo-sung-c27'],
      isHard: false,
      supplementOnly: true
    },
    {
      slot: 'C28',
      label: 'Hiệu ứng Doppler',
      group: 'chat-luu-song',
      points: 0.25,
      preferredTopics: ['bo-sung-c28'],
      isHard: false,
      supplementOnly: true
    }
  ];
})();
