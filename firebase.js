
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

import {
  getAuth,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDbCbMNO-bmBq12uxvL4euS6gCCdvjTZWI",
  authDomain: "lamsa-store-e061c.firebaseapp.com",
  projectId: "lamsa-store-e061c",
  storageBucket: "lamsa-store-e061c.firebasestorage.app",
  messagingSenderId: "451595938600",
  appId: "1:451595938600:web:25060ada004bb573fbfe1d",
  measurementId: "G-H7K5Z179RG"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
const auth = getAuth(app);

export {
  db,
  auth,
  collection,
  addDoc,
  serverTimestamp,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
};
