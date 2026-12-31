'use strict';

const el = id => document.getElementById(id);
const LANG_KEY = 'chord-flow.language';
const STATE_KEY = 'chord-flow.state';
const SAVED_KEY = 'chord-flow.saved';

// Bilingual app UI dictionary (Beta phase: complete en + zh-TW; other locales use en fallback).
const UI = {
  en: {
    appTitle: 'Chord Flow',
    play: 'Play',
    stop: 'Stop',
    key: 'Key',
    mode: 'Scale',
    style: 'Style',
    tone: 'Tone',
    loop: 'Loop',
    click: 'Click',
    progression: 'Progression',
    undo: 'Undo',
    redo: 'Redo',
    reset: 'Reset',
    presets: 'Presets',
    suggester: 'Smart Chords',
    tapAdd: '+ Add',
    tapPreview: 'Preview',
    nextHeading: 'Suggested Next',
    diatonicHeading: 'In-Key Diatonic',
    toggle7th: '7ths',
    chromaticHeading: 'Borrowed & Secondary',
    allUnlocked: 'All unlocked',
    dup: 'Copy',
    del: 'Remove',
    root: 'Root',
    quality: 'Quality & Extensions',
    inversion: 'Inversion / Bass',
    beats: 'Beats',
    exportMidi: 'Export MIDI (.mid)',
    chordSheet: 'Chord Sheet',
    shareLink: 'Share Link',
    library: 'Library & Backup',
    kbHint: 'Space: Play · Ctrl/⌘Z: Undo · Ctrl/⌘S: Offline HTML',
    helpIntro: 'Build chord progressions with diatonic scale suggestions, borrowed chords, secondary dominants, smooth voice-led Web Audio playback, chord charts, and standard MIDI export. Everything runs locally in your browser with no account or paywall.',
    copyText: 'Copy Sheet',
    downloadTxt: 'Download .txt',
    printSheet: 'Print',
    saveCurrent: 'Save Current',
    exportJson: 'Export JSON Backup',
    importJson: 'Import JSON',
    backupNote: 'Saved progressions stay only in this browser. Export a JSON backup anytime to move or archive your ideas.',
    addChordCard: 'Add chord',
    beatsUnit: 'beats',
    barsUnit: 'chords',
    afterLabel: 'After',
    rootPos: 'Root',
    autoBass: 'Auto',
    placeholderTitle: 'Progression title',
    savedEmpty: 'No saved progressions yet.',
    loadBtn: 'Load',
    deleteBtn: 'Delete',
    toastAdded: 'Added',
    toastRemoved: 'Removed',
    toastReset: 'Reset to Pop Anthem',
    toastUndone: 'Undone',
    toastRedone: 'Redone',
    toastTransposed: 'Transposed',
    toastMidi: 'MIDI exported',
    toastCopied: 'Copied to clipboard',
    toastShareCopied: 'Share link copied',
    toastCopyFail: 'Select and copy manually',
    toastSaved: 'Saved to library',
    toastLoaded: 'Loaded progression',
    toastBackupExported: 'JSON backup downloaded',
    toastBackupImported: 'Backup imported',
    toastBackupInvalid: 'Invalid JSON backup file',
    toastMaxChords: 'Up to 32 chords per progression',
    toastMinChord: 'Keep at least 1 chord',
    toastSharedLoaded: 'Loaded shared progression',
    toastTxtDownloaded: 'Chord sheet downloaded',
    presetLoaded: 'Preset loaded'
  },
  'zh-TW': {
    appTitle: '和弦進行',
    play: '播放',
    stop: '停止',
    key: '調性',
    mode: '音階',
    style: '伴奏',
    tone: '音色',
    loop: '循環',
    click: '節拍',
    progression: '進行軌',
    undo: '復原',
    redo: '重做',
    reset: '重設',
    presets: '範例進行',
    suggester: '順階與推薦和弦',
    tapAdd: '+ 點擊加入',
    tapPreview: '僅試聽',
    nextHeading: '推薦下一個',
    diatonicHeading: '調性順階和弦',
    toggle7th: '七和弦',
    chromaticHeading: '借用與副屬和弦',
    allUnlocked: '全部免費解鎖',
    dup: '複製',
    del: '移除',
    root: '根音',
    quality: '性質與延伸音',
    inversion: '轉位／低音',
    beats: '拍數',
    exportMidi: '匯出 MIDI (.mid)',
    chordSheet: '進行譜',
    shareLink: '分享連結',
    library: '收藏與備份',
    kbHint: '空白鍵：播放／停止 · Ctrl/⌘Z：復原 · Ctrl/⌘S：離線單檔',
    helpIntro: '挑選調性即可獲得順階和弦、借用和弦與副屬和弦推薦，支援平滑聲部導進的即點即播伴奏、進行譜複製列印與標準 MIDI 檔匯出。全部功能純本機運作、無內購、免帳號。',
    copyText: '複製文字譜',
    downloadTxt: '下載 .txt',
    printSheet: '列印',
    saveCurrent: '儲存目前進行',
    exportJson: '匯出 JSON 備份',
    importJson: '匯入 JSON',
    backupNote: '收藏的進行僅儲存在此瀏覽器本機。可隨時匯出 JSON 備份以保存或搬移。',
    addChordCard: '新增和弦',
    beatsUnit: '拍',
    barsUnit: '個和弦',
    afterLabel: '接續',
    rootPos: '原位',
    autoBass: '自動',
    placeholderTitle: '為這段進行命名',
    savedEmpty: '尚未儲存任何進行。',
    loadBtn: '載入',
    deleteBtn: '刪除',
    toastAdded: '已加入',
    toastRemoved: '已移除',
    toastReset: '已重設為流行萬用進行',
    toastUndone: '已復原',
    toastRedone: '已重做',
    toastTransposed: '已移調',
    toastMidi: '已匯出 MIDI 檔',
    toastCopied: '已複製到剪貼簿',
    toastShareCopied: '已複製分享連結',
    toastCopyFail: '請手動選取複製',
    toastSaved: '已儲存至收藏',
    toastLoaded: '已載入進行',
    toastBackupExported: '已下載 JSON 備份',
    toastBackupImported: '已匯入備份',
    toastBackupInvalid: '備份檔格式不正確',
    toastMaxChords: '每段進行最多 32 個和弦',
    toastMinChord: '至少保留 1 個和弦',
    toastSharedLoaded: '已載入分享的進行',
    toastTxtDownloaded: '已下載進行譜 .txt',
    presetLoaded: '已套用範例'
  }
};

