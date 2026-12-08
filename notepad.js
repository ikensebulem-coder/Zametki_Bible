const CDN = 'https://' + 'www.' + 'gstatic.com' + '/firebasejs/11.4.0/';

const { initializeApp } = await import(CDN + 'firebase-app.js');
const { getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult, signOut, onAuthStateChanged } = await import(CDN + 'firebase-auth.js');
const { getFirestore, doc, setDoc, onSnapshot } = await import(CDN + 'firebase-firestore.js');

const firebaseConfig = {
  apiKey: "AIzaSyDN6SPbd65qDKCWyRCcZ6_raHuhY-e7Spk",
  authDomain: "biblenotepad" + ".firebaseapp.com",
  projectId: "biblenotepad",
  storageBucket: "biblenotepad" + ".firebasestorage.app",
  messagingSenderId: "249910676015",
  appId: "1:249910676015:web:b8708965d4a19e0b05d4da",
  measurementId: "G-5WS14V08SL"
};




const firebaseApp = initializeApp(firebaseConfig);
const auth = getAuth(firebaseApp);
const db = getFirestore(firebaseApp);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

let currentUser = null;
let unsubscribeCloud = null;
let cloudSyncTimer = null;
let isApplyingRemoteUpdate = false;
let cloudStatusText = 'Не подключено';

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
  { id: 9, names: ['1 Самуила', '1 Царств', '1 Сам', '1См'] },
  { id: 10, names: ['2 Самуила', '2 Царств', '2 Сам', '2См'] },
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
let currentFolderId = 'root';
let notes = [];
let activeNoteId = null;
let currentFontSize = parseFloat(localStorage.getItem(FONT_SIZE_KEY)) || 21;
let currentListSize = parseFloat(localStorage.getItem(LIST_SIZE_KEY)) || 18;
let navDepth = 0;

const unlockedFolders = new Set();

function updateCloudUI(statusStr) {
  if (statusStr) cloudStatusText = statusStr;
  const statusEl = document.getElementById('cloudSyncStatus');
  const userEl = document.getElementById('cloudUserInfo');
  const loginBtn = document.getElementById('btnGoogleLogin');
  const logoutBtn = document.getElementById('btnGoogleLogout');
  if (!statusEl || !userEl || !loginBtn || !logoutBtn) return;

  statusEl.textContent = cloudStatusText;
  if (currentUser) {
    userEl.textContent = 'Аккаунт: ' + (currentUser.email || currentUser.displayName || 'Google');
    loginBtn.textContent = '🔄 Синхронизировать сейчас';
    logoutBtn.style.display = 'inline-block';
  } else {
    userEl.textContent = 'Войдите, чтобы заметки автоматически сохранялись между устройствами.';
    loginBtn.textContent = '🔑 Войти через Google';
    logoutBtn.style.display = 'none';
  }
}

async function pushToCloudNow() {
  if (!currentUser || isApplyingRemoteUpdate) return;
  try {
    updateCloudUI('Сохранение...');
    const userDocRef = doc(db, 'users', currentUser.uid, 'data', 'workspace');
    await setDoc(userDocRef, {
      folders: folders,
      notes: notes,
      updatedAt: Date.now()
    }, { merge: true });
    updateCloudUI('Синхронизировано ✓');
  } catch (err) {
    console.error('Ошибка облака:', err);
    updateCloudUI('Ошибка синхронизации');
  }
}

