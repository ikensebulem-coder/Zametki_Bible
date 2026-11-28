const DB_NAME = 'BibleNotepadDB_v10';
const STORE_NAME = 'bibleStore';
const NOTES_KEY = 'bible_notes_list_v1';
const FOLDERS_KEY = 'bible_folders_list_v1';
const FONT_SIZE_KEY = 'bible_note_font_size_v1';
const LIST_SIZE_KEY = 'bible_list_font_size_v1';

const BOOKS = [
  { id: 1, names: ['Бытие', 'Быт', 'Бт'] }, { id: 2, names: ['Исход', 'Исх'] },
  { id: 3, names: ['Левит', 'Лев', 'Лв'] }, { id: 4, names: ['Числа', 'Чис', 'Чс'] },
  { id: 5, names: ['Второзаконие', 'Втор', 'Вт'] }, { id: 6, names: ['Иисус Навин', 'Нав'] },
  { id: 7, names: ['Судьи', 'Суд', 'Сд'] }, { id: 8, names: ['Руфь', 'Руф', 'Рф'] },
  { id: 9, names: ['1 Самуила', '1 Царств', '1 Сам', '1 Цар', '1См'] },
  { id: 10, names: ['2 Самуила', '2 Царств', '2 Сам', '2 Цар', '2См'] },
  { id: 11, names: ['1 Царей', '3 Царств', '1 Цар', '3 Цар', '1Цр'] },
  { id: 12, names: ['2 Царей', '4 Царств', '2 Цар', '4 Цар', '2Цр'] },
  { id: 13, names: ['1 Летопись', '1 Паралипоменон', '1 Лет', '1 Пар', '1Лт'] },
  { id: 14, names: ['2 Летопись', '2 Паралипоменон', '2 Лет', '2 Пар', '2Лт'] },
  { id: 15, names: ['Ездра', 'Езд'] }, { id: 16, names: ['Неемия', 'Неем', 'Не'] },
  { id: 17, names: ['Эсфирь', 'Есфирь', 'Есф', 'Эсф'] }, { id: 18, names: ['Иов'] },
  { id: 19, names: ['Псалмы', 'Псалом', 'Псалтирь', 'Пс'] }, { id: 20, names: ['Притчи', 'Притч', 'Пр'] },
  { id: 21, names: ['Экклезиаст', 'Екклесиаст', 'Эккл', 'Еккл', 'Эк'] },
  { id: 22, names: ['Песнь Соломона', 'Песня Песней', 'Песн'] },
  { id: 23, names: ['Исайя', 'Исаия', 'Ис', 'Иса'] }, { id: 24, names: ['Иеремия', 'Иер'] },
  { id: 25, names: ['Плач Иеремии', 'Плач', 'Плч'] }, { id: 26, names: ['Иезекииль', 'Иез'] },
  { id: 27, names: ['Даниил', 'Дан'] }, { id: 28, names: ['Осия', 'Ос'] },
  { id: 29, names: ['Иоиль', 'Иоил', 'Ил'] }, { id: 30, names: ['Амос', 'Ам'] },
  { id: 31, names: ['Авдий', 'Авд'] }, { id: 32, names: ['Иона', 'Ион'] },
  { id: 33, names: ['Михей', 'Мих'] }, { id: 34, names: ['Наум'] },
  { id: 35, names: ['Аввакум', 'Авв'] }, { id: 36, names: ['Софония', 'Соф'] },
  { id: 37, names: ['Аггей', 'Агг'] }, { id: 38, names: ['Захария', 'Зах'] },
  { id: 39, names: ['Малахия', 'Мал'] }, { id: 40, names: ['Матфея', 'Матфей', 'Мф', 'Матф'] },
  { id: 41, names: ['Марка', 'Марк', 'Мк'] }, { id: 42, names: ['Луки', 'Лука', 'Лк'] },
  { id: 43, names: ['Иоанна', 'Иоанн', 'Ин'] }, { id: 44, names: ['Деяния', 'Деян', 'Де'] },
  { id: 45, names: ['Римлянам', 'Рим', 'Рм'] }, { id: 46, names: ['1 Коринфянам', '1 Кор', '1Кр'] },
  { id: 47, names: ['2 Коринфянам', '2 Кор', '2Кр'] }, { id: 48, names: ['Галатам', 'Гал', 'Гл'] },
  { id: 49, names: ['Эфесянам', 'Ефесянам', 'Эф', 'Еф'] }, { id: 50, names: ['Филиппийцам', 'Флп', 'Фп'] },
  { id: 51, names: ['Колоссянам', 'Кол', 'Кл'] }, { id: 52, names: ['1 Фессалоникийцам', '1 Фес', '1Фс'] },
  { id: 53, names: ['2 Фессалоникийцам', '2 Фес', '2Фс'] }, { id: 54, names: ['1 Тимофею', '1 Тим', '1Тм'] },
  { id: 55, names: ['2 Тимофею', '2 Тим', '2Тм'] }, { id: 56, names: ['Титу', 'Тит'] },
  { id: 57, names: ['Филимону', 'Флм'] }, { id: 58, names: ['Евреям', 'Евр'] },
  { id: 59, names: ['Иакова', 'Иак'] }, { id: 60, names: ['1 Петра', '1 Пет', '1Пт'] },
  { id: 61, names: ['2 Петра', '2 Пет', '2Пт'] }, { id: 62, names: ['1 Иоанна', '1 Ин', '1Ин'] },
  { id: 63, names: ['2 Иоанна', '2 Ин', '2Ин'] }, { id: 64, names: ['3 Иоанна', '3 Ин', '3Ин'] },
  { id: 65, names: ['Иуды', 'Иуд'] }, { id: 66, names: ['Откровение', 'Откр', 'Отк'] }
];
let bibleData = null;
let folders = [];
let activeFolderId = 'all';
let notes = [];
let activeNoteId = null;
let currentFontSize = parseFloat(localStorage.getItem(FONT_SIZE_KEY)) || 17;
let currentListSize = parseFloat(localStorage.getItem(LIST_SIZE_KEY)) || 16;
const unlockedFolders = new Set();

