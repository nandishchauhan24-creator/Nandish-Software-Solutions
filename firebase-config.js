// Nandish Softwares Solutions — shared Firebase configuration
import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

export const firebaseConfig = {
  apiKey: "AIzaSyD-DXi8V_ryjM89VyY1_unskz8Xz0vpPN8",
  authDomain: "nandish-website-support.firebaseapp.com",
  projectId: "nandish-website-support",
  storageBucket: "nandish-website-support.firebasestorage.app",
  messagingSenderId: "705842277032",
  appId: "1:705842277032:web:ffda409abf17e2c380309d"
};

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
