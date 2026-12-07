<div id="folderActionsBar" class="sub-bar">
      <span id="folderPathInfo">Папка</span>
      <div style="display:flex;gap:6px;">
        <button type="button" class="icon-btn" style="padding:5px 8px;font-size:14px;" onclick="toggleFolderPassword()">🔒</button>
        <button type="button" class="icon-btn" style="padding:5px 8px;font-size:14px;" onclick="renameActiveFolder()">✏️</button>
        <button type="button" class="icon-btn danger" style="padding:5px 8px;font-size:14px;" onclick="deleteActiveFolder()">🗑️</button>
      </div>
    </div>
    <div id="notesListContainer" class="notes-list"></div>
  </div>

  <div id="editorScreen" class="screen">
    <div class="top-bar">
      <button type="button" class="icon-btn" onclick="goBackStep()">←</button>
      <div id="editorNoteTitle" class="screen-title" onclick="renameCurrentNote()">Заметка ✏️</div>
      <button type="button" class="zoom-btn" onclick="changeNoteZoom(-1)" aria-label="Уменьшить текст">−</button>
      <button type="button" class="zoom-btn" onclick="changeNoteZoom(1)" aria-label="Увеличить текст">+</button>
      <button type="button" class="icon-btn" onclick="openBibleSearchModal(true)" aria-label="Поиск стиха">🔍</button>
      <select id="editorFolderSelect" class="icon-btn" style="max-width:86px;padding:6px 5px;" onchange="moveNoteToFolder(this.value)"></select>
      <button type="button" class="icon-btn danger del-sq" onclick="deleteCurrentNote()" aria-label="Удалить"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg></button>
    </div>
    <div id="workspace" class="workspace">
      <div id="noteEditor" class="live-editor" contenteditable="true"></div>
    </div>
  </div>

  <div id="verseModal" class="popup-backdrop" onclick="closeModalWithBack('verseModal')">
    <div class="popup-box" onclick="event.stopPropagation()">
      <div class="popup-header">
        <div id="modalTitle" class="popup-title">Стих</div>
        <button type="button" class="popup-close" onclick="closeModalWithBack('verseModal')">✕</button>
      </div>
      <div id="modalBody" class="popup-body"></div>
    </div>
  </div>

  <div id="searchModal" class="popup-backdrop" onclick="closeModalWithBack('searchModal')">
    <div class="popup-box" onclick="event.stopPropagation()">
      <div class="popup-header">
        <div class="popup-title">Поиск по Библии</div>
        <button type="button" class="popup-close" onclick="closeModalWithBack('searchModal')">✕</button>
      </div>
      <input type="text" id="bibleSearchInput" class="search-input" placeholder="Введите слово или фразу..." oninput="runBibleSearch(this.value)">
      <div id="bibleSearchStatus" style="font-size:12.5px;color:var(--sub);margin-bottom:6px;flex-shrink:0;"></div>
      <div id="bibleSearchResults" class="popup-body"></div>
    </div>
  </div>

  <div id="settingsModal" class="popup-backdrop" onclick="closeModalWithBack('settingsModal')">
    <div class="popup-box" onclick="event.stopPropagation()">
      <div class="popup-header">
        <div class="popup-title">Настройки и синхронизация</div>
        <button type="button" class="popup-close" onclick="closeModalWithBack('settingsModal')">✕</button>
      </div>
      <div class="popup-body" style="display:flex;flex-direction:column;gap:10px;">
        <label class="set-row" style="cursor:pointer;">
          <span>🌙 Ночной режим</span>
          <input type="checkbox" id="darkThemeCheck" onchange="toggleDarkTheme(this.checked)" style="width:18px;height:18px;">
        </label>
        <label class="set-row" style="cursor:pointer;">
          <span>🔄 Автокопия раз в день</span>
          <input type="checkbox" id="autoBackupCheck" onchange="toggleAutoBackup(this.checked)" style="width:18px;height:18px;">
        </label>
        <button type="button" class="icon-btn" style="padding:11px;font-size:15px;" onclick="exportNotesBackup(true)">☁️ Синхронизировать / Выбрать аккаунт</button>
        <button type="button" class="icon-btn" style="padding:11px;font-size:15px;" onclick="exportNotesBackup(false)">💾 Скачать файл копии (.json)</button>
        <button type="button" class="icon-btn" style="padding:11px;font-size:15px;" onclick="document.getElementById('importFile').click()">📥 Восстановить из файла</button>
        <input type="file" id="importFile" accept=".json,application/json" style="display:none;" onchange="importNotesBackup(this)">
        <button type="button" class="icon-btn" style="padding:11px;font-size:15px;" onclick="importNotesFromText()">📋 Восстановить из текста</button>
        <button type="button" class="icon-btn" style="padding:11px;font-size:15px;" onclick="shareNotes()">🔗 Поделиться текстом заметок</button>
        <button type="button" class="icon-btn" style="padding:9px;font-size:13.5px;" onclick="resetAllFontSizes()">🔤 Сбросить размер шрифта</button>
        <div id="settingsInfo" style="font-size:12px;color:var(--sub);text-align:center;"></div>
      </div>
    </div>
  </div>

  <script src="bible_data.js" onerror="window.EMBEDDED_BIBLE=null"></script>
  <script src="notepad.js?v=81"></script>
