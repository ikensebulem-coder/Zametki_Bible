const DB_NAME = 'BibleNotepadDB_v6';
const STORE_NAME = 'bibleStore';
const NOTES_KEY = 'bible_notes_list_v1';
const ACTIVE_NOTE_KEY = 'bible_active_note_v1';
const FONT_SIZE_KEY = 'bible_note_font_size_v1';

const BOOKS = [
  { id: 1, names: ['Бытие', 'Быт'] }, { id: 2, names: ['Исход', 'Исх'] },
  { id: 3, names: ['Левит', 'Лев'] }, { id: 4, names: ['Числа', 'Чис'] },
  { id: 5, names: ['Второзаконие', 'Втор'] }, { id: 6, names: ['Иисус Навин', 'Нав'] },
  { id: 7, names: ['Судьи', 'Суд'] }, { id: 8, names: ['Руфь', 'Руф'] },
  { id: 9, names: ['1 Самуила', '1 Царств', '1 Сам', '1 Цар'] },
  { id: 10, names: ['2 Самуила', '2 Царств', '2 Сам', '2 Цар'] },
  { id: 11, names: ['1 Царей', '3 Царств', '1 Цар', '3 Цар'] },
  { id: 12, names: ['2 Царей', '4 Царств', '2 Цар', '4 Цар'] },
  { id: 13, names: ['1 Летопись', '1 Паралипоменон', '1 Лет', '1 Пар'] },
  { id: 14, names: ['2 Летопись', '2 Паралипоменон', '2 Лет', '2 Пар'] },
  { id: 15, names: ['Ездра', 'Езд'] }, { id: 16, names: ['Неемия', 'Неем'] },
  { id: 17, names: ['Эсфирь', 'Есфирь', 'Есф'] }, { id: 18, names: ['Иов'] },
  { id: 19, names: ['Псалмы', 'Псалом', 'Псалтирь', 'Пс'] }, { id: 20, names: ['Притчи', 'Притч', 'Пр'] },
  { id: 21, names: ['Экклезиаст', 'Екклесиаст', 'Эккл', 'Еккл'] },
  { id: 22, names: ['Песнь Соломона', 'Песня Песней', 'Песн'] },
  { id: 23, names: ['Исайя', 'Исаия', 'Ис'] }, { id: 24, names: ['Иеремия', 'Иер'] },
  { id: 25, names: ['Плач Иеремии', 'Плач'] }, { id: 26, names: ['Иезекииль', 'Иез'] },
  { id: 27, names: ['Даниил', 'Дан'] }, { id: 28, names: ['Осия', 'Ос'] },
  { id: 29, names: ['Иоиль', 'Иоил'] }, { id: 30, names: ['Амос', 'Ам'] },
  { id: 31, names: ['Авдий', 'Авд'] }, { id: 32, names: ['Иона', 'Ион'] },
  { id: 33, names: ['Михей', 'Мих'] }, { id: 34, names: ['Наум'] },
  { id: 35, names: ['Аввакум', 'Авв'] }, { id: 36, names: ['Софония', 'Соф'] },
  { id: 37, names: ['Аггей', 'Агг'] }, { id: 38, names: ['Захария', 'Зах'] },
  { id: 39, names: ['Малахия', 'Мал'] }, { id: 40, names: ['Матфея', 'Матфей', 'Мф', 'Матф'] },
  { id: 41, names: ['Марка', 'Марк', 'Мк'] }, { id: 42, names: ['Луки', 'Лука', 'Лк'] },
  { id: 43, names: ['Иоанна', 'Иоанн', 'Ин'] }, { id: 44, names: ['Деяния', 'Деян'] },
  { id: 45, names: ['Римлянам', 'Рим'] }, { id: 46, names: ['1 Коринфянам', '1 Кор'] },
  { id: 47, names: ['2 Коринфянам', '2 Кор'] }, { id: 48, names: ['Галатам', 'Гал'] },
  { id: 49, names: ['Эфесянам', 'Ефесянам', 'Эф', 'Еф'] }, { id: 50, names: ['Филиппийцам', 'Флп'] },
  { id: 51, names: ['Колоссянам', 'Кол'] }, { id: 52, names: ['1 Фессалоникийцам', '1 Фес'] },
  { id: 53, names: ['2 Фессалоникийцам', '2 Фес'] }, { id: 54, names: ['1 Тимофею', '1 Тим'] },
  { id: 55, names: ['2 Тимофею', '2 Тим'] }, { id: 56, names: ['Титу', 'Тит'] },
  { id: 57, names: ['Филимону', 'Флм'] }, { id: 58, names: ['Евреям', 'Евр'] },
  { id: 59, names: ['Иакова', 'Иак'] }, { id: 60, names: ['1 Петра', '1 Пет'] },
  { id: 61, names: ['2 Петра', '2 Пет'] }, { id: 62, names: ['1 Иоанна', '1 Ин'] },
  { id: 63, names: ['2 Иоанна', '2 Ин'] }, { id: 64, names: ['3 Иоанна', '3 Ин'] },
  { id: 65, names: ['Иуды', 'Иуд'] }, { id: 66, names: ['Откровение', 'Откр'] }
];

