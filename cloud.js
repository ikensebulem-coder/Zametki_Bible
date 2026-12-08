const CDN = 'https://' + 'www.' + 'gstatic.com' + '/firebasejs/11.4.0/';

const firebaseConfig = {
  apiKey: "AIzaSyDN6SPbd65qDKCWyRCcZ6_raHuhY-e7Spk",
  authDomain: "biblenotepad" + ".firebaseapp.com",
  projectId: "biblenotepad",
  storageBucket: "biblenotepad" + ".firebasestorage.app",
  messagingSenderId: "249910676015",
  appId: "1:249910676015:web:b8708965d4a19e0b05d4da",
  measurementId: "G-5WS14V08SL"
};

let auth = null, db = null;
let fbSignInEmail = null, fbCreateUserEmail = null, fbSignOut = null;
let fbDoc = null, fbSetDoc = null, fbOnSnapshot = null;
let currentUser = null, unsubscribeCloud = null, syncTimer = null;
let statusText = 'Не подключено';

function updateCloudUI(msg) {
  if (msg) statusText = msg;
  const st = document.getElementById('cloudSyncStatus');
  const info = document.getElementById('cloudUserInfo');
  const form = document.getElementById('emailAuthForm');
  const actions = document.getElementById('cloudLoggedActions');
  if (!st || !info || !form || !actions) return;

  st.textContent = statusText;
  if (currentUser) {
    info.textContent = 'Аккаунт: ' + (currentUser.email || 'Подключён');
    form.style.display = 'none';
    actions.style.display = 'flex';
  } else {
    info.textContent = 'Введите Email и пароль (если аккаунта ещё нет — он создастся автоматически):';
    form.style.display = 'flex';
    actions.style.display = 'none';
  }
}

function getLocalData() {
  let folders = [], notes = [];
  try { folders = JSON.parse(localStorage.getItem('bible_folders_list_v1')) || []; } catch (e) {}
  try { notes = JSON.parse(localStorage.getItem('bible_notes_list_v1')) || []; } catch (e) {}
  return { folders, notes };
}

async function pushToCloud() {
  if (!currentUser || !db) return;
  try {
    updateCloudUI('Сохранение...');
    const { folders, notes } = getLocalData();
    await fbSetDoc(fbDoc(db, 'users', currentUser.uid, 'data', 'workspace'), {
      folders, notes, updatedAt: Date.now()
    }, { merge: true });
    updateCloudUI('Синхронизировано ✓');
  } catch (e) {
    updateCloudUI('Ошибка сохранения');
  }
}

function mergeAndReload(remote) {
  const { folders, notes } = getLocalData();
  let changed = false;
  (remote.folders || []).forEach(rf => {
    const lf = folders.find(f => f.id === rf.id);
    if (!lf) { folders.push(rf); changed = true; }
    else if ((rf.updatedAt || 0) > (lf.updatedAt || 0)) { Object.assign(lf, rf); changed = true; }
  });
  (remote.notes || []).forEach(rn => {
    const ln = notes.find(n => n.id === rn.id);
    if (!ln) { notes.push(rn); changed = true; }
    else if ((rn.updatedAt || 0) > (ln.updatedAt || 0)) { Object.assign(ln, rn); changed = true; }
  });
  if (changed) {
    localStorage.setItem('bible_folders_list_v1', JSON.stringify(folders));
    localStorage.setItem('bible_notes_list_v1', JSON.stringify(notes));
    if (typeof window.reloadNotesFromStorage === 'function') window.reloadNotesFromStorage();
  }
  updateCloudUI('Синхронизировано ✓');
}

window.signInWithEmailForm = async function() {
  if (!auth) { alert('Облако ещё загружается, попробуйте через секунду.'); return; }
  const emailEl = document.getElementById('cloudEmailInput');
  const passEl = document.getElementById('cloudPassInput');
  const email = (emailEl?.value || '').trim();
  const pass = (passEl?.value || '').trim();

  if (!email || !email.includes('@')) { alert('Введите корректный Email.'); return; }
  if (pass.length < 6) { alert('Пароль должен содержать минимум 6 символов.'); return; }

  try {
    updateCloudUI('Вход...');
    await fbSignInEmail(auth, email, pass);
  } catch (err) {
    if (err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential') {
      try {
        updateCloudUI('Создание аккаунта...');
        await fbCreateUserEmail(auth, email, pass);
      } catch (createErr) {
        if (createErr.code === 'auth/email-already-in-use') {
          alert('Неверный пароль для этого Email.');
        } else {
          alert('Ошибка: ' + createErr.message);
        }
        updateCloudUI('Ошибка входа');
      }
    } else if (err.code === 'auth/wrong-password') {
      alert('Неверный пароль.');
      updateCloudUI('Ошибка входа');
    } else {
      alert('Ошибка: ' + err.message);
      updateCloudUI('Ошибка входа');
    }
  }
};

window.signInWithGoogle = async function() {
  if (currentUser) await pushToCloud();
};

window.signOutGoogle = async function() {
  if (!auth || !confirm('Выйти из облачного аккаунта? Локальные заметки останутся на устройстве.')) return;
  if (unsubscribeCloud) { unsubscribeCloud(); unsubscribeCloud = null; }
  await fbSignOut(auth);
};

window.triggerCloudSync = function() {
  if (!currentUser) return;
  updateCloudUI('Ожидание...');
  clearTimeout(syncTimer);
  syncTimer = setTimeout(pushToCloud, 1200);
};

document.addEventListener('click', e => {
  if (e.target && e.target.closest('button[onclick*="openSettingsModal"]')) {
    setTimeout(updateCloudUI, 50);
  }
});

async function startCloud() {
  try {
    const appMod = await import(CDN + 'firebase-app.js');
    const authMod = await import(CDN + 'firebase-auth.js');
    const fsMod = await import(CDN + 'firebase-firestore.js');
    const app = appMod.initializeApp(firebaseConfig);
    auth = authMod.getAuth(app);
    db = fsMod.getFirestore(app);
    fbSignInEmail = authMod.signInWithEmailAndPassword;
    fbCreateUserEmail = authMod.createUserWithEmailAndPassword;
    fbSignOut = authMod.signOut;
    fbDoc = fsMod.doc;
    fbSetDoc = fsMod.setDoc;
    fbOnSnapshot = fsMod.onSnapshot;

    authMod.onAuthStateChanged(auth, user => {
      currentUser = user || null;
      if (currentUser) {
        updateCloudUI('Подключение...');
        unsubscribeCloud = fbOnSnapshot(fbDoc(db, 'users', currentUser.uid, 'data', 'workspace'), snap => {
          if (snap.exists()) mergeAndReload(snap.data());
          else pushToCloud();
        }, () => updateCloudUI('Нет доступа к базе'));
      } else {
        updateCloudUI('Не подключено');
      }
    });
  } catch (e) {
    updateCloudUI('Офлайн режим');
  }
}

startCloud();