</body>
</html>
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
  currentFontSize = Math.min(30, Math.max(14, size));
  document.documentElement.style.setProperty('--note-size', currentFontSize.toFixed(1) + 'px');
  try { localStorage.setItem(FONT_SIZE_KEY, String(currentFontSize)); } catch (e) {}
}

function applyListSize(size) {
  currentListSize = Math.min(26, Math.max(12, size));
  document.documentElement.style.setProperty('--list-size', currentListSize.toFixed(1) + 'px');
  try { localStorage.setItem(LIST_SIZE_KEY, String(currentListSize)); } catch (e) {}
}

function changeNoteZoom(delta) { applyFontSize(currentFontSize + delta); }
function changeListZoom(delta) { applyListSize(currentListSize + delta); }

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
  const cNum = chapMatch ? Number(chapMatch[1]) : fallbackChap;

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
    if (m1) { b = Number(m1[1]); c = Number(m1[2]); v = Number(m1[3]); }
    else if (m8) { b = Number(m8[1]); c = Number(m8[2]); v = Number(m8[3]); }
    else if (m2) { c = Number(m2[1]); v = Number(m2[2]); }
    else if (m3) { c = Number(m3[1]); v = Number(m3[2]); }
    else {
      const numTxt = node.textContent.trim().match(/^(\d+)$/);
      if (numTxt) v = Number(numTxt[1]);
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
      const entry = allFiles[i];
      const m = entry.name.match(/1001061(1\d\d)(?:-split(\d+))?\.xhtml$/i);
      const fallbackBook = Number(m[1]) - 104;
      const fallbackChap = m[2] ? Number(m[2]) : 1;
      const html = await readZipEntryText(zipObj, entry);
      parseChapterHtml(html, fallbackBook, fallbackChap, db);
      if (i % 60 === 0) setBibleStatus('Подготовка Библии: ' + Math.round((i / allFiles.length) * 100) + '%', false);
    }

    await saveBibleToDB(db);
    bibleData = db;
    setBibleStatus('', true);
    renderEditorFromRaw(getEditorRawText());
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

const BIBLE_PART = '(?<![А-Яа-яЁё0-9])(' + BOOK_PATTERNS.join('|') + ')\\.?\\s+(\\d+)\\s*:\\s*(\\d+(?:\\s*[-–—]\\s*\\d+)?(?:\\s*[,;]\\s*\\d+(?:\\s*[-–—]\\s*\\d+)?)*)';
const URL_PART = '((?:https?:\\/\\/|www\\.)[^\\s<>"\'()]+)';
const TOKEN_REGEX = new RegExp(BIBLE_PART + '|' + URL_PART, 'gi');
function parseVersesSpec(specStr) {
  const list = [];
  String(specStr || '').split(/[,;]/).forEach(part => {
    const clean = part.trim();
    if (!clean) return;
    const m = clean.match(/^(\d+)(?:\s*[-–—]\s*(\d+))?$/);
    if (!m) return;
    const start = Number(m[1]);
    const end = m[2] ? Number(m[2]) : start;
    for (let v = start; v <= Math.max(start, end); v++) {
      if (!list.includes(v)) list.push(v);
    }
  });
  return list;
}

