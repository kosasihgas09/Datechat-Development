import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAY2ajTQviEv9ln18ngQ6I7z3wnn97uoiY",
  authDomain: "datechat-development.firebaseapp.com",
  projectId: "datechat-development",
  databaseURL: "https://datechat-development-default-rtdb.asia-southeast1.firebasedatabase.app",
  storageBucket: "datechat-development.firebasestorage.app",
  messagingSenderId: "717681664099",
  appId: "1:717681664099:web:0cf32e7573d6cae2ae5856"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const rtdb = getDatabase(app);
