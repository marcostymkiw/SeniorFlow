import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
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
const db = getFirestore(app);
const storage = getStorage(app);

export { auth, db, storage, firebaseConfig };
