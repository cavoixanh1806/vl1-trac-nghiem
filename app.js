/* ==========================================================================
   Vật lý 1 — Trắc nghiệm Cơ & Nhiệt · Application Logic
   Zero-dependency vanilla ES6+, works identically on file:// and http://
   ========================================================================== */
(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. Constants & Fallback 28-Slot Blueprint (from cau-truc-de-thi-VL1.md)
  // --------------------------------------------------------------------------

  const REAL_STORAGE_KEY = 'vl1_study_v1';
  const DEMO_STORAGE_KEY = 'vl1_study_demo_v1';

  const EXAM_SECTIONS = [
    { id: 'co', label: 'Cơ học (C1\u2011C13)', shortLabel: 'Cơ học', min: 1, max: 13, count: 13, maxPoints: 3.25 },
    { id: 'nhiet-lt', label: 'Nhiệt học · Lý thuyết (C14\u2011C17)', shortLabel: 'Nhiệt LT', min: 14, max: 17, count: 4, maxPoints: 1.0 },
    { id: 'nhiet-bt', label: 'Nhiệt học · Bài tập (C18\u2011C25)', shortLabel: 'Nhiệt BT', min: 18, max: 25, count: 8, maxPoints: 2.0 },
    { id: 'chat-luu-song', label: 'Chất lưu & Sóng (C26\u2011C28)', shortLabel: 'Chất lưu & Sóng', min: 26, max: 28, count: 3, maxPoints: 0.75 }
  ];

  const DEFAULT_BLUEPRINT = [
    { slot: 'C1', label: 'Sai số', group: 'co', points: 0.25, preferredTopics: ['bo-sung-c1'], isHard: false, supplementOnly: true },
    { slot: 'C2', label: 'Thứ nguyên (Cơ + Nhiệt)', group: 'co', points: 0.25, preferredTopics: ['bo-sung-c2'], isHard: false, supplementOnly: true },
    { slot: 'C3', label: 'Đại lượng đặc trưng động học (x, v, a, quỹ đạo)', group: 'co', points: 0.25, preferredTopics: ['1', '2', '3'], isHard: false, supplementOnly: false },
    { slot: 'C4', label: 'Lý thuyết cơ học vận dụng (động học, ĐLH)', group: 'co', points: 0.25, preferredTopics: ['1', '2', '3', '4', '5'], isHard: false, supplementOnly: false },
    { slot: 'C5', label: 'Lý thuyết cơ học vận dụng (động lực học chất điểm)', group: 'co', points: 0.25, preferredTopics: ['4', '5', '6', '7'], isHard: false, supplementOnly: false },
    { slot: 'C6', label: 'Bài tập động lực học tổng hợp (cơ hệ)', group: 'co', points: 0.25, preferredTopics: ['5', '6', '7', '8'], isHard: false, supplementOnly: false },
    { slot: 'C7', label: 'Lý thuyết vận dụng vật rắn, công, năng lượng', group: 'co', points: 0.25, preferredTopics: ['9', '10', '11', '12', '13', '14'], isHard: true, supplementOnly: false },
    { slot: 'C8', label: 'Khối tâm, mô men quán tính (định lý Huygens)', group: 'co', points: 0.25, preferredTopics: ['9', '10', '11'], isHard: false, supplementOnly: false },
    { slot: 'C9', label: 'Phương trình chuyển động quay của vật rắn', group: 'co', points: 0.25, preferredTopics: ['10', '11', '12'], isHard: false, supplementOnly: false },
    { slot: 'C10', label: 'PT quay vật rắn phối hợp động lực học', group: 'co', points: 0.25, preferredTopics: ['10', '11', '12'], isHard: true, supplementOnly: false },
    { slot: 'C11', label: 'Lý thuyết vật rắn, công, năng lượng', group: 'co', points: 0.25, preferredTopics: ['12', '13', '14'], isHard: false, supplementOnly: false },
    { slot: 'C12', label: 'Bài tập công & năng lượng (động năng vật rắn quay)', group: 'co', points: 0.25, preferredTopics: ['13', '14', '15'], isHard: false, supplementOnly: false },
    { slot: 'C13', label: 'Trường hấp dẫn (g theo độ cao/sâu, vận tốc vũ trụ)', group: 'co', points: 0.25, preferredTopics: ['15', '16'], isHard: false, supplementOnly: false },
    { slot: 'C14', label: 'Lý thuyết Thuyết động lực học phân tử + Nguyên lý I', group: 'nhiet-lt', points: 0.25, preferredTopics: ['18', '19'], isHard: false, supplementOnly: false },
    { slot: 'C15', label: 'Lý thuyết Nguyên lý I nhiệt động lực học', group: 'nhiet-lt', points: 0.25, preferredTopics: ['18', '19'], isHard: false, supplementOnly: false },
    { slot: 'C16', label: 'Lý thuyết Nguyên lý II (Entropy, Carnot, máy nhiệt)', group: 'nhiet-lt', points: 0.25, preferredTopics: ['20'], isHard: false, supplementOnly: false },
    { slot: 'C17', label: 'Lý thuyết Nguyên lý II dạng vận dụng', group: 'nhiet-lt', points: 0.25, preferredTopics: ['20'], isHard: false, supplementOnly: false },
    { slot: 'C18', label: 'PT trạng thái khí lý tưởng & các loại tốc độ khí', group: 'nhiet-bt', points: 0.25, preferredTopics: ['18'], isHard: false, supplementOnly: false },
    { slot: 'C19', label: 'Bài tập Nguyên lý I — quá trình nhiệt động cơ bản', group: 'nhiet-bt', points: 0.25, preferredTopics: ['19'], isHard: false, supplementOnly: false },
    { slot: 'C20', label: 'Bài tập Nguyên lý I — phối hợp quá trình đẳng áp/tích/nhiệt', group: 'nhiet-bt', points: 0.25, preferredTopics: ['19'], isHard: false, supplementOnly: false },
    { slot: 'C21', label: 'Bài tập quá trình đoạn nhiệt', group: 'nhiet-bt', points: 0.25, preferredTopics: ['19'], isHard: true, supplementOnly: false },
    { slot: 'C22', label: 'Bài tập Nguyên lý II — động cơ nhiệt', group: 'nhiet-bt', points: 0.25, preferredTopics: ['20'], isHard: false, supplementOnly: false },
    { slot: 'C23', label: 'Bài tập Nguyên lý II — máy lạnh / chu trình Carnot', group: 'nhiet-bt', points: 0.25, preferredTopics: ['20'], isHard: false, supplementOnly: false },
    { slot: 'C24', label: 'Biến thiên Entropy ΔS (2 quá trình liên tục)', group: 'nhiet-bt', points: 0.25, preferredTopics: ['20'], isHard: false, supplementOnly: false },
    { slot: 'C25', label: 'Khí thực / chất lỏng (thông số tới hạn, mao dẫn, nội áp)', group: 'nhiet-bt', points: 0.25, preferredTopics: ['bo-sung-c25'], isHard: false, supplementOnly: true },
    { slot: 'C26', label: 'Cơ học chất lưu', group: 'chat-luu-song', points: 0.25, preferredTopics: ['17'], isHard: false, supplementOnly: false },
    { slot: 'C27', label: 'Dao động tắt dần / hiện tượng cộng hưởng', group: 'chat-luu-song', points: 0.25, preferredTopics: ['bo-sung-c27'], isHard: false, supplementOnly: true },
    { slot: 'C28', label: 'Hiệu ứng Doppler', group: 'chat-luu-song', points: 0.25, preferredTopics: ['bo-sung-c28'], isHard: false, supplementOnly: true }
  ];

  const GROUP_META = [
    { id: 'co', label: 'Cơ học (Chủ đề 1–16)' },
    { id: 'nhiet', label: 'Chất lưu & Nhiệt học (Chủ đề 17–20)' },
    { id: 'bo-sung', label: 'Bổ sung chuẩn đề (C1, C2, C25, C27, C28)' }
  ];

  const OPTION_KEYS = ['a', 'b', 'c', 'd'];

  // Consistent 1.75px stroke inline SVG icons
  const ICONS = {
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>',
    cross: '<svg viewBox="0 0 24 24" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>',
    bookmark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>',
    flag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path><line x1="4" y1="22" x2="4" y2="15"></line></svg>',
    reset: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"></path><path d="M3 3v5h5"></path></svg>',
    plus: '<span class="plus-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"></line><line class="plus-bar-v" x1="12" y1="5" x2="12" y2="19"></line></svg></span>',
    chevronLeft: '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>',
    chevronRight: '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15.5 14"></polyline></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>',
    refresh: '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path></svg>',
    alert: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><line x1="12" y1="8" x2="12" y2="12.5"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="20" y1="20" x2="16.2" y2="16.2"></line></svg>',
    inbox: '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"></polyline><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path></svg>',
    eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"></path><circle cx="12" cy="12" r="2.75"></circle></svg>'
  };

  // --------------------------------------------------------------------------
  // 2. Application State
  // --------------------------------------------------------------------------

  const state = {
    isDemo: false,
    storageKey: REAL_STORAGE_KEY,

    topics: [],
    topicMap: new Map(),
    questions: [],
    questionMap: new Map(),
    blueprint: [],
    fullExams: [],
    fullExamMap: new Map(),

    mode: 'practice', // 'practice' | 'exam'

    // Persisted user data
    answers: {},      // { [questionId]: 'a'|'b'|'c'|'d' }
    bookmarks: {},    // { [questionId]: true }
    recentExamIds: [],
    examHistory: [],
    prefs: {
      pageSize: 20,
      examMode: 'full',   // 'full' | 'pdf20'
      examMinutes: 45,    // 30 | 45 | 60 | 0
      examView: 'all',    // 'all' | 'single'
      practiceMapOpen: false
    },

    // Practice transient state
    practice: {
      selectedTopic: 'all',
      filter: 'all',       // 'all' | 'unanswered' | 'wrong' | 'bookmarked'
      search: '',
      page: 1,
      openSolutions: new Set(),
      sidebarOpen: false,
      mapScope: 'auto',    // 'auto' | 'page' | 'all'
      mapCurrentId: null
    },

    // Mock exam transient state
    exam: {
      phase: 'setup',      // 'setup' | 'active' | 'review'
      mode: 'full',        // 'full' | 'pdf20' | 'nc5' | 'nc6'
      minutes: 45,
      view: 'all',         // 'all' | 'single'
      currentIndex: 0,
      items: [],           // [{ index, slot, slotLabel, sectionId, isHard, substituted, question }]
      essays: [],          // populated for fixed NC5/NC6 exams
      essayNotes: {},      // { [essayId]: string }
      essayScores: {},     // { ['essayId:a']: 0 | 0.25 }
      fixedExamTitle: '',
      fixedExamCode: '',
      answers: {},         // { [index]: 'a'|'b'|'c'|'d' }
      flags: {},           // { [index]: true }
      startedAt: 0,
      remainingSec: 0,
      elapsedSec: 0,
      timerId: null,
      reviewFilter: 'all', // 'all' | 'correct' | 'wrong' | 'skipped' | 'flagged'
      reviewOpenSolutions: new Set(),
      reviewOpenEssays: new Set(),
      result: null
    }
  };

  let confirmCallback = null;
  let searchDebounceId = null;

  // --------------------------------------------------------------------------
  // 3. Utilities (Escaping, Vietnamese Folding, Rich Text & KaTeX)
  // --------------------------------------------------------------------------

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function foldVietnamese(str) {
    return String(str == null ? '' : str)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function formatDecimal(num, digits) {
    const fixed = Number(num || 0).toFixed(digits == null ? 2 : digits);
    return fixed.replace('.', ',');
  }

  function formatTimeMMSS(totalSeconds) {
    const sec = Math.max(0, Math.floor(totalSeconds));
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return String(mins).padStart(2, '0') + ':' + String(rem).padStart(2, '0');
  }

  function formatDurationVi(totalSeconds) {
    const sec = Math.max(0, Math.floor(totalSeconds));
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    if (mins === 0) return rem + ' giây';
    return mins + ' phút ' + String(rem).padStart(2, '0') + ' giây';
  }

  function formatDateTimeVi(ts) {
    try {
      const d = new Date(ts);
      const dd = String(d.getDate()).padStart(2, '0');
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const hh = String(d.getHours()).padStart(2, '0');
      const mi = String(d.getMinutes()).padStart(2, '0');
      return dd + '/' + mm + '/' + d.getFullYear() + ' · ' + hh + ':' + mi;
    } catch (_) {
      return '';
    }
  }

  function getSlotNumber(slotCode) {
    const m = String(slotCode || '').match(/(\d+)/);
    return m ? parseInt(m[1], 10) : 0;
  }

  function getSectionIdForSlot(slotCode) {
    const n = getSlotNumber(slotCode);
    if (n >= 1 && n <= 13) return 'co';
    if (n >= 14 && n <= 17) return 'nhiet-lt';
    if (n >= 18 && n <= 25) return 'nhiet-bt';
    return 'chat-luu-song';
  }

  /**
   * Safely formats plain/markdown+LaTeX text into HTML paragraphs without
   * corrupting math delimiters or allowing raw HTML injection.
   */
  function formatRichText(raw, isInline) {
    if (raw == null) return '';
    const text = String(raw).replace(/\r\n?/g, '\n').trim();
    if (!text) return '';

    const tokens = [];
    const stash = function (htmlChunk) {
      const key = '\u0000M' + tokens.length + '\u0000';
      tokens.push(htmlChunk);
      return key;
    };

    // 1. Protect escaped literal dollar signs `\$` (outside math) and explicit currency
    let work = text.replace(/\\\$/g, function () {
      return stash('<span class="no-math">$</span>');
    });

    // 2. Protect KaTeX math blocks before any HTML/markdown formatting
    const mathRegex = /\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$(?:\\.|[^$\\\n])+\$/g;
    work = work.replace(mathRegex, function (match) {
      return stash(escapeHtml(match));
    });

    // 3. Protect standalone currency tokens like `$50` or `50$` left over
    work = work.replace(/\$(\d[\d.,]*)/g, function (_, digits) {
      return stash('<span class="no-math">$' + escapeHtml(digits) + '</span>');
    });

    // 4. Escape remaining prose HTML safely
    work = escapeHtml(work);

    // 5. Lightweight inline bold (**text**) and italic (*text*) outside math
    work = work.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
    work = work.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');

    // 6. Line breaks / paragraphs
    let html;
    if (isInline) {
      html = work.replace(/\n/g, '<br>');
    } else {
      const paragraphs = work.split(/\n{2,}/).filter(Boolean);
      html = paragraphs
        .map(function (p) {
          return '<p>' + p.replace(/\n/g, '<br>') + '</p>';
        })
        .join('');
    }

    // 7. Restore stashed math & currency spans
    html = html.replace(/\u0000M(\d+)\u0000/g, function (_, idx) {
      return tokens[Number(idx)] || '';
    });

    return html;
  }

  function typesetMath(element) {
    if (!element) return;
    if (typeof window.renderMathInElement !== 'function') return;
    try {
      window.renderMathInElement(element, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '\\[', right: '\\]', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false }
        ],
        throwOnError: false,
        strict: false,
        ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code'],
        ignoredClasses: ['no-math']
      });
    } catch (_) {
      // Keep raw LaTeX visible if KaTeX throws unexpectedly
    }
  }

  function checkKatexStatus() {
    const banner = document.getElementById('banner-katex-offline');
    if (!banner) return;
    if (typeof window.renderMathInElement === 'function') {
      banner.hidden = true;
      window.__vl1KatexReady = true;
    } else if (window.__vl1KatexFailed) {
      banner.hidden = false;
    }
  }

  // --------------------------------------------------------------------------
  // 4. Data Ingestion, Normalization & Deduplication
  // --------------------------------------------------------------------------

  function normalizeGroup(rawGroup, order, source) {
    const g = String(rawGroup || '').trim().toLowerCase();
    if (g === 'co' || g === 'co-hoc' || g === 'mechanics') return 'co';
    if (g === 'nhiet' || g === 'nhiet-hoc' || g === 'chat-luu' || g === 'thermo' || g === 'fluid') return 'nhiet';
    if (g === 'bo-sung' || g === 'bosung' || g === 'supplement' || g === 'de-minh-hoa') return 'bo-sung';
    if (source === 'de-minh-hoa') return 'bo-sung';
    const num = Number(order);
    if (Number.isFinite(num)) {
      if (num >= 1 && num <= 16) return 'co';
      if (num >= 17 && num <= 20) return 'nhiet';
    }
    return 'bo-sung';
  }

  function normalizeBlueprint(rawBp) {
    let list = null;
    if (Array.isArray(rawBp) && rawBp.length > 0) {
      list = rawBp;
    } else if (rawBp && Array.isArray(rawBp.slots) && rawBp.slots.length > 0) {
      list = rawBp.slots;
    }

    const sourceList = list || DEFAULT_BLUEPRINT;
    return sourceList.map(function (item, idx) {
      const fallback = DEFAULT_BLUEPRINT[idx] || {};
      const slotCode = String(item.slot || fallback.slot || ('C' + (idx + 1))).toUpperCase();
      return {
        slot: slotCode,
        order: getSlotNumber(slotCode) || (idx + 1),
        label: String(item.label || fallback.label || slotCode),
        group: String(item.group || fallback.group || getSectionIdForSlot(slotCode)),
        sectionId: getSectionIdForSlot(slotCode),
        points: Number(item.points) > 0 ? Number(item.points) : 0.25,
        preferredTopics: Array.isArray(item.preferredTopics)
          ? item.preferredTopics.map(String)
          : (fallback.preferredTopics || []),
        isHard: Boolean(item.isHard != null ? item.isHard : fallback.isHard),
        supplementOnly: Boolean(item.supplementOnly != null ? item.supplementOnly : fallback.supplementOnly)
      };
    }).sort(function (a, b) {
      return a.order - b.order;
    });
  }

  function loadAndNormalizeData() {
    state.isDemo = Boolean(window.VL1_DEMO_ACTIVE);
    state.storageKey = state.isDemo ? DEMO_STORAGE_KEY : REAL_STORAGE_KEY;
    state.blueprint = normalizeBlueprint(window.VL1_BLUEPRINT);

    const rawFullExams = Array.isArray(window.VL1_FULL_EXAMS) ? window.VL1_FULL_EXAMS : [];
    state.fullExams = rawFullExams;
    state.fullExamMap = new Map();
    rawFullExams.forEach(function (ex) {
      if (ex && ex.id) state.fullExamMap.set(ex.id, ex);
    });

    const rawData = window.VL1_DATA && typeof window.VL1_DATA === 'object'
      ? window.VL1_DATA
      : { topics: [], questions: [] };

    const rawTopics = Array.isArray(rawData.topics) ? rawData.topics : [];
    const rawQuestions = Array.isArray(rawData.questions) ? rawData.questions : [];

    // Deduplicate topics by ID
    const topicById = new Map();
    rawTopics.forEach(function (t, idx) {
      if (!t || t.id == null) return;
      const id = String(t.id).trim();
      if (!id) return;
      const order = Number.isFinite(Number(t.order)) ? Number(t.order) : (idx + 1);
      const source = t.source === 'de-minh-hoa' ? 'de-minh-hoa' : 'pdf';
      const group = normalizeGroup(t.group, order, source);
      topicById.set(id, {
        id: id,
        order: order,
        title: String(t.title || ('Chủ đề ' + id)).trim(),
        group: group,
        source: source
      });
    });

    // Deduplicate questions by ID, preferring richer entry if collision occurs
    const questionById = new Map();
    const questionOrder = [];

    rawQuestions.forEach(function (q, idx) {
      if (!q) return;
      const id = String(q.id != null ? q.id : ('Q-' + (idx + 1))).trim();
      const topicId = String(q.topicId != null ? q.topicId : 'uncategorized').trim();

      const rawOpts = q.options && typeof q.options === 'object' ? q.options : {};
      const options = {
        a: String(rawOpts.a != null ? rawOpts.a : (rawOpts.A != null ? rawOpts.A : '')),
        b: String(rawOpts.b != null ? rawOpts.b : (rawOpts.B != null ? rawOpts.B : '')),
        c: String(rawOpts.c != null ? rawOpts.c : (rawOpts.C != null ? rawOpts.C : '')),
        d: String(rawOpts.d != null ? rawOpts.d : (rawOpts.D != null ? rawOpts.D : ''))
      };

      const rawAns = String(q.answer || '').trim().toLowerCase();
      const answer = OPTION_KEYS.indexOf(rawAns) !== -1 ? rawAns : '';

      let examSlots = [];
      if (Array.isArray(q.examSlots)) {
        examSlots = q.examSlots
          .map(function (s) { return String(s || '').trim().toUpperCase(); })
          .filter(Boolean);
      } else if (typeof q.examSlots === 'string' && q.examSlots.trim()) {
        examSlots = [q.examSlots.trim().toUpperCase()];
      }

      const rawDiff = String(q.difficulty || 'cb').trim().toLowerCase();
      const difficulty = (rawDiff === 'kho' || rawDiff === 'vd' || rawDiff === 'cb') ? rawDiff : 'cb';
      const source = q.source === 'de-minh-hoa' ? 'de-minh-hoa' : 'pdf';

      let images = [];
      if (Array.isArray(q.image)) {
        images = q.image.filter(Boolean).map(String);
      } else if (typeof q.image === 'string' && q.image.trim()) {
        images = [q.image.trim()];
      }

      const stem = String(q.stem || '').trim();
      const explanation = String(q.explanation || '').trim();

      const normalized = {
        id: id,
        topicId: topicId,
        examSlots: examSlots,
        stem: stem,
        images: images,
        options: options,
        answer: answer,
        explanation: explanation,
        difficulty: difficulty,
        source: source,
        searchBlob: ''
      };

      if (questionById.has(id)) {
        const prev = questionById.get(id);
        const prevScore = (prev.answer ? 2 : 0) + (prev.explanation ? 2 : 0) + (prev.stem ? 1 : 0);
        const nextScore = (normalized.answer ? 2 : 0) + (normalized.explanation ? 2 : 0) + (normalized.stem ? 1 : 0);
        if (nextScore >= prevScore) {
          questionById.set(id, normalized);
        }
      } else {
        questionById.set(id, normalized);
        questionOrder.push(id);
      }

      // Ensure topic exists even if a shard omitted its topic metadata
      if (!topicById.has(topicId)) {
        const parsedOrder = Number(topicId.replace(/[^\d]/g, '')) || 99;
        topicById.set(topicId, {
          id: topicId,
          order: parsedOrder,
          title: source === 'de-minh-hoa' ? ('Bổ sung ' + topicId) : ('Chủ đề ' + topicId),
          group: normalizeGroup('', parsedOrder, source),
          source: source
        });
      }
    });

    // Sort topics by group order then numeric order
    const groupRank = { co: 1, nhiet: 2, 'bo-sung': 3 };
    state.topics = Array.from(topicById.values()).sort(function (a, b) {
      const ga = groupRank[a.group] || 9;
      const gb = groupRank[b.group] || 9;
      if (ga !== gb) return ga - gb;
      if (a.order !== b.order) return a.order - b.order;
      return a.title.localeCompare(b.title, 'vi');
    });

    state.topicMap = new Map();
    state.topics.forEach(function (t) {
      state.topicMap.set(t.id, t);
    });

    // Precompute folded search string for instant Vietnamese search
    state.questions = questionOrder.map(function (id) {
      const q = questionById.get(id);
      const topic = state.topicMap.get(q.topicId);
      q.group = topic ? topic.group : normalizeGroup('', 99, q.source);
      q.topicTitle = topic ? topic.title : q.topicId;
      q.searchBlob = foldVietnamese(
        [
          q.id,
          q.topicTitle,
          q.examSlots.join(' '),
          q.stem,
          q.options.a,
          q.options.b,
          q.options.c,
          q.options.d
        ].join(' ')
      );
      return q;
    });

    state.questionMap = new Map();
    state.questions.forEach(function (q) {
      state.questionMap.set(q.id, q);
    });
  }

  // --------------------------------------------------------------------------
  // 5. Persistence (localStorage under vl1_study_v1)
  // --------------------------------------------------------------------------

  function loadPersistedState() {
    try {
      const raw = window.localStorage.getItem(state.storageKey);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return;

      if (parsed.answers && typeof parsed.answers === 'object') {
        state.answers = parsed.answers;
      }
      if (parsed.bookmarks && typeof parsed.bookmarks === 'object') {
        state.bookmarks = parsed.bookmarks;
      }
      if (Array.isArray(parsed.recentExamIds)) {
        state.recentExamIds = parsed.recentExamIds.slice(0, 84);
      }
      if (Array.isArray(parsed.examHistory)) {
        state.examHistory = parsed.examHistory.slice(0, 20);
      }
      if (parsed.prefs && typeof parsed.prefs === 'object') {
        const ps = Number(parsed.prefs.pageSize);
        if (ps === 20 || ps === 30 || ps === 50) state.prefs.pageSize = ps;
        if (parsed.prefs.examMode === 'full' || parsed.prefs.examMode === 'pdf20') {
          state.prefs.examMode = parsed.prefs.examMode;
        }
        const mins = Number(parsed.prefs.examMinutes);
        if (mins === 0 || mins === 30 || mins === 45 || mins === 60) {
          state.prefs.examMinutes = mins;
        }
        if (parsed.prefs.examView === 'all' || parsed.prefs.examView === 'single') {
          state.prefs.examView = parsed.prefs.examView;
        }
      }
    } catch (_) {
      // Ignore storage errors (private mode / restricted file://)
    }

    state.exam.mode = state.prefs.examMode;
    state.exam.minutes = state.prefs.examMinutes;
    state.exam.view = state.prefs.examView;
  }

  function savePersistedState() {
    try {
      const payload = {
        answers: state.answers,
        bookmarks: state.bookmarks,
        recentExamIds: state.recentExamIds.slice(0, 84),
        examHistory: state.examHistory.slice(0, 20),
        prefs: state.prefs
      };
      window.localStorage.setItem(state.storageKey, JSON.stringify(payload));
    } catch (_) {
      // Ignore quota / security errors gracefully
    }
  }

  // --------------------------------------------------------------------------
  // 6. UI Feedback Helpers (Toast, Confirm Modal, Lightbox, Autohide Scroll)
  // --------------------------------------------------------------------------

  function showToast(message) {
    const region = document.getElementById('toast-region');
    if (!region) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = ICONS.check + '<span>' + escapeHtml(message) + '</span>';
    region.appendChild(el);

    requestAnimationFrame(function () {
      el.classList.add('is-visible');
    });

    setTimeout(function () {
      el.classList.remove('is-visible');
      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 240);
    }, 3000);
  }

  function openConfirmModal(opts) {
    const modal = document.getElementById('confirm-modal');
    const titleEl = document.getElementById('confirm-title');
    const descEl = document.getElementById('confirm-desc');
    const iconEl = document.getElementById('confirm-icon');
    const okBtn = document.getElementById('confirm-ok');
    const cancelBtn = document.getElementById('confirm-cancel');
    if (!modal) return;

    titleEl.textContent = opts.title || 'Xác nhận';
    descEl.textContent = opts.description || '';
    okBtn.textContent = opts.confirmLabel || 'Xác nhận';
    cancelBtn.textContent = opts.cancelLabel || 'Quay lại';

    iconEl.className = 'modal-icon' + (opts.variant === 'danger' ? ' is-danger' : opts.variant === 'warning' ? ' is-warning' : '');
    iconEl.innerHTML = ICONS.alert;

    okBtn.className = 'btn ' + (opts.variant === 'danger' ? 'btn-danger-ghost' : 'btn-primary');
    confirmCallback = typeof opts.onConfirm === 'function' ? opts.onConfirm : null;

    modal.hidden = false;
    requestAnimationFrame(function () {
      modal.classList.add('is-open');
      okBtn.focus();
    });
  }

  function closeConfirmModal() {
    const modal = document.getElementById('confirm-modal');
    if (!modal || modal.hidden) return;
    modal.classList.remove('is-open');
    confirmCallback = null;
    setTimeout(function () {
      if (!modal.classList.contains('is-open')) modal.hidden = true;
    }, 190);
  }

  function openLightbox(src, caption) {
    const modal = document.getElementById('lightbox-modal');
    const img = document.getElementById('lightbox-img');
    const cap = document.getElementById('lightbox-caption');
    if (!modal || !img) return;
    img.src = src;
    cap.textContent = caption || '';
    cap.hidden = !caption;
    modal.hidden = false;
    requestAnimationFrame(function () {
      modal.classList.add('is-open');
      document.getElementById('lightbox-close').focus();
    });
  }

  function closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    if (!modal || modal.hidden) return;
    modal.classList.remove('is-open');
    setTimeout(function () {
      if (!modal.classList.contains('is-open')) modal.hidden = true;
    }, 190);
  }

  function initScrollbarAutohide() {
    const timers = new WeakMap();
    document.addEventListener('scroll', function (evt) {
      const target = evt.target === document ? document.documentElement : evt.target;
      if (!target || !target.classList) return;
      target.classList.add('is-scrolling');
      const prev = timers.get(target);
      if (prev) clearTimeout(prev);
      timers.set(target, setTimeout(function () {
        target.classList.remove('is-scrolling');
      }, 700));
    }, true);
  }

  // --------------------------------------------------------------------------
  // 7. Header Status & Workspace Switching
  // --------------------------------------------------------------------------

  function renderHeaderStatus() {
    const area = document.getElementById('header-status-area');
    const sidebarBtn = document.getElementById('btn-sidebar-toggle');
    if (!area) return;

    if (sidebarBtn) {
      sidebarBtn.hidden = state.mode !== 'practice';
    }

    if (state.mode === 'exam' && state.exam.phase === 'active') {
      const answeredCount = Object.keys(state.exam.answers).length;
      const total = state.exam.items.length;
      const timerText = state.exam.minutes > 0
        ? formatTimeMMSS(state.exam.remainingSec)
        : formatTimeMMSS(state.exam.elapsedSec);
      const timerWarn = state.exam.minutes > 0 && state.exam.remainingSec <= 60
        ? ' is-urgent'
        : (state.exam.minutes > 0 && state.exam.remainingSec <= 300 ? ' is-warning' : '');

      area.innerHTML =
        '<div class="header-stat" title="Thời gian làm bài">' +
          ICONS.clock +
          '<span class="header-stat-val' + timerWarn + '" id="header-exam-timer">' + timerText + '</span>' +
        '</div>' +
        '<div class="header-stat header-desktop-only">' +
          '<span class="header-stat-label">Đã chọn</span>' +
          '<span class="header-stat-val">' + answeredCount + '/' + total + '</span>' +
        '</div>' +
        '<button type="button" class="btn btn-primary btn-sm header-desktop-only" data-action="exam-submit">Nộp bài</button>';
      return;
    }

    const totalQ = state.questions.length;
    let answeredQ = 0;
    let correctQ = 0;
    state.questions.forEach(function (q) {
      const pick = state.answers[q.id];
      if (pick) {
        answeredQ += 1;
        if (q.answer && pick === q.answer) correctQ += 1;
      }
    });

    area.innerHTML =
      '<div class="header-stat" title="Tiến độ ôn tập trên toàn bộ ngân hàng câu hỏi">' +
        '<span class="header-stat-dot" aria-hidden="true"></span>' +
        '<span class="header-stat-label">Đã làm</span>' +
        '<span class="header-stat-val">' + answeredQ + '/' + totalQ + '</span>' +
      '</div>' +
      (answeredQ > 0
        ? '<div class="header-stat" title="Số câu trả lời đúng">' +
            '<span class="header-stat-label">Đúng</span>' +
            '<span class="header-stat-val">' + correctQ + '</span>' +
          '</div>'
        : '');
  }

  function switchWorkspaceMode(nextMode) {
    if (nextMode !== 'practice' && nextMode !== 'exam') return;
    if (state.mode === nextMode) return;

    // Warn cleanly if leaving an active unfinished exam
    if (state.mode === 'exam' && state.exam.phase === 'active') {
      openConfirmModal({
        title: 'Chuyển khỏi bài thi đang làm?',
        description: 'Đồng hồ và các đáp án đã chọn vẫn được giữ nguyên nếu bạn quay lại tab Thi thử 28 câu trong phiên này.',
        confirmLabel: 'Sang Ôn tập',
        cancelLabel: 'Ở lại làm bài',
        variant: 'warning',
        onConfirm: function () {
          applyWorkspaceMode(nextMode);
        }
      });
      return;
    }

    applyWorkspaceMode(nextMode);
  }

  function applyWorkspaceMode(nextMode) {
    state.mode = nextMode;
    closeMobileSidebar();

    const practiceTab = document.getElementById('tab-practice');
    const examTab = document.getElementById('tab-exam');
    const practiceView = document.getElementById('view-practice');
    const examView = document.getElementById('view-exam');

    const isPractice = nextMode === 'practice';
    practiceTab.classList.toggle('is-active', isPractice);
    practiceTab.setAttribute('aria-selected', String(isPractice));
    examTab.classList.toggle('is-active', !isPractice);
    examTab.setAttribute('aria-selected', String(!isPractice));

    practiceView.hidden = !isPractice;
    practiceView.classList.toggle('is-active', isPractice);
    examView.hidden = isPractice;
    examView.classList.toggle('is-active', !isPractice);

    renderHeaderStatus();
    if (isPractice) {
      renderPracticeSidebar();
      renderPracticeList();
    } else {
      renderExamView();
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  // --------------------------------------------------------------------------
  // 8. Practice Mode — Sidebar, Filtering, Pagination, Cards
  // --------------------------------------------------------------------------

  function openMobileSidebar() {
    const sidebar = document.getElementById('practice-sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const btn = document.getElementById('btn-sidebar-toggle');
    if (!sidebar || !backdrop) return;
    state.practice.sidebarOpen = true;
    backdrop.hidden = false;
    requestAnimationFrame(function () {
      sidebar.classList.add('is-open');
      backdrop.classList.add('is-visible');
    });
    if (btn) btn.setAttribute('aria-expanded', 'true');
  }

  function closeMobileSidebar() {
    const sidebar = document.getElementById('practice-sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const btn = document.getElementById('btn-sidebar-toggle');
    if (!sidebar || !backdrop) return;
    state.practice.sidebarOpen = false;
    sidebar.classList.remove('is-open');
    backdrop.classList.remove('is-visible');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    setTimeout(function () {
      if (!state.practice.sidebarOpen) backdrop.hidden = true;
    }, 280);
  }

  function getQuestionsInSelectedTopic() {
    if (state.practice.selectedTopic === 'all') {
      return state.questions;
    }
    return state.questions.filter(function (q) {
      return q.topicId === state.practice.selectedTopic;
    });
  }

  function getPracticeFilteredQuestions() {
    const base = getQuestionsInSelectedTopic();
    const query = foldVietnamese(state.practice.search);

    const searchMatched = query
      ? base.filter(function (q) { return q.searchBlob.indexOf(query) !== -1; })
      : base;

    const counts = {
      all: searchMatched.length,
      unanswered: 0,
      wrong: 0,
      bookmarked: 0
    };

    searchMatched.forEach(function (q) {
      const pick = state.answers[q.id];
      if (!pick) counts.unanswered += 1;
      else if (q.answer && pick !== q.answer) counts.wrong += 1;
      if (state.bookmarks[q.id]) counts.bookmarked += 1;
    });

    const filter = state.practice.filter;
    const filtered = searchMatched.filter(function (q) {
      const pick = state.answers[q.id];
      if (filter === 'unanswered') return !pick;
      if (filter === 'wrong') return Boolean(pick && q.answer && pick !== q.answer);
      if (filter === 'bookmarked') return Boolean(state.bookmarks[q.id]);
      return true;
    });

    return {
      topicQuestions: base,
      filtered: filtered,
      counts: counts
    };
  }

  function renderPracticeSidebar() {
    const container = document.getElementById('sidebar-topic-list');
    if (!container) return;

    // Count totals & answered per topic
    const statsByTopic = new Map();
    let totalAll = state.questions.length;
    let answeredAll = 0;

    state.questions.forEach(function (q) {
      let s = statsByTopic.get(q.topicId);
      if (!s) {
        s = { total: 0, answered: 0 };
        statsByTopic.set(q.topicId, s);
      }
      s.total += 1;
      if (state.answers[q.id]) {
        s.answered += 1;
        answeredAll += 1;
      }
    });

    const pctAll = totalAll > 0 ? Math.round((answeredAll / totalAll) * 100) : 0;
    const allSelected = state.practice.selectedTopic === 'all';

    let html =
      '<div class="sidebar-group">' +
        '<button type="button" class="topic-item' + (allSelected ? ' is-selected' : '') + '" data-topic-id="all">' +
          '<div class="topic-row-top">' +
            '<span class="topic-title">Tất cả câu hỏi</span>' +
            '<span class="topic-count">' + answeredAll + '/' + totalAll + '</span>' +
          '</div>' +
          '<div class="topic-progress-track">' +
            '<div class="topic-progress-fill' + (pctAll === 100 && totalAll > 0 ? ' is-complete' : '') + '" style="width:' + pctAll + '%"></div>' +
          '</div>' +
        '</button>' +
      '</div>';

    GROUP_META.forEach(function (grp) {
      const groupTopics = state.topics.filter(function (t) { return t.group === grp.id; });
      if (groupTopics.length === 0) return;

      let groupTotal = 0;
      groupTopics.forEach(function (t) {
        const s = statsByTopic.get(t.id);
        if (s) groupTotal += s.total;
      });

      html +=
        '<div class="sidebar-group">' +
          '<div class="sidebar-group-head">' +
            '<span>' + escapeHtml(grp.label) + '</span>' +
            '<span class="sidebar-group-count">' + groupTotal + '</span>' +
          '</div>';

      groupTopics.forEach(function (t) {
        const s = statsByTopic.get(t.id) || { total: 0, answered: 0 };
        const pct = s.total > 0 ? Math.round((s.answered / s.total) * 100) : 0;
        const isSel = state.practice.selectedTopic === t.id;
        html +=
          '<button type="button" class="topic-item' + (isSel ? ' is-selected' : '') + '" data-topic-id="' + escapeHtml(t.id) + '">' +
            '<div class="topic-row-top">' +
              '<span class="topic-title">' + escapeHtml(t.title) + '</span>' +
              '<span class="topic-count">' + s.answered + '/' + s.total + '</span>' +
            '</div>' +
            '<div class="topic-progress-track">' +
              '<div class="topic-progress-fill' + (pct === 100 && s.total > 0 ? ' is-complete' : '') + '" style="width:' + pct + '%"></div>' +
            '</div>' +
          '</button>';
      });

      html += '</div>';
    });

    container.innerHTML = html;
  }

  function updatePracticeHeaderAndChips(data) {
    const titleEl = document.getElementById('practice-topic-title');
    const metaEl = document.getElementById('practice-topic-meta');
    const resetTopicBtn = document.getElementById('btn-reset-topic');
    const jumpInput = document.getElementById('quick-jump-input');

    const topicObj = state.practice.selectedTopic === 'all'
      ? null
      : state.topicMap.get(state.practice.selectedTopic);

    titleEl.textContent = topicObj ? topicObj.title : 'Tất cả câu hỏi';

    const total = data.topicQuestions.length;
    let answered = 0;
    let correct = 0;
    let wrong = 0;

    data.topicQuestions.forEach(function (q) {
      const pick = state.answers[q.id];
      if (pick) {
        answered += 1;
        if (q.answer && pick === q.answer) correct += 1;
        else if (q.answer) wrong += 1;
      }
    });

    if (total === 0) {
      metaEl.textContent = 'Chưa có câu hỏi nào trong mục này.';
    } else {
      metaEl.textContent =
        total + ' câu hỏi · Đã làm ' + answered + '/' + total +
        (answered > 0 ? (' · Đúng ' + correct + ' · Sai ' + wrong) : '');
    }

    if (resetTopicBtn) {
      resetTopicBtn.hidden = answered === 0;
    }
    if (jumpInput) {
      jumpInput.max = String(Math.max(1, data.filtered.length));
      jumpInput.placeholder = data.filtered.length > 0 ? ('1–' + data.filtered.length) : 'Tới câu #';
    }

    // Update filter chips active state & reconciled live counts
    const chipContainer = document.getElementById('practice-filter-chips');
    if (chipContainer) {
      chipContainer.querySelectorAll('.filter-chip').forEach(function (chip) {
        const key = chip.getAttribute('data-filter');
        chip.classList.toggle('is-active', key === state.practice.filter);
        const countSpan = chip.querySelector('[data-count-for]');
        if (countSpan) countSpan.textContent = String(data.counts[key] || 0);
      });
    }
  }

  function renderPaginationHtml(page, totalPages, totalItems, startIdx, endIdx, isCompact) {
    if (totalItems === 0 || totalPages <= 1) {
      if (isCompact) {
        return totalItems > 0
          ? '<span class="pagination-summary">' + totalItems + ' câu</span>'
          : '';
      }
      return '';
    }

    const summary = '<span class="pagination-summary">Hiển thị ' + (startIdx + 1) + '–' + endIdx + ' / ' + totalItems + ' câu</span>';

    if (isCompact) {
      return (
        summary +
        '<div class="pagination-controls">' +
          '<button type="button" class="page-btn" data-page="' + (page - 1) + '"' + (page <= 1 ? ' disabled' : '') + ' aria-label="Trang trước">' + ICONS.chevronLeft + '</button>' +
          '<span class="pagination-summary tabular">' + page + '/' + totalPages + '</span>' +
          '<button type="button" class="page-btn" data-page="' + (page + 1) + '"' + (page >= totalPages ? ' disabled' : '') + ' aria-label="Trang sau">' + ICONS.chevronRight + '</button>' +
        '</div>'
      );
    }

    // Full numbered pagination with clean ellipses
    const pages = [];
    for (let p = 1; p <= totalPages; p += 1) {
      if (p === 1 || p === totalPages || (p >= page - 1 && p <= page + 1)) {
        pages.push(p);
      } else if (pages[pages.length - 1] !== '...') {
        pages.push('...');
      }
    }

    let btns = '<button type="button" class="page-btn" data-page="' + (page - 1) + '"' + (page <= 1 ? ' disabled' : '') + ' aria-label="Trang trước">' + ICONS.chevronLeft + '</button>';
    pages.forEach(function (item) {
      if (item === '...') {
        btns += '<span class="page-ellipsis">…</span>';
      } else {
        btns += '<button type="button" class="page-btn' + (item === page ? ' is-current' : '') + '" data-page="' + item + '"' + (item === page ? ' aria-current="page"' : '') + '>' + item + '</button>';
      }
    });
    btns += '<button type="button" class="page-btn" data-page="' + (page + 1) + '"' + (page >= totalPages ? ' disabled' : '') + ' aria-label="Trang sau">' + ICONS.chevronRight + '</button>';

    return summary + '<div class="pagination-controls">' + btns + '</div>';
  }

  function renderDifficultyTag(difficulty) {
    if (difficulty === 'kho') return '<span class="q-tag q-tag-hard">Khó</span>';
    if (difficulty === 'vd') return '<span class="q-tag q-tag-vd">Vận dụng</span>';
    return '';
  }

  function renderFiguresHtml(images, qId) {
    if (!images || images.length === 0) return '';
    let html = '<div class="q-figures">';
    images.forEach(function (src, idx) {
      const safeSrc = escapeHtml(src);
      const caption = 'Hình minh họa câu ' + qId + (images.length > 1 ? (' (' + (idx + 1) + ')') : '');
      html +=
        '<figure class="q-figure">' +
          '<button type="button" class="q-figure-btn" data-lightbox-src="' + safeSrc + '" data-lightbox-caption="' + escapeHtml(caption) + '" aria-label="Phóng to ' + escapeHtml(caption) + '">' +
            '<img src="' + safeSrc + '" alt="' + escapeHtml(caption) + '" loading="lazy" data-fallback-img="true">' +
          '</button>' +
          '<figcaption class="q-figure-hint">Bấm vào hình để phóng to</figcaption>' +
        '</figure>';
    });
    html += '</div>';
    return html;
  }

  function renderSolutionToggleHtml(q, isOpen, toggleAttr, collapseId) {
    const answerLetter = q.answer ? q.answer.toUpperCase() : 'Chưa cập nhật';
    const explanationHtml = q.explanation
      ? formatRichText(q.explanation, false)
      : '<p>Chưa có lời giải chi tiết cho câu này.</p>';
    const sourceLabel = q.source === 'de-minh-hoa' ? 'Nguồn: Đề minh họa' : 'Nguồn: Ngân hàng 20 Chủ đề';
    const safeCollapseId = escapeHtml(collapseId);

    return (
      '<div class="solution-block">' +
        '<button type="button" class="solution-toggle" ' + toggleAttr + ' aria-expanded="' + String(isOpen) + '" aria-controls="' + safeCollapseId + '">' +
          ICONS.plus +
          '<span class="solution-toggle-label">' + (isOpen ? 'Ẩn lời giải & đáp án' : 'Xem lời giải & đáp án') + '</span>' +
        '</button>' +
        '<div id="' + safeCollapseId + '" class="solution-collapse' + (isOpen ? ' is-open' : '') + '">' +
          '<div class="solution-collapse-inner">' +
            '<div class="solution-body">' +
              '<div class="solution-answer-row">' +
                '<span class="solution-answer-pill">' + ICONS.check + 'Đáp án đúng: ' + escapeHtml(answerLetter) + '</span>' +
                '<span class="solution-source-note">' + escapeHtml(sourceLabel) + '</span>' +
              '</div>' +
              '<div class="solution-text">' + explanationHtml + '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderPracticeQuestionCard(q, displayNumber) {
    const picked = state.answers[q.id] || '';
    const isAnswered = Boolean(picked);
    const isBookmarked = Boolean(state.bookmarks[q.id]);
    const isSolutionOpen = state.practice.openSolutions.has(q.id);
    const showTopicTag = state.practice.selectedTopic === 'all';

    let tagsHtml = '';
    if (showTopicTag && q.topicTitle) {
      tagsHtml += '<span class="q-tag">' + escapeHtml(q.topicTitle) + '</span>';
    }
    if (q.examSlots && q.examSlots.length > 0) {
      const slotPreview = q.examSlots.slice(0, 2).join(', ');
      tagsHtml += '<span class="q-tag q-tag-slot" title="Tương ứng mục đề thi chuẩn">' + escapeHtml(slotPreview) + '</span>';
    }
    tagsHtml += renderDifficultyTag(q.difficulty);

    let optionsHtml = '<div class="q-options" role="group" aria-label="Các phương án trả lời câu ' + displayNumber + '">';
    OPTION_KEYS.forEach(function (key) {
      const label = key.toUpperCase();
      let cls = 'option-btn';
      let indicator = '';

      if (isAnswered) {
        if (q.answer && key === q.answer) {
          cls += ' is-correct';
          indicator = ICONS.check;
        } else if (key === picked && q.answer && picked !== q.answer) {
          cls += ' is-wrong';
          indicator = ICONS.cross;
        } else if (!q.answer && key === picked) {
          cls += ' is-selected';
        } else {
          cls += ' is-dimmed';
        }
      }

      optionsHtml +=
        '<button type="button" class="' + cls + '" data-practice-pick="' + key + '" data-qid="' + escapeHtml(q.id) + '">' +
          '<span class="option-letter">' + label + '</span>' +
          '<span class="option-text">' + formatRichText(q.options[key], true) + '</span>' +
          '<span class="option-indicator" aria-hidden="true">' + indicator + '</span>' +
        '</button>';
    });
    optionsHtml += '</div>';

    return (
      '<article class="question-card" data-card-qid="' + escapeHtml(q.id) + '" data-display-index="' + displayNumber + '">' +
        '<div class="q-header">' +
          '<div class="q-meta-left">' +
            '<span class="q-index">Câu ' + displayNumber + '</span>' +
            '<span class="q-id">' + escapeHtml(q.id) + '</span>' +
            tagsHtml +
          '</div>' +
          '<div class="q-actions">' +
            (isAnswered
              ? '<button type="button" class="q-action-btn" data-practice-reset="' + escapeHtml(q.id) + '" title="Làm lại câu này">' + ICONS.reset + '<span>Làm lại</span></button>'
              : '') +
            '<button type="button" class="q-action-btn' + (isBookmarked ? ' is-active' : '') + '" data-practice-bookmark="' + escapeHtml(q.id) + '" aria-pressed="' + String(isBookmarked) + '" title="Đánh dấu câu hỏi">' +
              ICONS.bookmark +
              '<span>' + (isBookmarked ? 'Đã lưu' : 'Đánh dấu') + '</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="q-stem">' + formatRichText(q.stem, false) + '</div>' +
        renderFiguresHtml(q.images, q.id) +
        optionsHtml +
        renderSolutionToggleHtml(q, isSolutionOpen, 'data-practice-solution="' + escapeHtml(q.id) + '"', 'sol-p-' + displayNumber) +
      '</article>'
    );
  }

  function updateTogglePageSolutionsButton(pageQuestions) {
    const btn = document.getElementById('btn-toggle-page-solutions');
    if (!btn) return;
    if (!pageQuestions || pageQuestions.length === 0) {
      btn.hidden = true;
      return;
    }
    btn.hidden = false;
    const allOpen = pageQuestions.every(function (q) {
      return state.practice.openSolutions.has(q.id);
    });
    btn.innerHTML = ICONS.eye + '<span>' + (allOpen ? 'Thu gọn lời giải trang này' : 'Mở lời giải trang này') + '</span>';
    btn.setAttribute('data-all-open', String(allOpen));
  }

  function renderPracticeList() {
    const listEl = document.getElementById('practice-question-list');
    const topPagEl = document.getElementById('practice-pagination-top');
    const botPagEl = document.getElementById('practice-pagination-bottom');
    if (!listEl) return;

    const data = getPracticeFilteredQuestions();
    updatePracticeHeaderAndChips(data);

    const totalItems = data.filtered.length;
    const pageSize = state.prefs.pageSize;
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    if (state.practice.page > totalPages) state.practice.page = totalPages;
    if (state.practice.page < 1) state.practice.page = 1;

    const startIdx = (state.practice.page - 1) * pageSize;
    const endIdx = Math.min(totalItems, startIdx + pageSize);
    const slice = data.filtered.slice(startIdx, endIdx);

    updateTogglePageSolutionsButton(slice);
    renderPracticeMap(data, startIdx, endIdx);

    if (state.questions.length === 0) {
      listEl.innerHTML =
        '<div class="empty-state">' +
          '<div class="empty-icon">' + ICONS.inbox + '</div>' +
          '<h2 class="empty-title">Chưa nạp được dữ liệu câu hỏi</h2>' +
          '<p class="empty-desc">Các tệp dữ liệu trong thư mục <code>data/</code> chưa sẵn sàng hoặc đang được tạo. Tải lại trang sau khi các tệp <code>topics-*.js</code> hoàn tất.</p>' +
        '</div>';
      topPagEl.innerHTML = '';
      botPagEl.innerHTML = '';
      return;
    }

    if (totalItems === 0) {
      const hasSearchOrFilter = Boolean(state.practice.search.trim()) || state.practice.filter !== 'all';
      listEl.innerHTML =
        '<div class="empty-state">' +
          '<div class="empty-icon">' + ICONS.search + '</div>' +
          '<h2 class="empty-title">Không có câu hỏi phù hợp</h2>' +
          '<p class="empty-desc">' +
            (hasSearchOrFilter
              ? 'Thử xóa từ khóa tìm kiếm hoặc chuyển bộ lọc về Tất cả để xem toàn bộ câu hỏi trong mục này.'
              : 'Mục này hiện chưa có câu hỏi.') +
          '</p>' +
          (hasSearchOrFilter
            ? '<div class="empty-actions"><button type="button" class="btn btn-outline btn-sm" data-action="clear-practice-filters">Xóa bộ lọc</button></div>'
            : '') +
        '</div>';
      topPagEl.innerHTML = '';
      botPagEl.innerHTML = '';
      return;
    }

    let html = '';
    slice.forEach(function (q, idx) {
      html += renderPracticeQuestionCard(q, startIdx + idx + 1);
    });
    listEl.innerHTML = html;
    attachImageFallbacks(listEl);
    typesetMath(listEl);

    topPagEl.innerHTML = renderPaginationHtml(state.practice.page, totalPages, totalItems, startIdx, endIdx, true);
    botPagEl.innerHTML = renderPaginationHtml(state.practice.page, totalPages, totalItems, startIdx, endIdx, false);
  }

  function escapeAttrSelector(val) {
    if (window.CSS && typeof window.CSS.escape === 'function') {
      return window.CSS.escape(val);
    }
    return String(val).replace(/["\\]/g, '\\$&');
  }

  function updateSinglePracticeCard(qId) {
    const q = state.questionMap.get(qId);
    const card = document.querySelector('#practice-question-list [data-card-qid="' + escapeAttrSelector(qId) + '"]');
    if (!q || !card) {
      renderPracticeList();
      return;
    }
    const displayNum = Number(card.getAttribute('data-display-index')) || 1;
    const temp = document.createElement('div');
    temp.innerHTML = renderPracticeQuestionCard(q, displayNum);
    const newCard = temp.firstElementChild;
    card.replaceWith(newCard);
    attachImageFallbacks(newCard);
    typesetMath(newCard);

    // Reconcile sidebar counts, header counts, and chip counts smoothly
    const data = getPracticeFilteredQuestions();
    updatePracticeHeaderAndChips(data);
    renderPracticeSidebar();
    renderHeaderStatus();
    const pageSize = state.prefs.pageSize;
    const startIdx = (state.practice.page - 1) * pageSize;
    const endIdx = Math.min(data.filtered.length, startIdx + pageSize);
    renderPracticeMap(data, startIdx, endIdx);
  }

  function setPracticeMapOpen(isOpen, skipSave) {
    const shell = document.querySelector('#view-practice .practice-shell');
    const panel = document.getElementById('practice-map-panel');
    const backdrop = document.getElementById('practice-map-backdrop');
    const openBtn = document.getElementById('btn-practice-map-open');
    const isMobile = window.innerWidth <= 960;

    // On mobile initial restore, never auto-cover the reading screen with the sheet
    if (skipSave && isMobile && isOpen) {
      isOpen = false;
    }

    state.prefs.practiceMapOpen = Boolean(isOpen);
    if (!skipSave && !isMobile) savePersistedState();
    if (!panel || !openBtn) return;

    openBtn.setAttribute('aria-expanded', String(isOpen));
    openBtn.hidden = Boolean(isOpen);

    if (isOpen) {
      panel.hidden = false;
      if (backdrop && isMobile) backdrop.hidden = false;
      if (shell && !isMobile) shell.classList.add('is-map-open');
      requestAnimationFrame(function () {
        panel.classList.add('is-open');
        if (backdrop && isMobile) backdrop.classList.add('is-visible');
      });
    } else {
      panel.classList.remove('is-open');
      if (backdrop) {
        backdrop.classList.remove('is-visible');
        backdrop.hidden = true;
      }
      if (shell) shell.classList.remove('is-map-open');
      panel.hidden = true;
    }
  }

  function renderPracticeMap(data, startIdx, endIdx) {
    const grid = document.getElementById('practice-map-grid');
    const countEl = document.getElementById('practice-map-count');
    const badgeEl = document.getElementById('practice-map-fab-badge');
    const scopeBar = document.getElementById('practice-map-scope');
    if (!grid) return;

    const list = (data && data.filtered) ? data.filtered : [];
    const total = list.length;
    let done = 0;
    for (let i = 0; i < total; i += 1) {
      if (state.answers[list[i].id]) done += 1;
    }

    const labelText = done + '/' + total;
    if (countEl) countEl.textContent = labelText;
    if (badgeEl) badgeEl.textContent = labelText;

    if (total === 0) {
      grid.innerHTML = '<div class="empty-desc" style="grid-column:1/-1;text-align:center;padding:12px 0;font-size:0.8rem;">Không có câu hỏi</div>';
      if (scopeBar) scopeBar.hidden = true;
      return;
    }

    const pageSize = state.prefs.pageSize;
    const showScopeToggle = total > pageSize;
    let effectiveScope = state.practice.mapScope;
    if (effectiveScope === 'auto') {
      effectiveScope = total <= 80 ? 'all' : 'page';
    }
    if (!showScopeToggle) effectiveScope = 'all';

    if (scopeBar) {
      scopeBar.hidden = !showScopeToggle;
      scopeBar.querySelectorAll('.map-scope-btn').forEach(function (btn) {
        btn.classList.toggle('is-active', btn.getAttribute('data-map-scope') === effectiveScope);
        if (btn.getAttribute('data-map-scope') === 'all') {
          btn.textContent = 'Toàn mục (' + total + ')';
        } else {
          btn.textContent = 'Trang này (' + (endIdx - startIdx) + ')';
        }
      });
    }

    const from = effectiveScope === 'page' ? startIdx : 0;
    const to = effectiveScope === 'page' ? endIdx : total;

    let html = '';
    for (let i = from; i < to; i += 1) {
      const q = list[i];
      const userAns = state.answers[q.id];
      const cls = ['nav-cell'];
      if (userAns) {
        cls.push(userAns === q.answer ? 'is-correct' : 'is-wrong');
      }
      if (state.bookmarks[q.id]) cls.push('is-flagged');
      if (state.practice.mapCurrentId === q.id) cls.push('is-current');
      html += '<button type="button" class="' + cls.join(' ') + '" data-practice-map-idx="' + (i + 1) + '" data-practice-map-qid="' + escapeHtml(q.id) + '" title="Câu ' + (i + 1) + ' (' + escapeHtml(q.id) + ')">' + (i + 1) + '</button>';
    }
    grid.innerHTML = html;
  }

  function jumpToPracticeQuestion(num) {
    const data = getPracticeFilteredQuestions();
    if (!Number.isFinite(num) || num < 1 || num > data.filtered.length) return;
    const q = data.filtered[num - 1];
    state.practice.mapCurrentId = q ? q.id : null;
    const targetPage = Math.ceil(num / state.prefs.pageSize);
    if (state.practice.page !== targetPage) {
      state.practice.page = targetPage;
      renderPracticeList();
    } else {
      const grid = document.getElementById('practice-map-grid');
      if (grid) {
        grid.querySelectorAll('.nav-cell.is-current').forEach(function (el) { el.classList.remove('is-current'); });
        const activeCell = grid.querySelector('[data-practice-map-idx="' + num + '"]');
        if (activeCell) activeCell.classList.add('is-current');
      }
    }
    const targetCard = document.querySelector('#practice-question-list [data-display-index="' + num + '"]');
    if (targetCard) {
      targetCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
      targetCard.classList.add('is-highlighted');
      setTimeout(function () {
        targetCard.classList.remove('is-highlighted');
      }, 900);
    }
  }

  function attachImageFallbacks(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll('img[data-fallback-img]').forEach(function (img) {
      img.addEventListener('error', function () {
        const fig = img.closest('.q-figure');
        if (!fig) return;
        fig.innerHTML = '<div class="q-figure-missing">Không thể tải hình minh họa (' + escapeHtml(img.getAttribute('src') || '') + ')</div>';
      }, { once: true });
    });
  }

  function toggleSolutionDom(toggleBtn, collapseEl, isOpen) {
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    const label = toggleBtn.querySelector('.solution-toggle-label');
    if (label) {
      label.textContent = isOpen ? 'Ẩn lời giải & đáp án' : 'Xem lời giải & đáp án';
    }
    collapseEl.classList.toggle('is-open', isOpen);
  }

  // --------------------------------------------------------------------------
  // 9. Mock Exam 28-Question Generator & Engine
  // --------------------------------------------------------------------------

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function pickFromCandidates(candidates, usedIds, recentSet, preferHard) {
    const available = candidates.filter(function (q) { return !usedIds.has(q.id); });
    if (available.length === 0) return null;

    // Prefer fresh questions not drawn in the previous exam
    const fresh = available.filter(function (q) { return !recentSet.has(q.id); });
    let pool = fresh.length > 0 ? fresh : available;

    // Prefer hard/vd questions for hard blueprint slots (C7, C10, C21)
    if (preferHard) {
      const hardPool = pool.filter(function (q) { return q.difficulty === 'kho'; });
      if (hardPool.length > 0) {
        pool = hardPool;
      } else {
        const vdPool = pool.filter(function (q) { return q.difficulty === 'vd'; });
        if (vdPool.length > 0) pool = vdPool;
      }
    }

    const chosen = shuffleArray(pool)[0];
    return chosen || null;
  }

  function matchPreferredTopics(q, preferredTopics) {
    if (!preferredTopics || preferredTopics.length === 0) return false;
    const tid = String(q.topicId).toLowerCase();
    const tidNum = tid.replace(/[^\d]/g, '');
    return preferredTopics.some(function (pref) {
      const p = String(pref).toLowerCase();
      if (tid === p) return true;
      const pNum = p.replace(/[^\d]/g, '');
      return Boolean(pNum && tidNum && pNum === tidNum && q.group !== 'bo-sung');
    });
  }

  function generateMockExam(mode) {
    const usedIds = new Set();
    const recentSet = new Set(state.recentExamIds.slice(0, 28));
    const slots = state.blueprint.length > 0 ? state.blueprint : DEFAULT_BLUEPRINT;

    const allPdf = state.questions.filter(function (q) {
      return q.source !== 'de-minh-hoa' && q.group !== 'bo-sung';
    });
    const allPool = mode === 'pdf20' && allPdf.length > 0 ? allPdf : state.questions;

    const items = [];

    slots.forEach(function (slotDef, idx) {
      let picked = null;
      let substituted = false;

      if (mode === 'pdf20' && slotDef.supplementOnly) {
        // Substitute the 5 missing slots using 20-topic bank preserving Cơ (13) / Nhiệt-Chất lưu (15) balance
        substituted = true;
        const targetGroup = slotDef.sectionId === 'co' ? 'co' : 'nhiet';
        const groupPool = allPool.filter(function (q) { return q.group === targetGroup; });
        picked = pickFromCandidates(groupPool, usedIds, recentSet, slotDef.isHard);
        if (!picked) {
          picked = pickFromCandidates(allPool, usedIds, recentSet, slotDef.isHard);
        }
      } else {
        // Tier 1: Exact examSlot match (for supplementOnly slots in full mode, prioritize de-minh-hoa/bo-sung)
        let tier1 = allPool.filter(function (q) {
          return q.examSlots.indexOf(slotDef.slot) !== -1;
        });
        if (slotDef.supplementOnly) {
          const suppMatch = tier1.filter(function (q) {
            return q.source === 'de-minh-hoa' || q.group === 'bo-sung';
          });
          if (suppMatch.length > 0) tier1 = suppMatch;
        }
        picked = pickFromCandidates(tier1, usedIds, recentSet, slotDef.isHard);

        // Tier 2: Preferred topic IDs
        if (!picked && slotDef.preferredTopics.length > 0) {
          const tier2 = allPool.filter(function (q) {
            return matchPreferredTopics(q, slotDef.preferredTopics);
          });
          picked = pickFromCandidates(tier2, usedIds, recentSet, slotDef.isHard);
        }

        // Tier 3: Same broad physics group (co vs nhiet)
        if (!picked) {
          const targetGroup = slotDef.sectionId === 'co' ? 'co' : 'nhiet';
          const tier3 = allPool.filter(function (q) { return q.group === targetGroup; });
          picked = pickFromCandidates(tier3, usedIds, recentSet, slotDef.isHard);
          if (picked && slotDef.supplementOnly) substituted = true;
        }

        // Tier 4: Any unused question
        if (!picked) {
          picked = pickFromCandidates(allPool, usedIds, recentSet, false);
          if (picked && slotDef.supplementOnly) substituted = true;
        }
      }

      if (picked) {
        usedIds.add(picked.id);
        items.push({
          index: idx,
          number: idx + 1,
          slot: slotDef.slot,
          slotLabel: slotDef.label,
          sectionId: slotDef.sectionId,
          points: slotDef.points || 0.25,
          isHard: slotDef.isHard,
          substituted: substituted,
          question: picked
        });
      }
    });

    return items;
  }

  function stopExamTimer() {
    if (state.exam.timerId) {
      clearInterval(state.exam.timerId);
      state.exam.timerId = null;
    }
  }

  function startExamTimer() {
    stopExamTimer();
    state.exam.timerId = setInterval(function () {
      if (state.exam.phase !== 'active') {
        stopExamTimer();
        return;
      }

      state.exam.elapsedSec = Math.floor((Date.now() - state.exam.startedAt) / 1000);

      if (state.exam.minutes > 0) {
        const totalLimit = state.exam.minutes * 60;
        state.exam.remainingSec = Math.max(0, totalLimit - state.exam.elapsedSec);
        updateLiveTimerDisplays();
        if (state.exam.remainingSec <= 0) {
          stopExamTimer();
          submitCurrentExam(true);
        }
      } else {
        updateLiveTimerDisplays();
      }
    }, 1000);
  }

  function updateLiveTimerDisplays() {
    const text = state.exam.minutes > 0
      ? formatTimeMMSS(state.exam.remainingSec)
      : formatTimeMMSS(state.exam.elapsedSec);
    const isUrgent = state.exam.minutes > 0 && state.exam.remainingSec <= 60;
    const isWarning = state.exam.minutes > 0 && state.exam.remainingSec <= 300 && !isUrgent;

    ['exam-panel-timer', 'header-exam-timer'].forEach(function (id) {
      const el = document.getElementById(id);
      if (!el) return;
      el.textContent = text;
      el.classList.toggle('is-urgent', isUrgent);
      el.classList.toggle('is-warning', isWarning);
    });
  }

  function startNewExam(overrideMode) {
    const mode = overrideMode || state.exam.mode;
    const fixedExam = state.fullExamMap.get(mode) || null;
    const items = fixedExam
      ? fixedExam.mcq.map(function (it, idx) {
          return Object.assign({}, it, { index: idx, number: idx + 1 });
        })
      : generateMockExam(mode);

    if (items.length === 0) {
      showToast('Chưa đủ dữ liệu câu hỏi để tạo đề thi thử.');
      return;
    }

    const essays = fixedExam && Array.isArray(fixedExam.essays)
      ? fixedExam.essays.map(function (es, idx) {
          return Object.assign({}, es, { index: idx });
        })
      : [];

    state.exam.mode = mode;
    state.prefs.examMode = mode;
    state.prefs.examMinutes = state.exam.minutes;
    state.exam.phase = 'active';
    state.exam.items = items;
    state.exam.essays = essays;
    state.exam.essayNotes = {};
    state.exam.essayScores = {};
    state.exam.fixedExamTitle = fixedExam ? fixedExam.title : '';
    state.exam.fixedExamCode = fixedExam ? fixedExam.code : '';
    state.exam.answers = {};
    state.exam.flags = {};
    state.exam.currentIndex = 0;
    state.exam.startedAt = Date.now();
    state.exam.elapsedSec = 0;
    state.exam.remainingSec = state.exam.minutes * 60;
    state.exam.reviewFilter = 'all';
    state.exam.reviewOpenSolutions = new Set();
    state.exam.reviewOpenEssays = new Set();
    state.exam.result = null;

    if (!fixedExam) {
      // Remember drawn IDs so subsequent "Tạo đề mới" avoids repeating them
      const drawnIds = items.map(function (it) { return it.question.id; });
      state.recentExamIds = drawnIds.concat(
        state.recentExamIds.filter(function (id) { return drawnIds.indexOf(id) === -1; })
      ).slice(0, 84);
    }
    savePersistedState();

    startExamTimer();
    renderHeaderStatus();
    renderExamView();
    window.scrollTo({ top: 0, behavior: 'auto' });

    if (!fixedExam && items.length < 28) {
      showToast('Ngân hàng hiện có ' + items.length + ' câu khả dụng — đã tạo đề ' + items.length + ' câu.');
    }
  }

  function requestSubmitExam() {
    const total = state.exam.items.length;
    const answered = Object.keys(state.exam.answers).length;
    const missing = total - answered;

    const hasEssays = state.exam.essays && state.exam.essays.length > 0;
    const essayNote = hasEssays ? ' Phần Tự luận sẽ mở lời giải và khung tự chấm điểm (3,00đ) ngay sau khi nộp.' : '';

    if (missing > 0) {
      openConfirmModal({
        title: 'Nộp bài thi ngay?',
        description: 'Bạn còn ' + missing + ' / ' + total + ' câu trắc nghiệm chưa chọn đáp án. Các câu bỏ trống sẽ tính 0 điểm.' + essayNote,
        confirmLabel: 'Vẫn nộp bài',
        cancelLabel: 'Làm tiếp',
        variant: 'warning',
        onConfirm: function () {
          submitCurrentExam(false);
        }
      });
    } else {
      openConfirmModal({
        title: 'Xác nhận nộp bài thi?',
        description: 'Bạn đã chọn đủ ' + total + '/' + total + ' câu trắc nghiệm. Nộp bài để xem điểm số và lời giải chi tiết.' + essayNote,
        confirmLabel: 'Nộp bài & chấm điểm',
        cancelLabel: 'Kiểm tra lại',
        variant: 'primary',
        onConfirm: function () {
          submitCurrentExam(false);
        }
      });
    }
  }

  function submitCurrentExam(autoSubmitted) {
    stopExamTimer();
    const items = state.exam.items;
    const total = items.length;
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    let score7 = 0;
    let maxScore7 = 0;

    const secStats = {};
    EXAM_SECTIONS.forEach(function (sec) {
      secStats[sec.id] = {
        id: sec.id,
        label: sec.label,
        correct: 0,
        total: 0,
        points: 0,
        maxPoints: 0
      };
    });

    items.forEach(function (item) {
      const pick = state.exam.answers[item.index] || '';
      const ans = item.question.answer;
      const pts = item.points || 0.25;
      maxScore7 += pts;

      const bucket = secStats[item.sectionId] || secStats.co;
      bucket.total += 1;
      bucket.maxPoints += pts;

      if (!pick) {
        skipped += 1;
      } else if (ans && pick === ans) {
        correct += 1;
        score7 += pts;
        bucket.correct += 1;
        bucket.points += pts;
      } else {
        wrong += 1;
      }
    });

    const essayMax = state.exam.essays.reduce(function (sum, es) { return sum + (es.points || 0.75); }, 0);
    const score10 = maxScore7 > 0 ? (score7 / maxScore7) * 10 : 0;
    const elapsedSec = Math.max(1, Math.floor((Date.now() - state.exam.startedAt) / 1000));

    state.exam.elapsedSec = elapsedSec;
    state.exam.phase = 'review';
    state.exam.result = {
      correct: correct,
      wrong: wrong,
      skipped: skipped,
      total: total,
      score7: score7,
      maxScore7: maxScore7,
      essayScore: 0,
      essayMax: essayMax,
      score10: score10,
      elapsedSec: elapsedSec,
      sections: EXAM_SECTIONS.map(function (s) { return secStats[s.id]; })
    };

    // Save compact summary into exam history
    state.examHistory.unshift({
      id: 'ex-' + Date.now(),
      timestamp: Date.now(),
      mode: state.exam.mode,
      score7: score7,
      maxScore7: maxScore7,
      essayMax: essayMax,
      score10: score10,
      correct: correct,
      total: total,
      elapsedSec: elapsedSec
    });
    state.examHistory = state.examHistory.slice(0, 20);
    savePersistedState();

    renderHeaderStatus();
    renderExamView();
    window.scrollTo({ top: 0, behavior: 'auto' });

    if (autoSubmitted) {
      showToast('Hết giờ làm bài. Hệ thống đã tự động nộp và chấm điểm.');
    }
  }

  function renderExamView() {
    const root = document.getElementById('exam-root');
    if (!root) return;

    if (state.exam.phase === 'setup') {
      renderExamSetup(root);
    } else if (state.exam.phase === 'active') {
      renderExamActive(root);
    } else {
      renderExamReview(root);
    }
  }

  function renderExamSetup(root) {
    const pdfCount = state.questions.filter(function (q) { return q.source !== 'de-minh-hoa' && q.group !== 'bo-sung'; }).length;
    const suppCount = state.questions.filter(function (q) { return q.source === 'de-minh-hoa' || q.group === 'bo-sung'; }).length;
    const totalCount = state.questions.length;
    const fixedSelected = state.fullExamMap.get(state.exam.mode) || null;
    const activeBankCount = state.exam.mode === 'pdf20' ? pdfCount : totalCount;

    const sectionRows = EXAM_SECTIONS.map(function (sec) {
      const slotsInSec = state.blueprint.filter(function (s) { return s.sectionId === sec.id; });
      const slotSet = new Set(slotsInSec.map(function (s) { return s.slot; }));
      const matchingPool = fixedSelected
        ? fixedSelected.mcq.filter(function (it) { return it.sectionId === sec.id; })
        : state.questions.filter(function (q) {
            if (state.exam.mode === 'pdf20' && (q.source === 'de-minh-hoa' || q.group === 'bo-sung')) return false;
            if (q.examSlots && q.examSlots.length > 0) {
              return q.examSlots.some(function (sl) { return slotSet.has(sl); });
            }
            if (sec.id === 'co') return q.group === 'co';
            if (sec.id === 'nhiet-lt' || sec.id === 'nhiet-bt') return q.group === 'nhiet';
            return q.group === 'bo-sung' || q.topicId === '17';
          });
      return (
        '<tr>' +
          '<td>' + escapeHtml(sec.label) + '</td>' +
          '<td class="num">' + sec.count + ' câu</td>' +
          '<td class="num">' + formatDecimal(sec.maxPoints, 2) + 'đ</td>' +
          '<td class="num">' + (fixedSelected ? 'Đề cố định' : matchingPool.length + ' câu sẵn có') + '</td>' +
        '</tr>'
      );
    }).join('');

    const essaySetupRow = fixedSelected
      ? '<tr><td><strong>II. Tự luận (Câu 29.1, 29.2, 30.1, 30.2)</strong></td><td class="num">4 ý</td><td class="num">3,00đ</td><td class="num">Có lời giải &amp; tự chấm</td></tr>'
      : '';

    const fixedCardsHtml = state.fullExams.length > 0
      ? '<span class="setup-sublabel">Đề minh họa nâng cao đầy đủ (Trắc nghiệm + Tự luận · 10,00 điểm)</span>' +
        '<div class="mode-choice-grid" role="radiogroup" aria-label="Chọn đề minh họa nâng cao">' +
          state.fullExams.map(function (ex) {
            const isSel = state.exam.mode === ex.id;
            return (
              '<button type="button" role="radio" aria-checked="' + String(isSel) + '" class="choice-card' + (isSel ? ' is-selected' : '') + '" data-exam-mode="' + escapeHtml(ex.id) + '">' +
                '<div class="choice-card-top">' +
                  '<div class="choice-card-title-row">' +
                    '<span class="choice-card-title">' + escapeHtml(ex.title) + '</span>' +
                    '<span class="choice-card-badge">TN + TL · 10đ</span>' +
                  '</div>' +
                  '<span class="choice-radio" aria-hidden="true"></span>' +
                '</div>' +
                '<span class="choice-card-desc">' + escapeHtml(ex.description) + '</span>' +
              '</button>'
            );
          }).join('') +
        '</div>'
      : '';

    const timeOptions = [
      { value: 30, label: '30 phút' },
      { value: 45, label: '45 phút (TN)' },
      { value: 60, label: '60 phút (TN+TL)' },
      { value: 0, label: 'Không giới hạn' }
    ];

    let historyHtml = '';
    if (state.examHistory.length > 0) {
      const rows = state.examHistory.slice(0, 8).map(function (h) {
        const fx = state.fullExamMap.get(h.mode);
        const modeText = fx
          ? fx.shortTitle
          : (h.mode === 'pdf20' ? 'Chỉ 20 Chủ đề' : 'Chuẩn cấu trúc C1–C28');
        const scoreLabel = fx
          ? ('TN ' + formatDecimal(h.score7, 2) + ' / 7,00đ')
          : (formatDecimal(h.score7, 2) + ' / ' + formatDecimal(h.maxScore7 || 7, 2) + 'đ');
        return (
          '<div class="history-row">' +
            '<div class="history-meta">' +
              '<span class="history-mode">' + escapeHtml(modeText) + '</span>' +
              '<span class="history-date">' + escapeHtml(formatDateTimeVi(h.timestamp)) + '</span>' +
            '</div>' +
            '<span class="history-score">' + scoreLabel + '</span>' +
            '<span class="history-detail">' + h.correct + '/' + h.total + ' đúng</span>' +
            '<span class="history-detail">' + escapeHtml(formatDurationVi(h.elapsedSec)) + '</span>' +
          '</div>'
        );
      }).join('');

      historyHtml =
        '<section class="history-panel" aria-label="Lịch sử làm đề gần đây">' +
          '<div class="history-head">' +
            '<h2 class="section-heading">Lịch sử thi thử gần đây</h2>' +
            '<button type="button" class="btn btn-ghost btn-sm" data-action="clear-exam-history">Xóa lịch sử</button>' +
          '</div>' +
          '<div class="history-list">' + rows + '</div>' +
        '</section>';
    }

    const startBtnText = fixedSelected
      ? ('Bắt đầu làm ' + fixedSelected.code + ' (TN + TL)')
      : 'Bắt đầu làm đề 28 câu';
    const totalRowHtml = fixedSelected
      ? '<tr><td><strong>Tổng cộng</strong></td><td class="num"><strong>28 câu + 4 ý</strong></td><td class="num"><strong>10,00đ</strong></td><td class="num"><strong>' + escapeHtml(fixedSelected.code) + '</strong></td></tr>'
      : '<tr><td><strong>Tổng cộng</strong></td><td class="num"><strong>28 câu</strong></td><td class="num"><strong>7,00đ</strong></td><td class="num"><strong>' + activeBankCount + ' câu</strong></td></tr>';

    root.innerHTML =
      '<div class="exam-setup-wrap">' +
        '<header class="exam-setup-head">' +
          '<h1 class="page-title">Thi thử Vật lý 1</h1>' +
          '<p class="page-meta">Chọn rút đề ngẫu nhiên 28 câu theo khung C1–C28 (7,00đ) hoặc làm trọn bộ đề minh họa nâng cao <strong>005NC / 006NC</strong> (cả Trắc nghiệm + Tự luận · 10,00đ).</p>' +
        '</header>' +

        '<section class="exam-panel">' +
          '<div class="setup-section">' +
            '<span class="setup-label">Nguồn ngân hàng &amp; cấu trúc đề</span>' +
            '<div class="mode-choice-grid" role="radiogroup" aria-label="Chọn chế độ rút đề">' +
              '<button type="button" role="radio" aria-checked="' + String(state.exam.mode === 'full') + '" class="choice-card' + (state.exam.mode === 'full' ? ' is-selected' : '') + '" data-exam-mode="full">' +
                '<div class="choice-card-top">' +
                  '<span class="choice-card-title">Chuẩn cấu trúc đầy đủ C1–C28</span>' +
                  '<span class="choice-radio" aria-hidden="true"></span>' +
                '</div>' +
                '<span class="choice-card-desc">23 câu từ ngân hàng 20 Chủ đề (' + pdfCount + ' câu) + 5 câu C1, C2, C25, C27, C28 từ bổ sung Đề minh họa (' + suppCount + ' câu).</span>' +
              '</button>' +
              '<button type="button" role="radio" aria-checked="' + String(state.exam.mode === 'pdf20') + '" class="choice-card' + (state.exam.mode === 'pdf20' ? ' is-selected' : '') + '" data-exam-mode="pdf20">' +
                '<div class="choice-card-top">' +
                  '<span class="choice-card-title">Chỉ câu trong file 20 Chủ đề</span>' +
                  '<span class="choice-radio" aria-hidden="true"></span>' +
                '</div>' +
                '<span class="choice-card-desc">28 câu rút hoàn toàn từ 20 Chủ đề gốc (' + pdfCount + ' câu), giữ đúng tỷ lệ 13 câu Cơ học và 15 câu Nhiệt – Chất lưu.</span>' +
              '</button>' +
            '</div>' +
            fixedCardsHtml +
          '</div>' +

          '<div class="setup-section">' +
            '<span class="setup-label">Thời gian làm bài</span>' +
            '<div class="time-pills" role="radiogroup" aria-label="Thời gian làm bài">' +
              timeOptions.map(function (opt) {
                const isSel = state.exam.minutes === opt.value;
                return '<button type="button" role="radio" aria-checked="' + String(isSel) + '" class="time-pill' + (isSel ? ' is-selected' : '') + '" data-exam-minutes="' + opt.value + '">' + opt.label + '</button>';
              }).join('') +
            '</div>' +
          '</div>' +

          '<div class="setup-section">' +
            '<span class="setup-label">' + (fixedSelected ? ('Cấu trúc ' + escapeHtml(fixedSelected.title)) : 'Phân bổ khung đề 28 câu') + '</span>' +
            '<div class="blueprint-table-wrap">' +
              '<table class="blueprint-table">' +
                '<thead><tr><th>Phần kiến thức</th><th class="num">Số câu</th><th class="num">Điểm</th><th class="num">' + (fixedSelected ? 'Hình thức' : 'Ngân hàng') + '</th></tr></thead>' +
                '<tbody>' +
                  sectionRows +
                  essaySetupRow +
                  totalRowHtml +
                '</tbody>' +
              '</table>' +
            '</div>' +
          '</div>' +

          '<div class="setup-footer">' +
            '<span class="setup-note">' + (fixedSelected ? 'Phần Tự luận có ô ghi nháp khi làm bài; nộp bài để mở lời giải chi tiết từng ý a, b, c và tự chấm điểm trên thang 10,00.' : 'Giữ nguyên thứ tự A, B, C, D của từng câu để bảo toàn các phương án dạng "Cả A và B".') + '</span>' +
            '<button type="button" class="btn btn-primary btn-lg" data-action="exam-start"' + (!fixedSelected && activeBankCount === 0 ? ' disabled' : '') + '>' +
              ICONS.play +
              '<span>' + escapeHtml(startBtnText) + '</span>' +
            '</button>' +
          '</div>' +
        '</section>' +

        historyHtml +
      '</div>';
  }

  function renderExamQuestionCard(item) {
    const q = item.question;
    const picked = state.exam.answers[item.index] || '';
    const isFlagged = Boolean(state.exam.flags[item.index]);

    let optionsHtml = '<div class="q-options" role="radiogroup" aria-label="Phương án câu ' + item.number + '">';
    OPTION_KEYS.forEach(function (key) {
      const isSelected = picked === key;
      optionsHtml +=
        '<button type="button" role="radio" aria-checked="' + String(isSelected) + '" class="option-btn' + (isSelected ? ' is-selected' : '') + '" data-exam-pick="' + key + '" data-exam-idx="' + item.index + '">' +
          '<span class="option-letter">' + key.toUpperCase() + '</span>' +
          '<span class="option-text">' + formatRichText(q.options[key], true) + '</span>' +
          '<span class="option-indicator" aria-hidden="true"></span>' +
        '</button>';
    });
    optionsHtml += '</div>';

    return (
      '<article class="question-card" id="exam-q-' + item.index + '" data-exam-card="' + item.index + '">' +
        '<div class="q-header">' +
          '<div class="q-meta-left">' +
            '<span class="q-index">Câu ' + item.number + '</span>' +
            '<span class="q-tag q-tag-slot">' + escapeHtml(item.slot) + '</span>' +
            '<span class="q-tag">' + escapeHtml(item.slotLabel) + '</span>' +
            (item.substituted ? '<span class="q-tag">Từ 20 Chủ đề</span>' : '') +
          '</div>' +
          '<div class="q-actions">' +
            '<button type="button" class="q-action-btn' + (isFlagged ? ' is-active' : '') + '" data-exam-flag="' + item.index + '" aria-pressed="' + String(isFlagged) + '">' +
              ICONS.flag +
              '<span>' + (isFlagged ? 'Đã đánh dấu' : 'Xem lại') + '</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="q-stem">' + formatRichText(q.stem, false) + '</div>' +
        renderFiguresHtml(q.images, q.id) +
        optionsHtml +
      '</article>'
    );
  }

  function renderExamNavGridHtml(isReview) {
    return state.exam.items.map(function (item) {
      let cls = 'nav-cell';
      if (isReview) {
        const pick = state.exam.answers[item.index] || '';
        const ans = item.question.answer;
        if (!pick) cls += ' is-skipped';
        else if (ans && pick === ans) cls += ' is-correct';
        else cls += ' is-wrong';
      } else {
        if (state.exam.answers[item.index]) cls += ' is-answered';
        if (state.exam.view === 'single' && state.exam.currentIndex === item.index) cls += ' is-current';
      }
      if (state.exam.flags[item.index]) cls += ' is-flagged';
      return '<button type="button" class="' + cls + '" data-exam-jump="' + item.index + '" aria-label="Câu ' + item.number + ' (' + escapeHtml(item.slot) + ')">' + item.number + '</button>';
    }).join('');
  }

  function renderEssayCard(es, isReview) {
    const note = state.exam.essayNotes[es.id] || '';
    const isSolOpen = isReview && state.exam.reviewOpenEssays.has(es.id);
    const collapseId = 'essay-sol-' + es.id;

    let selfSum = 0;
    const partsHtml = es.parts.map(function (pt) {
      const scoreKey = es.id + ':' + pt.label;
      const curScore = Object.prototype.hasOwnProperty.call(state.exam.essayScores, scoreKey)
        ? state.exam.essayScores[scoreKey]
        : null;
      if (typeof curScore === 'number') selfSum += curScore;

      const gradeControls = isReview
        ? '<div class="essay-self-grade" role="group" aria-label="Tự chấm ý ' + escapeHtml(pt.label) + '">' +
            '<button type="button" class="essay-score-pill is-zero' + (curScore === 0 ? ' is-active' : '') + '" data-essay-score="' + escapeHtml(scoreKey) + '" data-score-val="0">0đ</button>' +
            '<button type="button" class="essay-score-pill' + (curScore === pt.points ? ' is-active' : '') + '" data-essay-score="' + escapeHtml(scoreKey) + '" data-score-val="' + pt.points + '">' + formatDecimal(pt.points, 2) + 'đ</button>' +
          '</div>'
        : '<span class="essay-part-pts">' + formatDecimal(pt.points, 2) + 'đ</span>';

      return (
        '<li class="essay-part-row">' +
          '<div class="essay-part-text"><span class="essay-part-label">' + escapeHtml(pt.label) + ')</span>' + formatRichText(pt.prompt, true) + '</div>' +
          gradeControls +
        '</li>'
      );
    }).join('');

    const bottomArea = isReview
      ? (note.trim() ? '<div class="essay-user-note"><strong>Bài làm nháp của bạn:</strong>\n' + escapeHtml(note.trim()) + '</div>' : '') +
        '<div class="solution-section">' +
          '<button type="button" class="solution-toggle" data-essay-solution="' + escapeHtml(es.id) + '" aria-expanded="' + String(isSolOpen) + '" aria-controls="' + escapeHtml(collapseId) + '">' +
            '<span class="solution-icon" aria-hidden="true">' + ICONS.plus + '</span>' +
            '<span class="solution-toggle-label">' + (isSolOpen ? 'Ẩn lời giải & đáp án' : 'Xem lời giải & đáp án') + '</span>' +
          '</button>' +
          '<div id="' + escapeHtml(collapseId) + '" class="solution-collapse' + (isSolOpen ? ' is-open' : '') + '">' +
            '<div class="solution-collapse-inner">' +
              '<div class="solution-box">' +
                es.parts.map(function (pt) {
                  return (
                    '<div class="essay-solution-item">' +
                      '<div class="essay-solution-head">' +
                        '<span>Ý ' + escapeHtml(pt.label) + ') ' + formatDecimal(pt.points, 2) + ' điểm</span>' +
                        '<span class="essay-solution-ans">Đáp số: ' + formatRichText(pt.answer, true) + '</span>' +
                      '</div>' +
                      '<div class="essay-solution-body">' + formatRichText(pt.solution, false) + '</div>' +
                    '</div>'
                  );
                }).join('') +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      : '<div class="essay-scratch-wrap">' +
          '<label class="essay-scratch-label" for="scratch-' + escapeHtml(es.id) + '">Ghi nháp / đáp số tự làm (tùy chọn, không tự chấm)</label>' +
          '<textarea id="scratch-' + escapeHtml(es.id) + '" class="essay-scratch" data-essay-note="' + escapeHtml(es.id) + '" placeholder="Ghi công thức, kết quả a), b), c) để đối chiếu sau khi nộp bài...">' + escapeHtml(note) + '</textarea>' +
        '</div>';

    return (
      '<article class="essay-card" id="essay-q-' + escapeHtml(es.id) + '" data-essay-card="' + escapeHtml(es.id) + '">' +
        '<div class="q-header">' +
          '<div class="q-meta-left">' +
            '<span class="q-index">Bài ' + escapeHtml(es.code) + '</span>' +
            '<span class="q-tag q-tag-slot">Tự luận</span>' +
            '<span class="q-tag">' + escapeHtml(es.groupLabel) + '</span>' +
            '<span class="q-tag">' + formatDecimal(es.points, 2) + 'đ</span>' +
            (isReview ? '<span class="q-tag q-tag-correct" data-essay-sum="' + escapeHtml(es.id) + '">Tự chấm: ' + formatDecimal(selfSum, 2) + '/' + formatDecimal(es.points, 2) + 'đ</span>' : '') +
          '</div>' +
        '</div>' +
        '<div class="q-stem">' + formatRichText(es.stem, false) + '</div>' +
        '<ul class="essay-parts">' + partsHtml + '</ul>' +
        bottomArea +
      '</article>'
    );
  }

  function renderEssayNavGridHtml(isReview) {
    if (!state.exam.essays || state.exam.essays.length === 0) return '';
    return state.exam.essays.map(function (es) {
      let cls = 'nav-cell';
      if (isReview) {
        let graded = 0;
        let sum = 0;
        es.parts.forEach(function (pt) {
          const val = state.exam.essayScores[es.id + ':' + pt.label];
          if (typeof val === 'number') { graded += 1; sum += val; }
        });
        if (graded === es.parts.length) {
          cls += sum >= es.points ? ' is-correct' : (sum === 0 ? ' is-wrong' : ' is-answered');
        }
      } else if ((state.exam.essayNotes[es.id] || '').trim()) {
        cls += ' is-answered';
      }
      return '<button type="button" class="' + cls + '" data-essay-jump="' + escapeHtml(es.id) + '" aria-label="Tự luận bài ' + escapeHtml(es.code) + '">' + escapeHtml(es.code) + '</button>';
    }).join('');
  }

  function computeEssaySelfScore() {
    let total = 0;
    state.exam.essays.forEach(function (es) {
      es.parts.forEach(function (pt) {
        const val = state.exam.essayScores[es.id + ':' + pt.label];
        if (typeof val === 'number') total += val;
      });
    });
    return total;
  }

  function renderExamActive(root) {
    const items = state.exam.items;
    const essays = state.exam.essays || [];
    const hasEssays = essays.length > 0;
    const answeredCount = Object.keys(state.exam.answers).length;
    const modeLabel = state.exam.fixedExamTitle
      ? (state.exam.fixedExamTitle + ' · TN + TL')
      : (state.exam.mode === 'pdf20' ? 'Chỉ câu trong 20 Chủ đề' : 'Chuẩn cấu trúc đầy đủ C1–C28');
    const isSingle = state.exam.view === 'single';
    const timerText = state.exam.minutes > 0
      ? formatTimeMMSS(state.exam.remainingSec)
      : formatTimeMMSS(state.exam.elapsedSec);
    const timerWarn = state.exam.minutes > 0 && state.exam.remainingSec <= 60
      ? ' is-urgent'
      : (state.exam.minutes > 0 && state.exam.remainingSec <= 300 ? ' is-warning' : '');

    let cardsHtml = '';
    if (hasEssays) {
      cardsHtml += '<div class="exam-part-header"><h2 class="exam-part-title">Phần I · Trắc nghiệm</h2><span class="exam-part-meta">28 câu × 0,25đ = 7,00 điểm</span></div>';
    }
    if (isSingle) {
      const curItem = items[state.exam.currentIndex] || items[0];
      cardsHtml += renderExamQuestionCard(curItem) +
        '<div class="single-nav-footer">' +
          '<button type="button" class="btn btn-outline" data-exam-step="-1"' + (state.exam.currentIndex <= 0 ? ' disabled' : '') + '>' + ICONS.chevronLeft + '<span>Câu trước</span></button>' +
          '<span class="pagination-summary tabular">Câu ' + (state.exam.currentIndex + 1) + ' / ' + items.length + '</span>' +
          '<button type="button" class="btn btn-outline" data-exam-step="1"' + (state.exam.currentIndex >= items.length - 1 ? ' disabled' : '') + '><span>Câu tiếp</span>' + ICONS.chevronRight + '</button>' +
        '</div>';
    } else {
      cardsHtml += '<div class="question-list">' + items.map(renderExamQuestionCard).join('') + '</div>';
    }

    if (hasEssays) {
      cardsHtml +=
        '<div class="exam-part-header is-essay"><h2 class="exam-part-title">Phần II · Tự luận</h2><span class="exam-part-meta">2 câu (4 ý) × 0,75đ = 3,00 điểm</span></div>' +
        '<div class="essay-list">' + essays.map(function (es) { return renderEssayCard(es, false); }).join('') + '</div>';
    }

    const essayNavBlock = hasEssays
      ? '<div class="nav-section-label">Phần II · Tự luận (3,00đ)</div>' +
        '<div class="nav-grid-essay" id="exam-essay-nav-grid">' + renderEssayNavGridHtml(false) + '</div>'
      : '';

    root.innerHTML =
      '<div class="exam-shell">' +
        '<div class="exam-main-col">' +
          '<div class="exam-toolbar">' +
            '<div>' +
              '<div class="exam-toolbar-title">' + escapeHtml(modeLabel) + '</div>' +
              '<div class="exam-toolbar-sub">' + (hasEssays ? 'Trắc nghiệm 7,00đ + Tự luận 3,00đ · Đáp án mở sau khi nộp bài' : 'Mỗi câu đúng được 0,25 điểm · Đáp án hiển thị sau khi nộp bài') + '</div>' +
            '</div>' +
            '<div class="view-toggle" role="group" aria-label="Kiểu hiển thị đề">' +
              '<button type="button" class="view-toggle-btn' + (!isSingle ? ' is-active' : '') + '" data-exam-view="all">Tất cả 28 câu</button>' +
              '<button type="button" class="view-toggle-btn' + (isSingle ? ' is-active' : '') + '" data-exam-view="single">Từng câu</button>' +
            '</div>' +
          '</div>' +
          cardsHtml +
        '</div>' +

        '<aside class="exam-nav-panel" aria-label="Bảng điều hướng bài thi">' +
          '<div class="exam-timer-box">' +
            '<span class="exam-timer-label">' + (state.exam.minutes > 0 ? 'Thời gian còn lại' : 'Thời gian đã làm') + '</span>' +
            '<span class="exam-timer' + timerWarn + '" id="exam-panel-timer">' + timerText + '</span>' +
          '</div>' +
          '<div class="exam-progress-meta">' +
            '<span>' + (hasEssays ? 'Phần I · Trắc nghiệm' : 'Tiến độ trả lời') + '</span>' +
            '<strong class="tabular" id="exam-answered-count">' + answeredCount + ' / ' + items.length + ' câu</strong>' +
          '</div>' +
          '<div class="nav-grid-28" id="exam-nav-grid">' + renderExamNavGridHtml(false) + '</div>' +
          essayNavBlock +
          '<div class="nav-legend">' +
            '<span class="legend-item"><span class="legend-dot"></span>Chưa chọn</span>' +
            '<span class="legend-item"><span class="legend-dot answered"></span>Đã chọn</span>' +
            '<span class="legend-item"><span class="legend-dot flagged"></span>Xem lại</span>' +
          '</div>' +
          '<div class="exam-nav-actions">' +
            '<button type="button" class="btn btn-primary btn-block" data-action="exam-submit">Nộp bài (' + answeredCount + '/' + items.length + ')</button>' +
            '<button type="button" class="btn btn-danger-ghost btn-sm btn-block" data-action="exam-cancel">Hủy bài thi</button>' +
          '</div>' +
        '</aside>' +
      '</div>';

    attachImageFallbacks(root);
    typesetMath(root);
  }

  function updateExamActiveInPlace(itemIdx) {
    const item = state.exam.items[itemIdx];
    const card = document.querySelector('#exam-root [data-exam-card="' + itemIdx + '"]');
    if (item && card) {
      const picked = state.exam.answers[itemIdx] || '';
      const isFlagged = Boolean(state.exam.flags[itemIdx]);
      card.querySelectorAll('[data-exam-pick]').forEach(function (btn) {
        const key = btn.getAttribute('data-exam-pick');
        const sel = key === picked;
        btn.classList.toggle('is-selected', sel);
        btn.setAttribute('aria-checked', String(sel));
      });
      const flagBtn = card.querySelector('[data-exam-flag]');
      if (flagBtn) {
        flagBtn.classList.toggle('is-active', isFlagged);
        flagBtn.setAttribute('aria-pressed', String(isFlagged));
        const span = flagBtn.querySelector('span');
        if (span) span.textContent = isFlagged ? 'Đã đánh dấu' : 'Xem lại';
      }
    }

    // Update grid & counters
    const grid = document.getElementById('exam-nav-grid');
    if (grid) grid.innerHTML = renderExamNavGridHtml(false);

    const answeredCount = Object.keys(state.exam.answers).length;
    const total = state.exam.items.length;
    const countEl = document.getElementById('exam-answered-count');
    if (countEl) countEl.textContent = answeredCount + ' / ' + total + ' câu';

    document.querySelectorAll('#exam-root [data-action="exam-submit"]').forEach(function (btn) {
      btn.textContent = 'Nộp bài (' + answeredCount + '/' + total + ')';
    });
    renderHeaderStatus();
  }

  function renderReviewQuestionCard(item) {
    const q = item.question;
    const picked = state.exam.answers[item.index] || '';
    const isCorrect = Boolean(picked && q.answer && picked === q.answer);
    const isSkipped = !picked;
    const isFlagged = Boolean(state.exam.flags[item.index]);
    const isSolOpen = state.exam.reviewOpenSolutions.has(item.index);

    let statusBadge = '';
    if (isSkipped) {
      statusBadge = '<span class="q-tag">Chưa chọn · 0đ</span>';
    } else if (isCorrect) {
      statusBadge = '<span class="q-tag q-tag-correct">Đúng · +' + formatDecimal(item.points, 2) + 'đ</span>';
    } else {
      statusBadge = '<span class="q-tag q-tag-wrong">Sai · 0đ</span>';
    }

    let optionsHtml = '<div class="q-options">';
    OPTION_KEYS.forEach(function (key) {
      let cls = 'option-btn';
      let indicator = '';
      if (q.answer && key === q.answer) {
        cls += ' is-correct';
        indicator = ICONS.check;
      } else if (key === picked && q.answer && picked !== q.answer) {
        cls += ' is-wrong';
        indicator = ICONS.cross;
      } else {
        cls += ' is-dimmed';
      }

      optionsHtml +=
        '<button type="button" class="' + cls + '" disabled>' +
          '<span class="option-letter">' + key.toUpperCase() + '</span>' +
          '<span class="option-text">' + formatRichText(q.options[key], true) + '</span>' +
          '<span class="option-indicator" aria-hidden="true">' + indicator + '</span>' +
        '</button>';
    });
    optionsHtml += '</div>';

    return (
      '<article class="question-card" id="exam-q-' + item.index + '" data-review-card="' + item.index + '">' +
        '<div class="q-header">' +
          '<div class="q-meta-left">' +
            '<span class="q-index">Câu ' + item.number + '</span>' +
            '<span class="q-tag q-tag-slot">' + escapeHtml(item.slot) + '</span>' +
            '<span class="q-id">' + escapeHtml(q.id) + '</span>' +
            '<span class="q-tag">' + escapeHtml(item.slotLabel) + '</span>' +
            statusBadge +
            (isFlagged ? '<span class="q-tag q-tag-vd">Đã đánh dấu</span>' : '') +
          '</div>' +
        '</div>' +
        '<div class="q-stem">' + formatRichText(q.stem, false) + '</div>' +
        renderFiguresHtml(q.images, q.id) +
        optionsHtml +
        renderSolutionToggleHtml(q, isSolOpen, 'data-review-solution="' + item.index + '"', 'sol-r-' + item.index) +
      '</article>'
    );
  }

  function renderExamReview(root) {
    const res = state.exam.result;
    if (!res) {
      state.exam.phase = 'setup';
      renderExamSetup(root);
      return;
    }

    const filter = state.exam.reviewFilter;
    const flaggedCount = Object.keys(state.exam.flags).filter(function (k) { return state.exam.flags[k]; }).length;

    const filteredItems = state.exam.items.filter(function (item) {
      const pick = state.exam.answers[item.index] || '';
      const isRight = Boolean(pick && item.question.answer && pick === item.question.answer);
      if (filter === 'correct') return isRight;
      if (filter === 'wrong') return Boolean(pick && !isRight);
      if (filter === 'skipped') return !pick;
      if (filter === 'flagged') return Boolean(state.exam.flags[item.index]);
      return true;
    });

    const breakdownHtml = res.sections.map(function (sec) {
      const pct = sec.total > 0 ? Math.round((sec.correct / sec.total) * 100) : 0;
      const fillClass = pct >= 75 ? ' is-high' : (pct < 45 ? ' is-low' : '');
      return (
        '<div class="breakdown-item">' +
          '<div class="breakdown-row">' +
            '<span class="breakdown-name">' + escapeHtml(sec.label) + '</span>' +
            '<span class="section-score-num">' + sec.correct + '/' + sec.total + ' câu · ' + formatDecimal(sec.points, 2) + '/' + formatDecimal(sec.maxPoints, 2) + 'đ</span>' +
          '</div>' +
          '<div class="breakdown-bar"><div class="breakdown-fill' + fillClass + '" style="width:' + pct + '%"></div></div>' +
        '</div>'
      );
    }).join('');

    const filterChips = [
      { id: 'all', label: 'Tất cả', count: res.total },
      { id: 'wrong', label: 'Làm sai', count: res.wrong },
      { id: 'skipped', label: 'Bỏ trống', count: res.skipped },
      { id: 'correct', label: 'Làm đúng', count: res.correct },
      { id: 'flagged', label: 'Đã đánh dấu', count: flaggedCount }
    ];

    const cardsHtml = filteredItems.length > 0
      ? '<div class="question-list">' + filteredItems.map(renderReviewQuestionCard).join('') + '</div>'
      : '<div class="empty-state"><h2 class="empty-title">Không có câu nào trong nhóm lọc này</h2><div class="empty-actions"><button type="button" class="btn btn-outline btn-sm" data-review-filter="all">Xem tất cả 28 câu</button></div></div>';

    const essays = state.exam.essays || [];
    const hasEssays = essays.length > 0;
    const essayScore = hasEssays ? computeEssaySelfScore() : 0;
    const total10 = hasEssays ? (res.score7 + essayScore) : res.score10;

    const essayReviewSection = hasEssays
      ? '<div class="exam-part-header is-essay">' +
          '<h2 class="exam-part-title">Phần II · Tự luận (Tự chấm &amp; Lời giải)</h2>' +
          '<span class="exam-part-meta" id="essay-total-meta">Tự chấm: ' + formatDecimal(essayScore, 2) + ' / ' + formatDecimal(res.essayMax || 3, 2) + 'đ</span>' +
        '</div>' +
        '<div class="essay-list">' + essays.map(function (es) { return renderEssayCard(es, true); }).join('') + '</div>'
      : '';

    const essayNavBlock = hasEssays
      ? '<div class="nav-section-label">Phần II · Tự luận (3,00đ)</div>' +
        '<div class="nav-grid-essay" id="exam-essay-nav-grid">' + renderEssayNavGridHtml(true) + '</div>'
      : '';

    const headingTitle = state.exam.fixedExamTitle
      ? ('Kết quả ' + state.exam.fixedExamTitle)
      : 'Kết quả bài thi thử 28 câu';
    const primaryScoreHtml = hasEssays
      ? '<div class="score-primary">' +
          '<span class="score-value" id="review-total-10">' + formatDecimal(total10, 2) + '</span>' +
          '<span class="score-denom">/ 10,00 điểm (tổng hợp)</span>' +
        '</div>' +
        '<div class="score-secondary-list">' +
          '<span class="score-pill">Trắc nghiệm: <strong class="tabular">' + formatDecimal(res.score7, 2) + ' / ' + formatDecimal(res.maxScore7, 2) + 'đ</strong></span>' +
          '<span class="score-pill">Tự luận tự chấm: <strong class="tabular" id="review-essay-score">' + formatDecimal(essayScore, 2) + ' / ' + formatDecimal(res.essayMax || 3, 2) + 'đ</strong></span>' +
          '<span class="score-pill">Đúng <strong class="tabular">' + res.correct + '/' + res.total + '</strong></span>' +
          '<span class="score-pill">Thời gian: <strong>' + escapeHtml(formatDurationVi(res.elapsedSec)) + '</strong></span>' +
        '</div>'
      : '<div class="score-primary">' +
          '<span class="score-value">' + formatDecimal(res.score7, 2) + '</span>' +
          '<span class="score-denom">/ ' + formatDecimal(res.maxScore7, 2) + ' điểm</span>' +
        '</div>' +
        '<div class="score-secondary-list">' +
          '<span class="score-pill">Quy đổi thang 10: <strong class="tabular">' + formatDecimal(res.score10, 2) + ' / 10,00</strong></span>' +
          '<span class="score-pill">Đúng <strong class="tabular">' + res.correct + '/' + res.total + '</strong></span>' +
          '<span class="score-pill">Thời gian: <strong>' + escapeHtml(formatDurationVi(res.elapsedSec)) + '</strong></span>' +
        '</div>';
    const retakeBtnLabel = hasEssays ? 'Làm lại đề này' : 'Tạo đề mới';

    root.innerHTML =
      '<div class="exam-shell">' +
        '<div class="exam-main-col">' +
          '<section class="results-card" aria-label="Kết quả bài thi thử">' +
            '<div class="results-top">' +
              '<div>' +
                '<h1 class="page-title">' + escapeHtml(headingTitle) + '</h1>' +
                '<div class="results-score-group" style="margin-top:8px;">' +
                  primaryScoreHtml +
                '</div>' +
              '</div>' +
              '<div class="results-actions">' +
                '<button type="button" class="btn btn-primary" data-action="exam-new">' + ICONS.refresh + '<span>' + retakeBtnLabel + '</span></button>' +
                '<button type="button" class="btn btn-outline" data-action="exam-setup">Chọn đề khác</button>' +
              '</div>' +
            '</div>' +
            '<div class="section-breakdown">' + breakdownHtml + '</div>' +
          '</section>' +

          (hasEssays ? '<div class="exam-part-header"><h2 class="exam-part-title">Phần I · Chữa bài Trắc nghiệm</h2><span class="exam-part-meta">' + res.correct + '/' + res.total + ' đúng · ' + formatDecimal(res.score7, 2) + 'đ</span></div>' : '') +

          '<div class="review-filter-bar">' +
            '<div class="filter-chips" role="group" aria-label="Lọc câu khi chữa bài">' +
              filterChips.map(function (ch) {
                return '<button type="button" class="filter-chip' + (filter === ch.id ? ' is-active' : '') + '" data-review-filter="' + ch.id + '"><span>' + ch.label + '</span><span class="chip-count">' + ch.count + '</span></button>';
              }).join('') +
            '</div>' +
            ((res.wrong + res.skipped) > 0
              ? '<button type="button" class="btn btn-outline btn-sm" data-action="review-open-wrong">' + ICONS.eye + '<span>Mở lời giải câu sai / trống</span></button>'
              : '') +
          '</div>' +

          cardsHtml +
          essayReviewSection +
        '</div>' +

        '<aside class="exam-nav-panel" aria-label="Sơ đồ chấm điểm">' +
          '<div class="exam-progress-meta">' +
            '<span>' + (hasEssays ? 'Phần I · Trắc nghiệm' : 'Chi tiết 28 câu') + '</span>' +
            '<strong class="tabular">' + res.correct + '/' + res.total + ' đúng</strong>' +
          '</div>' +
          '<div class="nav-grid-28">' + renderExamNavGridHtml(true) + '</div>' +
          essayNavBlock +
          '<div class="nav-legend">' +
            '<span class="legend-item"><span class="legend-dot correct"></span>Đúng</span>' +
            '<span class="legend-item"><span class="legend-dot wrong"></span>Sai</span>' +
            '<span class="legend-item"><span class="legend-dot"></span>Bỏ trống</span>' +
            '<span class="legend-item"><span class="legend-dot flagged"></span>Đánh dấu</span>' +
          '</div>' +
          '<div class="exam-nav-actions">' +
            '<button type="button" class="btn btn-primary btn-block" data-action="exam-new">' + ICONS.refresh + '<span>' + retakeBtnLabel + '</span></button>' +
            '<button type="button" class="btn btn-outline btn-sm btn-block" data-action="go-practice">Về chế độ Ôn tập</button>' +
          '</div>' +
        '</aside>' +
      '</div>';

    attachImageFallbacks(root);
    typesetMath(root);
  }

  function scrollToExamCard(idx) {
    const target = document.getElementById('exam-q-' + idx);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    target.classList.add('is-highlighted');
    setTimeout(function () {
      target.classList.remove('is-highlighted');
    }, 900);
  }

  // --------------------------------------------------------------------------
  // 10. Event Binding (Delegated, Clean & Interruptible)
  // --------------------------------------------------------------------------

  function bindEvents() {
    // Mode switcher tabs
    document.querySelectorAll('.mode-tab[data-mode]').forEach(function (tab) {
      tab.addEventListener('click', function () {
        switchWorkspaceMode(tab.getAttribute('data-mode'));
      });
    });

    // Mobile sidebar controls
    const toggleBtn = document.getElementById('btn-sidebar-toggle');
    const closeBtn = document.getElementById('btn-sidebar-close');
    const backdrop = document.getElementById('sidebar-backdrop');
    if (toggleBtn) toggleBtn.addEventListener('click', openMobileSidebar);
    if (closeBtn) closeBtn.addEventListener('click', closeMobileSidebar);
    if (backdrop) backdrop.addEventListener('click', closeMobileSidebar);

    // System banner dismiss
    document.querySelectorAll('[data-dismiss]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const target = document.getElementById(btn.getAttribute('data-dismiss'));
        if (target) target.hidden = true;
      });
    });

    // Quick jump references (hoisted so topic/filter switches can clear stale jump numbers)
    const jumpForm = document.getElementById('quick-jump-form');
    const jumpInput = document.getElementById('quick-jump-input');

    // Practice sidebar topic selection
    const topicList = document.getElementById('sidebar-topic-list');
    if (topicList) {
      topicList.addEventListener('click', function (evt) {
        const item = evt.target.closest('[data-topic-id]');
        if (!item) return;
        const topicId = item.getAttribute('data-topic-id');
        if (state.practice.selectedTopic !== topicId) {
          state.practice.selectedTopic = topicId;
          state.practice.page = 1;
          if (jumpInput) jumpInput.value = '';
          renderPracticeSidebar();
          renderPracticeList();
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        closeMobileSidebar();
      });
    }

    // Search input (debounced) & clear button
    const searchInput = document.getElementById('practice-search');
    const clearSearchBtn = document.getElementById('btn-clear-search');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        const val = searchInput.value;
        if (clearSearchBtn) clearSearchBtn.hidden = !val;
        if (searchDebounceId) clearTimeout(searchDebounceId);
        searchDebounceId = setTimeout(function () {
          state.practice.search = val;
          state.practice.page = 1;
          renderPracticeList();
        }, 120);
      });
    }
    if (clearSearchBtn) {
      clearSearchBtn.addEventListener('click', function () {
        searchInput.value = '';
        clearSearchBtn.hidden = true;
        state.practice.search = '';
        state.practice.page = 1;
        renderPracticeList();
        searchInput.focus();
      });
    }

    // Page size selector
    const pageSizeEl = document.getElementById('practice-page-size');
    if (pageSizeEl) {
      pageSizeEl.value = String(state.prefs.pageSize);
      pageSizeEl.addEventListener('change', function () {
        const val = Number(pageSizeEl.value);
        if (val === 20 || val === 30 || val === 50) {
          state.prefs.pageSize = val;
          state.practice.page = 1;
          savePersistedState();
          renderPracticeList();
        }
      });
    }

    // Quick jump form
    if (jumpForm && jumpInput) {
      jumpForm.addEventListener('submit', function (evt) {
        evt.preventDefault();
        const num = parseInt(jumpInput.value, 10);
        const data = getPracticeFilteredQuestions();
        if (!Number.isFinite(num) || num < 1 || num > data.filtered.length) {
          showToast('Nhập số thứ tự từ 1 đến ' + Math.max(1, data.filtered.length) + '.');
          return;
        }
        jumpToPracticeQuestion(num);
      });
    }

    // Practice floating map open / collapse / backdrop / scope / cell jump
    const mapOpenBtn = document.getElementById('btn-practice-map-open');
    const mapCollapseBtn = document.getElementById('btn-practice-map-collapse');
    const mapBackdropEl = document.getElementById('practice-map-backdrop');
    const mapScopeEl = document.getElementById('practice-map-scope');
    const mapGridEl = document.getElementById('practice-map-grid');
    if (mapOpenBtn) {
      mapOpenBtn.addEventListener('click', function () {
        setPracticeMapOpen(true);
      });
    }
    if (mapCollapseBtn) {
      mapCollapseBtn.addEventListener('click', function () {
        setPracticeMapOpen(false);
      });
    }
    if (mapBackdropEl) {
      mapBackdropEl.addEventListener('click', function () {
        setPracticeMapOpen(false);
      });
    }
    if (mapScopeEl) {
      mapScopeEl.addEventListener('click', function (evt) {
        const btn = evt.target.closest('[data-map-scope]');
        if (!btn) return;
        const nextScope = btn.getAttribute('data-map-scope');
        state.practice.mapScope = nextScope;
        const data = getPracticeFilteredQuestions();
        const pageSize = state.prefs.pageSize;
        const startIdx = (state.practice.page - 1) * pageSize;
        const endIdx = Math.min(data.filtered.length, startIdx + pageSize);
        renderPracticeMap(data, startIdx, endIdx);
      });
    }
    if (mapGridEl) {
      mapGridEl.addEventListener('click', function (evt) {
        const cell = evt.target.closest('[data-practice-map-idx]');
        if (!cell) return;
        const num = parseInt(cell.getAttribute('data-practice-map-idx'), 10);
        if (window.innerWidth <= 960) {
          setPracticeMapOpen(false);
        }
        jumpToPracticeQuestion(num);
      });
    }

    // Practice filter chips
    const chipGroup = document.getElementById('practice-filter-chips');
    if (chipGroup) {
      chipGroup.addEventListener('click', function (evt) {
        const chip = evt.target.closest('.filter-chip[data-filter]');
        if (!chip) return;
        const nextFilter = chip.getAttribute('data-filter');
        if (state.practice.filter !== nextFilter) {
          state.practice.filter = nextFilter;
          state.practice.page = 1;
          if (jumpInput) jumpInput.value = '';
          renderPracticeList();
        }
      });
    }

    // Practice pagination (top & bottom)
    ['practice-pagination-top', 'practice-pagination-bottom'].forEach(function (id) {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('click', function (evt) {
        const btn = evt.target.closest('[data-page]');
        if (!btn || btn.disabled) return;
        const nextPage = parseInt(btn.getAttribute('data-page'), 10);
        if (Number.isFinite(nextPage) && nextPage >= 1 && nextPage !== state.practice.page) {
          state.practice.page = nextPage;
          renderPracticeList();
          const header = document.getElementById('practice-header');
          if (header) header.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // Toggle all solutions on current page
    const togglePageSolBtn = document.getElementById('btn-toggle-page-solutions');
    if (togglePageSolBtn) {
      togglePageSolBtn.addEventListener('click', function () {
        const cards = document.querySelectorAll('#practice-question-list [data-card-qid]');
        const shouldOpen = togglePageSolBtn.getAttribute('data-all-open') !== 'true';
        const qList = [];
        cards.forEach(function (card) {
          const qId = card.getAttribute('data-card-qid');
          const q = state.questionMap.get(qId);
          if (q) qList.push(q);
          if (shouldOpen) state.practice.openSolutions.add(qId);
          else state.practice.openSolutions.delete(qId);
          const btn = card.querySelector('[data-practice-solution]');
          const collapse = card.querySelector('.solution-collapse');
          if (btn && collapse) toggleSolutionDom(btn, collapse, shouldOpen);
        });
        updateTogglePageSolutionsButton(qList);
      });
    }

    // Reset current topic answers
    const resetTopicBtn = document.getElementById('btn-reset-topic');
    if (resetTopicBtn) {
      resetTopicBtn.addEventListener('click', function () {
        const topicQuestions = getQuestionsInSelectedTopic();
        const topicTitle = state.practice.selectedTopic === 'all'
          ? 'toàn bộ danh sách đang xem'
          : (state.topicMap.get(state.practice.selectedTopic) || {}).title || 'chương này';
        openConfirmModal({
          title: 'Làm lại ' + topicTitle + '?',
          description: 'Các đáp án đã chọn trong mục này sẽ được xóa để bạn luyện lại từ đầu. Các câu đã đánh dấu vẫn được giữ.',
          confirmLabel: 'Xóa đáp án mục này',
          cancelLabel: 'Giữ nguyên',
          variant: 'danger',
          onConfirm: function () {
            topicQuestions.forEach(function (q) {
              delete state.answers[q.id];
            });
            savePersistedState();
            renderPracticeSidebar();
            renderPracticeList();
            renderHeaderStatus();
            showToast('Đã đặt lại tiến độ ' + topicTitle + '.');
          }
        });
      });
    }

    // Reset all practice progress
    const resetAllBtn = document.getElementById('btn-reset-all-practice');
    if (resetAllBtn) {
      resetAllBtn.addEventListener('click', function () {
        openConfirmModal({
          title: 'Đặt lại toàn bộ tiến độ ôn tập?',
          description: 'Toàn bộ đáp án đã chọn và danh sách câu đã đánh dấu trong chế độ Ôn tập sẽ bị xóa. Lịch sử thi thử không bị ảnh hưởng.',
          confirmLabel: 'Xóa toàn bộ tiến độ',
          cancelLabel: 'Hủy',
          variant: 'danger',
          onConfirm: function () {
            state.answers = {};
            state.bookmarks = {};
            state.practice.openSolutions.clear();
            savePersistedState();
            renderPracticeSidebar();
            renderPracticeList();
            renderHeaderStatus();
            closeMobileSidebar();
            showToast('Đã đặt lại toàn bộ tiến độ ôn tập.');
          }
        });
      });
    }

    // Global delegated clicks inside main workspace & header
    document.addEventListener('click', function (evt) {
      // Image lightbox trigger
      const lbBtn = evt.target.closest('[data-lightbox-src]');
      if (lbBtn) {
        openLightbox(lbBtn.getAttribute('data-lightbox-src'), lbBtn.getAttribute('data-lightbox-caption'));
        return;
      }

      // Practice: Pick answer option
      const practicePick = evt.target.closest('[data-practice-pick]');
      if (practicePick) {
        const qId = practicePick.getAttribute('data-qid');
        const choice = practicePick.getAttribute('data-practice-pick');
        if (!qId || !choice) return;
        state.answers[qId] = choice;
        savePersistedState();
        updateSinglePracticeCard(qId);
        return;
      }

      // Practice: Reset single question
      const practiceReset = evt.target.closest('[data-practice-reset]');
      if (practiceReset) {
        const qId = practiceReset.getAttribute('data-practice-reset');
        delete state.answers[qId];
        savePersistedState();
        updateSinglePracticeCard(qId);
        return;
      }

      // Practice: Bookmark question
      const bookmarkBtn = evt.target.closest('[data-practice-bookmark]');
      if (bookmarkBtn) {
        const qId = bookmarkBtn.getAttribute('data-practice-bookmark');
        if (state.bookmarks[qId]) delete state.bookmarks[qId];
        else state.bookmarks[qId] = true;
        savePersistedState();
        if (state.practice.filter === 'bookmarked' && !state.bookmarks[qId]) {
          renderPracticeList();
        } else {
          updateSinglePracticeCard(qId);
        }
        return;
      }

      // Practice: Mandatory "+" Solution toggle
      const practiceSol = evt.target.closest('[data-practice-solution]');
      if (practiceSol) {
        const qId = practiceSol.getAttribute('data-practice-solution');
        const collapse = document.getElementById(practiceSol.getAttribute('aria-controls'));
        if (!collapse) return;
        const willOpen = !state.practice.openSolutions.has(qId);
        if (willOpen) state.practice.openSolutions.add(qId);
        else state.practice.openSolutions.delete(qId);
        toggleSolutionDom(practiceSol, collapse, willOpen);
        const visibleIds = Array.from(document.querySelectorAll('#practice-question-list [data-card-qid]'))
          .map(function (el) { return state.questionMap.get(el.getAttribute('data-card-qid')); })
          .filter(Boolean);
        updateTogglePageSolutionsButton(visibleIds);
        return;
      }

      // Clear practice filters empty-state CTA
      const clearFiltersBtn = evt.target.closest('[data-action="clear-practice-filters"]');
      if (clearFiltersBtn) {
        state.practice.search = '';
        state.practice.filter = 'all';
        state.practice.page = 1;
        if (searchInput) searchInput.value = '';
        if (clearSearchBtn) clearSearchBtn.hidden = true;
        renderPracticeList();
        return;
      }

      // Exam Setup: Mode choice card (auto-suggests 60 min for fixed TN+TL exams)
      const examModeCard = evt.target.closest('[data-exam-mode]');
      if (examModeCard) {
        const nextMode = examModeCard.getAttribute('data-exam-mode');
        const wasFixed = state.fullExamMap.has(state.exam.mode);
        const isFixed = state.fullExamMap.has(nextMode);
        state.exam.mode = nextMode;
        state.prefs.examMode = nextMode;
        if (isFixed && !wasFixed && state.exam.minutes === 45) {
          state.exam.minutes = 60;
          state.prefs.examMinutes = 60;
        } else if (!isFixed && wasFixed && state.exam.minutes === 60) {
          state.exam.minutes = 45;
          state.prefs.examMinutes = 45;
        }
        savePersistedState();
        renderExamView();
        return;
      }

      // Exam Setup: Time pill
      const timePill = evt.target.closest('[data-exam-minutes]');
      if (timePill) {
        state.exam.minutes = Number(timePill.getAttribute('data-exam-minutes'));
        state.prefs.examMinutes = state.exam.minutes;
        savePersistedState();
        renderExamView();
        return;
      }

      // Exam Setup: Start
      if (evt.target.closest('[data-action="exam-start"]')) {
        startNewExam();
        return;
      }

      // Exam Setup: Clear history
      if (evt.target.closest('[data-action="clear-exam-history"]')) {
        openConfirmModal({
          title: 'Xóa lịch sử thi thử?',
          description: 'Các bản ghi điểm số thi thử gần đây trên trình duyệt này sẽ bị xóa.',
          confirmLabel: 'Xóa lịch sử',
          cancelLabel: 'Hủy',
          variant: 'danger',
          onConfirm: function () {
            state.examHistory = [];
            savePersistedState();
            renderExamView();
            showToast('Đã xóa lịch sử thi thử.');
          }
        });
        return;
      }

      // Exam Active: Pick answer
      const examPick = evt.target.closest('[data-exam-pick]');
      if (examPick && state.exam.phase === 'active') {
        const idx = Number(examPick.getAttribute('data-exam-idx'));
        const choice = examPick.getAttribute('data-exam-pick');
        state.exam.answers[idx] = choice;
        updateExamActiveInPlace(idx);
        return;
      }

      // Exam Active: Flag question for review
      const examFlag = evt.target.closest('[data-exam-flag]');
      if (examFlag && state.exam.phase === 'active') {
        const idx = Number(examFlag.getAttribute('data-exam-flag'));
        if (state.exam.flags[idx]) delete state.exam.flags[idx];
        else state.exam.flags[idx] = true;
        updateExamActiveInPlace(idx);
        return;
      }

      // Exam Active: View switcher (All 28 vs Single question)
      const examViewBtn = evt.target.closest('[data-exam-view]');
      if (examViewBtn && state.exam.phase === 'active') {
        const nextView = examViewBtn.getAttribute('data-exam-view');
        if (state.exam.view !== nextView) {
          state.exam.view = nextView;
          state.prefs.examView = nextView;
          savePersistedState();
          renderExamView();
        }
        return;
      }

      // Exam Active: Single-mode Prev / Next
      const examStepBtn = evt.target.closest('[data-exam-step]');
      if (examStepBtn && !examStepBtn.disabled && state.exam.phase === 'active') {
        const delta = Number(examStepBtn.getAttribute('data-exam-step'));
        const nextIdx = state.exam.currentIndex + delta;
        if (nextIdx >= 0 && nextIdx < state.exam.items.length) {
          state.exam.currentIndex = nextIdx;
          renderExamView();
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        return;
      }

      // Exam Navigator 28-cell jump (works in both Active & Review!)
      const jumpCell = evt.target.closest('[data-exam-jump]');
      if (jumpCell) {
        const idx = Number(jumpCell.getAttribute('data-exam-jump'));
        if (state.exam.phase === 'active') {
          if (state.exam.view === 'single') {
            state.exam.currentIndex = idx;
            renderExamView();
            window.scrollTo({ top: 0, behavior: 'auto' });
          } else {
            scrollToExamCard(idx);
          }
        } else if (state.exam.phase === 'review') {
          if (!document.getElementById('exam-q-' + idx)) {
            state.exam.reviewFilter = 'all';
            renderExamView();
          }
          scrollToExamCard(idx);
        }
        return;
      }

      // Exam Active: Submit
      if (evt.target.closest('[data-action="exam-submit"]')) {
        if (state.exam.phase === 'active') requestSubmitExam();
        return;
      }

      // Exam Active: Cancel exam
      if (evt.target.closest('[data-action="exam-cancel"]')) {
        openConfirmModal({
          title: 'Hủy bài thi hiện tại?',
          description: 'Toàn bộ các đáp án đang chọn trong đề này sẽ không được lưu.',
          confirmLabel: 'Hủy bài thi',
          cancelLabel: 'Tiếp tục làm',
          variant: 'danger',
          onConfirm: function () {
            stopExamTimer();
            state.exam.phase = 'setup';
            renderHeaderStatus();
            renderExamView();
          }
        });
        return;
      }

      // Exam Review: Filter chips
      const revFilter = evt.target.closest('[data-review-filter]');
      if (revFilter && state.exam.phase === 'review') {
        state.exam.reviewFilter = revFilter.getAttribute('data-review-filter');
        renderExamView();
        return;
      }

      // Exam Review: Mandatory "+" Solution toggle
      const revSol = evt.target.closest('[data-review-solution]');
      if (revSol && state.exam.phase === 'review') {
        const idx = Number(revSol.getAttribute('data-review-solution'));
        const collapse = document.getElementById(revSol.getAttribute('aria-controls'));
        if (!collapse) return;
        const willOpen = !state.exam.reviewOpenSolutions.has(idx);
        if (willOpen) state.exam.reviewOpenSolutions.add(idx);
        else state.exam.reviewOpenSolutions.delete(idx);
        toggleSolutionDom(revSol, collapse, willOpen);
        return;
      }

      // Exam Review: Open all wrong/skipped solutions
      if (evt.target.closest('[data-action="review-open-wrong"]')) {
        state.exam.items.forEach(function (item) {
          const pick = state.exam.answers[item.index] || '';
          const isRight = Boolean(pick && item.question.answer && pick === item.question.answer);
          if (!isRight) state.exam.reviewOpenSolutions.add(item.index);
        });
        renderExamView();
        return;
      }

      // Exam Review: Essay "+" Solution toggle
      const essaySol = evt.target.closest('[data-essay-solution]');
      if (essaySol && state.exam.phase === 'review') {
        const esId = essaySol.getAttribute('data-essay-solution');
        const collapse = document.getElementById(essaySol.getAttribute('aria-controls'));
        if (!collapse) return;
        const willOpen = !state.exam.reviewOpenEssays.has(esId);
        if (willOpen) state.exam.reviewOpenEssays.add(esId);
        else state.exam.reviewOpenEssays.delete(esId);
        toggleSolutionDom(essaySol, collapse, willOpen);
        return;
      }

      // Exam Review: Essay self-grading pills
      const essayScoreBtn = evt.target.closest('[data-essay-score]');
      if (essayScoreBtn && state.exam.phase === 'review') {
        const scoreKey = essayScoreBtn.getAttribute('data-essay-score');
        const val = parseFloat(essayScoreBtn.getAttribute('data-score-val')) || 0;
        state.exam.essayScores[scoreKey] = val;
        const group = essayScoreBtn.closest('.essay-self-grade');
        if (group) {
          group.querySelectorAll('.essay-score-pill').forEach(function (b) {
            b.classList.toggle('is-active', b === essayScoreBtn);
          });
        }
        const esId = scoreKey.split(':')[0];
        const esObj = state.exam.essays.find(function (e) { return e.id === esId; });
        if (esObj) {
          let sum = 0;
          esObj.parts.forEach(function (pt) {
            const v = state.exam.essayScores[esObj.id + ':' + pt.label];
            if (typeof v === 'number') sum += v;
          });
          const badge = document.querySelector('[data-essay-sum="' + escapeAttrSelector(esId) + '"]');
          if (badge) badge.textContent = 'Tự chấm: ' + formatDecimal(sum, 2) + '/' + formatDecimal(esObj.points, 2) + 'đ';
        }
        const totalEssay = computeEssaySelfScore();
        const maxEssay = state.exam.result ? (state.exam.result.essayMax || 3) : 3;
        const mcqScore = state.exam.result ? state.exam.result.score7 : 0;
        const essayMeta = document.getElementById('essay-total-meta');
        if (essayMeta) essayMeta.textContent = 'Tự chấm: ' + formatDecimal(totalEssay, 2) + ' / ' + formatDecimal(maxEssay, 2) + 'đ';
        const essayPill = document.getElementById('review-essay-score');
        if (essayPill) essayPill.textContent = formatDecimal(totalEssay, 2) + ' / ' + formatDecimal(maxEssay, 2) + 'đ';
        const tot10 = document.getElementById('review-total-10');
        if (tot10) tot10.textContent = formatDecimal(mcqScore + totalEssay, 2);
        const esGrid = document.getElementById('exam-essay-nav-grid');
        if (esGrid) esGrid.innerHTML = renderEssayNavGridHtml(true);
        return;
      }

      // Exam Navigator: Jump to Essay card
      const essayJump = evt.target.closest('[data-essay-jump]');
      if (essayJump) {
        const esId = essayJump.getAttribute('data-essay-jump');
        const target = document.getElementById('essay-q-' + esId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          target.classList.add('is-highlighted');
          setTimeout(function () { target.classList.remove('is-highlighted'); }, 900);
        }
        return;
      }

      // Exam Review: New Exam
      if (evt.target.closest('[data-action="exam-new"]')) {
        startNewExam();
        const fx = state.fullExamMap.get(state.exam.mode);
        showToast(fx ? ('Đã làm mới ' + fx.title + '.') : 'Đã tạo đề thi thử 28 câu mới.');
        return;
      }

      // Exam Review: Back to Setup
      if (evt.target.closest('[data-action="exam-setup"]')) {
        state.exam.phase = 'setup';
        renderHeaderStatus();
        renderExamView();
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      // Exam Review: Go to Practice
      if (evt.target.closest('[data-action="go-practice"]')) {
        applyWorkspaceMode('practice');
      }
    });

    // Save essay scratchpad notes live without re-rendering
    document.addEventListener('input', function (evt) {
      const ta = evt.target && evt.target.closest ? evt.target.closest('[data-essay-note]') : null;
      if (!ta || state.exam.phase !== 'active') return;
      const esId = ta.getAttribute('data-essay-note');
      state.exam.essayNotes[esId] = ta.value;
      const esGrid = document.getElementById('exam-essay-nav-grid');
      if (esGrid) esGrid.innerHTML = renderEssayNavGridHtml(false);
    });

    // Confirm modal actions
    const confirmModal = document.getElementById('confirm-modal');
    const confirmCancel = document.getElementById('confirm-cancel');
    const confirmOk = document.getElementById('confirm-ok');
    if (confirmCancel) confirmCancel.addEventListener('click', closeConfirmModal);
    if (confirmOk) {
      confirmOk.addEventListener('click', function () {
        const fn = confirmCallback;
        closeConfirmModal();
        if (fn) fn();
      });
    }
    if (confirmModal) {
      confirmModal.addEventListener('click', function (evt) {
        if (evt.target === confirmModal) closeConfirmModal();
      });
    }

    // Lightbox close
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxClose = document.getElementById('lightbox-close');
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxModal) {
      lightboxModal.addEventListener('click', function (evt) {
        if (evt.target === lightboxModal) closeLightbox();
      });
    }

    // Keyboard shortcuts (zero animation delay)
    document.addEventListener('keydown', function (evt) {
      if (evt.key === 'Escape') {
        closeConfirmModal();
        closeLightbox();
        closeMobileSidebar();
        if (window.innerWidth <= 960 && state.prefs.practiceMapOpen) {
          setPracticeMapOpen(false);
        }
        return;
      }

      const tag = evt.target && evt.target.tagName ? evt.target.tagName.toLowerCase() : '';
      const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select';

      if (evt.key === '/' && !isTyping && state.mode === 'practice') {
        evt.preventDefault();
        if (searchInput) searchInput.focus();
        return;
      }

      if ((evt.key === 'm' || evt.key === 'M') && !isTyping && state.mode === 'practice') {
        evt.preventDefault();
        setPracticeMapOpen(!state.prefs.practiceMapOpen);
        return;
      }

      if (!isTyping && state.mode === 'exam' && state.exam.phase === 'active' && state.exam.view === 'single') {
        if (evt.key === 'ArrowLeft' && state.exam.currentIndex > 0) {
          state.exam.currentIndex -= 1;
          renderExamView();
        } else if (evt.key === 'ArrowRight' && state.exam.currentIndex < state.exam.items.length - 1) {
          state.exam.currentIndex += 1;
          renderExamView();
        }
      }
    });
  }

  // --------------------------------------------------------------------------
  // 11. Bootstrap
  // --------------------------------------------------------------------------

  function init() {
    loadAndNormalizeData();
    loadPersistedState();

    // Show subtle banner if running on temporary demo fallback
    const demoBanner = document.getElementById('banner-demo-data');
    if (demoBanner) demoBanner.hidden = !state.isDemo;

    // Hook KaTeX ready/error callbacks
    window.__vl1OnKatexReady = function () {
      checkKatexStatus();
      typesetMath(document.getElementById('main-workspace'));
    };
    window.__vl1OnKatexError = function () {
      checkKatexStatus();
    };

    initScrollbarAutohide();
    bindEvents();

    renderHeaderStatus();
    renderPracticeSidebar();
    renderPracticeList();
    setPracticeMapOpen(Boolean(state.prefs.practiceMapOpen), true);
    checkKatexStatus();

    // Fallback check after load in case CDN timed out silently offline
    window.addEventListener('load', function () {
      setTimeout(function () {
        if (typeof window.renderMathInElement !== 'function') {
          window.__vl1KatexFailed = true;
          checkKatexStatus();
        } else {
          typesetMath(document.getElementById('main-workspace'));
        }
      }, 600);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