function getEditorRawText() {
  const editor = document.getElementById('noteEditor');
  let out = '';
  function walk(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      out += node.nodeValue;
    } else if (node.nodeName === 'BR') {
      out += '\n';
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const isBlock = (node.nodeName === 'DIV' || node.nodeName === 'P') && node !== editor;
      if (isBlock && out.length > 0 && !out.endsWith('\n')) {
        out += '\n';
      }
      for (let i = 0; i < node.childNodes.length; i++) {
        walk(node.childNodes[i]);
      }
    }
  }
  walk(editor);
  return out;
}

function getCaretOffset(editor) {
  const sel = window.getSelection();
  if (!sel || sel.rangeCount === 0) return -1;
  const range = sel.getRangeAt(0);
  if (!editor.contains(range.startContainer)) return -1;

  let offset = 0;
  let found = false;

  function walk(node) {
    if (found) return;
    if (node === range.startContainer) {
      if (node.nodeType === Node.TEXT_NODE) {
        offset += range.startOffset;
      } else {
        for (let i = 0; i < range.startOffset; i++) {
          countNode(node.childNodes[i]);
        }
      }
      found = true;
      return;
    }
    if (node.nodeType === Node.TEXT_NODE) {
      offset += node.nodeValue.length;
    } else if (node.nodeName === 'BR') {
      offset += 1;
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const isBlock = (node.nodeName === 'DIV' || node.nodeName === 'P') && node !== editor;
      if (isBlock && offset > 0) offset += 1;
      for (let i = 0; i < node.childNodes.length; i++) {
        walk(node.childNodes[i]);
        if (found) return;
      }
    }
  }

  function countNode(node) {
    if (!node) return;
    if (node.nodeType === Node.TEXT_NODE) {
      offset += node.nodeValue.length;
    } else if (node.nodeName === 'BR') {
      offset += 1;
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const isBlock = (node.nodeName === 'DIV' || node.nodeName === 'P') && node !== editor;
      if (isBlock && offset > 0) offset += 1;
      for (let i = 0; i < node.childNodes.length; i++) {
        countNode(node.childNodes[i]);
      }
    }
  }

  walk(editor);
  return found ? offset : -1;
}

function setCaretOffset(editor, targetOffset) {
  if (targetOffset < 0) return;
  const sel = window.getSelection();
  if (!sel) return;

  let current = 0;
  let placed = false;

  function walk(node) {
    if (placed) return;
    if (node.nodeType === Node.TEXT_NODE) {
      const len = node.nodeValue.length;
      if (current + len >= targetOffset) {
        const range = document.createRange();
        range.setStart(node, Math.max(0, targetOffset - current));
        range.collapse(true);
        sel.removeAllRanges();
        sel.addRange(range);
        placed = true;
        return;
      }
      current += len;
    } else if (node.nodeName === 'BR') {
      if (current === targetOffset) {
        const range = document.createRange();
        range.setStartBefore(node);
        range.collapse(true);
        sel.removeAllRanges();
        sel.addRange(range);
        placed = true;
        return;
      }
      current += 1;
      if (current === targetOffset) {
        const range = document.createRange();
        range.setStartAfter(node);
        range.collapse(true);
        sel.removeAllRanges();
        sel.addRange(range);
        placed = true;
        return;
      }
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      for (let i = 0; i < node.childNodes.length; i++) {
        walk(node.childNodes[i]);
        if (placed) return;
      }
    }
  }

  walk(editor);
  if (!placed) {
    const range = document.createRange();
    range.selectNodeContents(editor);
    range.collapse(false);
    sel.removeAllRanges();
    sel.addRange(range);
  }
}

function appendTextWithBreaks(container, str) {
  const parts = str.split('\n');
  for (let i = 0; i < parts.length; i++) {
    if (parts[i].length > 0) {
      container.appendChild(document.createTextNode(parts[i]));
    }
    if (i < parts.length - 1) {
      container.appendChild(document.createElement('br'));
    }
  }
}