let bibleData = null;
let notes = [];
let activeNoteId = null;
let currentMode = 'edit';
let currentFontSize = parseFloat(localStorage.getItem(FONT_SIZE_KEY)) || 17;

function applyFontSize(size) {
  currentFontSize = Math.min(28, Math.max(14, size));
  document.documentElement.style.setProperty('--note-size', currentFontSize.toFixed(1) + 'px');
  try { localStorage.setItem(FONT_SIZE_KEY, String(currentFontSize)); } catch (e) {}
}

function initPinchZoom() {
  const area = document.getElementById('workspace');
  let startDist = 0, startSize = currentFontSize;
  const getDist = t => Math.hypot(t.item(0).clientX - t.item(1).clientX, t.item(0).clientY - t.item(1).clientY);
  area.addEventListener('touchstart', e => {
    if (e.touches.length === 2) { startDist = getDist(e.touches); startSize = currentFontSize; }
  }, { passive: true });
  area.addEventListener('touchmove', e => {
    if (e.touches.length === 2 && startDist > 0) {
      e.preventDefault();
      applyFontSize(startSize * (getDist(e.touches) / startDist));
    }
  }, { passive: false });
}

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE_NAME);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveBibleToDB(data) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(data, 'verses');
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function loadBibleFromDB() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const req = tx.objectStore(STORE_NAME).get('verses');
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}
function parseChapterHtml(htmlStr, bookId, fallbackChap, db) {
  const doc = new DOMParser().parseFromString(htmlStr, 'text/html');
  const verseNodes = doc.querySelectorAll('[id^="v"], [id*="verse"]');
  verseNodes.forEach(node => {
    let b = bookId, c = fallbackChap, v = 0;
    const m1 = node.id.match(/^v(\d+)-(\d+)-(\d+)/);
    const m2 = node.id.match(/chapter(\d+)_verse(\d+)/i);
    if (m1) {
      b = Number(m1.at(1));
      c = Number(m1.at(2));
      v = Number(m1.at(3));
    } else if (m2) {
      c = Number(m2.at(1));
      v = Number(m2.at(2));
    } else {
      return;
    }
    if (!db[b]) db[b] = {};
    if (!db[b][c]) db[b][c] = {};
    let p = node.closest('p, div, span.verse') || node.parentElement;
    if (!p) return;
    const clone = p.cloneNode(true);
    clone.querySelectorAll('a, sup, .fn, .mr, [id^="v"], [id*="verse"]').forEach(el => {
      if (el.id && el.id !== node.id && (el.id.startsWith('v') || el.id.includes('verse'))) {
        let sib = el.nextSibling;
        while (sib) { const next = sib.nextSibling; sib.remove(); sib = next; }
      }
      el.remove();
    });
    const text = clone.textContent.replace(/\s+/g, ' ').trim();
    if (text && !db[b][c][v]) db[b][c][v] = text;
  });
}