// State
let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(LANG_KEY)); } catch {}

let currentLang = 'en';
let state = loadInitialState();
let selectedIndex = 0;
let playingIndex = -1;
let isPlaying = false;
let tapMode = 'add'; // 'add' | 'preview'
let undoStack = [];
let redoStack = [];
let toastTimer = 0;

function ui() {
  return currentLang === 'zh-TW' ? UI['zh-TW'] : UI.en;
}

function isZh() {
  return currentLang === 'zh-TW';
}

function showToast(message, durationMs = 1800) {
  const toast = el('toast');
  if (!toast) return;
  clearTimeout(toastTimer);
  toast.textContent = String(message ?? '');
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function cloneState(s) {
  return {
    title: s.title,
    key: s.key,
    mode: s.mode,
    bpm: s.bpm,
    style: s.style,
    tone: s.tone,
    loop: s.loop,
    metronome: s.metronome,
    useSevenths: s.useSevenths,
    chords: s.chords.map(c => ({ ...c }))
  };
}

function pushUndo() {
  undoStack.push(cloneState(state));
  if (undoStack.length > 30) undoStack.shift();
  redoStack = [];
}

function persistState() {
  try { localStorage.setItem(STATE_KEY, JSON.stringify(state)); } catch {}
}

function loadInitialState() {
  const shared = ChordMusic.decodeShareHash(location.hash);
  if (shared) return shared;
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (raw) return ChordMusic.sanitizeState(JSON.parse(raw));
  } catch {}
  return ChordMusic.sanitizeState(null);
}

function loadSavedLibrary() {
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.slice(0, 60).map(item => ({
      id: typeof item?.id === 'string' ? item.id : String(Date.now() + Math.random()),
      savedAt: typeof item?.savedAt === 'string' ? item.savedAt : '',
      data: ChordMusic.sanitizeState(item?.data)
    }));
  } catch {
    return [];
  }
}

function writeSavedLibrary(list) {
  try { localStorage.setItem(SAVED_KEY, JSON.stringify(list.slice(0, 60))); } catch {}
}

// Language setup
const language = el('language');
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) {
  language.add(new Option(text.name, code));
}
el('version').textContent = RELEASE + ' · Beta';

function translate() {
  currentLang = choice || detectLanguage(navigator.languages, navigator.language);
  const t = messages[currentLang] || messages.en;
  const u = ui();
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.title = u.appTitle;
  el('appTitle').textContent = u.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) el(id).setAttribute('aria-label', t[id]);
  for (const node of document.querySelectorAll('[data-text]')) node.textContent = t[node.dataset.text];
  for (const node of document.querySelectorAll('[data-ui]')) node.textContent = u[node.dataset.ui];
  el('playLabel').textContent = isPlaying ? u.stop : u.play;
  el('saveNameInput').placeholder = u.placeholderTitle;
  el('closeChart').setAttribute('aria-label', t.close);
  el('closeLibrary').setAttribute('aria-label', t.close);
  const fb = el('feedback');
  if (fb) {
    const params = new URLSearchParams({ app: 'chord-flow', v: RELEASE, lang: currentLang });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  populateTransportOptions();
  renderAll();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(LANG_KEY, choice);
    else localStorage.removeItem(LANG_KEY);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};