function scheduleCloudSync() {
  if (!currentUser || isApplyingRemoteUpdate) return;
  updateCloudUI('Ожидание...');
  clearTimeout(cloudSyncTimer);
  cloudSyncTimer = setTimeout(() => {
    pushToCloudNow();
  }, 1000);
}
function mergeRemoteAndLocal(remoteData) {
  let changed = false;
  const remoteFolders = Array.isArray(remoteData.folders) ? remoteData.folders : [];
  const remoteNotes = Array.isArray(remoteData.notes) ? remoteData.notes : [];

  const localFolderMap = new Map(folders.map(f => [f.id, f]));
  remoteFolders.forEach(rf => {
    if (!rf || !rf.id) return;
    const lf = localFolderMap.get(rf.id);
    if (!lf) {
      folders.push(rf);
      changed = true;
    } else if ((rf.updatedAt || 0) > (lf.updatedAt || 0)) {
      Object.assign(lf, rf);
      changed = true;
    }
  });

  const localNoteMap = new Map(notes.map(n => [n.id, n]));
  remoteNotes.forEach(rn => {
    if (!rn || !rn.id) return;
    const ln = localNoteMap.get(rn.id);
    if (!ln) {
      notes.push(rn);
      changed = true;
    } else if ((rn.updatedAt || 0) > (ln.updatedAt || 0)) {
      Object.assign(ln, rn);
      changed = true;
    }
  });

  const hasUnsyncedLocal =
    folders.some(lf => !remoteFolders.some(rf => rf.id === lf.id && (rf.updatedAt || 0) >= (lf.updatedAt || 0))) ||
    notes.some(ln => !remoteNotes.some(rn => rn.id === ln.id && (rn.updatedAt || 0) >= (ln.updatedAt || 0)));

  if (changed) {
    isApplyingRemoteUpdate = true;
    saveLocalOnly();
    renderExplorer();
    if (activeNoteId) {
      const active = notes.find(n => n.id === activeNoteId);
      const editor = document.getElementById('noteEditor');
      if (active && editor && document.activeElement !== editor) {
        renderEditorFromRaw(active.text || '', -1);
        document.getElementById('editorNoteTitle').textContent = (active.title || 'Заметка') + ' ✏️';
      }
    }
    isApplyingRemoteUpdate = false;
  }

  if (hasUnsyncedLocal) {
    pushToCloudNow();
  } else {
    updateCloudUI('Синхронизировано ✓');
  }
}

function startCloudListener(user) {
  if (unsubscribeCloud) {
    unsubscribeCloud();
    unsubscribeCloud = null;
  }
  const userDocRef = doc(db, 'users', user.uid, 'data', 'workspace');
  updateCloudUI('Подключение...');
  unsubscribeCloud = onSnapshot(userDocRef, snapshot => {
    if (snapshot.exists()) {
      mergeRemoteAndLocal(snapshot.data());
    } else {
      pushToCloudNow();
    }
  }, err => {
    console.error('Ошибка подписки Firestore:', err);
    updateCloudUI('Нет доступа к базе');
  });
}

async function signInWithGoogle() {
  if (currentUser) {
    await pushToCloudNow();
    return;
  }
  try {
    updateCloudUI('Открытие окна входа...');
    await signInWithPopup(auth, googleProvider);
  } catch (err) {
    if (err.code === 'auth/popup-blocked') {
      alert('Браузер заблокировал окно входа Google. Разрешите всплывающие окна для этого сайта в настройках браузера и нажмите кнопку ещё раз.');
      updateCloudUI('Окно заблокировано');
    } else if (err.code === 'auth/unauthorized-domain') {
      alert('Добавьте домен ikensebulem-coder.github.io в Firebase Authentication -> Settings -> Authorized domains.');
      updateCloudUI('Домен не разрешён');
    } else if (err.code !== 'auth/popup-closed-by-user' && err.code !== 'auth/cancelled-popup-request') {
      alert('Не удалось войти: ' + err.message);
      updateCloudUI('Ошибка входа');
    } else {
      updateCloudUI('Не подключено');
    }
  }
}

  try {
    updateCloudUI('Открытие окна входа...');
    await signInWithPopup(auth, googleProvider);
  } catch (err) {
    if (err.code === 'auth/popup-blocked' || err.code === 'auth/operation-not-supported-in-this-environment') {
      await signInWithRedirect(auth, googleProvider);
    } else if (err.code !== 'auth/popup-closed-by-user' && err.code !== 'auth/cancelled-popup-request') {
      alert('Не удалось войти: ' + err.message);
      updateCloudUI('Ошибка входа');
    } else {
      updateCloudUI('Не подключено');
    }
  }
}

