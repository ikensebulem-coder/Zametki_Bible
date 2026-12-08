const CDN = 'https://' + 'www.' + 'gstatic.com' + '/firebasejs/11.4.0/';
const GOOGLE_CLIENT_ID = '249910676015-aga89a1ctc1b9pm11j30ucqslcipqvhm' + '.apps.googleusercontent.com';

const firebaseConfig = {
  apiKey: "AIzaSyDN6SPbd65qDKCWyRCcZ6_raHuhY-e7Spk",
  authDomain: "biblenotepad" + ".firebaseapp.com",
  projectId: "biblenotepad",
  storageBucket: "biblenotepad" + ".firebasestorage.app",
  messagingSenderId: "249910676015",
  appId: "1:249910676015:web:b8708965d4a19e0b05d4da",
  measurementId: "G-5WS14V08SL"
};

let auth = null, db = null, GoogleProviderClass = null;
let fbSignInCred = null, fbSignOut = null;
let fbDoc = null, fbSetDoc = null, fbOnSnapshot = null;
let currentUser = null, unsubscribeCloud = null, syncTimer = null;
let statusText = 'Не подключено';

function extractRedirectToken() {
  const hash = window.location.hash || '';
  if (!hash.includes('credential=')) return null;
  const params = new URLSearchParams(hash.replace(/^#/, ''));
  const token = params.get('credential');
  if (token) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
  return token;
}

const pendingIdToken = extractRedirectToken();

function renderGoogleNativeButton() {
  const box = document.getElementById('googleBtnContainer');
  if (!box || currentUser) return;
  box.style.minHeight = '44px';
  if (window.google?.accounts?.id) {
    const returnUrl = window.location.origin + window.location.pathname;
    window.google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: handleCredential,
      ux_mode: 'redirect',
      login_uri: returnUrl
    });
    box.innerHTML = '';
    window.google.accounts.id.renderButton(box, {
      theme: document.body.classList.contains('dark') ? 'filled_black' : 'outline',
      size: 'large',
      width: 250,
      text: 'signin_with',
      locale: 'ru'
    });
  } else {
    box.innerHTML = '<span style="font-size:12.5px;color:var(--sub);">Загрузка кнопки Google...</span>';
    setTimeout(renderGoogleNativeButton, 500);
  }
}

function updateCloudUI(msg) {
  if (msg) statusText = msg;
  const st = document.getElementById('cloudSyncStatus');
  const info = document.getElementById('cloudUserInfo');
  const btnSync = document.getElementById('btnGoogleLogin');
  const btnOut = document.getElementById('btnGoogleLogout');
  const gBox = document.getElementById('googleBtnContainer');
  if (!st || !info || !btnSync || !btnOut || !gBox) return;

  st.textContent = statusText;
  if (currentUser) {
    info.textContent = 'Аккаунт: ' + (currentUser.email || currentUser.displayName || 'Google');
    gBox.style.display = 'none';
    btnSync.style.display = 'inline-block';
    btnOut.style.display = 'inline-block';
  } else {
    info.textContent = 'Нажмите кнопку ниже, чтобы войти через Google:';
    gBox.style.display = 'flex';
    btnSync.style.display = 'none';
    btnOut.style.display = 'none';
    renderGoogleNativeButton();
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

async function handleCredential(resp) {
  if (!resp?.credential) return;
  try {
    updateCloudUI('Вход в аккаунт...');
    await fbSignInCred(auth, GoogleProviderClass.credential(resp.credential));
  } catch (e) {
    alert('Ошибка входа: ' + e.message);
    updateCloudUI('Ошибка входа');
  }
}

window.signInWithGoogle = async function() {
  if (currentUser) await pushToCloud();
};

window.signOutGoogle = async function() {
  if (!auth || !confirm('Выйти из аккаунта Google?')) return;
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
    GoogleProviderClass = authMod.GoogleAuthProvider;
    fbSignInCred = authMod.signInWithCredential;
    fbSignOut = authMod.signOut;
    fbDoc = fsMod.doc;
    fbSetDoc = fsMod.setDoc;
    fbOnSnapshot = fsMod.onSnapshot;

    if (pendingIdToken) {
      await handleCredential({ credential: pendingIdToken });
    }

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
