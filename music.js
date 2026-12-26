'use strict';

// Pure music theory, harmonic suggestions, voice leading, presets, URL/JSON codecs and SMF MIDI encoder.
const ChordMusic = (() => {
  const SHARP_NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const FLAT_NOTES = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'];
  const ASCII_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const ASCII_FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  // Flat keys according to circle of fifths (key pc mapped for major / minor feel).
  const FLAT_MAJOR_KEYS = new Set([5, 10, 3, 8, 1, 6]); // F, Bb, Eb, Ab, Db, Gb
  const FLAT_MINOR_KEYS = new Set([2, 7, 0, 5, 10, 3]); // Dm, Gm, Cm, Fm, Bbm, Ebm

  const QUALITIES = {
    maj:   { suffix: '',      ascii: '',      intervals: [0, 4, 7],          family: 'major', label: 'Major',  zh: '大三' },
    min:   { suffix: 'm',     ascii: 'm',     intervals: [0, 3, 7],          family: 'minor', label: 'Minor',  zh: '小三' },
    dim:   { suffix: 'dim',   ascii: 'dim',   intervals: [0, 3, 6],          family: 'dim',   label: 'Dim',    zh: '減三' },
    aug:   { suffix: 'aug',   ascii: 'aug',   intervals: [0, 4, 8],          family: 'aug',   label: 'Aug',    zh: '增三' },
    sus2:  { suffix: 'sus2',  ascii: 'sus2',  intervals: [0, 2, 7],          family: 'sus',   label: 'sus2',   zh: '掛二' },
    sus4:  { suffix: 'sus4',  ascii: 'sus4',  intervals: [0, 5, 7],          family: 'sus',   label: 'sus4',   zh: '掛四' },
    '5':   { suffix: '5',     ascii: '5',     intervals: [0, 7],             family: 'sus',   label: 'Power',  zh: '五度' },
    '6':   { suffix: '6',     ascii: '6',     intervals: [0, 4, 7, 9],       family: 'major', label: '6',      zh: '大六' },
    m6:    { suffix: 'm6',    ascii: 'm6',    intervals: [0, 3, 7, 9],       family: 'minor', label: 'm6',     zh: '小六' },
    maj7:  { suffix: 'maj7',  ascii: 'maj7',  intervals: [0, 4, 7, 11],      family: 'major', label: 'maj7',   zh: '大七' },
    '7':   { suffix: '7',     ascii: '7',     intervals: [0, 4, 7, 10],      family: 'dom',   label: '7',      zh: '屬七' },
    m7:    { suffix: 'm7',    ascii: 'm7',    intervals: [0, 3, 7, 10],      family: 'minor', label: 'm7',     zh: '小七' },
    m7b5:  { suffix: 'm7♭5',  ascii: 'm7b5',  intervals: [0, 3, 6, 10],      family: 'dim',   label: 'm7♭5',   zh: '半減七' },
    dim7:  { suffix: 'dim7',  ascii: 'dim7',  intervals: [0, 3, 6, 9],       family: 'dim',   label: 'dim7',   zh: '減七' },
    add9:  { suffix: 'add9',  ascii: 'add9',  intervals: [0, 4, 7, 14],      family: 'major', label: 'add9',   zh: '加九' },
    maj9:  { suffix: 'maj9',  ascii: 'maj9',  intervals: [0, 4, 7, 11, 14],  family: 'major', label: 'maj9',   zh: '大九' },
    '9':   { suffix: '9',     ascii: '9',     intervals: [0, 4, 7, 10, 14],  family: 'dom',   label: '9',      zh: '屬九' },
    m9:    { suffix: 'm9',    ascii: 'm9',    intervals: [0, 3, 7, 10, 14],  family: 'minor', label: 'm9',     zh: '小九' },
    '7sus4': { suffix: '7sus4', ascii: '7sus4', intervals: [0, 5, 7, 10],    family: 'dom',   label: '7sus4',  zh: '屬七掛四' }
  };

  const QUALITY_ORDER = [
    'maj', 'min', '7', 'maj7', 'm7', 'sus2', 'sus4', 'dim', 'aug',
    'add9', '6', 'm6', 'm7b5', 'dim7', 'maj9', '9', 'm9', '7sus4', '5'
  ];

  const MODES = {
    major: {
      id: 'major', label: 'Major', zh: '大調', minorBias: false,
      intervals: [0, 2, 4, 5, 7, 9, 11],
      triads: ['maj', 'min', 'min', 'maj', 'maj', 'min', 'dim'],
      sevenths: ['maj7', 'm7', 'm7', 'maj7', '7', 'm7', 'm7b5'],
      roles: ['T', 'S', 'T', 'S', 'D', 'T', 'D'],
      romans: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°']
    },
    minor: {
      id: 'minor', label: 'Minor', zh: '自然小調', minorBias: true,
      intervals: [0, 2, 3, 5, 7, 8, 10],
      triads: ['min', 'dim', 'maj', 'min', 'min', 'maj', 'maj'],
      sevenths: ['m7', 'm7b5', 'maj7', 'm7', 'm7', 'maj7', '7'],
      roles: ['T', 'S', 'T', 'S', 'D', 'S', 'D'],
      romans: ['i', 'ii°', '♭III', 'iv', 'v', '♭VI', '♭VII']
    },
    harmonic: {
      id: 'harmonic', label: 'Harmonic Minor', zh: '和聲小調', minorBias: true,
      intervals: [0, 2, 3, 5, 7, 8, 11],
      triads: ['min', 'dim', 'aug', 'min', 'maj', 'maj', 'dim'],
      sevenths: ['m7', 'm7b5', 'maj7', 'm7', '7', 'maj7', 'dim7'],
      roles: ['T', 'S', 'T', 'S', 'D', 'S', 'D'],
      romans: ['i', 'ii°', '♭III+', 'iv', 'V', '♭VI', 'vii°']
    },
    dorian: {
      id: 'dorian', label: 'Dorian', zh: '多利安', minorBias: true,
      intervals: [0, 2, 3, 5, 7, 9, 10],
      triads: ['min', 'min', 'maj', 'maj', 'min', 'dim', 'maj'],
      sevenths: ['m7', 'm7', 'maj7', '7', 'm7', 'm7b5', 'maj7'],
      roles: ['T', 'S', 'T', 'S', 'D', 'S', 'D'],
      romans: ['i', 'ii', '♭III', 'IV', 'v', 'vi°', '♭VII']
    },
    mixolydian: {
      id: 'mixolydian', label: 'Mixolydian', zh: '米索利迪安', minorBias: false,
      intervals: [0, 2, 4, 5, 7, 9, 10],
      triads: ['maj', 'min', 'dim', 'maj', 'min', 'min', 'maj'],
      sevenths: ['7', 'm7', 'm7b5', 'maj7', 'm7', 'm7', 'maj7'],
      roles: ['T', 'S', 'D', 'S', 'T', 'T', 'D'],
      romans: ['I', 'ii', 'iii°', 'IV', 'v', 'vi', '♭VII']
    },
    lydian: {
      id: 'lydian', label: 'Lydian', zh: '利迪安', minorBias: false,
      intervals: [0, 2, 4, 6, 7, 9, 11],
      triads: ['maj', 'maj', 'min', 'dim', 'maj', 'min', 'min'],
      sevenths: ['maj7', '7', 'm7', 'm7b5', 'maj7', 'm7', 'm7'],
      roles: ['T', 'D', 'T', 'D', 'D', 'T', 'T'],
      romans: ['I', 'II', 'iii', '♯iv°', 'V', 'vi', 'vii']
    }
  };

  const MODE_ORDER = ['major', 'minor', 'dorian', 'mixolydian', 'harmonic', 'lydian'];

  const STYLES = {
    block:      { id: 'block',      label: 'Sustained', zh: '長音柱式' },
    pulse:      { id: 'pulse',      label: 'Pop Pulse', zh: '流行四拍' },
    ballad:     { id: 'ballad',     label: 'Ballad',    zh: '抒情分解' },
    'arp-up':   { id: 'arp-up',     label: 'Arp Up',    zh: '上行琶音' },
    'arp-wave': { id: 'arp-wave',   label: 'Arp Wave',  zh: '往返琶音' },
    bossa:      { id: 'bossa',      label: 'Bossa',     zh: '波薩切分' }
  };

  const STYLE_ORDER = ['block', 'pulse', 'ballad', 'arp-up', 'arp-wave', 'bossa'];

  const TONES = {
    epiano: { id: 'epiano', label: 'E-Piano',    zh: '電鋼琴',   gm: 4 },
    piano:  { id: 'piano',  label: 'Felt Piano', zh: '柔和鋼琴', gm: 0 },
    pad:    { id: 'pad',    label: 'Warm Pad',   zh: '溫暖鋪底', gm: 89 },
    guitar: { id: 'guitar', label: 'Acoustic',   zh: '木吉他',   gm: 24 }
  };

  const TONE_ORDER = ['epiano', 'piano', 'pad', 'guitar'];

  const PRESETS = [
    {
      id: 'pop-axis', name: 'Pop Anthem', zh: '流行萬用進行', key: 0, mode: 'major', bpm: 96, style: 'ballad', tone: 'epiano',
      chords: [
        { root: 0, qual: 'maj', inv: 0, beats: 4 },
        { root: 7, qual: 'maj', inv: 0, beats: 4 },
        { root: 9, qual: 'min', inv: 0, beats: 4 },
        { root: 5, qual: 'maj', inv: 0, beats: 4 }
      ]
    },
    {
      id: 'jazz-251', name: 'Jazz ii–V–I', zh: '爵士 ii–V–I', key: 0, mode: 'major', bpm: 112, style: 'bossa', tone: 'epiano',
      chords: [
        { root: 2, qual: 'm7', inv: 0, beats: 4 },
        { root: 7, qual: '7', inv: 0, beats: 4 },
        { root: 0, qual: 'maj7', inv: 0, beats: 4 },
        { root: 9, qual: 'm7', inv: 0, beats: 4 }
      ]
    },
    {
      id: 'royal-road', name: 'Royal Road', zh: '日系王道進行', key: 5, mode: 'major', bpm: 120, style: 'pulse', tone: 'piano',
      chords: [
        { root: 10, qual: 'maj7', inv: 0, beats: 4 },
        { root: 0, qual: '7', inv: 0, beats: 4 },
        { root: 9, qual: 'm7', inv: 0, beats: 4 },
        { root: 2, qual: 'm7', inv: 0, beats: 4 }
      ]
    },
    {
      id: 'doo-wop', name: '50s Classic', zh: '50 年代經典', key: 7, mode: 'major', bpm: 104, style: 'arp-wave', tone: 'guitar',
      chords: [
        { root: 7, qual: 'maj', inv: 0, beats: 4 },
        { root: 4, qual: 'min', inv: 0, beats: 4 },
        { root: 0, qual: 'maj', inv: 0, beats: 4 },
        { root: 2, qual: '7', inv: 0, beats: 4 }
      ]
    },
    {
      id: 'emotional-vi', name: 'Minor Pop', zh: '抒情小調', key: 9, mode: 'minor', bpm: 84, style: 'ballad', tone: 'pad',
      chords: [
        { root: 9, qual: 'm7', inv: 0, beats: 4 },
        { root: 5, qual: 'maj7', inv: 0, beats: 4 },
        { root: 0, qual: 'maj', inv: 0, beats: 4 },
        { root: 7, qual: 'sus4', inv: 0, beats: 2 },
        { root: 7, qual: 'maj', inv: 0, beats: 2 }
      ]
    },
    {
      id: 'mixo-rock', name: 'Rock Groove', zh: '搖滾米索利迪安', key: 2, mode: 'mixolydian', bpm: 118, style: 'pulse', tone: 'guitar',
      chords: [
        { root: 2, qual: 'maj', inv: 0, beats: 4 },
        { root: 0, qual: 'maj', inv: 0, beats: 4 },
        { root: 7, qual: 'maj', inv: 0, beats: 4 },
        { root: 2, qual: 'maj', inv: 0, beats: 4 }
      ]
    },
    {
      id: 'andalusian', name: 'Andalusian', zh: '安達魯西亞進行', key: 4, mode: 'minor', bpm: 92, style: 'arp-up', tone: 'guitar',
      chords: [
        { root: 4, qual: 'min', inv: 0, beats: 4 },
        { root: 2, qual: 'maj', inv: 0, beats: 4 },
        { root: 0, qual: 'maj', inv: 0, beats: 4 },
        { root: 11, qual: '7', inv: 0, beats: 4 }
      ]
    },
    {
      id: 'blues-12', name: '12-Bar Blues', zh: '12 小節藍調', key: 9, mode: 'major', bpm: 108, style: 'bossa', tone: 'epiano',
      chords: [
        { root: 9, qual: '7', inv: 0, beats: 4 },
        { root: 9, qual: '7', inv: 0, beats: 4 },
        { root: 9, qual: '7', inv: 0, beats: 4 },
        { root: 9, qual: '7', inv: 0, beats: 4 },
        { root: 2, qual: '7', inv: 0, beats: 4 },
        { root: 2, qual: '7', inv: 0, beats: 4 },
        { root: 9, qual: '7', inv: 0, beats: 4 },
        { root: 9, qual: '7', inv: 0, beats: 4 },
        { root: 4, qual: '7', inv: 0, beats: 4 },
        { root: 2, qual: '7', inv: 0, beats: 4 },
        { root: 9, qual: '7', inv: 0, beats: 4 },
        { root: 4, qual: '7', inv: 0, beats: 4 }
      ]
    }
  ];

  const mod12 = n => ((n % 12) + 12) % 12;

  function prefersFlats(keyPc, modeId) {
    const mode = MODES[modeId] || MODES.major;
    return mode.minorBias ? FLAT_MINOR_KEYS.has(mod12(keyPc)) : FLAT_MAJOR_KEYS.has(mod12(keyPc));
  }

  function noteName(pc, keyPc = 0, modeId = 'major', ascii = false) {
    const flats = prefersFlats(keyPc, modeId);
    const table = ascii ? (flats ? ASCII_FLAT : ASCII_SHARP) : (flats ? FLAT_NOTES : SHARP_NOTES);
    return table[mod12(pc)];
  }

  function bassPcOf(chord) {
    if (typeof chord.bass === 'number' && Number.isInteger(chord.bass) && chord.bass >= 0 && chord.bass < 12) {
      return chord.bass;
    }
    const q = QUALITIES[chord.qual] || QUALITIES.maj;
    const inv = Math.max(0, Math.min(q.intervals.length - 1, Math.floor(chord.inv || 0)));
    return mod12(chord.root + q.intervals[inv]);
  }

  function chordSymbol(chord, keyPc = 0, modeId = 'major', ascii = false) {
    const q = QUALITIES[chord.qual] || QUALITIES.maj;
    const rootName = noteName(chord.root, keyPc, modeId, ascii);
    const suf = ascii ? q.ascii : q.suffix;
    const bass = bassPcOf(chord);
    const slash = bass !== mod12(chord.root) ? '/' + noteName(bass, keyPc, modeId, ascii) : '';
    return rootName + suf + slash;
  }

  function chordPitchClasses(chord) {
    const q = QUALITIES[chord.qual] || QUALITIES.maj;
    return q.intervals.map(iv => mod12(chord.root + iv));
  }

  function getRomanNumeral(keyPc, modeId, chord) {
    const mode = MODES[modeId] || MODES.major;
    const diff = mod12(chord.root - keyPc);
    const degIdx = mode.intervals.indexOf(diff);
    const q = QUALITIES[chord.qual] || QUALITIES.maj;
    const isMinorLike = q.family === 'minor' || q.family === 'dim';
    let base;
    if (degIdx !== -1) {
      const majRomans = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
      const prefixMap = mode.minorBias ? ['', '', '♭', '', '', '♭', '♭'] : ['', '', '', '', '', '', ''];
      const rawPrefix = mode.romans[degIdx].match(/^[♭♯]+/)?.[0] || prefixMap[degIdx];
      base = rawPrefix + (isMinorLike ? majRomans[degIdx].toLowerCase() : majRomans[degIdx]);
    } else {
      const chromatic = prefersFlats(keyPc, modeId)
        ? ['I', '♭II', 'II', '♭III', 'III', 'IV', '♭V', 'V', '♭VI', 'VI', '♭VII', 'VII']
        : ['I', '♯I', 'II', '♯II', 'III', 'IV', '♯IV', 'V', '♯V', 'VI', '♯VI', 'VII'];
      base = isMinorLike ? chromatic[diff].toLowerCase() : chromatic[diff];
    }
    if (q.family === 'dim') base += '°';
    else if (q.family === 'aug') base += '+';
    else if (chord.qual === '7') base += '7';
    else if (chord.qual === 'maj7') base += '△7';
    else if (chord.qual === 'm7') base += '7';
    else if (chord.qual === 'm7b5') base = base.replace(/°$/, '') + 'ø7';
    else if (chord.qual === 'dim7') base += '7';
    else if (chord.qual === 'sus2' || chord.qual === 'sus4' || chord.qual === '7sus4') base += chord.qual;
    return base;
  }

  function getDiatonicChords(keyPc, modeId, useSevenths = false) {
    const mode = MODES[modeId] || MODES.major;
    const list = [];
    for (let i = 0; i < 7; i++) {
      const root = mod12(keyPc + mode.intervals[i]);
      const qual = useSevenths ? mode.sevenths[i] : mode.triads[i];
      list.push({
        root,
        qual,
        inv: 0,
        beats: 4,
        bass: null,
        degree: i,
        role: mode.roles[i],
        roman: mode.romans[i] + (useSevenths ? (qual === 'maj7' ? '△7' : qual === 'm7b5' ? 'ø7' : '7') : ''),
        category: 'diatonic',
        reason: mode.roles[i] === 'T' ? 'Tonic' : mode.roles[i] === 'S' ? 'Subdominant' : 'Dominant',
        reasonZh: mode.roles[i] === 'T' ? '主和弦' : mode.roles[i] === 'S' ? '下屬和弦' : '屬和弦'
      });
    }
    return list;
  }

  function getChromaticChords(keyPc, modeId) {
    const mode = MODES[modeId] || MODES.major;
    const out = [];
    const seen = new Set(getDiatonicChords(keyPc, modeId, false).map(c => c.root + ':' + c.qual));
    const push = (offset, qual, roman, role, reason, reasonZh) => {
      const root = mod12(keyPc + offset);
      const id = root + ':' + qual;
      if (seen.has(id)) return;
      seen.add(id);
      out.push({ root, qual, inv: 0, beats: 4, bass: null, role, roman, category: role === 'SEC' ? 'secondary' : 'borrowed', reason, reasonZh });
    };
    if (!mode.minorBias) {
      // Secondary dominants in major keys
      push(2, '7', 'V/V', 'SEC', 'Leads to V', '導向屬和弦 V');
      push(4, '7', 'V/vi', 'SEC', 'Leads to vi', '導向小六級 vi');
      push(9, '7', 'V/ii', 'SEC', 'Leads to ii', '導向二級 ii');
      push(0, '7', 'V/IV', 'SEC', 'Leads to IV', '導向四級 IV');
      // Borrowed modal interchange from parallel minor
      push(5, 'min', 'iv', 'BOR', 'Borrowed minor IV', '借用小四級');
      push(10, 'maj', '♭VII', 'BOR', 'Mixolydian pull', '借用降七級');
      push(8, 'maj', '♭VI', 'BOR', 'Cinematic color', '借用降六級');
      push(3, 'maj', '♭III', 'BOR', 'Warm blues lift', '借用降三級');
      push(7, 'sus4', 'Vsus4', 'D', 'Suspended cadence', '屬掛四張力');
    } else {
      // Classic harmonic colors for minor keys
      push(7, '7', 'V7', 'SEC', 'Strong pull to i', '強解決回主和弦 i');
      push(5, 'maj', 'IV', 'BOR', 'Dorian brightness', '借用大四級（多利安）');
      push(1, 'maj', '♭II', 'BOR', 'Neapolitan tension', '拿坡里二級張力');
      push(0, 'maj', 'I', 'BOR', 'Picardy major lift', '皮卡第大三結尾');
      push(11, 'dim7', 'vii°7', 'SEC', 'Leading dim7 to i', '導音減七和弦');
      push(2, '7', 'V/v', 'SEC', 'Leads to v/V', '導向五級屬和弦');
    }
    return out;
  }

  function suggestNextChords(keyPc, modeId, prevChord, useSevenths = false) {
    const mode = MODES[modeId] || MODES.major;
    const diatonic = getDiatonicChords(keyPc, modeId, useSevenths);
    const chromatic = getChromaticChords(keyPc, modeId);

    const byDeg = (d, reason, reasonZh) => {
      const c = diatonic[d];
      return c ? { ...c, reason, reasonZh, category: 'recommended' } : null;
    };

    const next = [];
    if (!prevChord) {
      next.push(
        byDeg(0, 'Start on home tonic', '由主和弦起頭'),
        byDeg(5, 'Emotional minor start', '感性小調起頭'),
        byDeg(3, 'Open floating start', '開闊漂浮起頭'),
        byDeg(1, 'Smooth jazz entry', '柔和爵士起頭')
      );
    } else {
      const diff = mod12(prevChord.root - keyPc);
      const deg = mode.intervals.indexOf(diff);
      const majorMap = {
        0: [[4, 'Classic dominant lift', '經典屬進行'], [3, 'Warm open step', '開闊下屬'], [5, 'Soft relative shift', '自然關係小調'], [1, 'Smooth stepwise rise', '順接二級'], [2, 'Dreamy third lift', '夢幻三級']],
        1: [[4, 'Strong ii–V pull', '經典 ii–V 解決'], [6, 'Bright tension step', '導音張力'], [3, 'Soft hold on IV', '停駐下屬']],
        2: [[5, 'Natural iii–vi circle', '五度圈順接 vi'], [3, 'Lift to IV', '上行至四級'], [1, 'Gentle descent', '順階下行']],
        3: [[4, 'Build tension to V', '推動至屬和弦'], [0, 'Plagal cadence home', '變格回歸主和弦'], [1, 'Deepen subdominant', '延展下屬色彩'], [5, 'Reflective detour', '轉入小六級']],
        4: [[0, 'Full resolution home', '完滿解決回主和弦'], [5, 'Deceptive cadence', '假終止驚喜'], [3, 'Relaxed rock step', '搖滾反向回 IV']],
        5: [[3, 'Emotional anthem', '抒情主線進行'], [1, 'Circle to ii', '順五度接 ii'], [4, 'Lift to dominant', '拉升至屬和弦'], [0, 'Settle to tonic', '回到主和弦']],
        6: [[0, 'Resolve leading tone', '導音解決回主和弦'], [5, 'Deceptive resolve', '假解決至 vi'], [2, 'Modal sequence', '模進銜接 iii']]
      };
      const minorMap = {
        0: [[5, 'Dramatic cinematic drop', '戲劇化下沉'], [3, 'Deep minor pull', '穩重小下屬'], [6, 'Anthemic lift', '遼闊降七級'], [4, 'Classic dominant', '回歸屬和弦']],
        1: [[4, 'Strong cadence pull', '強終止進行'], [6, 'Step toward ♭VII', '推向降七級'], [0, 'Return home', '回到主和弦']],
        2: [[5, 'Warm descending fifth', '五度下行至 ♭VI'], [3, 'Soft minor step', '柔和轉小四級'], [6, 'Bright progression', '明快行進']],
        3: [[4, 'Build to dominant', '累積張力往 V'], [6, 'Open lift', '開闊上揚'], [0, 'Plagal home', '平靜回歸主和弦'], [5, 'Emotional swell', '情緒延展']],
        4: [[0, 'Resolve home to i', '解決回小主和弦'], [5, 'Deceptive minor drop', '戲劇性假終止'], [3, 'Hold tension', '維持張力']],
        5: [[6, 'Rising anthem move', '逐步拉升'], [3, 'Circle cadence', '五度順接'], [4, 'Prepare resolution', '準備解決'], [2, 'Bright contrast', '明亮對比']],
        6: [[0, 'Epic Aeolian home', '自然小調回歸'], [2, 'Bright relative lift', '明亮轉大三級'], [5, 'Step back down', '順階下行']]
      };
      const table = mode.minorBias ? minorMap : majorMap;
      if (deg !== -1 && table[deg]) {
        for (const [targetDeg, r, rz] of table[deg]) next.push(byDeg(targetDeg, r, rz));
      } else {
        // After a borrowed or secondary chord, suggest resolving a fifth down or returning to I/IV/V
        const fifthDown = mod12(prevChord.root + 5);
        const matchDiat = diatonic.find(c => c.root === fifthDown);
        if (matchDiat) next.push({ ...matchDiat, reason: 'Resolve down a 5th', reasonZh: '順五度圈解決', category: 'recommended' });
        next.push(byDeg(0, 'Return to tonic', '回到主和弦'), byDeg(3, 'Open to IV', '銜接下屬'), byDeg(4, 'Push to V', '銜接屬和弦'));
      }

      // Add 2 tasteful chromatic/secondary spice recommendations tailored to context
      if (!mode.minorBias) {
        if (deg === 0 || deg === 5) next.push(chromatic.find(c => c.roman === 'V/V') || chromatic[0]);
        if (deg === 3) next.push(chromatic.find(c => c.roman === 'iv') || chromatic[0]);
        if (deg === 2) next.push(chromatic.find(c => c.roman === 'V/vi') || chromatic[0]);
        if (deg === 4) next.push(chromatic.find(c => c.roman === '♭VI') || chromatic[0]);
      } else {
        if (deg === 5 || deg === 3 || deg === 1) next.push(chromatic.find(c => c.roman === 'V7') || chromatic[0]);
        if (deg === 0) next.push(chromatic.find(c => c.roman === 'IV') || chromatic[0]);
      }
    }

    const dedup = [];
    const seen = new Set();
    for (const item of next.filter(Boolean)) {
      const k = item.root + ':' + item.qual;
      if (seen.has(k)) continue;
      seen.add(k);
      dedup.push(item);
    }
    return { recommended: dedup.slice(0, 6), diatonic, chromatic };
  }

  // Smooth voice leading: bass around C2-C3 (36-48), upper chord tones near prev center (~60).
  function voiceLeadChord(chord, prevVoicing = null) {
    const q = QUALITIES[chord.qual] || QUALITIES.maj;
    const bassPc = bassPcOf(chord);
    // Keep bass warm between E2 (40) and E3 (52)
    let bassMidi = 48 + bassPc;
    while (bassMidi > 51) bassMidi -= 12;
    while (bassMidi < 39) bassMidi += 12;

    const pcs = q.intervals.map(iv => mod12(chord.root + iv));
    const prevCenter = prevVoicing && prevVoicing.length
      ? prevVoicing.reduce((a, b) => a + b, 0) / prevVoicing.length
      : 62;

    const voiced = [];
    // Keep root/bass separation clear, place upper notes closest to prevVoicing if given.
    for (let i = 0; i < pcs.length; i++) {
      const pc = pcs[i];
      let best = 60 + pc;
      let bestScore = Infinity;
      for (let oct = 3; oct <= 5; oct++) {
        const midi = oct * 12 + pc;
        if (midi < 52 || midi > 79) continue;
        let score = Math.abs(midi - prevCenter);
        if (prevVoicing && prevVoicing.length) {
          const minDist = Math.min(...prevVoicing.map(p => Math.abs(p - midi)));
          score = minDist * 1.4 + Math.abs(midi - prevCenter) * 0.45;
        } else if (i === 0) {
          score = Math.abs(midi - 58);
        }
        if (midi - bassMidi < 7) score += 20;
        if (score < bestScore) { bestScore = score; best = midi; }
      }
      if (!voiced.includes(best)) voiced.push(best);
    }
    voiced.sort((a, b) => a - b);
    // Guarantee at least root chord tones without awkward collapse on dense chords
    if (!voiced.length) voiced.push(60 + mod12(chord.root));
    return { bassMidi, notes: voiced };
  }

  function buildVoicings(chords) {
    const out = [];
    let prev = null;
    for (const chord of chords) {
      const v = voiceLeadChord(chord, prev);
      out.push(v);
      prev = v.notes;
    }
    return out;
  }

  // Shared accompaniment event builder used by both Web Audio playback and MIDI export.
  // Returns [{ offsetBeats, durationBeats, midi, velocity, isBass }]
  function buildPatternEvents(styleId, voicing, beats) {
    const ev = [];
    const dur = Math.max(1, Number(beats) || 4);
    const notes = voicing.notes;
    const bass = voicing.bassMidi;

    const pushChord = (start, len, vel = 0.68, strum = 0) => {
      notes.forEach((m, i) => {
        ev.push({ offsetBeats: start + i * strum, durationBeats: Math.max(0.18, len - i * strum), midi: m, velocity: vel - (i === 0 ? 0 : 0.04), isBass: false });
      });
    };

    if (styleId === 'block') {
      ev.push({ offsetBeats: 0, durationBeats: dur * 0.96, midi: bass, velocity: 0.78, isBass: true });
      pushChord(0, dur * 0.96, 0.70, 0.025);
    } else if (styleId === 'pulse') {
      for (let b = 0; b < dur; b++) {
        const strong = b === 0 || b === 2;
        if (b === 0 || (dur >= 4 && b === 2)) {
          ev.push({ offsetBeats: b, durationBeats: Math.min(1.85, dur - b), midi: bass, velocity: strong ? 0.78 : 0.66, isBass: true });
        }
        pushChord(b, 0.86, strong ? 0.68 : 0.50, 0.012);
      }
    } else if (styleId === 'ballad') {
      ev.push({ offsetBeats: 0, durationBeats: dur * 0.95, midi: bass, velocity: 0.76, isBass: true });
      if (dur >= 2) {
        ev.push({ offsetBeats: 0, durationBeats: 1.8, midi: notes[0], velocity: 0.60, isBass: false });
        for (let b = 0.5; b < dur - 0.1; b += 0.5) {
          const idx = Math.round(b * 2) % notes.length;
          const isBeat = Math.abs(b % 1) < 0.01;
          ev.push({ offsetBeats: b, durationBeats: 0.75, midi: notes[idx], velocity: isBeat ? 0.56 : 0.44, isBass: false });
        }
      } else {
        pushChord(0, dur * 0.92, 0.65, 0.04);
      }
    } else if (styleId === 'arp-up') {
      ev.push({ offsetBeats: 0, durationBeats: dur * 0.94, midi: bass, velocity: 0.74, isBass: true });
      const step = 0.5;
      const pool = notes.length >= 2 ? notes : [notes[0], notes[0] + 7];
      let i = 0;
      for (let t = 0; t < dur - 0.05; t += step) {
        ev.push({ offsetBeats: t, durationBeats: 0.68, midi: pool[i % pool.length], velocity: i % pool.length === 0 ? 0.64 : 0.50, isBass: false });
        i++;
      }
    } else if (styleId === 'arp-wave') {
      ev.push({ offsetBeats: 0, durationBeats: dur * 0.94, midi: bass, velocity: 0.74, isBass: true });
      const wave = notes.length > 2 ? [...notes, ...notes.slice(1, -1).reverse()] : [...notes];
      const step = 0.5;
      let i = 0;
      for (let t = 0; t < dur - 0.05; t += step) {
        ev.push({ offsetBeats: t, durationBeats: 0.72, midi: wave[i % wave.length], velocity: i === 0 ? 0.66 : 0.48 + (i % 2 === 0 ? 0.06 : 0), isBass: false });
        i++;
      }
    } else if (styleId === 'bossa') {
      // Syncopated 2-bar feel scaled smoothly to any duration
      const hits = [
        [0, 1.3, true, 0.72],
        [1.5, 0.9, false, 0.56],
        [2.0, 1.0, true, 0.68],
        [3.0, 0.85, false, 0.52]
      ];
      for (const [offset, len, hasBass, vel] of hits) {
        if (offset >= dur - 0.05) continue;
        const clampedLen = Math.min(len, dur - offset);
        if (hasBass) ev.push({ offsetBeats: offset, durationBeats: Math.min(1.6, dur - offset), midi: offset >= 2 ? bass + (mod12(notes[0] - bass) === 7 ? 7 : 0) : bass, velocity: vel + 0.06, isBass: true });
        pushChord(offset, clampedLen * 0.92, vel, 0.015);
      }
    } else {
      ev.push({ offsetBeats: 0, durationBeats: dur * 0.96, midi: bass, velocity: 0.76, isBass: true });
      pushChord(0, dur * 0.96, 0.68, 0.02);
    }
    return ev;
  }

  function writeVarLen(value) {
    let v = Math.max(0, Math.round(value));
    const bytes = [v & 0x7f];
    while ((v >>= 7) > 0) bytes.unshift((v & 0x7f) | 0x80);
    return bytes;
  }

  function encodeMidi(state) {
    const ppq = 480;
    const bpm = Math.max(40, Math.min(220, Math.round(Number(state.bpm) || 96)));
    const usPerQuarter = Math.round(60000000 / bpm);
    const tone = TONES[state.tone] || TONES.epiano;
    const styleId = STYLES[state.style] ? state.style : 'block';
    const voicings = buildVoicings(state.chords);

    const events = [];
    // Track name
    const titleBytes = Array.from(new TextEncoder().encode((state.title || 'Chord Flow').slice(0, 64)));
    events.push({ tick: 0, order: 0, data: [0xff, 0x03, ...writeVarLen(titleBytes.length), ...titleBytes] });
    // Time signature 4/4
    events.push({ tick: 0, order: 1, data: [0xff, 0x58, 0x04, 0x04, 0x02, 0x18, 0x08] });
    // Tempo
    events.push({ tick: 0, order: 2, data: [0xff, 0x51, 0x03, (usPerQuarter >> 16) & 0xff, (usPerQuarter >> 8) & 0xff, usPerQuarter & 0xff] });
    // Program change channel 0
    events.push({ tick: 0, order: 3, data: [0xc0, tone.gm] });

    let cursorBeat = 0;
    for (let i = 0; i < state.chords.length; i++) {
      const chord = state.chords[i];
      const beats = Math.max(1, Math.min(16, Number(chord.beats) || 4));
      const pat = buildPatternEvents(styleId, voicings[i], beats);
      for (const e of pat) {
        const startTick = Math.round((cursorBeat + e.offsetBeats) * ppq);
        const endTick = Math.max(startTick + 30, Math.round((cursorBeat + e.offsetBeats + e.durationBeats) * ppq));
        const vel = Math.max(20, Math.min(120, Math.round(e.velocity * 127)));
        const midi = Math.max(24, Math.min(108, Math.round(e.midi)));
        events.push({ tick: startTick, order: 5, data: [0x90, midi, vel] });
        events.push({ tick: endTick, order: 4, data: [0x80, midi, 0] });
      }
      cursorBeat += beats;
    }

    events.sort((a, b) => a.tick - b.tick || a.order - b.order);
    const trackBytes = [];
    let lastTick = 0;
    for (const ev of events) {
      trackBytes.push(...writeVarLen(ev.tick - lastTick), ...ev.data);
      lastTick = ev.tick;
    }
    trackBytes.push(0x00, 0xff, 0x2f, 0x00);

    const out = new Uint8Array(14 + 8 + trackBytes.length);
    const view = new DataView(out.buffer);
    // MThd
    out.set([0x4d, 0x54, 0x68, 0x64], 0);
    view.setUint32(4, 6);
    view.setUint16(8, 0); // format 0
    view.setUint16(10, 1); // 1 track
    view.setUint16(12, ppq);
    // MTrk
    out.set([0x4d, 0x54, 0x72, 0x6b], 14);
    view.setUint32(18, trackBytes.length);
    out.set(trackBytes, 22);
    return out;
  }

  function formatChordChart(state, lang = 'en') {
    const isZh = lang === 'zh-TW';
    const keyLabel = noteName(state.key, state.key, state.mode) + ' ' + (isZh ? MODES[state.mode].zh : MODES[state.mode].label);
    const styleLabel = isZh ? STYLES[state.style].zh : STYLES[state.style].label;
    const totalBeats = state.chords.reduce((s, c) => s + (Number(c.beats) || 4), 0);
    const lines = [
      state.title || (isZh ? '和弦進行' : 'Chord Flow'),
      `${isZh ? '調性' : 'Key'}: ${keyLabel}  |  ${state.bpm} BPM  |  ${styleLabel}  |  ${totalBeats} ${isZh ? '拍' : 'beats'}`,
      ''
    ];
    const perRow = 4;
    for (let i = 0; i < state.chords.length; i += perRow) {
      const slice = state.chords.slice(i, i + perRow);
      const symLine = '| ' + slice.map(c => {
        const s = chordSymbol(c, state.key, state.mode, false);
        const b = c.beats !== 4 ? ` (${c.beats})` : '';
        return (s + b).padEnd(9, ' ');
      }).join(' | ') + ' |';
      const romLine = '  ' + slice.map(c => getRomanNumeral(state.key, state.mode, c).padEnd(9, ' ')).join('   ');
      lines.push(symLine);
      lines.push(romLine);
      lines.push('');
    }
    lines.push(isZh ? '由 Chord Flow 產生（純本機・離線可用）' : 'Generated with Chord Flow (100% local · offline ready)');
    return lines.join('\n').trimEnd() + '\n';
  }

  function sanitizeChord(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const root = Number(raw.root);
    if (!Number.isInteger(root) || root < 0 || root > 11) return null;
    const qual = typeof raw.qual === 'string' && QUALITIES[raw.qual] ? raw.qual : 'maj';
    const inv = Number.isInteger(raw.inv) ? Math.max(0, Math.min(3, raw.inv)) : 0;
    const beats = Number.isFinite(Number(raw.beats)) ? Math.max(1, Math.min(8, Math.round(Number(raw.beats)))) : 4;
    const bass = Number.isInteger(raw.bass) && raw.bass >= 0 && raw.bass <= 11 ? raw.bass : null;
    return { root, qual, inv, beats, bass };
  }

  function sanitizeState(raw) {
    const fallback = PRESETS[0];
    if (!raw || typeof raw !== 'object') {
      return {
        title: fallback.name,
        key: fallback.key,
        mode: fallback.mode,
        bpm: fallback.bpm,
        style: fallback.style,
        tone: fallback.tone,
        loop: true,
        metronome: false,
        useSevenths: false,
        chords: fallback.chords.map(c => ({ ...c, bass: null }))
      };
    }
    const key = Number.isInteger(raw.key) && raw.key >= 0 && raw.key <= 11 ? raw.key : 0;
    const mode = typeof raw.mode === 'string' && MODES[raw.mode] ? raw.mode : 'major';
    const bpm = Number.isFinite(Number(raw.bpm)) ? Math.max(40, Math.min(220, Math.round(Number(raw.bpm)))) : 96;
    const style = typeof raw.style === 'string' && STYLES[raw.style] ? raw.style : 'ballad';
    const tone = typeof raw.tone === 'string' && TONES[raw.tone] ? raw.tone : 'epiano';
    const chords = Array.isArray(raw.chords)
      ? raw.chords.slice(0, 32).map(sanitizeChord).filter(Boolean)
      : [];
    return {
      title: typeof raw.title === 'string' && raw.title.trim() ? raw.title.trim().slice(0, 60) : 'Chord Flow',
      key,
      mode,
      bpm,
      style,
      tone,
      loop: raw.loop !== false,
      metronome: Boolean(raw.metronome),
      useSevenths: Boolean(raw.useSevenths),
      chords: chords.length ? chords : fallback.chords.map(c => ({ ...c, bass: null }))
    };
  }

  function encodeShareHash(state) {
    const compact = {
      t: (state.title || '').slice(0, 40),
      k: state.key,
      m: state.mode,
      b: state.bpm,
      s: state.style,
      n: state.tone,
      c: state.chords.slice(0, 32).map(c => [c.root, c.qual, c.inv || 0, c.beats || 4, c.bass === null ? -1 : c.bass])
    };
    const bytes = new TextEncoder().encode(JSON.stringify(compact));
    let bin = '';
    for (const b of bytes) bin += String.fromCharCode(b);
    return '#c=' + btoa(bin).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
  }

  function decodeShareHash(hashStr) {
    if (typeof hashStr !== 'string' || !hashStr.startsWith('#c=')) return null;
    try {
      const b64 = hashStr.slice(3).replaceAll('-', '+').replaceAll('_', '/');
      const pad = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
      const bin = atob(pad);
      const bytes = Uint8Array.from(bin, ch => ch.charCodeAt(0));
      const data = JSON.parse(new TextDecoder().decode(bytes));
      if (!data || !Array.isArray(data.c)) return null;
      return sanitizeState({
        title: data.t,
        key: data.k,
        mode: data.m,
        bpm: data.b,
        style: data.s,
        tone: data.n,
        chords: data.c.map(row => Array.isArray(row) ? ({
          root: row[0], qual: row[1], inv: row[2], beats: row[3], bass: row[4] >= 0 ? row[4] : null
        }) : null)
      });
    } catch {
      return null;
    }
  }

  return {
    SHARP_NOTES, FLAT_NOTES, QUALITIES, QUALITY_ORDER, MODES, MODE_ORDER,
    STYLES, STYLE_ORDER, TONES, TONE_ORDER, PRESETS,
    mod12, prefersFlats, noteName, bassPcOf, chordSymbol, chordPitchClasses,
    getRomanNumeral, getDiatonicChords, getChromaticChords, suggestNextChords,
    voiceLeadChord, buildVoicings, buildPatternEvents, encodeMidi,
    formatChordChart, sanitizeChord, sanitizeState, encodeShareHash, decodeShareHash
  };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = ChordMusic;