function renderEditorFromRaw(rawText, caretPos) {
  const editor = document.getElementById('noteEditor');
  editor.innerHTML = '';
  const raw = String(rawText || '');

  let lastIndex = 0;
  TOKEN_REGEX.lastIndex = 0;
  let match;

  while ((match = TOKEN_REGEX.exec(raw)) !== null) {
    if (match.index > lastIndex) {
      appendTextWithBreaks(editor, raw.slice(lastIndex, match.index));
    }
    const fullText = match[0];

    if (match[1]) {
      const bookRaw = match[1].toLowerCase().replace(/\./g, '').replace(/\s+/g, ' ').trim();
      const book = BOOK_LOOKUP.get(bookRaw);
      const chap = Number(match[2]);
      const versesSpec = match[3];
      if (book) {
        const link = document.createElement('span');
        link.className = 'bible-link';
        link.textContent = fullText;
        link.dataset.bookId = String(book.id);
        link.dataset.bookName = book.names[0];
        link.dataset.chap = String(chap);
        link.dataset.versesSpec = versesSpec;
        editor.appendChild(link);
      } else {
        appendTextWithBreaks(editor, fullText);
      }
    } else if (match[4]) {
      let cleanUrl = fullText;
      let trailingPunct = '';
      const punctMatch = cleanUrl.match(/([.,;!?)]+)$/);
      if (punctMatch) {
        trailingPunct = punctMatch[1];
        cleanUrl = cleanUrl.slice(0, -trailingPunct.length);
      }
      const urlLink = document.createElement('span');
      urlLink.className = 'web-link';
      urlLink.textContent = cleanUrl;
      urlLink.dataset.url = /^https?:\/\//i.test(cleanUrl) ? cleanUrl : ('https://' + cleanUrl);
      editor.appendChild(urlLink);
      if (trailingPunct) {
        appendTextWithBreaks(editor, trailingPunct);
      }
    }
    lastIndex = TOKEN_REGEX.lastIndex;
  }

  if (lastIndex < raw.length) {
    appendTextWithBreaks(editor, raw.slice(lastIndex));
  }

  if (raw.endsWith('\n')) {
    editor.appendChild(document.createElement('br'));
  }

  if (typeof caretPos === 'number' && caretPos >= 0) {
    setCaretOffset(editor, caretPos);
  }
}
function compareNamesAsc(a, b) {
  return String(a || '').localeCompare(String(b || ''), 'ru', { numeric: true, sensitivity: 'base' });
}