async function signOutGoogle() {
  if (!confirm('Выйти из аккаунта Google? Локальные заметки останутся на этом устройстве.')) return;
  try {
    if (unsubscribeCloud) {
      unsubscribeCloud();
      unsubscribeCloud = null;
    }
    await signOut(auth);
  } catch (err) {
    alert('Ошибка при выходе: ' + err.message);
  }
}

getRedirectResult(auth).catch(() => {});

onAuthStateChanged(auth, user => {
  currentUser = user || null;
  if (currentUser) {
    updateCloudUI('Вход выполнен');
    startCloudListener(currentUser);
  } else {
    updateCloudUI('Не подключено');
  }
});

function pushAppHistory() {
  try {
    navDepth++;
    history.pushState({ appDepth: navDepth }, '');
  } catch (e) {}
}

function goBackStep() {
  if (navDepth > 0) {
    history.back();
  } else {
    handleInternalBack();
  }
}

function closeModalWithBack(modalId) {
  const el = document.getElementById(modalId);
  if (el && el.style.display === 'flex') {
    if (navDepth > 0) {
      history.back();
    } else {
      el.style.display = 'none';
    }
  }
}

function handleInternalBack() {
  const modals = ['verseModal', 'searchModal', 'settingsModal'];
  for (const id of modals) {
    const m = document.getElementById(id);
    if (m && m.style.display === 'flex') {
      m.style.display = 'none';
      return true;
    }
  }
  if (activeNoteId !== null) {
    backToNotesList();
    return true;
  }
  if (currentFolderId !== 'root') {
    goFolderUp();
    return true;
  }
  return false;
}

window.addEventListener('popstate', () => {
  if (navDepth > 0) navDepth--;
  const handled = handleInternalBack();
  if (!handled) {
    try { history.pushState({ appDepth: 0 }, ''); } catch (e) {}
  }
});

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
          p.style.marginBottom = '8px';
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
  if (modal.style.display !== 'flex') pushAppHistory();
  modal.style.display = 'flex';
}
let isSearchFromEditor = false;
let savedEditorCaret = -1;

function openBibleSearchModal(fromEditor) {
  isSearchFromEditor = Boolean(fromEditor);
  if (isSearchFromEditor) {
    const editor = document.getElementById('noteEditor');
    savedEditorCaret = getCaretOffset(editor);
  }
  const modal = document.getElementById('searchModal');
  const input = document.getElementById('bibleSearchInput');
  if (modal.style.display !== 'flex') pushAppHistory();
  modal.style.display = 'flex';
  setTimeout(() => { input.focus(); input.select(); }, 50);
  if (input.value.trim()) runBibleSearch(input.value);
}

function normalizeSearchStr(s) {
  return String(s || '').toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ').trim();
}