window.addEventListener('languagechange', () => { if (!choice) translate(); });

// Transport selects
function populateTransportOptions() {
  const keySel = el('keySelect');
  keySel.innerHTML = '';
  for (let i = 0; i < 12; i++) {
    keySel.add(new Option(ChordMusic.noteName(i, state.key, state.mode), String(i)));
  }
  keySel.value = String(state.key);

  const modeSel = el('modeSelect');
  modeSel.innerHTML = '';
  for (const id of ChordMusic.MODE_ORDER) {
    const m = ChordMusic.MODES[id];
    modeSel.add(new Option(isZh() ? m.zh : m.label, id));
  }
  modeSel.value = state.mode;

  const styleSel = el('styleSelect');
  styleSel.innerHTML = '';
  for (const id of ChordMusic.STYLE_ORDER) {
    const s = ChordMusic.STYLES[id];
    styleSel.add(new Option(isZh() ? s.zh : s.label, id));
  }
  styleSel.value = state.style;

  const toneSel = el('toneSelect');
  toneSel.innerHTML = '';
  for (const id of ChordMusic.TONE_ORDER) {
    const tn = ChordMusic.TONES[id];
    toneSel.add(new Option(isZh() ? tn.zh : tn.label, id));
  }
  toneSel.value = state.tone;

  const bassSel = el('bassSelect');
  bassSel.innerHTML = '';
  bassSel.add(new Option(ui().autoBass, '-1'));
  for (let i = 0; i < 12; i++) {
    bassSel.add(new Option('/' + ChordMusic.noteName(i, state.key, state.mode), String(i)));
  }
}

function updatePlayButton() {
  const btn = el('playBtn');
  const icon = el('playIcon');
  const u = ui();
  btn.classList.toggle('is-playing', isPlaying);
  btn.setAttribute('aria-pressed', String(isPlaying));
  el('playLabel').textContent = isPlaying ? u.stop : u.play;
  icon.innerHTML = isPlaying
    ? '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>'
    : '<polygon points="6,4 20,12 6,20" fill="currentColor"/>';
}

function togglePlayback() {
  if (isPlaying) {
    ChordAudio.stop();
    isPlaying = false;
    playingIndex = -1;
    updatePlayButton();
    highlightPlayhead();
    return;
  }
  isPlaying = true;
  updatePlayButton();
  const started = ChordAudio.start(() => state, {
    onStep(idx) {
      playingIndex = idx;
      highlightPlayhead();
    },
    onStop() {
      isPlaying = false;
      playingIndex = -1;
      updatePlayButton();
      highlightPlayhead();
    }
  });
  if (!started) {
    isPlaying = false;
    playingIndex = -1;
    updatePlayButton();
  }
}

function highlightPlayhead() {
  const cards = el('timeline').querySelectorAll('.chord-slot');
  cards.forEach((card, i) => {
    card.classList.toggle('playing', i === playingIndex);
  });
}

// Rendering
function renderTransport() {
  el('bpmValue').textContent = String(state.bpm);
  el('bpmRange').value = String(state.bpm);
  el('keySelect').value = String(state.key);
  el('modeSelect').value = state.mode;
  el('styleSelect').value = state.style;
  el('toneSelect').value = state.tone;
  el('loopBtn').classList.toggle('active', state.loop);
  el('loopBtn').setAttribute('aria-pressed', String(state.loop));
  el('metroBtn').classList.toggle('active', state.metronome);
  el('metroBtn').setAttribute('aria-pressed', String(state.metronome));
  el('undoBtn').disabled = undoStack.length === 0;
  el('redoBtn').disabled = redoStack.length === 0;
  el('tapAddBtn').classList.toggle('active', tapMode === 'add');
  el('tapAddBtn').setAttribute('aria-pressed', String(tapMode === 'add'));
  el('tapPreviewBtn').classList.toggle('active', tapMode === 'preview');
  el('tapPreviewBtn').setAttribute('aria-pressed', String(tapMode === 'preview'));
  el('seventhToggle').classList.toggle('active', state.useSevenths);
  el('seventhToggle').setAttribute('aria-pressed', String(state.useSevenths));
}