function renderExplorer() {
  const box = document.getElementById('notesListContainer');
  const backBtn = document.getElementById('btnFolderBack');
  const titleEl = document.getElementById('explorerTitle');
  const actBar = document.getElementById('folderActionsBar');
  box.innerHTML = '';

  if (currentFolderId === 'root') {
    backBtn.style.display = 'none';
    titleEl.textContent = 'Мои заметки';
    actBar.style.display = 'none';
  } else {
    const curF = folders.find(x => x.id === currentFolderId);
    backBtn.style.display = 'inline-block';
    titleEl.textContent = curF ? curF.name : 'Папка';
    actBar.style.display = curF ? 'flex' : 'none';
    if (curF) document.getElementById('folderPathInfo').textContent = (curF.passHash ? '🔒 ' : '📁 ') + curF.name;
  }

  const subFolders = folders
    .filter(f => (f.parentId || 'root') === currentFolderId)
    .sort((a, b) => compareNamesAsc(a.name, b.name));

  subFolders.forEach(f => {
    const row = document.createElement('div');
    row.className = 'list-row';
    row.onclick = () => openFolder(f.id);

    const icon = document.createElement('div');
    icon.className = 'win-folder';
    const tab = document.createElement('div');
    tab.className = 'win-folder-tab';
    const body = document.createElement('div');
    body.className = 'win-folder-body';
    if (f.passHash) body.textContent = '🔒';
    icon.appendChild(tab);
    icon.appendChild(body);

    const name = document.createElement('div');
    name.className = 'row-title';
    name.textContent = f.name;

    const count = folders.filter(x => x.parentId === f.id).length + notes.filter(x => x.folderId === f.id).length;
    const meta = document.createElement('div');
    meta.className = 'row-meta';
    meta.textContent = count + ' ›';

    row.appendChild(icon);
    row.appendChild(name);
    row.appendChild(meta);
    box.appendChild(row);
  });

  const curNotes = notes
    .filter(n => (n.folderId || 'root') === currentFolderId)
    .sort((a, b) => compareNamesAsc(a.title, b.title));

  curNotes.forEach(n => {
    const row = document.createElement('div');
    row.className = 'list-row';
    row.onclick = () => openNoteEditor(n.id);

    const icon = document.createElement('div');
    icon.className = 'note-doc-icon';
    icon.textContent = '📄';

    const name = document.createElement('div');
    name.className = 'row-title';
    name.textContent = n.title || 'Без названия';

    const renBtn = document.createElement('button');
    renBtn.type = 'button';
    renBtn.className = 'row-action-btn';
    renBtn.title = 'Переименовать';
    renBtn.textContent = '✏️';
    renBtn.onclick = e => {
      e.stopPropagation();
      renameNoteById(n.id);
    };

    row.appendChild(icon);
    row.appendChild(name);
    row.appendChild(renBtn);
    box.appendChild(row);
  });
}
function openNoteEditor(id) {
  activeNoteId = id;
  const active = notes.find(n => n.id === id);
  if (!active) return;
  document.getElementById('editorNoteTitle').textContent = (active.title || 'Заметка') + ' ✏️';
  const sel = document.getElementById('editorFolderSelect');
  sel.innerHTML = '';
  const rootOpt = document.createElement('option');
  rootOpt.value = 'root';
  rootOpt.textContent = 'Мои заметки';
  if ((active.folderId || 'root') === 'root') rootOpt.selected = true;
  sel.appendChild(rootOpt);
  const sortedFolders = [...folders].sort((a, b) => compareNamesAsc(a.name, b.name));
  sortedFolders.forEach(f => {
    const opt = document.createElement('option');
    opt.value = f.id;
    opt.textContent = (f.passHash ? '🔒 ' : '') + f.name;
    if (f.id === active.folderId) opt.selected = true;
    sel.appendChild(opt);
  });
  renderEditorFromRaw(active.text || '', -1);
  pushAppHistory();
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
  const editor = document.getElementById('noteEditor');
  const active = notes.find(n => n.id === activeNoteId);
  if (active) {
    active.text = getEditorRawText();
    saveAllData();
  }
  editor.blur();
  activeNoteId = null;
  renderExplorer();
  document.getElementById('editorScreen').classList.remove('active');
  document.getElementById('listScreen').classList.add('active');
}

function renameNoteById(id) {
  const target = notes.find(n => n.id === id);
  if (!target) return;
  const newTitle = prompt('Новое название заметки:', target.title || '');
  if (newTitle === null) return;
  target.title = newTitle.trim() || 'Заметка';
  if (activeNoteId === id) {
    document.getElementById('editorNoteTitle').textContent = target.title + ' ✏️';
  }
  saveAllData();
  renderExplorer();
}

function renameCurrentNote() {
  if (activeNoteId) renameNoteById(activeNoteId);
}

function createNewNote() {
  const fallback = 'Заметка ' + (notes.length + 1);
  const title = prompt('Название новой заметки (оставьте пустым для «' + fallback + '»):', '');
  if (title === null) return;
  const finalTitle = title.trim() || fallback;
  const newNote = { id: 'n_' + Date.now(), folderId: currentFolderId, title: finalTitle, text: '' };
  notes.unshift(newNote);
  saveAllData();
  openNoteEditor(newNote.id);
}

function deleteCurrentNote() {
  if (!confirm('Удалить эту заметку?')) return;
  notes = notes.filter(n => n.id !== activeNoteId);
  saveAllData();
  goBackStep();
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
  applyFontSize(21);
  applyListSize(18);
  alert('Размер шрифта сброшен на стандартный.');
}

