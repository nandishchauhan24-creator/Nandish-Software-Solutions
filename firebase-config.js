import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

export const firebaseConfig = {
  apiKey: "AIzaSyD-DXi8V_ryjM89VyY1_unskz8Xz0vpPN8",
  authDomain: "nandish-website-support.firebaseapp.com",
  projectId: "nandish-website-support",
  storageBucket: "nandish-website-support.firebasestorage.app",
  messagingSenderId: "705842277032",
  appId: "1:705842277032:web:ffda409abf17e2c380309d"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