function setBibleStatus(text, isReady) {
  const bar = document.getElementById('subBar');
  const st = document.getElementById('bibleStatus');
  if (!bar || !st) return;
  if (isReady || !text) {
    bar.style.display = 'none';
  } else {
    bar.style.display = 'flex';
    st.textContent = text;
  }
}

function applyFontSize(size) {
  currentFontSize = Math.min(28, Math.max(14, size));
  document.documentElement.style.setProperty('--note-size', currentFontSize.toFixed(1) + 'px');
  try { localStorage.setItem(FONT_SIZE_KEY, String(currentFontSize)); } catch (e) {}
}

function applyListSize(size) {
  currentListSize = Math.min(26, Math.max(13, size));
  document.documentElement.style.setProperty('--list-size', currentListSize.toFixed(1) + 'px');
  try { localStorage.setItem(LIST_SIZE_KEY, String(currentListSize)); } catch (e) {}
}

function attachPinch(el, getVal, setVal) {
  if (!el) return;
  let startDist = 0, startSize = getVal();
  const getDist = t => Math.hypot(t.item(0).clientX - t.item(1).clientX, t.item(0).clientY - t.item(1).clientY);
  el.addEventListener('touchstart', e => {
    if (e.touches.length === 2) { startDist = getDist(e.touches); startSize = getVal(); }
  }, { passive: true });
  el.addEventListener('touchmove', e => {
    if (e.touches.length === 2 && startDist > 0) {
      e.preventDefault();
      setVal(startSize * (getDist(e.touches) / startDist));
    }
  }, { passive: false });
}

function initPinchZoom() {
  attachPinch(document.getElementById('workspace'), () => currentFontSize, applyFontSize);
  attachPinch(document.getElementById('notesListContainer'), () => currentListSize, applyListSize);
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
async function hashPass(str) {
  const clean = String(str || '');
  if (window.crypto && window.crypto.subtle) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(clean));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }
  return btoa(unescape(encodeURIComponent(clean)));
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