function renderTimeline() {
  const u = ui();
  const wrap = el('timeline');
  wrap.innerHTML = '';
  const totalBeats = state.chords.reduce((s, c) => s + (Number(c.beats) || 4), 0);
  const keyText = ChordMusic.noteName(state.key, state.key, state.mode) + ' ' +
    (isZh() ? ChordMusic.MODES[state.mode].zh : ChordMusic.MODES[state.mode].label);
  el('metaSummary').textContent = `${keyText} · ${state.chords.length} ${u.barsUnit} · ${totalBeats} ${u.beatsUnit}`;

  if (selectedIndex >= state.chords.length) selectedIndex = Math.max(0, state.chords.length - 1);

  state.chords.forEach((chord, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chord-slot';
    btn.setAttribute('role', 'listitem');
    if (idx === selectedIndex) btn.classList.add('selected');
    if (idx === playingIndex) btn.classList.add('playing');
    const sym = ChordMusic.chordSymbol(chord, state.key, state.mode);
    const roman = ChordMusic.getRomanNumeral(state.key, state.mode, chord);
    btn.setAttribute('aria-label', `${idx + 1}: ${sym} (${roman}), ${chord.beats} ${u.beatsUnit}`);

    const top = document.createElement('div');
    top.className = 'slot-top';
    const num = document.createElement('span');
    num.textContent = String(idx + 1).padStart(2, '0');
    const rom = document.createElement('span');
    rom.className = 'slot-roman';
    rom.dir = 'ltr';
    rom.textContent = roman;
    top.append(num, rom);

    const mid = document.createElement('div');
    mid.className = 'slot-symbol';
    mid.dir = 'ltr';
    mid.textContent = sym;

    const bot = document.createElement('div');
    bot.className = 'slot-beats';
    const dots = Math.min(chord.beats, 8);
    for (let d = 0; d < dots; d++) {
      const dot = document.createElement('span');
      dot.className = 'beat-dot';
      bot.append(dot);
    }
    const bl = document.createElement('span');
    bl.className = 'beat-label';
    bl.textContent = `${chord.beats}b`;
    bot.append(bl);

    btn.append(top, mid, bot);
    btn.onclick = () => {
      selectedIndex = idx;
      const prevV = idx > 0 ? ChordMusic.voiceLeadChord(state.chords[idx - 1]).notes : null;
      ChordAudio.previewChord(chord, state.tone, prevV);
      renderAll();
    };
    wrap.append(btn);
  });

  if (state.chords.length < 32) {
    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'add-slot-btn';
    addBtn.innerHTML = '<span style="font-size:1.35rem;line-height:1">+</span>';
    const lbl = document.createElement('span');
    lbl.textContent = u.addChordCard;
    addBtn.append(lbl);
    addBtn.onclick = () => {
      const last = state.chords[state.chords.length - 1];
      const sugg = ChordMusic.suggestNextChords(state.key, state.mode, last, state.useSevenths).recommended[0]
        || { root: state.key, qual: 'maj', inv: 0, beats: 4, bass: null };
      appendChord(sugg);
    };
    wrap.append(addBtn);
  }
}

function renderPresets() {
  const list = el('presetList');
  list.innerHTML = '';
  for (const p of ChordMusic.PRESETS) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'preset-pill';
    b.textContent = isZh() ? p.zh : p.name;
    b.onclick = () => {
      pushUndo();
      state.title = isZh() ? p.zh : p.name;
      state.key = p.key;
      state.mode = p.mode;
      state.bpm = p.bpm;
      state.style = p.style;
      state.tone = p.tone;
      state.chords = p.chords.map(c => ({ root: c.root, qual: c.qual, inv: c.inv || 0, beats: c.beats || 4, bass: null }));
      selectedIndex = 0;
      persistState();
      populateTransportOptions();
      renderAll();
      ChordAudio.previewChord(state.chords[0], state.tone);
      showToast(ui().presetLoaded + ': ' + (isZh() ? p.zh : p.name));
    };
    list.append(b);
  }
}

function createSuggestChip(item) {
  const sym = ChordMusic.chordSymbol(item, state.key, state.mode);
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'suggest-chip role-' + (item.role || 'T');

  const top = document.createElement('div');
  top.className = 'chip-top';
  const sSpan = document.createElement('span');
  sSpan.className = 'chip-sym';
  sSpan.dir = 'ltr';
  sSpan.textContent = sym;
  const rSpan = document.createElement('span');
  rSpan.className = 'chip-rom';
  rSpan.dir = 'ltr';
  rSpan.textContent = item.roman || ChordMusic.getRomanNumeral(state.key, state.mode, item);
  top.append(sSpan, rSpan);

  const reason = document.createElement('span');
  reason.className = 'chip-reason';
  reason.textContent = isZh() ? (item.reasonZh || item.reason || '') : (item.reason || '');

  btn.append(top, reason);
  btn.onclick = () => {
    const chord = { root: item.root, qual: item.qual, inv: 0, beats: 4, bass: null };
    if (tapMode === 'add') {
      appendChord(chord);
    } else {
      const ref = state.chords[selectedIndex];
      const prevV = ref ? ChordMusic.voiceLeadChord(ref).notes : null;
      ChordAudio.previewChord(chord, state.tone, prevV);
    }
  };
  return btn;
}

