import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, initializeFirestore, persistentLocalCache, persistentMultipleTabManager } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyBnfLiV6_Fd_70DeXdK-WKaH2VRGjIJMNM",
  authDomain: "tymmarcoempresa.firebaseapp.com",
  projectId: "tymmarcoempresa",
  storageBucket: "tymmarcoempresa.firebasestorage.app",
  messagingSenderId: "688392141",
  appId: "1:688392141:web:e83a41d5c7f7dc163ee684",
  measurementId: "G-230RKXT8H2"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
// Caché local (IndexedDB): los datos aparecen al instante y Firebase solo
// actualiza lo que cambió. La caja igual se toma siempre del servidor.
let db;
try {
  db = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });
} catch (error) {
  console.warn('Sin caché local de Firestore; se usa la conexión normal.', error);
  db = getFirestore(app);
}
const storage = getStorage(app);

export { auth, db, storage, firebaseConfig };
