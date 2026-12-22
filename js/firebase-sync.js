/* Optional Firebase Auth + Firestore sync. The site stays usable if this file
   or the Firebase SDK cannot load. Nested stroke arrays are encoded because
   Firestore does not store arrays inside arrays. */
(function (root) {
  const CONFIG = {
    apiKey: "AIzaSyCUgTK1UtmMjdxHilbiYPqTobmiC3eR7Dc",
    authDomain: "japanese-homework-69dc2.firebaseapp.com",
    projectId: "japanese-homework-69dc2",
    storageBucket: "japanese-homework-69dc2.firebasestorage.app",
    messagingSenderId: "653168092036",
    appId: "1:653168092036:web:9f4e2f9bb81bde28c033d1",
  };
  const SAVE_MS = 800;
  const STATUS = {
    signedOut: "",
    saving: "Speichert…",
    synced: "Synchronisiert",
    offline: "Offline – lokal gespeichert",
    error: "Sync fehlgeschlagen – lokal gespeichert",
  };

  const state = {
    ready: false,
    user: null,
    status: "signedOut",
    message: "",
    error: "",
    applying: false,
    dirty: false,
    replaceNext: false,
    timer: 0,
    unsub: null,
    hooks: null,
    started: false,
    authWait: Promise.resolve(),
  };

  function mergeApi() {
    return root.JPMerge;
  }

  function available() {
    return !!(root.firebase && root.firebase.initializeApp && root.firebase.auth && root.firebase.firestore);
  }

  function authError(err) {
    const code = (err && (err.code || err.message)) || "";
    const map = {
      "auth/invalid-email": "Bitte eine gültige E-Mail-Adresse eingeben.",
      "auth/user-disabled": "Dieses Konto ist deaktiviert.",
      "auth/user-not-found": "E-Mail oder Passwort stimmt nicht.",
      "auth/wrong-password": "E-Mail oder Passwort stimmt nicht.",
      "auth/invalid-credential": "E-Mail oder Passwort stimmt nicht.",
      "auth/invalid-login-credentials": "E-Mail oder Passwort stimmt nicht.",
      "auth/email-already-in-use": "Für diese E-Mail gibt es schon ein Konto. Bitte anmelden.",
      "auth/weak-password": "Das Passwort ist zu kurz. Bitte mindestens 6 Zeichen wählen.",
      "auth/missing-password": "Bitte ein Passwort eingeben.",
      "auth/missing-email": "Bitte eine E-Mail-Adresse eingeben.",
      "auth/too-many-requests": "Zu viele Versuche. Bitte kurz warten und es erneut versuchen.",
      "auth/network-request-failed": "Keine Verbindung. Bitte das Netz prüfen und es erneut versuchen.",
      "auth/unauthorized-domain": "Diese Adresse ist für die Anmeldung nicht freigeschaltet.",
      "auth/unauthorized-continue-uri": "Diese Adresse ist für die Anmeldung nicht freigeschaltet.",
      "auth/operation-not-allowed": "Anmeldung mit E-Mail und Passwort ist gerade nicht möglich.",
      "auth/internal-error": "Die Anmeldung hat nicht geklappt. Bitte später erneut versuchen.",
      "auth/invalid-api-key": "Die Anmeldung ist gerade nicht eingerichtet.",
      "auth/timeout": "Die Anmeldung hat zu lange gedauert. Bitte erneut versuchen.",
    };
    if (map[code]) return map[code];
    if (String(code).indexOf("network") !== -1) return map["auth/network-request-failed"];
    return "Das hat nicht geklappt. Bitte die Angaben prüfen und es erneut versuchen.";
  }

  function encodeProgress(progress) {
    return mergeApi().encodeProgress(progress);
  }

  function decodeProgress(progress) {
    return mergeApi().decodeProgress(progress);
  }

  function decodeCloudDoc(data) {
    if (!data || typeof data !== "object") return data;
    const copy = Object.assign({}, data);
    if (copy.progress) copy.progress = decodeProgress(copy.progress);
    if (copy.lessons || copy.pool || copy.reviews) {
      const flat = decodeProgress(copy);
      Object.keys(flat).forEach((k) => {
        copy[k] = flat[k];
      });
    }
    return copy;
  }

  function notify() {
    if (state.hooks && typeof state.hooks.onChange === "function") state.hooks.onChange(snapshot());
  }

  function setStatus(status, message) {
    state.status = status;
    state.message = message || STATUS[status] || "";
    notify();
  }

  function snapshot() {
    return {
      ready: state.ready,
      available: available(),
      signedIn: !!state.user,
      email: state.user ? state.user.email || "" : "",
      uid: state.user ? state.user.uid : "",
      status: state.status,
      message: state.message,
      error: state.error,
    };
  }

  function userRef() {
    return root.firebase.firestore().collection("users").doc(state.user.uid);
  }

  function readCloud() {
    return userRef()
      .get()
      .then((snap) => {
        if (!snap.exists) return null;
        return mergeApi().progressFromCloud(decodeCloudDoc(snap.data() || {}));
      });
  }

  function writeCloud(progress) {
    const payload = mergeApi().cloudPayload(progress, progress.updatedAt || new Date().toISOString());
    payload.progress = encodeProgress(payload.progress);
    return userRef().set(payload);
  }

  function currentLocal() {
    if (!state.hooks || typeof state.hooks.getLocalProgress !== "function") return null;
    return state.hooks.getLocalProgress();
  }

  function applyMerged(doc) {
    if (!doc || !state.hooks || typeof state.hooks.applyProgress !== "function") return;
    state.applying = true;
    try {
      state.hooks.applyProgress(doc);
    } finally {
      state.applying = false;
    }
  }

  function offlineError(err) {
    return !navigator.onLine || (err && String(err.code || err.message || "").indexOf("unavailable") !== -1);
  }

  function richerThan(a, b) {
    return mergeApi().score(a) > mergeApi().score(b);
  }

  function pullAndMerge() {
    if (!state.user) return Promise.resolve(null);
    const Merge = mergeApi();
    setStatus("saving");
    return readCloud()
      .then((cloud) => {
        const local = currentLocal();
        const localScore = Merge.score(local);
        const cloudScore = Merge.score(cloud);
        let next = local;
        if (cloud && localScore === 0 && cloudScore > 0) next = cloud;
        else if (cloud) next = Merge.mergeProgress(local, cloud);
        if (next) {
          next.updatedAt = new Date().toISOString();
          applyMerged(next);
        }
        const toWrite = currentLocal() || next;
        if (!toWrite) {
          setStatus(navigator.onLine ? "synced" : "offline");
          return next;
        }
        if (Merge.score(toWrite) === 0 && cloudScore > 0) {
          setStatus("synced");
          return cloud;
        }
        return writeCloud(toWrite).then(() => {
          state.dirty = false;
          setStatus("synced");
          return toWrite;
        });
      })
      .catch((err) => {
        setStatus(offlineError(err) ? "offline" : "error");
        return null;
      });
  }

  function pushNow(opts) {
    const options = opts || {};
    if (!state.user || !state.ready) return Promise.resolve(null);
    if (state.applying && !options.force) return Promise.resolve(null);
    const Merge = mergeApi();
    const local = currentLocal();
    if (!local) return Promise.resolve(null);
    setStatus("saving");
    return readCloud()
      .then((cloud) => {
        if (Merge.score(local) === 0 && Merge.score(cloud) > 0) {
          applyMerged(cloud);
          return cloud;
        }
        let next = local;
        if (!options.replace && cloud) next = Merge.mergeProgress(local, cloud);
        next.updatedAt = new Date().toISOString();
        if (cloud && (richerThan(next, local) || JSON.stringify(next.pool || {}) !== JSON.stringify(local.pool || {}))) {
          applyMerged(next);
        }
        const latest = currentLocal() || next;
        latest.updatedAt = next.updatedAt;
        if (Merge.score(latest) === 0 && Merge.score(cloud) > 0) return cloud;
        return writeCloud(latest).then(() => latest);
      })
      .then((doc) => {
        state.dirty = false;
        setStatus("synced");
        return doc;
      })
      .catch((err) => {
        setStatus(offlineError(err) ? "offline" : "error");
        return null;
      });
  }

  function scheduleSave(opts) {
    if (!state.user || state.applying) return;
    state.dirty = true;
    if (opts && opts.replace) state.replaceNext = true;
    if (state.status !== "saving") setStatus("saving");
    if (state.timer) root.clearTimeout(state.timer);
    state.timer = root.setTimeout(() => {
      state.timer = 0;
      const replace = state.replaceNext;
      state.replaceNext = false;
      pushNow({ replace: replace });
    }, SAVE_MS);
  }

  function flush(opts) {
    if (state.timer) {
      root.clearTimeout(state.timer);
      state.timer = 0;
    }
    if (!state.user) return Promise.resolve(null);
    if (!state.dirty && !(opts && opts.force)) return Promise.resolve(null);
    const replace = state.replaceNext || (opts && opts.replace);
    state.replaceNext = false;
    return pushNow({ replace: !!replace, force: true });
  }

  function watchCloud() {
    if (state.unsub) {
      state.unsub();
      state.unsub = null;
    }
    if (!state.user) return;
    state.unsub = userRef().onSnapshot(
      (snap) => {
        if (!snap.exists || state.applying || state.dirty || state.status === "saving") return;
        const cloud = mergeApi().progressFromCloud(decodeCloudDoc(snap.data() || {}));
        const local = currentLocal();
        if (!cloud) return;
        if (mergeApi().score(local) === 0 && mergeApi().score(cloud) > 0) {
          applyMerged(cloud);
          setStatus("synced");
          return;
        }
        const merged = mergeApi().mergeProgress(local, cloud);
        if (mergeApi().score(merged) > mergeApi().score(local)) {
          applyMerged(merged);
          setStatus("synced");
        }
      },
      () => {
        if (!navigator.onLine) setStatus("offline");
      }
    );
  }

  function start(hooks) {
    state.hooks = hooks || {};
    if (state.started) return state.authWait;
    state.started = true;
    if (!available()) {
      state.ready = false;
      notify();
      return Promise.resolve(null);
    }
    try {
      if (!root.firebase.apps.length) root.firebase.initializeApp(CONFIG);
      root.firebase.auth().setPersistence(root.firebase.auth.Auth.Persistence.LOCAL).catch(() => {});
    } catch (e) {
      state.ready = false;
      notify();
      return Promise.resolve(null);
    }
    state.ready = true;
    state.authWait = new Promise((resolve) => {
      root.firebase.auth().onAuthStateChanged((user) => {
        state.user = user;
        state.error = "";
        if (!user) {
          if (state.unsub) {
            state.unsub();
            state.unsub = null;
          }
          setStatus("signedOut");
          resolve(null);
          return;
        }
        pullAndMerge().then((doc) => {
          watchCloud();
          resolve(doc);
        });
      });
    });
    root.addEventListener("online", () => {
      if (state.user) flush({ force: true });
    });
    root.addEventListener("offline", () => {
      if (state.user) setStatus("offline");
    });
    notify();
    return state.authWait;
  }

  function afterAuth() {
    return new Promise((resolve) => {
      const stop = root.firebase.auth().onAuthStateChanged((user) => {
        if (!user) return;
        stop();
        pullAndMerge().then((doc) => {
          watchCloud();
          resolve(doc);
        });
      });
    });
  }

  function signIn(email, password) {
    state.error = "";
    return root.firebase
      .auth()
      .signInWithEmailAndPassword(String(email || "").trim(), String(password || ""))
      .then(() => afterAuth())
      .catch((err) => {
        state.error = authError(err);
        notify();
        throw err;
      });
  }

  function signUp(email, password) {
    state.error = "";
    return root.firebase
      .auth()
      .createUserWithEmailAndPassword(String(email || "").trim(), String(password || ""))
      .then(() => afterAuth())
      .catch((err) => {
        state.error = authError(err);
        notify();
        throw err;
      });
  }

  function resetPassword(email) {
    state.error = "";
    return root.firebase
      .auth()
      .sendPasswordResetEmail(String(email || "").trim())
      .catch((err) => {
        state.error = authError(err);
        notify();
        throw err;
      });
  }

  function signOut() {
    const done = () => {
      state.user = null;
      setStatus("signedOut");
    };
    if (!available()) {
      done();
      return Promise.resolve();
    }
    return flush({ force: true })
      .catch(() => {})
      .then(() => root.firebase.auth().signOut())
      .then(done);
  }

  root.JPCloud = {
    start: start,
    snapshot: snapshot,
    signIn: signIn,
    signUp: signUp,
    resetPassword: resetPassword,
    signOut: signOut,
    scheduleSave: scheduleSave,
    flush: flush,
    syncNow: function () {
      return pullAndMerge();
    },
    authError: authError,
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