function detectBookIdByText(rawTitle) {
  const clean = String(rawTitle || '').toLowerCase().replace(/[«»"'.:,()]/g, ' ').replace(/\s+/g, ' ').trim();
  for (const b of BOOKS) {
    for (const n of b.names) {
      const k = n.toLowerCase().replace(/\./g, '').trim();
      if (clean === k || clean.startsWith(k + ' ') || clean.includes(' ' + k + ' ')) return b.id;
    }
  }
  return 0;
}
function parseChapterHtml(htmlStr, fallbackBookId, fallbackChap, db) {
  const doc = new DOMParser().parseFromString(htmlStr, 'text/html');
  const titleText = (doc.querySelector('title') ? doc.querySelector('title').textContent : '') + ' ' + (doc.querySelector('h1, header') ? doc.querySelector('h1, header').textContent : '');
  const detectedBook = detectBookIdByText(titleText);
  const bId = detectedBook || fallbackBookId;
  const chapMatch = titleText.match(/(\d+)\s*$/);
  const cNum = chapMatch ? Number(chapMatch.at(1)) : fallbackChap;

  if (!bId || bId < 1 || bId > 66) return;
  if (!db[bId]) db[bId] = {};

  const verseNodes = doc.querySelectorAll('[id^="v"], [id*="verse"], span.vl, a.vl');
  verseNodes.forEach(node => {
    let b = bId, c = cNum, v = 0;
    const idStr = node.id || '';
    const m1 = idStr.match(/^v(\d+)-(\d+)-(\d+)/);
    const m8 = idStr.match(/^v(\d{2})(\d{3})(\d{3})/);
    const m2 = idStr.match(/chapter(\d+)_verse(\d+)/i);
    const m3 = idStr.match(/^v(\d+)-(\d+)$/);
    if (m1) { b = Number(m1.at(1)); c = Number(m1.at(2)); v = Number(m1.at(3)); }
    else if (m8) { b = Number(m8.at(1)); c = Number(m8.at(2)); v = Number(m8.at(3)); }
    else if (m2) { c = Number(m2.at(1)); v = Number(m2.at(2)); }
    else if (m3) { c = Number(m3.at(1)); v = Number(m3.at(2)); }
    else {
      const numTxt = node.textContent.trim().match(/^(\d+)$/);
      if (numTxt) v = Number(numTxt.at(1));
    }
    if (!v || b < 1 || b > 66) return;

    if (!db[b]) db[b] = {};
    if (!db[b][c]) db[b][c] = {};
    let p = node.closest('p, div.p, li, span.verse') || node.parentElement;
    if (!p) return;
    if (!p.textContent.trim() && p.nextElementSibling) p = p.nextElementSibling;
    const clone = p.cloneNode(true);
    if (idStr) {
      const target = clone.querySelector('#' + CSS.escape(idStr));
      if (target) {
        let cur = target;
        while (cur && cur !== clone) {
          while (cur.previousSibling) cur.previousSibling.remove();
          cur = cur.parentElement;
        }
      }
      clone.querySelectorAll('[id^="v"], [id*="verse"]').forEach(el => {
        if (el.id && el.id !== idStr) {
          let cur = el;
          while (cur && cur !== clone) {
            while (cur.nextSibling) cur.nextSibling.remove();
            cur = cur.parentElement;
          }
          el.remove();
        }
      });
    }
    clone.querySelectorAll('a, sup, .fn, .mr, .vl, .cl, [id^="v"], [id*="verse"]').forEach(el => el.remove());
    const text = clone.textContent.replace(/\s+/g, ' ').trim();
    if (text) db[b][c][v] = db[b][c][v] ? (db[b][c][v] + ' ' + text) : text;
  });
}

async function handleEpubUpload(file) {
  setBibleStatus('Загрузка Библии...', false);
  try {
    const zipObj = await unzipEpubEntries(file);
    const db = {};
    const allFiles = Array.from(zipObj.entriesMap.values()).filter(e => /10010611\d\d(?:-split\d+)?\.xhtml$/i.test(e.name));
    if (!allFiles.length) throw new Error('Файлы глав не найдены');

    for (let i = 0; i < allFiles.length; i++) {
      const entry = allFiles.at(i);
      const m = entry.name.match(/1001061(1\d\d)(?:-split(\d+))?\.xhtml$/i);
      const fallbackBook = Number(m.at(1)) - 104;
      const fallbackChap = m.at(2) ? Number(m.at(2)) : 1;
      const html = await readZipEntryText(zipObj, entry);
      parseChapterHtml(html, fallbackBook, fallbackChap, db);
      if (i % 60 === 0) setBibleStatus('Подготовка Библии: ' + Math.round((i / allFiles.length) * 100) + '%', false);
    }

    await saveBibleToDB(db);
    bibleData = db;
    setBibleStatus('', true);
    highlightLiveEditor();
  } catch (err) {
    setBibleStatus('Ошибка EPUB: ' + err.message, false);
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
const REF_REGEX = new RegExp('(?<![А-Яа-яЁё0-9])(' + BOOK_PATTERNS.join('|') + ')\\.?\\s+(\\d+)\\s*:\\s*(\\d+(?:\\s*[-–—]\\s*\\d+)?(?:\\s*[,;]\\s*\\d+(?:\\s*[-–—]\\s*\\d+)?)*)', 'gi');

function parseVersesSpec(specStr) {
  const list = [];
  String(specStr || '').split(/[,;]/).forEach(part => {
    const clean = part.trim();
    if (!clean) return;
    const m = clean.match(/^(\d+)(?:\s*[-–—]\s*(\d+))?$/);
    if (!m) return;
    const start = Number(m.at(1));
    const end = m.at(2) ? Number(m.at(2)) : start;
    for (let v = start; v <= Math.max(start, end); v++) {
      if (!list.includes(v)) list.push(v);
    }
  });
  return list;
}
function highlightLiveEditor() {
  const editor = document.getElementById('noteEditor');
  const raw = editor.innerText;
  editor.innerHTML = '';
  let lastIndex = 0;
  REF_REGEX.lastIndex = 0;
  let match;
  while ((match = REF_REGEX.exec(raw)) !== null) {
    if (match.index > lastIndex) {
      editor.appendChild(document.createTextNode(raw.slice(lastIndex, match.index)));
    }
    const fullText = match.at(0);
    const bookRaw = match.at(1).toLowerCase().replace(/\./g, '').replace(/\s+/g, ' ').trim();
    const book = BOOK_LOOKUP.get(bookRaw);
    const chap = Number(match.at(2));
    const versesSpec = match.at(3);
    if (book) {
      const link = document.createElement('span');
      link.className = 'bible-link';
      link.contentEditable = 'false';
      link.textContent = fullText;
      link.dataset.bookId = String(book.id);
      link.dataset.bookName = book.names.at(0);
      link.dataset.chap = String(chap);
      link.dataset.versesSpec = versesSpec;
      editor.appendChild(link);
      editor.appendChild(document.createTextNode('\u200B'));
    } else {
      editor.appendChild(document.createTextNode(fullText));
    }
    lastIndex = REF_REGEX.lastIndex;
  }
  if (lastIndex < raw.length) {
    editor.appendChild(document.createTextNode(raw.slice(lastIndex)));
  }
}

function openVerseModal(bookId, bookName, chap, versesSpec) {
  const modal = document.getElementById('verseModal');
  const titleEl = document.getElementById('modalTitle');
  const bodyEl = document.getElementById('modalBody');
  const cleanSpec = String(versesSpec || '').replace(/\s+/g, ' ').trim();
  titleEl.textContent = bookName + ' ' + chap + ':' + cleanSpec;
  bodyEl.innerHTML = '';
  if (!bibleData) {
    bodyEl.textContent = 'Библия ещё загружается...';
  } else {
    const chapObj = bibleData[bookId] && bibleData[bookId][chap];
    if (!chapObj) {
      bodyEl.textContent = 'Глава не найдена в загруженном файле.';
    } else {
      const verseNums = parseVersesSpec(cleanSpec);
      let found = 0;
      verseNums.forEach(v => {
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
      });
      if (!found) bodyEl.textContent = 'Стих не найден.';
    }
  }
  modal.style.display = 'flex';
}

function closeVerseModal() { document.getElementById('verseModal').style.display = 'none'; }

function loadFoldersAndNotes() {
  try { folders = JSON.parse(localStorage.getItem(FOLDERS_KEY)) || []; } catch (e) { folders = []; }
  if (!folders.length) {
    folders = [{ id: 'f_default', name: 'Общие', passHash: '' }];
  }
  try { notes = JSON.parse(localStorage.getItem(NOTES_KEY)) || []; } catch (e) { notes = []; }
  if (!notes.length) {
    notes = [{ id: 'n_' + Date.now(), folderId: folders.at(0).id, title: 'Заметка 1', text: '' }];
  }
  notes.forEach(n => { if (!n.folderId) n.folderId = folders.at(0).id; });
  renderFoldersBar();
  renderNotesCards();
}

function saveAllData() {
  try {
    localStorage.setItem(FOLDERS_KEY, JSON.stringify(folders));
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  } catch (e) {}
}
function isFolderLocked(folder) {
  return Boolean(folder && folder.passHash && !unlockedFolders.has(folder.id));
}

async function selectFolder(id) {
  if (id === 'all') {
    activeFolderId = 'all';
    renderFoldersBar();
    renderNotesCards();
    return;
  }
  const f = folders.find(x => x.id === id);
  if (!f) return;
  if (isFolderLocked(f)) {
    const pass = prompt('Введите пароль для папки «' + f.name + '»:');
    if (pass === null) return;
    if ((await hashPass(pass)) !== f.passHash) {
      alert('Неверный пароль!');
      return;
    }
    unlockedFolders.add(f.id);
  }
  activeFolderId = f.id;
  renderFoldersBar();
  renderNotesCards();
}

function createNewFolder() {
  const name = prompt('Название новой папки:');
  if (!name || !name.trim()) return;
  const newF = { id: 'f_' + Date.now(), name: name.trim(), passHash: '' };
  folders.push(newF);
  activeFolderId = newF.id;
  saveAllData();
  renderFoldersBar();
  renderNotesCards();
}

async function toggleFolderPassword() {
  const f = folders.find(x => x.id === activeFolderId);
  if (!f) return;
  if (f.passHash) {
    const cur = prompt('Введите текущий пароль, чтобы снять защиту:');
    if (cur === null) return;
    if ((await hashPass(cur)) !== f.passHash) { alert('Неверный пароль!'); return; }
    f.passHash = '';
    unlockedFolders.delete(f.id);
    alert('Пароль снят.');
  } else {
    const p1 = prompt('Придумайте пароль для папки «' + f.name + '»:');
    if (!p1) return;
    f.passHash = await hashPass(p1);
    unlockedFolders.add(f.id);
    alert('Пароль установлен 🔒');
  }
  saveAllData();
  renderFoldersBar();
}

function renameActiveFolder() {
  const f = folders.find(x => x.id === activeFolderId);
  if (!f) return;
  const name = prompt('Новое название папки:', f.name);
  if (!name || !name.trim()) return;
  f.name = name.trim();
  saveAllData();
  renderFoldersBar();
}

function deleteActiveFolder() {
  if (folders.length <= 1) { alert('Нельзя удалить единственную папку.'); return; }
  const f = folders.find(x => x.id === activeFolderId);
  if (!f) return;
  if (!confirm('Удалить папку «' + f.name + '»? Заметки перенесутся в «' + folders.at(0).name + '».')) return;
  const fallbackId = folders.find(x => x.id !== f.id).id;
  notes.forEach(n => { if (n.folderId === f.id) n.folderId = fallbackId; });
  folders = folders.filter(x => x.id !== f.id);
  activeFolderId = 'all';
  saveAllData();
  renderFoldersBar();
  renderNotesCards();
}

function renderFoldersBar() {
  const bar = document.getElementById('foldersBar');
  const actBar = document.getElementById('folderActionsBar');
  bar.innerHTML = '';
  const allBtn = document.createElement('button');
  allBtn.type = 'button';
  allBtn.className = 'folder-chip' + (activeFolderId === 'all' ? ' active' : '');
  allBtn.textContent = 'Все';
  allBtn.onclick = () => selectFolder('all');
  bar.appendChild(allBtn);

  folders.forEach(f => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'folder-chip' + (activeFolderId === f.id ? ' active' : '');
    btn.textContent = (f.passHash ? '🔒 ' : '') + f.name;
    btn.onclick = () => selectFolder(f.id);
    bar.appendChild(btn);
  });

  const addBtn = document.createElement('button');
  addBtn.type = 'button';
  addBtn.className = 'folder-chip add';
  addBtn.textContent = '+ Папка';
  addBtn.onclick = createNewFolder;
  bar.appendChild(addBtn);

  if (activeFolderId === 'all') {
    actBar.style.display = 'none';
  } else {
    const curF = folders.find(x => x.id === activeFolderId);
    actBar.style.display = curF ? 'flex' : 'none';
    if (curF) document.getElementById('currentFolderLabel').textContent = (curF.passHash ? '🔒 ' : '📁 ') + curF.name;
  }
}

function renderNotesCards() {
  const box = document.getElementById('notesListContainer');
  box.innerHTML = '';
  const visible = notes.filter(n => {
    const f = folders.find(x => x.id === n.folderId);
    if (isFolderLocked(f)) return false;
    return activeFolderId === 'all' || n.folderId === activeFolderId;
  });
  visible.forEach(n => {
    const card = document.createElement('div');
    card.className = 'note-card';
    card.onclick = () => openNoteEditor(n.id);
    const title = document.createElement('div');
    title.className = 'note-card-title';
    title.textContent = n.title || 'Без названия';
    const prev = document.createElement('div');
    prev.className = 'note-card-preview';
    const cleanText = String(n.text || '').replace(/\s+/g, ' ').trim();
    prev.textContent = cleanText || 'Пустая заметка';
    card.appendChild(title);
    card.appendChild(prev);
    box.appendChild(card);
  });
}
function openNoteEditor(id) {
  activeNoteId = id;
  const active = notes.find(n => n.id === id);
  if (!active) return;
  document.getElementById('editorNoteTitle').textContent = active.title || 'Заметка';
  const sel = document.getElementById('editorFolderSelect');
  sel.innerHTML = '';
  folders.forEach(f => {
    const opt = document.createElement('option');
    opt.value = f.id;
    opt.textContent = (f.passHash ? '🔒 ' : '') + f.name;
    if (f.id === active.folderId) opt.selected = true;
    sel.appendChild(opt);
  });
  const editor = document.getElementById('noteEditor');
  editor.innerText = active.text || '';
  highlightLiveEditor();
  document.getElementById('listScreen').classList.remove('active');
  document.getElementById('editorScreen').classList.add('active');
}

function moveNoteToFolder(newFolderId) {
  const active = notes.find(n => n.id === activeNoteId);
  if (!active) return;
  active.folderId = newFolderId;
  saveAllData();
}

function backToNotesList() {
  document.getElementById('noteEditor').blur();
  activeNoteId = null;
  renderFoldersBar();
  renderNotesCards();
  document.getElementById('editorScreen').classList.remove('active');
  document.getElementById('listScreen').classList.add('active');
}

function renameCurrentNote() {
  const active = notes.find(n => n.id === activeNoteId);
  if (!active) return;
  const newTitle = prompt('Название заметки:', active.title);
  if (newTitle === null) return;
  active.title = newTitle.trim() || 'Заметка';
  document.getElementById('editorNoteTitle').textContent = active.title;
  saveAllData();
}

function createNewNote() {
  const targetFolderId = activeFolderId === 'all' ? folders.at(0).id : activeFolderId;
  const title = prompt('Название новой заметки:', 'Заметка ' + (notes.length + 1));
  if (title === null) return;
  const newNote = { id: 'n_' + Date.now(), folderId: targetFolderId, title: title.trim() || ('Заметка ' + (notes.length + 1)), text: '' };
  notes.unshift(newNote);
  saveAllData();
  openNoteEditor(newNote.id);
}

function deleteCurrentNote() {
  if (!confirm('Удалить эту заметку?')) return;
  notes = notes.filter(n => n.id !== activeNoteId);
  saveAllData();
  backToNotesList();
}

const DARK_KEY = 'bible_dark_theme_v1';
const AUTO_BACKUP_KEY = 'bible_auto_backup_v1';
const LAST_BACKUP_KEY = 'bible_last_backup_ts_v1';
const AUTO_SNAPSHOT_KEY = 'bible_daily_snapshot_v1';

function toggleDarkTheme(isDark) {
  document.body.classList.toggle('dark', Boolean(isDark));
  try { localStorage.setItem(DARK_KEY, isDark ? '1' : '0'); } catch (e) {}
}

function toggleAutoBackup(enabled) {
  try { localStorage.setItem(AUTO_BACKUP_KEY, enabled ? '1' : '0'); } catch (e) {}
  if (enabled) runDailyAutoBackup(true);
}

function resetAllFontSizes() {
  applyFontSize(17);
  applyListSize(16);
  alert('Размер шрифта сброшен на стандартный.');
}

function openSettingsModal() {
  document.getElementById('darkThemeCheck').checked = document.body.classList.contains('dark');
  document.getElementById('autoBackupCheck').checked = localStorage.getItem(AUTO_BACKUP_KEY) !== '0';
  const lastTs = Number(localStorage.getItem(LAST_BACKUP_KEY) || 0);
  const lastStr = lastTs ? new Date(lastTs).toLocaleString('ru-RU') : 'ещё не создавалась';
  const booksCount = bibleData ? Object.keys(bibleData).length : 0;
  document.getElementById('settingsInfo').textContent = 'Библия: ' + booksCount + ' кн. • Автокопия: ' + lastStr;
  document.getElementById('settingsModal').style.display = 'flex';
}

function closeSettingsModal() { document.getElementById('settingsModal').style.display = 'none'; }

async function shareNotes() {
  const openNotes = notes.filter(n => !isFolderLocked(folders.find(x => x.id === n.folderId)));
  const textPayload = openNotes.map(n => '📌 ' + (n.title || 'Заметка') + '\n' + (n.text || '').trim()).join('\n\n──────────\n\n');
  if (navigator.share) {
    try {
      await navigator.share({ title: 'Мои библейские заметки', text: textPayload });
      return;
    } catch (e) { if (e.name === 'AbortError') return; }
  }
  try {
    await navigator.clipboard.writeText(textPayload);
    alert('Текст открытых заметок скопирован в буфер обмена!');
  } catch (e) { exportNotesBackup(); }
}

function exportNotesBackup() {
  const payload = JSON.stringify({ version: 2, exportedAt: new Date().toISOString(), folders: folders, notes: notes }, null, 2);
  const fileName = 'bible_notes_' + new Date().toISOString().slice(0, 10) + '.json';
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([payload], { type: 'application/json' }));
  a.download = fileName;
  a.click();
  try { localStorage.setItem(LAST_BACKUP_KEY, String(Date.now())); } catch (e) {}
}

function importNotesBackup(inputEl) {
  const file = inputEl.files && inputEl.files.item(0);
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || ''));
      if (Array.isArray(parsed.folders)) {
        const fIds = new Set(folders.map(f => f.id));
        parsed.folders.forEach(f => { if (f && f.id && !fIds.has(f.id)) folders.push(f); });
      }
      const incoming = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.notes) ? parsed.notes : null);
      if (!incoming) throw new Error('Неверный формат файла');
      const existingIds = new Set(notes.map(n => n.id));
      let added = 0;
      incoming.forEach(item => {
        if (item && typeof item.text === 'string' && !existingIds.has(item.id)) {
          notes.push({ id: item.id || ('n_' + Date.now() + Math.random()), folderId: item.folderId || folders.at(0).id, title: item.title || 'Заметка', text: item.text });
          added++;
        }
      });
      saveAllData();
      renderFoldersBar();
      renderNotesCards();
      closeSettingsModal();
      alert('Восстановлено новых заметок: ' + added);
    } catch (err) { alert('Ошибка чтения файла: ' + err.message); }
    inputEl.value = '';
  };
  reader.readAsText(file);
}