function renderSuggester() {
  const u = ui();
  const contextChord = state.chords[selectedIndex] || state.chords[state.chords.length - 1] || null;
  el('contextHint').textContent = contextChord
    ? `${u.afterLabel} ${ChordMusic.chordSymbol(contextChord, state.key, state.mode)}`
    : '';

  const { recommended, diatonic, chromatic } = ChordMusic.suggestNextChords(
    state.key, state.mode, contextChord, state.useSevenths
  );

  const recWrap = el('recommendedList');
  recWrap.innerHTML = '';
  recommended.forEach(c => recWrap.append(createSuggestChip(c)));

  const diaWrap = el('diatonicList');
  diaWrap.innerHTML = '';
  diatonic.forEach(c => diaWrap.append(createSuggestChip(c)));

  const chrWrap = el('chromaticList');
  chrWrap.innerHTML = '';
  chromatic.forEach(c => chrWrap.append(createSuggestChip(c)));
}

// Interactive SVG 2-octave piano voicing preview (C3 = 48 to B4 = 71, plus extended tones if voiced higher)
function renderPianoSvg(chord) {
  const wrap = el('pianoWrap');
  const voicing = ChordMusic.voiceLeadChord(chord, null);
  const activeSet = new Set(voicing.notes.map(m => ChordMusic.mod12(m)));
  const rootPc = ChordMusic.mod12(chord.root);
  const bassPc = ChordMusic.bassPcOf(chord);

  const whitePcs = [0, 2, 4, 5, 7, 9, 11];
  const blackOffsets = [
    { pc: 1, xIdx: 0.65 },
    { pc: 3, xIdx: 1.65 },
    { pc: 6, xIdx: 3.65 },
    { pc: 8, xIdx: 4.65 },
    { pc: 10, xIdx: 5.65 }
  ];
  const keyW = 28;
  const totalOctaves = 2;
  const width = whitePcs.length * totalOctaves * keyW;
  const height = 84;
  const svgParts = [`<svg class="piano-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Piano chord tones">`];

  // White keys
  for (let oct = 0; oct < totalOctaves; oct++) {
    whitePcs.forEach((pc, idx) => {
      const x = (oct * 7 + idx) * keyW;
      const isRoot = pc === rootPc;
      const isBass = pc === bassPc && bassPc !== rootPc;
      const isActive = activeSet.has(pc);
      const fill = isRoot ? '#a6522e' : isBass ? '#3f5866' : isActive ? '#345747' : '#fffef9';
      svgParts.push(`<rect x="${x + 1}" y="1" width="${keyW - 2}" height="${height - 2}" rx="3" fill="${fill}" stroke="#c2beb0" stroke-width="1"/>`);
      if (isActive || isRoot || isBass) {
        const label = ChordMusic.noteName(pc, state.key, state.mode);
        svgParts.push(`<text x="${x + keyW / 2}" y="${height - 10}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">${label}</text>`);
      }
    });
  }
  // Black keys
  for (let oct = 0; oct < totalOctaves; oct++) {
    for (const bk of blackOffsets) {
      const x = (oct * 7 + bk.xIdx) * keyW;
      const isRoot = bk.pc === rootPc;
      const isBass = bk.pc === bassPc && bassPc !== rootPc;
      const isActive = activeSet.has(bk.pc);
      const fill = isRoot ? '#a6522e' : isBass ? '#3f5866' : isActive ? '#345747' : '#2c382f';
      svgParts.push(`<rect x="${x}" y="1" width="${keyW * 0.68}" height="${height * 0.58}" rx="3" fill="${fill}" stroke="#1f2722" stroke-width="1"/>`);
    }
  }
  svgParts.push('</svg>');
  wrap.innerHTML = svgParts.join('');
}