function insertRefIntoEditor(refText) {
  closeModalWithBack('searchModal');
  const editor = document.getElementById('noteEditor');
  const active = notes.find(n => n.id === activeNoteId);
  if (!editor || !active) return;
  const raw = getEditorRawText();
  const pos = (savedEditorCaret >= 0 && savedEditorCaret <= raw.length) ? savedEditorCaret : raw.length;
  const before = raw.slice(0, pos);
  const after = raw.slice(pos);
  const needSpaceBefore = before.length > 0 && !/[\s\n(]$/.test(before);
  const ins = (needSpaceBefore ? ' ' : '') + refText + ' ';
  const nextRaw = before + ins + after;
  active.text = nextRaw;
  active.updatedAt = Date.now();
  saveAllData();
  renderEditorFromRaw(nextRaw, before.length + ins.length);
  editor.focus();
}

function runBibleSearch(queryRaw) {
  const statusEl = document.getElementById('bibleSearchStatus');
  const resultsEl = document.getElementById('bibleSearchResults');
  resultsEl.innerHTML = '';
  const q = normalizeSearchStr(queryRaw);
  if (!q || q.length < 2) {
    statusEl.textContent = 'Введите минимум 2 буквы';
    return;
  }
  if (!bibleData) {
    statusEl.textContent = 'Библия ещё загружается...';
    return;
  }
  const matches = [];
  const MAX_RESULTS = 60;
  for (const b of BOOKS) {
    const bookObj = bibleData[b.id];
    if (!bookObj) continue;
    const chaps = Object.keys(bookObj).map(Number).sort((a, c) => a - c);
    for (const c of chaps) {
      const chapObj = bookObj[c];
      const verses = Object.keys(chapObj).map(Number).sort((a, d) => a - d);
      for (const v of verses) {
        const vText = chapObj[v];
        const normText = normalizeSearchStr(vText);
        if (normText.includes(q)) {
          matches.push({ bookId: b.id, bookName: b.names[0], chap: c, verse: v, text: vText });
          if (matches.length >= MAX_RESULTS) break;
        }
      }
      if (matches.length >= MAX_RESULTS) break;
    }
    if (matches.length >= MAX_RESULTS) break;
  }
  statusEl.textContent = matches.length === 0
    ? 'Ничего не найдено'
    : (matches.length >= MAX_RESULTS ? 'Показаны первые ' + MAX_RESULTS + ' совпадений' : 'Найдено стихов: ' + matches.length);

  const safePattern = queryRaw.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/[её]/gi, '[её]');
  const hlRegex = new RegExp('(' + safePattern + ')', 'gi');

  matches.forEach(item => {
    const row = document.createElement('div');
    row.className = 'search-item';

    const main = document.createElement('div');
    main.className = 'search-item-main';
    const refStr = item.bookName + ' ' + item.chap + ':' + item.verse;
    main.onclick = () => {
      document.getElementById('searchModal').style.display = 'none';
      openVerseModal(item.bookId, item.bookName, item.chap, String(item.verse));
    };

    const refEl = document.createElement('div');
    refEl.className = 'search-ref';
    refEl.textContent = refStr;

    const txtEl = document.createElement('div');
    txtEl.className = 'search-text';
    const parts = item.text.split(hlRegex);
    parts.forEach((part, idx) => {
      if (idx % 2 === 1) {
        const mark = document.createElement('span');
        mark.className = 'search-hl';
        mark.textContent = part;
        txtEl.appendChild(mark);
      } else {
        txtEl.appendChild(document.createTextNode(part));
      }
    });

    main.appendChild(refEl);
    main.appendChild(txtEl);
    row.appendChild(main);

    if (isSearchFromEditor) {
      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'icon-btn';
      addBtn.style.padding = '5px 9px';
      addBtn.textContent = '+';
      addBtn.onclick = () => insertRefIntoEditor(refStr);
      row.appendChild(addBtn);
    }

    resultsEl.appendChild(row);
  });
}

function loadFoldersAndNotes() {
  try { folders = JSON.parse(localStorage.getItem(FOLDERS_KEY)) || []; } catch (e) { folders = []; }
  try { notes = JSON.parse(localStorage.getItem(NOTES_KEY)) || []; } catch (e) { notes = []; }
  folders.forEach(f => { if (!f.parentId) f.parentId = 'root'; });
  notes.forEach(n => { if (!n.folderId) n.folderId = 'root'; });
  renderExplorer();
}

function saveLocalOnly() {
  try {
    localStorage.setItem(FOLDERS_KEY, JSON.stringify(folders));
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  } catch (e) {}
}

function saveAllData() {
  saveLocalOnly();
  scheduleCloudSync();
}
function isFolderLocked(folder) {
  return Boolean(folder && folder.passHash && !unlockedFolders.has(folder.id));
}

async function openFolder(id) {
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
  pushAppHistory();
  currentFolderId = f.id;
  renderExplorer();
}

function goFolderUp() {
  if (currentFolderId === 'root') return;
  const cur = folders.find(x => x.id === currentFolderId);
  currentFolderId = (cur && cur.parentId) ? cur.parentId : 'root';
  renderExplorer();
}

function createNewFolder() {
  const name = prompt('Название новой папки:');
  if (!name || !name.trim()) return;
  const newF = { id: 'f_' + Date.now(), parentId: currentFolderId, name: name.trim(), passHash: '', updatedAt: Date.now() };
  folders.push(newF);
  saveAllData();
  renderExplorer();
}