async function unzipEpubEntries(blob) {
  const buf = await blob.arrayBuffer();
  const view = new DataView(buf);
  const bytes = new Uint8Array(buf);
  const dec = new TextDecoder('utf-8');
  let eocd = -1;
  for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 65558); i--) {
    if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd === -1) throw new Error('Неверный формат EPUB');
  const totalEntries = view.getUint16(eocd + 10, true);
  let cdOffset = view.getUint32(eocd + 16, true);
  const entriesMap = new Map();
  for (let i = 0; i < totalEntries; i++) {
    if (view.getUint32(cdOffset, true) !== 0x02014b50) break;
    const method = view.getUint16(cdOffset + 10, true);
    const compSize = view.getUint32(cdOffset + 20, true);
    const nameLen = view.getUint16(cdOffset + 28, true);
    const extraLen = view.getUint16(cdOffset + 30, true);
    const commentLen = view.getUint16(cdOffset + 32, true);
    const localOffset = view.getUint32(cdOffset + 42, true);
    const name = dec.decode(bytes.subarray(cdOffset + 46, cdOffset + 46 + nameLen));
    cdOffset += 46 + nameLen + extraLen + commentLen;
    entriesMap.set(name, { name, method, compSize, localOffset });
  }
  return { view, bytes, dec, entriesMap };
}

async function readZipEntryText(zipObj, entry) {
  if (!entry) return '';
  const { view, bytes, dec } = zipObj;
  const nameLen = view.getUint16(entry.localOffset + 26, true);
  const extraLen = view.getUint16(entry.localOffset + 28, true);
  const dataStart = entry.localOffset + 30 + nameLen + extraLen;
  const compData = bytes.subarray(dataStart, dataStart + entry.compSize);
  if (entry.method === 0) return dec.decode(compData);
  if (entry.method === 8) {
    const ds = new DecompressionStream('deflate-raw');
    const writer = ds.writable.getWriter();
    writer.write(compData);
    writer.close();
    const outBuf = await new Response(ds.readable).arrayBuffer();
    return dec.decode(outBuf);
  }
  return '';
}

function parseChapterHtml(htmlStr, bookId, fallbackChap, db) {
  const doc = new DOMParser().parseFromString(htmlStr, 'text/html');
  if (!db[bookId]) db[bookId] = {};
  const verseNodes = doc.querySelectorAll('[id^="v"], [id*="verse"]');
  verseNodes.forEach(node => {
    let c = fallbackChap, v = 0;
    const m1 = node.id.match(/^v(\d+)-(\d+)-(\d+)/);
    const m2 = node.id.match(/chapter(\d+)_verse(\d+)/i);
    const m3 = node.id.match(/^v(\d+)-(\d+)$/);
    if (m1) { c = Number(m1.at(2)); v = Number(m1.at(3)); }
    else if (m2) { c = Number(m2.at(1)); v = Number(m2.at(2)); }
    else if (m3) { c = Number(m3.at(1)); v = Number(m3.at(2)); }
    else return;

    if (!db[bookId][c]) db[bookId][c] = {};
    let p = node.closest('p, div.p, li, span.verse') || node.parentElement;
    if (!p) return;
    if (!p.textContent.trim() && p.nextElementSibling) p = p.nextElementSibling;
    const clone = p.cloneNode(true);
    clone.querySelectorAll('a, sup, .fn, .mr, [id^="v"], [id*="verse"]').forEach(el => {
      if (el.id && el.id !== node.id && (el.id.startsWith('v') || el.id.includes('verse'))) {
        let sib = el.nextSibling;
        while (sib) { const next = sib.nextSibling; sib.remove(); sib = next; }
      }
      el.remove();
    });
    const text = clone.textContent.replace(/\s+/g, ' ').trim();
    if (text) db[bookId][c][v] = db[bookId][c][v] ? (db[bookId][c][v] + ' ' + text) : text;
  });
}