function renderInspector() {
  const chord = state.chords[selectedIndex];
  if (!chord) return;
  const u = ui();
  const sym = ChordMusic.chordSymbol(chord, state.key, state.mode);
  const roman = ChordMusic.getRomanNumeral(state.key, state.mode, chord);
  el('inspectedSymbol').textContent = sym;
  el('inspectedMeta').textContent = `${roman} · ${chord.beats} ${u.beatsUnit}`;
  el('moveLeftBtn').disabled = selectedIndex === 0;
  el('moveRightBtn').disabled = selectedIndex >= state.chords.length - 1;
  el('dupBtn').disabled = state.chords.length >= 32;
  el('delBtn').disabled = state.chords.length <= 1;

  renderPianoSvg(chord);

  // Root buttons
  const rootGrid = el('rootGrid');
  rootGrid.innerHTML = '';
  for (let pc = 0; pc < 12; pc++) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'root-btn' + (chord.root === pc ? ' active' : '');
    b.textContent = ChordMusic.noteName(pc, state.key, state.mode);
    b.onclick = () => updateSelectedChord({ root: pc, bass: null });
    rootGrid.append(b);
  }

  // Quality buttons
  const qGrid = el('qualityGrid');
  qGrid.innerHTML = '';
  const maxInv = (ChordMusic.QUALITIES[chord.qual] || ChordMusic.QUALITIES.maj).intervals.length - 1;
  for (const qId of ChordMusic.QUALITY_ORDER) {
    const q = ChordMusic.QUALITIES[qId];
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'qual-btn' + (chord.qual === qId ? ' active' : '');
    b.textContent = q.suffix || (isZh() ? '大' : 'Maj');
    b.title = isZh() ? q.zh : q.label;
    b.onclick = () => updateSelectedChord({ qual: qId, inv: Math.min(chord.inv, q.intervals.length - 1) });
    qGrid.append(b);
  }

  // Inversion buttons
  const invWrap = el('invButtons');
  invWrap.innerHTML = '';
  const invLabels = [u.rootPos, '/3', '/5', '/7'];
  for (let i = 0; i <= maxInv; i++) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'inv-btn' + (chord.bass === null && chord.inv === i ? ' active' : '');
    b.textContent = invLabels[i];
    b.onclick = () => updateSelectedChord({ inv: i, bass: null });
    invWrap.append(b);
  }
  el('bassSelect').value = chord.bass === null ? '-1' : String(chord.bass);

  // Beats buttons
  const beatWrap = el('beatButtons');
  beatWrap.innerHTML = '';
  for (const beats of [1, 2, 3, 4, 6, 8]) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'beat-btn' + (chord.beats === beats ? ' active' : '');
    b.textContent = String(beats);
    b.onclick = () => updateSelectedChord({ beats }, false);
    beatWrap.append(b);
  }
}

function renderAll() {
  renderTransport();
  renderTimeline();
  renderPresets();
  renderSuggester();
  renderInspector();
}

// Mutations
function appendChord(chord) {
  if (state.chords.length >= 32) {
    showToast(ui().toastMaxChords);
    return;
  }
  pushUndo();
  const prev = state.chords[state.chords.length - 1];
  const prevV = prev ? ChordMusic.voiceLeadChord(prev).notes : null;
  const clean = { root: chord.root, qual: chord.qual, inv: chord.inv || 0, beats: chord.beats || 4, bass: chord.bass ?? null };
  state.chords.push(clean);
  selectedIndex = state.chords.length - 1;
  persistState();
  renderAll();
  ChordAudio.previewChord(clean, state.tone, prevV);
  showToast(ui().toastAdded + ' ' + ChordMusic.chordSymbol(clean, state.key, state.mode), 1100);
}

function updateSelectedChord(patch, playSound = true) {
  const chord = state.chords[selectedIndex];
  if (!chord) return;
  pushUndo();
  Object.assign(chord, patch);
  persistState();
  renderAll();
  if (playSound) ChordAudio.previewChord(chord, state.tone);
}

function transpose(delta) {
  pushUndo();
  state.key = ChordMusic.mod12(state.key + delta);
  state.chords.forEach(c => {
    c.root = ChordMusic.mod12(c.root + delta);
    if (typeof c.bass === 'number') c.bass = ChordMusic.mod12(c.bass + delta);
  });
  persistState();
  populateTransportOptions();
  renderAll();
  showToast(ui().toastTransposed + ' → ' + ChordMusic.noteName(state.key, state.key, state.mode), 1200);
}

function doUndo() {
  if (!undoStack.length) return;
  redoStack.push(cloneState(state));
  state = undoStack.pop();
  persistState();
  populateTransportOptions();
  renderAll();
  showToast(ui().toastUndone, 1000);
}

function doRedo() {
  if (!redoStack.length) return;
  undoStack.push(cloneState(state));
  state = redoStack.pop();
  persistState();
  populateTransportOptions();
  renderAll();
  showToast(ui().toastRedone, 1000);
}

// Export helpers
function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.setAttribute('href', url);
  a.setAttribute('download', filename);
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function safeSlug(text) {
  return String(text || 'chord-flow')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'chord-flow';
}

async function copyText(text, okMsg) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      showToast(okMsg);
      return true;
    }
  } catch {}
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.append(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    showToast(ok ? okMsg : ui().toastCopyFail);
    return ok;
  } catch {
    showToast(ui().toastCopyFail);
    return false;
  }
}