function runDailyAutoBackup(force) {
  if (localStorage.getItem(AUTO_BACKUP_KEY) === '0') return;
  const now = Date.now();
  const last = Number(localStorage.getItem(LAST_BACKUP_KEY) || 0);
  if (force || (now - last) >= 86400000) {
    try {
      localStorage.setItem(AUTO_SNAPSHOT_KEY, JSON.stringify({ savedAt: now, folders: folders, notes: notes }));
      localStorage.setItem(LAST_BACKUP_KEY, String(now));
    } catch (e) {}
  }
}

async function initNotepad() {
  if (localStorage.getItem(DARK_KEY) === '1') document.body.classList.add('dark');
  applyFontSize(currentFontSize);
  applyListSize(currentListSize);
  initPinchZoom();
  loadFoldersAndNotes();
  runDailyAutoBackup(false);

  const editor = document.getElementById('noteEditor');
  editor.addEventListener('input', () => {
    const active = notes.find(n => n.id === activeNoteId);
    if (active) { active.text = editor.innerText; saveAllData(); }
  });
  editor.addEventListener('blur', () => { highlightLiveEditor(); });
  editor.addEventListener('pointerdown', e => {
    const link = e.target.closest('.bible-link');
    if (link) { e.preventDefault(); e.stopPropagation(); editor.blur(); if (document.activeElement) document.activeElement.blur(); }
  });
  editor.addEventListener('click', e => {
    const link = e.target.closest('.bible-link');
    if (link) {
      e.preventDefault();
      e.stopPropagation();
      editor.blur();
      openVerseModal(Number(link.dataset.bookId), link.dataset.bookName, Number(link.dataset.chap), link.dataset.versesSpec);
    } else {
      editor.focus();
    }
  });

  let lastViewH = window.visualViewport ? window.visualViewport.height : window.innerHeight;
  const onViewportResize = () => {
    const curH = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    if (curH - lastViewH > 100) { editor.blur(); highlightLiveEditor(); }
    lastViewH = curH;
  };
  if (window.visualViewport) window.visualViewport.addEventListener('resize', onViewportResize);
  else window.addEventListener('resize', onViewportResize);

  if (window.EMBEDDED_BIBLE && Object.keys(window.EMBEDDED_BIBLE).length > 0) {
    bibleData = window.EMBEDDED_BIBLE;
    setBibleStatus('', true);
    return;
  }

  try {
    const savedBible = await loadBibleFromDB();
    if (savedBible && Object.keys(savedBible).length > 0) {
      bibleData = savedBible;
      setBibleStatus('', true);
      return;
    }
  } catch (e) {}

  try {
    setBibleStatus('Загрузка Библии...', false);
    const resp = await fetch('./bible.epub');
    if (!resp.ok) throw new Error('Файл bible.epub не найден');
    const blob = await resp.blob();
    await handleEpubUpload(blob);
  } catch (err) {
    setBibleStatus('Ошибка: ' + err.message, false);
  }
}

initNotepad();