function openSettingsModal() {
  document.getElementById('darkThemeCheck').checked = document.body.classList.contains('dark');
  document.getElementById('autoBackupCheck').checked = localStorage.getItem(AUTO_BACKUP_KEY) !== '0';
  const lastTs = Number(localStorage.getItem(LAST_BACKUP_KEY) || 0);
  const lastStr = lastTs ? new Date(lastTs).toLocaleString('ru-RU') : 'ещё не создавалась';
  const booksCount = bibleData ? Object.keys(bibleData).length : 0;
  document.getElementById('settingsInfo').textContent = 'Библия: ' + booksCount + ' кн. • Автокопия: ' + lastStr;
  const modal = document.getElementById('settingsModal');
  if (modal.style.display !== 'flex') pushAppHistory();
  modal.style.display = 'flex';
}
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
  } catch (e) { exportNotesBackup(false); }
}

function downloadJsonFile(fileName, jsonStr) {
  const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

async function exportNotesBackup(useAccountChooser) {
  const payload = JSON.stringify({ version: 3, exportedAt: new Date().toISOString(), folders: folders, notes: notes }, null, 2);
  const fileName = 'bible_notes_' + new Date().toISOString().slice(0, 10) + '.json';

  if (useAccountChooser && navigator.share) {
    try {
      const file = new File([payload], fileName, { type: 'application/json' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: 'Резервная копия Блокнота',
          text: 'Выберите приложение (Google Диск, Яндекс Диск, Почта, Telegram) и нужный аккаунт для сохранения файла.',
          files: [file]
        });
        try { localStorage.setItem(LAST_BACKUP_KEY, String(Date.now())); } catch (e) {}
        return;
      }
      await navigator.share({
        title: fileName,
        text: payload
      });
      try { localStorage.setItem(LAST_BACKUP_KEY, String(Date.now())); } catch (e) {}
      return;
    } catch (e) {
      if (e.name === 'AbortError') return;
    }
  }

  downloadJsonFile(fileName, payload);
  try { localStorage.setItem(LAST_BACKUP_KEY, String(Date.now())); } catch (e) {}
  alert('Файл копии «' + fileName + '» сохранён в Загрузки. При загрузке в облако выберите нужный аккаунт.');
}

function mergeImportedPayload(parsed) {
  if (Array.isArray(parsed.folders)) {
    const fIds = new Set(folders.map(f => f.id));
    parsed.folders.forEach(f => { if (f && f.id && !fIds.has(f.id)) folders.push(f); });
  }
  const incoming = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.notes) ? parsed.notes : null);
  if (!incoming) throw new Error('Неверный формат данных');
  const existingIds = new Set(notes.map(n => n.id));
  let added = 0;
  incoming.forEach(item => {
    if (item && typeof item.text === 'string' && !existingIds.has(item.id)) {
      notes.push({
        id: item.id || ('n_' + Date.now() + Math.random()),
        folderId: item.folderId || 'root',
        title: item.title || 'Заметка',
        text: item.text
      });
      added++;
    }
  });
  saveAllData();
  renderExplorer();
  return added;
}

function importNotesBackup(inputEl) {
  const file = inputEl.files && inputEl.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || ''));
      const added = mergeImportedPayload(parsed);
      closeModalWithBack('settingsModal');
      alert('Восстановлено новых заметок: ' + added);
    } catch (err) { alert('Ошибка чтения файла: ' + err.message); }
    inputEl.value = '';
  };
  reader.readAsText(file);
}