async function handleEpubUpload(file) {
  const statusEl = document.getElementById('bibleStatus');
  statusEl.className = 'status-text';
  statusEl.textContent = 'Чтение оглавления...';
  try {
    const zipObj = await unzipEpubEntries(file);
    const navEntry = Array.from(zipObj.entriesMap.values()).find(e => e.name.endsWith('biblebooknav.xhtml'));
    if (!navEntry) throw new Error('Не найдено оглавление Библии');
    const navHtml = await readZipEntryText(zipObj, navEntry);
    const navDoc = new DOMParser().parseFromString(navHtml, 'text/html');
    const bookLinks = Array.from(navDoc.querySelectorAll('a[href]'));
    const bookBaseMap = new Map();
    bookLinks.forEach((a, idx) => {
      const href = a.getAttribute('href') || '';
      const m = href.match(/(1001061\d+)\.xhtml/i);
      if (m && idx < 66) bookBaseMap.set(m.at(1), idx + 1);
    });

    const db = {};
    const allFiles = Array.from(zipObj.entriesMap.values()).filter(e => {
      const m = e.name.match(/(1001061\d+)(?:-split(\d+))?\.xhtml$/i);
      return m && bookBaseMap.has(m.at(1));
    });

    for (let i = 0; i < allFiles.length; i++) {
      const entry = allFiles.at(i);
      const m = entry.name.match(/(1001061\d+)(?:-split(\d+))?\.xhtml$/i);
      const bookId = bookBaseMap.get(m.at(1));
      const chap = m.at(2) ? Number(m.at(2)) : 1;
      const html = await readZipEntryText(zipObj, entry);
      parseChapterHtml(html, bookId, chap, db);
      if (i % 60 === 0) statusEl.textContent = `Загрузка: ${Math.round((i / allFiles.length) * 100)}%`;
    }

    await saveBibleToDB(db);
    bibleData = db;
    statusEl.className = 'status-text ready';
    statusEl.textContent = 'Библия готова ✓';
    if (currentMode === 'read') renderPreview();
  } catch (err) {
    statusEl.textContent = 'Ошибка EPUB: ' + err.message;
  }
}


const BOOK_LOOKUP = new Map();
const BOOK_PATTERNS = [];
BOOKS.forEach(b => {
  b.names.forEach(n => {
    const key = n.toLowerCase().replace(/\./g, '').trim();
    BOOK_LOOKUP.set(key, b);
    BOOK_PATTERNS.push(n.replace(/\s+/g, '\\s+').replace(/\./g, '\\.?'));
  });
});
BOOK_PATTERNS.sort((a, b) => b.length - a.length);
const REF_REGEX = new RegExp(`(?<![А-Яа-яЁё0-9])(${BOOK_PATTERNS.join('|')})\\.?\\s+(\\d+)\\s*:\\s*(\\d+)(?:\\s*[-–—]\\s*(\\d+))?`, 'gi');

function renderPreview() {
  const pane = document.getElementById('previewPane');
  const raw = document.getElementById('noteInput').value;
  pane.innerHTML = '';
  let lastIndex = 0;
  REF_REGEX.lastIndex = 0;
  let match;
  while ((match = REF_REGEX.exec(raw)) !== null) {
    if (match.index > lastIndex) {
      pane.appendChild(document.createTextNode(raw.slice(lastIndex, match.index)));
    }
    const fullText = match.at(0);
    const bookRaw = match.at(1).toLowerCase().replace(/\./g, '').replace(/\s+/g, ' ').trim();
    const book = BOOK_LOOKUP.get(bookRaw);
    const chap = Number(match.at(2));
    const vStart = Number(match.at(3));
    const vEnd = match.at(4) ? Number(match.at(4)) : vStart;
    if (book) {
      const link = document.createElement('span');
      link.className = 'bible-link';
      link.textContent = fullText;
      link.onclick = () => openVerseSheet(book, chap, vStart, vEnd);
      pane.appendChild(link);
    } else {
      pane.appendChild(document.createTextNode(fullText));
    }
    lastIndex = REF_REGEX.lastIndex;
  }
  if (lastIndex < raw.length) {
    pane.appendChild(document.createTextNode(raw.slice(lastIndex)));
  }
}

function openVerseSheet(book, chap, vStart, vEnd) {
  const sheet = document.getElementById('verseSheet');
  const titleEl = document.getElementById('sheetTitle');
  const bodyEl = document.getElementById('sheetBody');
  const rangeLabel = vEnd > vStart ? `${vStart}–${vEnd}` : `${vStart}`;
  titleEl.textContent = `${book.names.at(0)} ${chap}:${rangeLabel}`;
  bodyEl.innerHTML = '';
  if (!bibleData) {
    bodyEl.textContent = 'Библия ещё загружается или файл bible.epub не найден.';
  } else {
    const chapObj = bibleData[book.id] && bibleData[book.id][chap];
    if (!chapObj) {
      bodyEl.textContent = 'Глава не найдена в загруженном файле.';
    } else {
      let found = 0;
      for (let v = vStart; v <= vEnd; v++) {
        if (chapObj[v]) {
          const p = document.createElement('div');
          p.style.marginBottom = '6px';
          const num = document.createElement('span');
          num.className = 'v-num';
          num.textContent = v;
          p.appendChild(num);
          p.appendChild(document.createTextNode(chapObj[v]));
          bodyEl.appendChild(p);
          found++;
        }
      }
      if (!found) bodyEl.textContent = 'Стих не найден.';
    }
  }
  sheet.style.display = 'flex';
}