// Saved Library Dialog
function renderLibraryList() {
  const u = ui();
  const ul = el('savedList');
  const list = loadSavedLibrary();
  ul.innerHTML = '';
  if (!list.length) {
    const li = document.createElement('li');
    li.className = 'saved-empty';
    li.textContent = u.savedEmpty;
    ul.append(li);
    return;
  }
  for (const item of list) {
    const li = document.createElement('li');
    li.className = 'saved-item';
    const info = document.createElement('div');
    info.className = 'saved-info';
    const st = document.createElement('strong');
    st.textContent = item.data.title;
    const sm = document.createElement('small');
    const preview = item.data.chords.slice(0, 6).map(c => ChordMusic.chordSymbol(c, item.data.key, item.data.mode)).join(' – ');
    sm.textContent = `${ChordMusic.noteName(item.data.key, item.data.key, item.data.mode)} · ${item.data.bpm} BPM · ${preview}`;
    info.append(st, sm);

    const acts = document.createElement('div');
    acts.className = 'saved-actions';
    const loadBtn = document.createElement('button');
    loadBtn.type = 'button';
    loadBtn.className = 'tool-btn compact';
    loadBtn.textContent = u.loadBtn;
    loadBtn.onclick = () => {
      pushUndo();
      state = cloneState(item.data);
      selectedIndex = 0;
      persistState();
      populateTransportOptions();
      renderAll();
      el('libraryDialog').close();
      showToast(u.toastLoaded);
    };
    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'tool-btn compact danger-ghost';
    delBtn.textContent = u.deleteBtn;
    delBtn.onclick = () => {
      writeSavedLibrary(loadSavedLibrary().filter(x => x.id !== item.id));
      renderLibraryList();
    };
    acts.append(loadBtn, delBtn);
    li.append(info, acts);
    ul.append(li);
  }
}

// Wire controls
el('help').onclick = () => el('helpDialog').showModal();
el('playBtn').onclick = togglePlayback;
el('bpmDown').onclick = () => { state.bpm = Math.max(40, state.bpm - 4); persistState(); renderTransport(); };
el('bpmUp').onclick = () => { state.bpm = Math.min(220, state.bpm + 4); persistState(); renderTransport(); };
el('bpmRange').oninput = e => { state.bpm = Number(e.target.value); persistState(); el('bpmValue').textContent = String(state.bpm); };
el('keySelect').onchange = e => { state.key = Number(e.target.value); persistState(); populateTransportOptions(); renderAll(); };
el('modeSelect').onchange = e => { state.mode = e.target.value; persistState(); populateTransportOptions(); renderAll(); };
el('styleSelect').onchange = e => { state.style = e.target.value; persistState(); };
el('toneSelect').onchange = e => { state.tone = e.target.value; persistState(); };
el('loopBtn').onclick = () => { state.loop = !state.loop; persistState(); renderTransport(); };
el('metroBtn').onclick = () => { state.metronome = !state.metronome; persistState(); renderTransport(); };
el('volRange').oninput = e => ChordAudio.setVolume(Number(e.target.value));

el('undoBtn').onclick = doUndo;
el('redoBtn').onclick = doRedo;
el('transposeDown').onclick = () => transpose(-1);
el('transposeUp').onclick = () => transpose(1);
el('clearBtn').onclick = () => {
  pushUndo();
  state = ChordMusic.sanitizeState(null);
  selectedIndex = 0;
  persistState();
  populateTransportOptions();
  renderAll();
  showToast(ui().toastReset);
};

el('tapAddBtn').onclick = () => { tapMode = 'add'; renderTransport(); };
el('tapPreviewBtn').onclick = () => { tapMode = 'preview'; renderTransport(); };
el('seventhToggle').onclick = () => { state.useSevenths = !state.useSevenths; persistState(); renderAll(); };

el('auditionBtn').onclick = () => {
  const c = state.chords[selectedIndex];
  if (c) ChordAudio.previewChord(c, state.tone);
};
el('moveLeftBtn').onclick = () => {
  if (selectedIndex <= 0) return;
  pushUndo();
  [state.chords[selectedIndex - 1], state.chords[selectedIndex]] = [state.chords[selectedIndex], state.chords[selectedIndex - 1]];
  selectedIndex--;
  persistState();
  renderAll();
};
el('moveRightBtn').onclick = () => {
  if (selectedIndex >= state.chords.length - 1) return;
  pushUndo();
  [state.chords[selectedIndex + 1], state.chords[selectedIndex]] = [state.chords[selectedIndex], state.chords[selectedIndex + 1]];
  selectedIndex++;
  persistState();
  renderAll();
};
el('dupBtn').onclick = () => {
  const c = state.chords[selectedIndex];
  if (!c || state.chords.length >= 32) return;
  pushUndo();
  state.chords.splice(selectedIndex + 1, 0, { ...c });
  selectedIndex++;
  persistState();
  renderAll();
};
el('delBtn').onclick = () => {
  if (state.chords.length <= 1) { showToast(ui().toastMinChord); return; }
  pushUndo();
  state.chords.splice(selectedIndex, 1);
  selectedIndex = Math.max(0, Math.min(selectedIndex, state.chords.length - 1));
  persistState();
  renderAll();
  showToast(ui().toastRemoved, 1000);
};
el('bassSelect').onchange = e => {
  const v = Number(e.target.value);
  updateSelectedChord({ bass: v >= 0 ? v : null });
};