async function toggleFolderPassword() {
  const f = folders.find(x => x.id === currentFolderId);
  if (!f) return;
  if (f.passHash) {
    const cur = prompt('Введите текущий пароль, чтобы снять защиту:');
    if (cur === null) return;
    if ((await hashPass(cur)) !== f.passHash) { alert('Неверный пароль!'); return; }
    f.passHash = '';
    f.updatedAt = Date.now();
    unlockedFolders.delete(f.id);
    alert('Пароль снят.');
  } else {
    const p1 = prompt('Придумайте пароль для папки «' + f.name + '»:');
    if (!p1) return;
    f.passHash = await hashPass(p1);
    f.updatedAt = Date.now();
    unlockedFolders.add(f.id);
    alert('Пароль установлен 🔒');
  }
  saveAllData();
  renderExplorer();
}

function renameActiveFolder() {
  const f = folders.find(x => x.id === currentFolderId);
  if (!f) return;
  const name = prompt('Новое название папки:', f.name);
  if (!name || !name.trim()) return;
  f.name = name.trim();
  f.updatedAt = Date.now();
  saveAllData();
  renderExplorer();
}

function deleteActiveFolder() {
  const f = folders.find(x => x.id === currentFolderId);
  if (!f) return;
  const parentId = f.parentId || 'root';
  if (!confirm('Удалить папку «' + f.name + '»? Содержимое перенесётся на уровень выше.')) return;
  const now = Date.now();
  folders.forEach(sub => { if (sub.parentId === f.id) { sub.parentId = parentId; sub.updatedAt = now; } });
  notes.forEach(n => { if (n.folderId === f.id) { n.folderId = parentId; n.updatedAt = now; } });
  folders = folders.filter(x => x.id !== f.id);
  currentFolderId = parentId;
  saveLocalOnly();
  pushToCloudNow();
  renderExplorer();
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
  active.updatedAt = Date.now();
  saveAllData();
}

function backToNotesList() {
  const editor = document.getElementById('noteEditor');
  const active = notes.find(n => n.id === activeNoteId);
  if (active) {
    const curText = getEditorRawText();
    if (active.text !== curText) {
      active.text = curText;
      active.updatedAt = Date.now();
    }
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
  target.updatedAt = Date.now();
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
  const newNote = { id: 'n_' + Date.now(), folderId: currentFolderId, title: finalTitle, text: '', updatedAt: Date.now() };
  notes.unshift(newNote);
  saveAllData();
  openNoteEditor(newNote.id);
}

function deleteCurrentNote() {
  if (!confirm('Удалить эту заметку?')) return;
  notes = notes.filter(n => n.id !== activeNoteId);
  saveLocalOnly();
  pushToCloudNow();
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
  updateCloudUI();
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
  const now = Date.now();
  if (Array.isArray(parsed.folders)) {
    const fIds = new Set(folders.map(f => f.id));
    parsed.folders.forEach(f => {
      if (f && f.id && !fIds.has(f.id)) {
        f.updatedAt = f.updatedAt || now;
        folders.push(f);
      }
    });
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
        text: item.text,
        updatedAt: item.updatedAt || now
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

Object.assign(window, {
  goBackStep,
  closeModalWithBack,
  changeListZoom,
  changeNoteZoom,
  createNewFolder,
  createNewNote,
  openBibleSearchModal,
  openSettingsModal,
  toggleFolderPassword,
  renameActiveFolder,
  deleteActiveFolder,
  renameCurrentNote,
  moveNoteToFolder,
  deleteCurrentNote,
  runBibleSearch,
  toggleDarkTheme,
  toggleAutoBackup,
  exportNotesBackup,
  importNotesBackup,
  importNotesFromText,
  shareNotes,
  resetAllFontSizes,
  signInWithGoogle,
  signOutGoogle
});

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
        active.updatedAt = Date.now();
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
      active.updatedAt = Date.now();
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
      active.updatedAt = Date.now();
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
    if (active && active.text !== raw) {
      active.text = raw;
      active.updatedAt = Date.now();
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