function closeSheet() { document.getElementById('verseSheet').style.display = 'none'; }

function setMode(mode) {
  currentMode = mode;
  const input = document.getElementById('noteInput');
  const preview = document.getElementById('previewPane');
  const tabEdit = document.getElementById('tabEdit');
  const tabRead = document.getElementById('tabRead');
  if (mode === 'read') {
    renderPreview();
    input.style.display = 'none';
    preview.style.display = 'block';
    tabRead.classList.add('active');
    tabEdit.classList.remove('active');
  } else {
    preview.style.display = 'none';
    input.style.display = 'block';
    tabEdit.classList.add('active');
    tabRead.classList.remove('active');
  }
}

function loadNotesList() {
  try { notes = JSON.parse(localStorage.getItem(NOTES_KEY)) || []; } catch (e) { notes = []; }
  if (!notes.length) {
    notes = [{ id: 'n_' + Date.now(), title: 'Заметка 1', text: '' }];
  }
  activeNoteId = localStorage.getItem(ACTIVE_NOTE_KEY) || notes.at(0).id;
  if (!notes.some(n => n.id === activeNoteId)) activeNoteId = notes.at(0).id;
  renderNoteSelect();
  const active = notes.find(n => n.id === activeNoteId);
  document.getElementById('noteInput').value = active ? active.text : '';
}

function saveNotesList() {
  try {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
    localStorage.setItem(ACTIVE_NOTE_KEY, activeNoteId);
  } catch (e) {}
}

function renderNoteSelect() {
  const sel = document.getElementById('noteSelect');
  sel.innerHTML = '';
  notes.forEach(n => {
    const opt = document.createElement('option');
    opt.value = n.id;
    opt.textContent = n.title;
    if (n.id === activeNoteId) opt.selected = true;
    sel.appendChild(opt);
  });
}

function switchNote(id) {
  activeNoteId = id;
  saveNotesList();
  const active = notes.find(n => n.id === activeNoteId);
  document.getElementById('noteInput').value = active ? active.text : '';
  if (currentMode === 'read') renderPreview();
}

function createNewNote() {
  const title = prompt('Название новой заметки:', `Заметка ${notes.length + 1}`);
  if (title === null) return;
  const newNote = { id: 'n_' + Date.now(), title: title.trim() || `Заметка ${notes.length + 1}`, text: '' };
  notes.unshift(newNote);
  activeNoteId = newNote.id;
  saveNotesList();
  renderNoteSelect();
  document.getElementById('noteInput').value = '';
  setMode('edit');
}

function deleteCurrentNote() {
  if (notes.length <= 1) {
    notes.at(0).text = '';
    document.getElementById('noteInput').value = '';
    saveNotesList();
    if (currentMode === 'read') renderPreview();
    return;
  }
  if (!confirm('Удалить текущую заметку?')) return;
  notes = notes.filter(n => n.id !== activeNoteId);
  activeNoteId = notes.at(0).id;
  saveNotesList();
  renderNoteSelect();
  document.getElementById('noteInput').value = notes.at(0).text;
  if (currentMode === 'read') renderPreview();
}

async function initNotepad() {
  applyFontSize(currentFontSize);
  initPinchZoom();
  loadNotesList();

  document.getElementById('noteInput').addEventListener('input', e => {
    const active = notes.find(n => n.id === activeNoteId);
    if (active) { active.text = e.target.value; saveNotesList(); }
  });

  const statusEl = document.getElementById('bibleStatus');
  try {
    const savedBible = await loadBibleFromDB();
    if (savedBible && Object.keys(savedBible).length > 0) {
      bibleData = savedBible;
      statusEl.className = 'status-text ready';
      statusEl.textContent = 'Библия готова ✓';
      return;
    }
  } catch (e) {}

  try {
    statusEl.textContent = 'Загрузка Библии...';
    const resp = await fetch('./bible.epub');
    if (!resp.ok) throw new Error('Файл bible.epub не найден');
    const blob = await resp.blob();
    await handleEpubUpload(blob);
  } catch (err) {
    statusEl.textContent = 'Ошибка: ' + err.message;
  }
}

initNotepad();