function importNotesFromText() {
  const raw = prompt('Вставьте скопированный текст резервной копии:');
  if (!raw || !raw.trim()) return;
  try {
    const parsed = JSON.parse(raw.trim());
    const added = mergeImportedPayload(parsed);
    closeModalWithBack('settingsModal');
    alert('Восстановлено новых заметок: ' + added);
  } catch (err) {
    alert('Ошибка чтения копии: ' + err.message);
  }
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

function applyAutoPunctuationSpace(raw, caret) {
  if (caret <= 0 || caret > raw.length) return { text: raw, caret: caret, changed: false };
  const ch = raw[caret - 1];
  if (!/^[,;!?.:]$/.test(ch)) return { text: raw, caret: caret, changed: false };

  const beforeChar = raw.slice(0, caret - 1);
  const afterChar = raw.slice(caret);

  if (ch === ':' && /\d$/.test(beforeChar)) {
    return { text: raw, caret: caret, changed: false };
  }
  if (ch === '.' && (/\d$/.test(beforeChar) || /(?:https?:\/\/|www\.)[^\s]*$/i.test(beforeChar))) {
    return { text: raw, caret: caret, changed: false };
  }
  if (afterChar.startsWith(' ') || afterChar.startsWith('\n')) {
    return { text: raw, caret: caret, changed: false };
  }

  const nextText = beforeChar + ch + ' ' + afterChar;
  return { text: nextText, caret: caret + 1, changed: true };
}

async function initNotepad() {
  if (localStorage.getItem(DARK_KEY) === '1') document.body.classList.add('dark');
  applyFontSize(currentFontSize);
  applyListSize(currentListSize);
  loadFoldersAndNotes();
  runDailyAutoBackup(false);

  const editor = document.getElementById('noteEditor');

  editor.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      const raw = getEditorRawText();
      const caret = getCaretOffset(editor);
      const pos = caret >= 0 ? caret : raw.length;
      const nextRaw = raw.slice(0, pos) + '\n' + raw.slice(pos);
      const active = notes.find(n => n.id === activeNoteId);
      if (active) {
        active.text = nextRaw;
        saveAllData();
      }
      renderEditorFromRaw(nextRaw, pos + 1);
    }
  });

  editor.addEventListener('paste', e => {
    e.preventDefault();
    const pasteText = (e.clipboardData || window.clipboardData).getData('text/plain') || '';
    const cleanPaste = pasteText.replace(/\r\n/g, '\n');
    const raw = getEditorRawText();
    const caret = getCaretOffset(editor);
    const pos = caret >= 0 ? caret : raw.length;
    const nextRaw = raw.slice(0, pos) + cleanPaste + raw.slice(pos);
    const active = notes.find(n => n.id === activeNoteId);
    if (active) {
      active.text = nextRaw;
      saveAllData();
    }
    renderEditorFromRaw(nextRaw, pos + cleanPaste.length);
  });

  editor.addEventListener('input', e => {
    let raw = getEditorRawText();
    let caret = getCaretOffset(editor);
    let needRerender = false;

    if (e.data && /^[,;!?.:]$/.test(e.data) && caret > 0) {
      const punctRes = applyAutoPunctuationSpace(raw, caret);
      if (punctRes.changed) {
        raw = punctRes.text;
        caret = punctRes.caret;
        needRerender = true;
      }
    }

    const active = notes.find(n => n.id === activeNoteId);
    if (active) {
      active.text = raw;
      saveAllData();
    }

    const isTrigger = needRerender ||
      (e.data && /[\s,;!?.:]/.test(e.data)) ||
      e.inputType === 'insertParagraph' ||
      e.inputType === 'insertLineBreak' ||
      e.inputType === 'deleteContentBackward';

    if (isTrigger) {
      renderEditorFromRaw(raw, caret);
    }
  });

  editor.addEventListener('blur', () => {
    const raw = getEditorRawText();
    const active = notes.find(n => n.id === activeNoteId);
    if (active) {
      active.text = raw;
      saveAllData();
    }
    renderEditorFromRaw(raw, -1);
  });

  let tapStartX = 0, tapStartY = 0, tapTime = 0, tapLinkEl = null;
  editor.addEventListener('pointerdown', e => {
    tapStartX = e.clientX;
    tapStartY = e.clientY;
    tapTime = Date.now();
    tapLinkEl = e.target.closest('.bible-link, .web-link');
    if (tapLinkEl && document.activeElement !== editor) {
      e.preventDefault();
    }
  });

  editor.addEventListener('click', e => {
    const link = e.target.closest('.bible-link, .web-link') || tapLinkEl;
    const moved = Math.hypot(e.clientX - tapStartX, e.clientY - tapStartY) > 10;
    const isQuickTap = (Date.now() - tapTime) < 350 && !moved;

    if (link && isQuickTap) {
      e.preventDefault();
      e.stopPropagation();
      editor.blur();
      if (link.classList.contains('bible-link')) {
        openVerseModal(Number(link.dataset.bookId), link.dataset.bookName, Number(link.dataset.chap), link.dataset.versesSpec);
      } else if (link.classList.contains('web-link')) {
        window.open(link.dataset.url, '_blank', 'noopener,noreferrer');
      }
    }
    tapLinkEl = null;
  });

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