el('exportMidiBtn').onclick = () => {
  const bytes = ChordMusic.encodeMidi(state);
  downloadBlob(new Blob([bytes], { type: 'audio/midi' }), safeSlug(state.title) + '.mid');
  showToast(ui().toastMidi);
};

el('chartBtn').onclick = () => {
  el('chartPreview').textContent = ChordMusic.formatChordChart(state, currentLang);
  el('chartDialog').showModal();
};
el('copyChartBtn').onclick = () => copyText(ChordMusic.formatChordChart(state, currentLang), ui().toastCopied);
el('downloadChartBtn').onclick = () => {
  const txt = ChordMusic.formatChordChart(state, currentLang);
  downloadBlob(new Blob([txt], { type: 'text/plain;charset=utf-8' }), safeSlug(state.title) + '-chart.txt');
  showToast(ui().toastTxtDownloaded);
};
el('printChartBtn').onclick = () => window.print();

el('shareBtn').onclick = () => {
  const hash = ChordMusic.encodeShareHash(state);
  const url = location.protocol === 'file:'
    ? location.href.split('#')[0] + hash
    : location.origin + location.pathname + hash;
  copyText(url, ui().toastShareCopied);
};

el('libraryBtn').onclick = () => {
  el('saveNameInput').value = state.title || '';
  renderLibraryList();
  el('libraryDialog').showModal();
};
el('saveCurrentBtn').onclick = () => {
  const name = el('saveNameInput').value.trim() || state.title || 'Chord Flow';
  state.title = name.slice(0, 60);
  persistState();
  const list = loadSavedLibrary();
  list.unshift({ id: Date.now().toString(36), savedAt: new Date().toISOString().slice(0, 10), data: cloneState(state) });
  writeSavedLibrary(list);
  renderLibraryList();
  showToast(ui().toastSaved);
};
el('exportJsonBtn').onclick = () => {
  const payload = {
    app: 'chord-flow',
    version: RELEASE,
    exportedAt: new Date().toISOString(),
    current: state,
    library: loadSavedLibrary()
  };
  downloadBlob(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }), 'chord-flow-backup.json');
  showToast(ui().toastBackupExported);
};
el('importJsonBtn').onclick = () => el('importJsonFile').click();
el('importJsonFile').onchange = async e => {
  const file = e.target.files?.[0];
  e.target.value = '';
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    if (!parsed || typeof parsed !== 'object' || parsed.app !== 'chord-flow') throw Error('Invalid');
    if (parsed.current) {
      pushUndo();
      state = ChordMusic.sanitizeState(parsed.current);
      persistState();
    }
    if (Array.isArray(parsed.library)) {
      const clean = parsed.library.slice(0, 60).map(it => ({
        id: typeof it?.id === 'string' ? it.id : String(Date.now() + Math.random()),
        savedAt: typeof it?.savedAt === 'string' ? it.savedAt : '',
        data: ChordMusic.sanitizeState(it?.data)
      }));
      writeSavedLibrary(clean);
    }
    selectedIndex = 0;
    populateTransportOptions();
    renderAll();
    renderLibraryList();
    showToast(ui().toastBackupImported);
  } catch {
    showToast(ui().toastBackupInvalid);
  }
};

// Keyboard shortcuts
document.addEventListener('keydown', e => {
  const tag = e.target?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  if (document.querySelector('dialog[open]')) return;
  if (e.code === 'Space') {
    e.preventDefault();
    togglePlayback();
  } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !e.shiftKey) {
    e.preventDefault();
    doUndo();
  } else if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === 'y' || (e.shiftKey && e.key.toLowerCase() === 'z'))) {
    e.preventDefault();
    doRedo();
  } else if (e.key === 'ArrowLeft') {
    if (selectedIndex > 0) { selectedIndex--; renderAll(); }
  } else if (e.key === 'ArrowRight') {
    if (selectedIndex < state.chords.length - 1) { selectedIndex++; renderAll(); }
  }
});

// Init
translate();
if (location.hash.startsWith('#c=')) {
  if (ChordMusic.decodeShareHash(location.hash)) {
    showToast(ui().toastSharedLoaded);
  }
}

;(() => {
  const b = typeof document !== 'undefined' && document.getElementById('helpShareApp');
  if (!b || b.dataset.boundShareApp) return;
  b.dataset.boundShareApp = '1';
  b.addEventListener('click', async () => {
    const u = (location.protocol === 'http:' || location.protocol === 'https:') ? (location.origin + location.pathname) : location.href;
    const title = document.title || '';
    try {
      if (navigator.share) { await navigator.share({ title, url: u }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(u); } catch { window.prompt('URL', u); }
  });
})();
